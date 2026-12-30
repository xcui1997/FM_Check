'use strict';
// Both plot canvases use the same samples. Readings are nearest measured
// samples within a continuous segment, never interpolated or extrapolated.
window.CourseFigures = function ({ $, t, data, lang, stop, fail }) {

  const scene = $('sceneCanvas'), plot = $('plotCanvas'), zoom = $('zoomCanvas');
  const dialog = $('zoomDialog');
  const cursor = new Map(), bounds = new Map();
  function paintPlot(canvas) {
    const readout = canvas === zoom ? $('zoomReadout') : $('plotReadout');
    const b = drawCoursePlot(canvas, data().chart, lang(), cursor.get(canvas));
    bounds.set(canvas,b);
    const hint = t('轻触或用 ← → 读取最近采样点','Touch or use ← → for nearest samples');
    const text = b.samples.length ? b.samples.join('   ·   ') : hint;
    if (readout.textContent !== text) readout.textContent = text;
  }
  function draw() {
    if (!data()) return;
    drawScene(scene,data().paint);
    paintPlot(plot);
    if (!dialog.open) return;
    if (zoom.dataset.kind === 'plot') paintPlot(zoom);
    else drawScene(zoom,data().paint);
  }
  function clear() {
    if (dialog.open) dialog.close();
    for (const c of [scene, plot, zoom]) c.width = c.width;
    bounds.clear();
    cursor.clear();
    $('plotReadout').textContent = $('zoomReadout').textContent = '';
  }
  function inspect(canvas, pos) {
    if (!data() || !bounds.has(canvas)) return;
    cursor.set(canvas, pos == null ? null : Math.max(0, Math.min(1, pos)));
    try { paintPlot(canvas); } catch (err) { fail(err); }
  }
  for (const c of [plot,zoom]) {
    function point(e) {
      (c === zoom ? $('zoomReadout') : $('plotReadout')).setAttribute('aria-live','off');
      const b = bounds.get(c);
      if (!b || (e.pointerType !== 'mouse' && !c.hasPointerCapture(e.pointerId))) return;
      const x = e.clientX - c.getBoundingClientRect().left - c.clientLeft;
      inspect(c, x < b.left || x > b.right ? null : (x-b.left)/(b.right-b.left));
    }
    c.onpointerdown = e => {
      if (!bounds.has(c)) return;
      c.setPointerCapture(e.pointerId);
      point(e);
    };
    c.onpointermove = point;
    c.onpointerleave = e => { if (e.pointerType === 'mouse') inspect(c,null); };
    c.onkeydown = e => {
      const b = bounds.get(c);
      if (!b || !['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
      e.preventDefault();
      const x = cursor.get(c);
      const xs = b.positions;
      let target;
      if (e.key === 'Home' || x == null && e.key === 'ArrowRight') target = xs[0];
      else if (e.key === 'End' || x == null && e.key === 'ArrowLeft') target = xs.at(-1);
      else if (e.key === 'ArrowRight') target = xs.find(v => v > x+1e-9) ?? xs.at(-1);
      else target = xs.findLast(v => v < x-1e-9) ?? xs[0];
      const out = c === zoom ? $('zoomReadout') : $('plotReadout');
      out.setAttribute('aria-live','polite');
      inspect(c,target);
      if (c === zoom) $('zoomScroll').scrollLeft = b.left + target*(b.right-b.left) - $('zoomScroll').clientWidth/2;
    };
  }
  function redraw() {
    try { draw(); } catch (error) { fail(error); }
  }
  const tabs = [$('tabScene'), $('tabPlot')];
  for (const button of tabs) {
    button.onclick = () => {
      $('figures').dataset.view = button.dataset.view;
      tabs.forEach(b => {
        b.classList.toggle('active',b === button);
        b.setAttribute('aria-selected',String(b === button));
        b.tabIndex = b === button ? 0 : -1;
      });
      redraw();
    };
    button.onkeydown = e => {
      if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      const other = tabs.find(b => b !== button);
      other.click();
      other.focus();
    };
  }
  tabs[1].tabIndex = -1;
  document.querySelectorAll('.zoom-btn[data-kind]').forEach(b => b.onclick = () => {
    if (!data()) return;
    stop();
    const kind = zoom.dataset.kind = b.dataset.kind;
    $('zoomTitle').textContent = $(kind + 'Title').textContent;
    $('zoomReadout').hidden = kind !== 'plot';
    zoom.setAttribute('aria-label',$('zoomTitle').textContent);
    zoom.tabIndex = kind === 'plot' ? 0 : -1;
    cursor.delete(zoom);
    bounds.delete(zoom);
    dialog.showModal();
    $('zoomScroll').scrollTo(0,0);
    redraw();
  });
  $('zoomClose').onclick = () => dialog.close();
  dialog.onclick = e => {
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  };
  let queued;
  function schedule() {
    cancelAnimationFrame(queued);
    queued = requestAnimationFrame(redraw);
  }
  window.addEventListener('resize',schedule);
  window.addEventListener('beforeprint',redraw);
  window.addEventListener('afterprint',schedule);
  if (window.ResizeObserver) {
    const observer = new ResizeObserver(schedule);
    for (const c of [scene,plot,zoom]) observer.observe(c);
  }
  // Export actual untransformed plotted data, including separators for gaps.
  function csv(id,values,phase,model) {
    if (!data()) return;
    const {chart} = data();
    const escape = x => {
      let s = String(x ?? '');
      if (typeof x === 'string' && /^[\s]*[=+\-@]/.test(s)) s = "'" + s;
      return '"' + s.replaceAll('"','""') + '"';
    };
    const rows = [[t('节号','Section'), t('曲线','Series'), chart.x, chart.y, t('归一化相位','Phase'),
      ...model.controls.map(c => c.label + (c.unit ? ' (' + c.unit + ')' : ''))]];
    const meta = [model.animate ? phase : '', ...model.controls.map(c => values[c.id])];
    chart.series.forEach((s,i) => {
      for (const p of s.points || []) rows.push(['§' + id,s.name || i+1, p?.[0],p?.[1],...meta]);
    });
    const blob = new Blob(['\ufeff',rows.map(r => r.map(escape).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'seismology-' + id + '-' + lang() + '.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href),30000);
  }
  return {draw,clear,csv};
};
