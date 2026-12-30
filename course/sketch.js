(function () {
  'use strict';

  var WIDTH = 600;
  var HEIGHT = 320;

  function isNum(v) { return typeof v === 'number' && isFinite(v); }

  function isTransparent(color) {
    if (color == null || color === false) return true;
    if (typeof color !== 'string') return false;
    var c = color.trim().toLowerCase();
    if (c === '' || c === 'none' || c === 'transparent') return true;
    if (c.charAt(0) === '#' && (c.length === 5 || c.length === 9)) {
      var hexAlpha = c.length === 5 ? c.slice(4) : c.slice(7);
      if (/^0+$/.test(hexAlpha)) return true;
    }
    var m = /^rgba\(\s*[^,]+,\s*[^,]+,\s*[^,]+,\s*([^)]+)\)$/.exec(c);
    if (m) {
      var a = parseFloat(m[1]);
      if (!isNaN(a) && a <= 0) return true;
    }
    if (c === 'hsla(0,0%,0%,0)') return true;
    return false;
  }

  function normColor(color, fallback) {
    if (isTransparent(color)) return fallback === undefined ? 'none' : fallback;
    return color;
  }

  window.drawScene = function (canvas, paint) {
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var dpr = window.devicePixelRatio;
    if (!isNum(dpr) || dpr <= 0) dpr = 1;

    var cssW = canvas.clientWidth || WIDTH;
    var cssH = canvas.clientHeight || HEIGHT;
    var scaleX = (cssW / WIDTH) * dpr;
    var scaleY = (cssH / HEIGHT) * dpr;
    if (!isNum(scaleX) || scaleX <= 0) scaleX = dpr;
    if (!isNum(scaleY) || scaleY <= 0) scaleY = dpr;

    var pw = Math.round(cssW * dpr);
    var ph = Math.round(cssH * dpr);
    if (canvas.width !== pw) canvas.width = pw;
    if (canvas.height !== ph) canvas.height = ph;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    var scale = Math.min(scaleX, scaleY);
    ctx.setTransform(scale, 0, 0, scale, (pw - WIDTH*scale)/2, (ph - HEIGHT*scale)/2);

    var textQueue = [];

    function safeWidth(w) {
      if (!isNum(w) || w <= 0) return 1;
      return w;
    }

    function line(x1, y1, x2, y2, color, width, dashed) {
      if (!isNum(x1) || !isNum(y1) || !isNum(x2) || !isNum(y2)) return;
      var col = normColor(color, 'none');
      if (col === 'none') return;
      var w = width === undefined ? 2 : safeWidth(width);
      ctx.save();
      ctx.strokeStyle = col;
      ctx.lineWidth = w;
      ctx.lineCap = 'round';
      if (dashed) {
        ctx.setLineDash([6, 4]);
      } else {
        ctx.setLineDash([]);
      }
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.restore();
    }

    function arrow(x1, y1, x2, y2, color, width) {
      if (!isNum(x1) || !isNum(y1) || !isNum(x2) || !isNum(y2)) return;
      var col = normColor(color, 'none');
      if (col === 'none') return;
      var w = width === undefined ? 2 : safeWidth(width);
      var dx = x2 - x1, dy = y2 - y1;
      var len = Math.sqrt(dx * dx + dy * dy);
      if (len < 1e-6) return;
      var ang = Math.atan2(dy, dx);
      var head = Math.max(8, w * 4);
      if (head > len * 0.6) head = len * 0.6;
      var hx = x2 - Math.cos(ang) * head;
      var hy = y2 - Math.sin(ang) * head;

      ctx.save();
      ctx.strokeStyle = col;
      ctx.fillStyle = col;
      ctx.lineWidth = w;
      ctx.lineCap = 'round';
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(hx, hy);
      ctx.stroke();

      var spread = Math.PI / 7;
      var ax = x2 - Math.cos(ang - spread) * head;
      var ay = y2 - Math.sin(ang - spread) * head;
      var bx = x2 - Math.cos(ang + spread) * head;
      var by = y2 - Math.sin(ang + spread) * head;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function circle(cx, cy, r, fill, stroke, width) {
      if (!isNum(cx) || !isNum(cy) || !isNum(r)) return;
      if (r < 0) r = 0;
      var f = normColor(fill, 'none');
      var s = normColor(stroke, 'none');
      if (f === 'none' && s === 'none') return;
      var w = width === undefined ? 2 : safeWidth(width);
      ctx.save();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2, false);
      if (f !== 'none') {
        ctx.fillStyle = f;
        ctx.fill();
      }
      if (s !== 'none') {
        ctx.strokeStyle = s;
        ctx.lineWidth = w;
        ctx.stroke();
      }
      ctx.restore();
    }

    function rect(x, y, w, h, fill, stroke, width) {
      if (!isNum(x) || !isNum(y) || !isNum(w) || !isNum(h)) return;
      if (w < 0) { x += w; w = -w; }
      if (h < 0) { y += h; h = -h; }
      var f = normColor(fill, 'none');
      var s = normColor(stroke, 'none');
      if (f === 'none' && s === 'none') return;
      var lw = width === undefined ? 1 : safeWidth(width);
      ctx.save();
      ctx.setLineDash([]);
      if (f !== 'none') {
        ctx.fillStyle = f;
        ctx.fillRect(x, y, w, h);
      }
      if (s !== 'none') {
        ctx.strokeStyle = s;
        ctx.lineWidth = lw;
        ctx.strokeRect(x, y, w, h);
      }
      ctx.restore();
    }

    function path(pts, stroke, width, fill, dashed) {
      if (!pts || !pts.length) return;
      var valid = [];
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        if (p && isNum(p[0]) && isNum(p[1])) {
          if (valid.length > 0) {
            var prev = valid[valid.length - 1];
            if (prev[0] === p[0] && prev[1] === p[1]) continue;
          }
          valid.push([p[0], p[1]]);
        }
      }
      if (valid.length === 0) return;
      var s = normColor(stroke, 'none');
      var f = normColor(fill, 'none');
      if (s === 'none' && f === 'none') return;
      var w = width === undefined ? 2 : safeWidth(width);

      ctx.save();
      if (dashed) ctx.setLineDash([6, 4]);
      else ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(valid[0][0], valid[0][1]);
      for (var j = 1; j < valid.length; j++) {
        ctx.lineTo(valid[j][0], valid[j][1]);
      }
      if (valid.length >= 3 && f !== 'none') {
        ctx.closePath();
      }
      if (f !== 'none') {
        ctx.fillStyle = f;
        ctx.fill();
      }
      if (s !== 'none') {
        ctx.strokeStyle = s;
        ctx.lineWidth = w;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.stroke();
      }
      ctx.restore();
    }

    function text(x, y, str, color, size, align) {
      if (!isNum(x) || !isNum(y)) return;
      if (str === undefined || str === null) return;
      var s = String(str);
      if (s.length === 0) return;
      var col = normColor(color, '#243754');
      if (col === 'none') return;
      var sz = Math.max(isNum(size) ? size : 17, Math.min(17, 9.5*dpr/scale));
      if (sz <= 0) sz = 17;
      var al = (align === 'left' || align === 'right' || align === 'center') ? align : 'center';
      textQueue.push({ x: x, y: y, str: s, color: col, size: sz, align: al });
    }

    var g = {
      line: line,
      arrow: arrow,
      circle: circle,
      rect: rect,
      path: path,
      text: text
    };

    paint(g);

    drawQueuedText(ctx, textQueue);
  };

  function drawQueuedText(ctx, queue) {
    if (!queue || !queue.length) return;

    var placed = [];
    var MARGIN = 4;

    for (var i = 0; i < queue.length; i++) {
      var item = queue[i];
      drawOneText(ctx, item, placed, MARGIN);
    }
  }

  function textFont(size) {
    return '600 ' + size + 'px "Microsoft YaHei","PingFang SC","Helvetica Neue",Arial,sans-serif';
  }

  function measure(ctx, str, size) {
    ctx.font = textFont(size);
    return ctx.measureText(str);
  }

  function drawOneText(ctx, item, placed, margin) {
    var size = item.size;
    var str = item.str;
    var metrics, tw, th;
    var minSize = 9;
    var curSize = size;
    var maxTextW = 600 - margin * 2;

    while (true) {
      curSize = Math.max(minSize, Math.min(size, curSize));
      ctx.font = textFont(curSize);
      metrics = ctx.measureText(str);
      tw = Math.min(metrics.width, maxTextW);
      th = curSize;
      if (metrics.width <= maxTextW || curSize <= minSize) break;
      curSize = Math.max(minSize, curSize - 1);
    }
    size = curSize;
    var lineHeight = Math.max(size * 1.25, size + 4);

    var align = item.align;
    var left, top;
    if (align === 'left') {
      left = item.x;
    } else if (align === 'right') {
      left = item.x - tw;
    } else {
      left = item.x - tw / 2;
    }
    top = item.y - lineHeight / 2;

    if (left < margin) left = margin;
    if (left + tw > 600 - margin) left = 600 - margin - tw;
    if (left < margin) left = margin;
    if (top < margin) top = margin;
    if (top + lineHeight > 320 - margin) top = 320 - margin - lineHeight;
    if (top < margin) top = margin;

    var box = { x: left, y: top, w: tw, h: lineHeight };

    var best = { x: left, y: top, box: box, ok: !overlaps(box, placed) };

    if (!best.ok) {
      var offsets = candidateOffsets(size);
      var found = false;
      for (var k = 0; k < offsets.length; k++) {
        var ox = offsets[k].x, oy = offsets[k].y;
        var nx = left + ox, ny = top + oy;
        if (nx < margin) nx = margin;
        if (nx + tw > 600 - margin) nx = 600 - margin - tw;
        if (nx < margin) nx = margin;
        if (ny < margin) ny = margin;
        if (ny + lineHeight > 320 - margin) ny = 320 - margin - lineHeight;
        if (ny < margin) ny = margin;
        if (nx < margin) nx = margin;
        if (ny < margin) ny = margin;
        var nb = { x: nx, y: ny, w: tw, h: lineHeight };
        var ov = overlaps(nb, placed);
        if (!ov) {
          best = { x: nx, y: ny, box: nb, ok: true };
          found = true;
          break;
        }
      }
      if (!found) {
        // 选重叠最小的位置
        var minOv = Infinity, chosen = null, chosenBox = null;
        for (var m = 0; m < offsets.length; m++) {
          var ox2 = offsets[m].x, oy2 = offsets[m].y;
          var qx = left + ox2, qy = top + oy2;
          if (qx < margin) qx = margin;
          if (qx + tw > 600 - margin) qx = 600 - margin - tw;
          if (qx < margin) qx = margin;
          if (qy < margin) qy = margin;
          if (qy + lineHeight > 320 - margin) qy = 320 - margin - lineHeight;
          if (qy < margin) qy = margin;
          if (qx < margin) qx = margin;
          if (qy < margin) qy = margin;
          var qb = { x: qx, y: qy, w: tw, h: lineHeight };
          var count = countOverlap(qb, placed);
          if (count < minOv) {
            minOv = count;
            chosen = { x: qx, y: qy };
            chosenBox = qb;
          }
        }
        if (chosen) {
          best = { x: chosen.x, y: chosen.y, box: chosenBox, ok: minOv === 0 };
        }
      }
    }

    var anchorX = item.x, anchorY = item.y;
    var anchorX2, anchorY2;
    if (align === 'left') {
      anchorX2 = best.x;
    } else if (align === 'right') {
      anchorX2 = best.x + tw;
    } else {
      anchorX2 = best.x + tw / 2;
    }
    anchorY2 = best.y + lineHeight / 2;
    var moved = Math.abs(anchorX2 - anchorX) > 2 || Math.abs(anchorY2 - anchorY) > 2;

    if (moved) {
      var fromX = anchorX;
      var fromY = anchorY;
      var toX = anchorX2;
      var toY = anchorY2;
      if (!isNum(fromX)) fromX = toX;
      if (!isNum(fromY)) fromY = toY;
      ctx.save();
      ctx.strokeStyle = 'rgba(150,160,175,0.7)';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 2]);
      ctx.beginPath();
      ctx.moveTo(fromX, fromY);
      ctx.lineTo(toX, toY);
      ctx.stroke();
      ctx.restore();
    }

    // 绘制文字：白色描边 + 主色
    ctx.save();
    ctx.font = textFont(size);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    var drawX = best.x;
    var drawY = best.y + lineHeight / 2;

    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.lineWidth = Math.max(2, size * 0.18);
    ctx.strokeText(str, drawX, drawY);

    ctx.fillStyle = item.color;
    ctx.fillText(str, drawX, drawY);
    ctx.restore();

    placed.push(best.box);
  }

  function candidateOffsets(size) {
    var step = Math.max(size * 1.25, 14);
    var arr = [];
    var dirs = [
      [0, -step], [0, step], [step * 2, 0], [-step * 2, 0],
      [step * 2, -step], [step * 2, step], [-step * 2, -step], [-step * 2, step]
    ];
    for (var r = 1; r <= 4; r++) {
      for (var d = 0; d < dirs.length; d++) {
        arr.push({ x: dirs[d][0] * r, y: dirs[d][1] * r });
      }
    }
    return arr;
  }

  function overlaps(box, placed) {
    for (var i = 0; i < placed.length; i++) {
      var p = placed[i];
      if (!p) continue;
      if (box.x < p.x + p.w && box.x + box.w > p.x &&
          box.y < p.y + p.h && box.y + box.h > p.y) {
        return true;
      }
    }
    return false;
  }

  function countOverlap(box, placed) {
    var n = 0;
    for (var i = 0; i < placed.length; i++) {
      var p = placed[i];
      if (!p) continue;
      if (box.x < p.x + p.w && box.x + box.w > p.x &&
          box.y < p.y + p.h && box.y + box.h > p.y) {
        n++;
      }
    }
    return n;
  }
})();
