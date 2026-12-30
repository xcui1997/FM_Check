/* Canvas plots for the Shearer labs. Coordinates and hit-testing are in CSS pixels. */
(() => {
  'use strict';
  const colors = ['#2563eb', '#db602a', '#008678', '#854bc7', '#b43565', '#536679'];
  const text = '#1e334e', muted = '#51657c';
  const sans = 'Inter, -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif';
  const mono = '"SFMono-Regular", Consolas, "Liberation Mono", monospace';
  const number = Number.isFinite;
  const clip = (x, a, b) => Math.min(b, Math.max(a, x));
  const power = p => String(p).replace(/[-0-9]/g, c => c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);
  const format = (n, digits = 5) => {
    if (!n) return '0';
    const [m, p] = n.toExponential(digits - 1).split('e').map(Number);
    const sign = n < 0 ? '−' : '';
    if (p >= 5 || p <= -4) {
      return sign + (Math.abs(m) === 1 ? '' : Math.abs(m) + '×') + '10' + power(p);
    }
    return sign + Math.abs(Number(n.toPrecision(digits)));
  };

  // Work in data space on linear axes and base-10 exponent space on log axes.
  function scale(a, b, limits, log, count, pad) {
    const valid = v => number(v) && (!log || v > 0);
    const transform = v => log ? Math.log10(v) : v;
    const fixed = Array.isArray(limits) && valid(limits[0]) && valid(limits[1]) && limits[0] !== limits[1];
    const reverse = fixed && limits[0] > limits[1];
    if (fixed) {
      a = Math.min(limits[0], limits[1]);
      b = Math.max(limits[0], limits[1]);
    } else if (!valid(a) || !valid(b)) {
      a = log ? 1 : 0;
      b = log ? 10 : 1;
    }
    let lo = transform(a), hi = transform(b);
    if (lo === hi) {
      const d = log ? 0.5 : (Math.abs(lo) * 0.1 || 1);
      lo -= d;
      hi += d;
    } else if (!fixed && pad) {
      const margin = (hi - lo) * 0.065;
      lo = !log && lo >= 0 && lo < margin ? 0 : lo - margin;
      hi = !log && hi <= 0 && -hi < margin ? 0 : hi + margin;
    }
    const span = hi - lo;
    function fraction(v) {
      if (!valid(v)) return NaN;
      const f = (transform(v) - lo) / span;
      return reverse ? 1 - f : f;
    }
    function value(f) {
      const v = lo + (reverse ? 1 - f : f) * span;
      return log ? 10 ** v : v;
    }
    const ticks = [], minor = [];
    function add(v, list = ticks) {
      const f = fraction(v);
      if (f >= -1e-7 && f <= 1.0000001) list.push(v);
    }
    if (log && span >= 0.9) {
      const step = Math.max(1, Math.ceil(span / count - 1e-8));
      const labels = span * 3 <= count + 0.01 ? [1, 2, 5] : [1];
      for (let i = Math.floor(lo); i <= Math.ceil(hi); i++) {
        if (i % step === 0) for (const m of labels) add(m * 10 ** i);
        if (step === 1 && labels.length === 1) {
          for (const m of [2, 5]) add(m * 10 ** i, minor);
        }
      }
      // Deduplicate repeated decade ticks (e.g. 2*10^i and 1*10^(i+?)) and keep at least two ticks.
      const seen = new Set();
      const unique = [];
      for (const t of ticks) {
        const key = t.toPrecision(12);
        if (seen.has(key)) continue;
        seen.add(key);
        unique.push(t);
      }
      ticks.length = 0;
      for (const t of unique) ticks.push(t);
      if (ticks.length < 2) {
        ticks.length = 0;
        ticks.push(value(0), value(1));
      }
      const seenMinor = new Set();
      const uniqueMinor = [];
      for (const t of minor) {
        const key = t.toPrecision(12);
        if (seenMinor.has(key) || seen.has(key)) continue;
        const f = fraction(t);
        if (f < -1e-7 || f > 1.0000001) continue;
        seenMinor.add(key);
        uniqueMinor.push(t);
      }
      minor.length = 0;
      for (const t of uniqueMinor) minor.push(t);
    } else {
      // Use exact multiples, not repeated addition, to avoid accumulated round-off.
      const lower = log ? 10 ** lo : lo;
      const upper = log ? 10 ** hi : hi;
      const raw = (upper - lower) / count;
      const base = 10 ** Math.floor(Math.log10(raw));
      const step = ([1, 2, 2.5, 5, 10].find(v => v * base >= raw * 0.8) || 10) * base;
      const start = Math.ceil(lower / step - 1e-8);
      for (let i = 0; i <= Math.ceil(count * 1.25) + 1; i++) add((start + i) * step);
      // Ensure at least two distinct ticks even on tiny spans.
      const seen = new Set();
      const unique = [];
      for (const t of ticks) {
        const key = t.toPrecision(12);
        if (seen.has(key)) continue;
        seen.add(key);
        unique.push(t);
      }
      ticks.length = 0;
      for (const t of unique) ticks.push(t);
      if (ticks.length < 2) {
        ticks.length = 0;
        ticks.push(value(0), value(1));
      }
    }
    const precision = clip(2 + Math.ceil(Math.log10(Math.max(Math.abs(a), Math.abs(b)) / (b - a || 1))), 5, 13);
    function tick(v) {
      const exponent = log ? Math.log10(v) : 0;
      return log && Math.abs(exponent) >= 2 && Number.isInteger(exponent)
        ? '10' + power(exponent) : format(v, precision);
    }
    return { ticks, minor, fraction, tick, label: v => format(v, precision) };
  }

  function drawCoursePlot(canvas, chart, lang = 'en', hoverFraction) {
    const ctx = canvas.getContext('2d');
    const width = canvas.clientWidth || 300, height = canvas.clientHeight || 270;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const w = Math.round(width * dpr), h = Math.round(height * dpr);
    if (canvas.width !== w) canvas.width = w;
    if (canvas.height !== h) canvas.height = h;
    ctx.save();
    ctx.setTransform(w / width, 0, 0, h / height, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.textBaseline = 'middle';
    const small = width < 400;
    const labelFont = '600 ' + (small ? 11 : 12) + 'px ' + sans;
    const legendFont = '500 ' + (small ? 11 : 12) + 'px ' + sans;
    const tickFont = (small ? 10.5 : 11.5) + 'px ' + mono;
    const zh = lang.startsWith('zh');
    const labelX = String(chart.x || '') + (chart.logX ? (zh ? ' · 对数刻度' : ' · log scale') : '');
    const labelY = String(chart.y || '') + (chart.logY ? (zh ? ' · 对数刻度' : ' · log scale') : '');
    const series = (chart.series || []).map((s, i) => ({
      ...s, points: s.points || [], color: s.color || colors[i % colors.length],
      name: String(s.name || '')
    }));
    const markers = chart.markers || [];
    const fontWidth = str => Math.ceil(ctx.measureText(str).width);
    function fit(str, max) {
      str = String(str);
      if (fontWidth(str) <= max) return str;
      const chars = Array.from(str);
      let a = 0, b = chars.length;
      while (b - a > 1) {
        const m = (a + b) >> 1;
        if (fontWidth(chars.slice(0, m).join('') + '…') <= max) a = m;
        else b = m;
      }
      return chars.slice(0, a).join('') + '…';
    }
    function axisTitle(str, max) {
      if (fontWidth(str) <= max) return str;
      // Preserve the units and log indicator on narrow layouts.
      const suffix = str.match(/(?:\s*\([^()]*\))?(?: · (?:对数刻度|log scale))?$/)[0];
      return suffix && fontWidth(suffix) < max / 2
        ? fit(str.slice(0, -suffix.length), max - fontWidth(suffix)) + suffix
        : fit(str, max);
    }
    function label(str, x, y, color, align = 'left') {
      ctx.fillStyle = color;
      ctx.textAlign = align;
      ctx.fillText(str, x, y);
    }
    function line(x1, y1, x2, y2, color, weight = 1) {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.lineWidth = weight;
      ctx.strokeStyle = color;
      ctx.stroke();
    }
    function dot(x, y, r, color, ring = 0) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      if (ring) {
        ctx.lineWidth = ring;
        ctx.strokeStyle = 'white';
        ctx.stroke();
      }
    }
    function box(x, y, w, h, r, color) {
      ctx.fillStyle = color;
      if (!ctx.roundRect) return ctx.fillRect(x, y, w, h);
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      ctx.fill();
    }

    let xmin = Infinity, xmax = -Infinity, ymin = Infinity, ymax = -Infinity;
    function include(x, y) {
      if (!number(x) || !number(y) || (chart.logX && x <= 0) || (chart.logY && y <= 0)) return;
      xmin = Math.min(xmin, x);
      xmax = Math.max(xmax, x);
      ymin = Math.min(ymin, y);
      ymax = Math.max(ymax, y);
    }
    for (const s of series) for (const p of s.points) if (p) include(p[0], p[1]);
    for (const m of markers) if (m) include(m.x, m.y);

    // Keep the axis title and the key outside the data region, even on a phone.
    const inset = small ? 6 : 10;
    const room = width - 2 * inset;
    ctx.font = labelFont;
    const yTitle = axisTitle(labelY, room);
    const titleWidth = fontWidth(yTitle);
    label(yTitle, inset, 14, text);
    ctx.font = legendFont;
    const items = series.filter(s => s.name);
    const ncol = Math.max(1, Math.ceil(items.length / 3));
    const cap = Math.min(room, (room + 14) / ncol - 14);
    const key = items.map(s => {
      const name = fit(s.name, Math.max(20, cap - 24));
      return { s, name, len: fontWidth(name) + 24 };
    });
    const total = key.reduce((v, k) => v + k.len + 14, -14);
    const sameRow = titleWidth + 24 + total <= room;
    let kx = sameRow ? width - inset - total : inset;
    let ky = sameRow ? 14 : 35;
    for (const { s, name, len } of key) {
      if (kx + len > width - inset + 0.01) { kx = inset; ky += 19; }
      if (s.dots) dot(kx + 8, ky, 3, s.color);
      else {
        ctx.setLineDash(s.dash ? [5, 3] : []);
        line(kx, ky, kx + 17, ky, s.color, 2.5);
        ctx.setLineDash([]);
      }
      label(name, kx + 23, ky, muted);
      kx += len + 14;
    }
    const top = (key.length ? ky : 14) + 20, bottom = height - 46;
    const sy = scale(ymin, ymax, chart.ylim, chart.logY, clip(Math.floor((bottom - top) / 34), 3, 8), true);
    ctx.font = tickFont;
    const left = Math.min(width * 0.34, inset + 10 + Math.max(16, ...sy.ticks.map(t => fontWidth(sy.tick(t)))));
    const right = width - (small ? 15 : 22);
    const sx = scale(xmin, xmax, chart.xlim, chart.logX, clip(Math.floor((right - left) / 58), 3, 11), false);
    const px = v => left + (right - left) * sx.fraction(v);
    const py = v => bottom - (bottom - top) * sy.fraction(v);
    const bounds = { left, right, top, bottom, width, height };
    const inside = (x, y) => x >= left - 0.01 && x <= right + 0.01 && y >= top - 0.01 && y <= bottom + 0.01;
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(left, top, right - left, bottom - top);
    for (const t of sx.minor) line(px(t), top, px(t), bottom, '#edf1f6');
    for (const t of sy.minor) line(left, py(t), right, py(t), '#edf1f6');
    // Place ticks in pixel order so decreasing depth axes and logs can share one layout.
    for (const vertical of [true, false]) {
      const axis = vertical ? sy : sx;
      const map = vertical ? py : px;
      let last = -Infinity, first = true;
      for (const t of axis.ticks.slice().sort((a, b) => map(a) - map(b))) {
        const at = map(t), str = axis.tick(t);
        // Zero-line detection must use this axis's own log setting, not the other axis scale.
        const color = (!axis.log && t === 0) ? '#b0bfd1' : '#e0e7ef';
        if (vertical) {
          line(left, at, right, at, color);
          if (at - last < 16) continue;
          label(fit(str, Math.max(12, left - 9)), left - 8, at, muted, 'right');
          last = at;
        } else {
          line(at, top, at, bottom, color);
          const half = fontWidth(str) / 2;
          const cx = clip(at, half + 3, width - half - 3);
          const leftEdge = cx - half;
          if (!first && leftEdge < last + 8) continue;
          first = false;
          label(str, cx, bottom + 15, muted, 'center');
          last = cx + half;
        }
      }
    }
    line(left, bottom, right, bottom, '#a9b9cc');
    line(left, top, left, bottom, '#a9b9cc');
    ctx.font = labelFont;
    label(axisTitle(labelX, room), width / 2, height - 10, text, 'center');

    const hovering = number(hoverFraction) && hoverFraction >= 0 && hoverFraction <= 1;
    const cursor = left + hoverFraction * (right - left);
    const hits = [], positions = new Set();
    ctx.save();
    ctx.beginPath();
    ctx.rect(left - 3, top - 3, right - left + 6, bottom - top + 6);
    ctx.clip();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const s of series) {
      let last = null, segment = 0, nearest = Infinity, hit;
      let minX = Infinity, maxX = -Infinity, best = Infinity, candidate;
      function accept() {
        const tolerance = minX === maxX ? 3 : 1e-6;
        if (cursor >= minX - tolerance && cursor <= maxX + tolerance && best < nearest) {
          hit = candidate;
          nearest = best;
        }
        minX = best = Infinity;
        maxX = -Infinity;
        candidate = null;
      }
      ctx.beginPath();
      function finish() {
        if (segment === 1 && last) {
          ctx.moveTo(last[0] + 1.75, last[1]);
          ctx.arc(last[0], last[1], 1.75, 0, 2 * Math.PI);
        }
        segment = 0;
      }
      for (const p of s.points) {
        const x = p ? px(p[0]) : NaN, y = p ? py(p[1]) : NaN;
        if (!number(x) || !number(y)) { accept(); finish(); continue; }
        if (s.dots) {
          ctx.moveTo(x + 3, y);
          ctx.arc(x, y, 3, 0, Math.PI * 2);
        } else {
          if (segment) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
          segment++;
          last = [x, y];
        }
        if (inside(x,y)) positions.add((x-left)/(right-left));
        if (hovering) {
          minX = Math.min(minX,x);
          maxX = Math.max(maxX,x);
          if (inside(x,y) && Math.abs(x-cursor) < best) {
            best = Math.abs(x-cursor);
            candidate = { s, x, y, point:p };
          }
        }
      }
      accept();
      finish();
      if (s.dots) {
        ctx.fillStyle = s.color;
        ctx.fill();
      } else {
        ctx.lineWidth = small ? 2 : 2.25;
        ctx.strokeStyle = s.color;
        ctx.setLineDash(s.dash ? (Array.isArray(s.dash) ? s.dash : [6, 5]) : []);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      if (hit) hits.push(hit);
    }
    ctx.restore();
    if (xmin === Infinity) {
      ctx.font = legendFont;
      label(zh ? '当前范围内无有效数据' : 'No valid data', (left + right) / 2, (top + bottom) / 2, muted, 'center');
    }

    // Find a free quadrant for each annotation and never paint outside the axes.
    const occupied = [];
    ctx.font = labelFont;
    for (const m of markers) {
      if (!m) continue;
      const x = px(m.x), y = py(m.y), color = m.color || '#153c78';
      if (!inside(x, y)) continue;
      dot(x, y, 4.6, color, 1.8);
      if (!m.label) continue;
      const str = fit(m.label, (right - left) * 0.68 - 10);
      const size = fontWidth(str) + 10;
      let placed = false;
      for (const dy of [-24, 5, -10, -43, 24]) {
        const ty = clip(y + dy, top + 1, bottom - 20);
        for (const tx of [x + 7, x - size - 7, x - size / 2]) {
          if (tx < left || tx + size > right || (tx <= x + 5 && tx + size >= x - 5 && ty < y + 5 && ty + 19 > y - 5)) continue;
          if (occupied.some(([l, t, r]) => Math.abs(t - ty) < 20 && l < tx + size + 2 && r > tx - 2)) continue;
          occupied.push([tx, ty, tx + size]);
          box(tx, ty, size, 19, 4, 'rgba(255,255,255,0.95)');
          label(str, tx + 5, ty + 9.5, color);
          placed = true;
          break;
        }
        if (placed) break;
      }
    }
    if (hovering && hits.length) {
      ctx.setLineDash([3, 3]);
      line(cursor, top, cursor, bottom, '#627991');
      ctx.setLineDash([]);
      for (const hit of hits) dot(hit.x, hit.y, 4.1, hit.s.color, 1.7);
      const rowHeight = small ? 18 : 20;
      const visible = hits.slice(0, Math.floor((bottom - top - 12) / rowHeight));
      // Show coordinates of the actual samples, even on unequal x grids.
      ctx.font = tickFont;
      const pairs = visible.map(h => sx.label(h.point[0]) + ', ' + sy.label(h.point[1]));
      const pairWidth = Math.max(0, ...pairs.map(fontWidth));
      ctx.font = legendFont;
      const nameWidth = Math.max(0, ...visible.map(h => fontWidth(h.s.name)));
      const tw = Math.min(width - 12, pairWidth + 35 + Math.min(100, nameWidth));
      const room = Math.max(40, tw - pairWidth - 34);
      const th = visible.length * rowHeight + 12;
      const tx = clip(cursor + tw + 12 < width - 4 ? cursor + 12 : cursor - tw - 12, 6, width - tw - 6);
      const ty = visible.some(h => h.y < top + th + 10 && h.x > tx - 6 && h.x < tx + tw + 6)
        ? bottom - th - 5 : top + 5;
      box(tx, ty, tw, th, 7, 'rgba(15,29,50,0.95)');
      visible.forEach((hit, i) => {
        const y = ty + 6 + (i + 0.5) * rowHeight;
        dot(tx + 11, y, 3.5, hit.s.color, 0.8);
        ctx.font = legendFont;
        if (tw > pairWidth + 45) label(fit(hit.s.name, room), tx + 20, y, '#e6edf5');
        ctx.font = tickFont;
        label(fit(pairs[i], tw - 28), tx + tw - 9, y, '#fff', 'right');
      });
    }
    ctx.restore();
    bounds.positions = [...positions].sort((a,b) => a-b);
    bounds.samples = hits.map(({s, point}) => s.name + ' (' + point.slice(0,2).map(x => +x.toPrecision(5)).join(', ') + ')');
    return bounds;
  }
  window.drawCoursePlot = drawCoursePlot;
})();
