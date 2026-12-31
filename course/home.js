(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const course = window.COURSE;
  const params = new URLSearchParams(location.search);
  const saved = k => { try { return localStorage.getItem('shearer-' + k); } catch { return null; } };
  let lang = params.get('lang') === 'zh' ? 'zh' : 'en';
  const T = (zh, en) => lang === 'zh' ? zh : en;
  const chapterId = ch => 'ch' + (isNaN(ch.id) ? String(ch.id).toUpperCase() : String(ch.id).padStart(2, '0'));
  const link = (ch, sec) => 'course/' + chapterId(ch) + '.html?lang=' + lang + '#' + sec.id;
  const pageLabel = num => T('第 ' + num + ' 页', 'p. ' + num);
  const chapters = (course || []).filter(ch => !isNaN(ch.id)).length;
  const allSections = (course || []).flatMap(ch => (ch.sections || []).map(sec => Object.assign({}, sec, {chapter: ch, sub: sec.sub || []})));
  const opened = new Set();
  const done = new Set();
  const doneKey = sec => 'shearer-done-' + sec.id;
  function node(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seconds=reduceMotion?80:0, running=!reduceMotion, lastTime, raf=0, inView=false;
  const trace=node('div','trace-window');
  const cursor=node('i');
  cursor.id='traceClock';
  $('seismogram').before(trace);trace.append($('seismogram'),cursor);
  function race(){
    const d=+$('distance').value, p=d/6, s=d/3.5;
    const track=$('raceP').parentElement;
    track.style.setProperty('--track','calc('+100*d/240+'% - '+80*d/240+'px)');
    for(const [id,time] of [['raceP',p],['raceS',s]])$(id).style.setProperty('--run',Math.min(1,seconds/time)*100+'%');
    const label=running?T('Ⅱ 暂停','Ⅱ Pause'):seconds>=80?T('↻ 再比一次','↻ Race again'):T('▶ 播放','▶ Play');
    if($('racePlay').textContent!==label)$('racePlay').textContent=label;
    const status=seconds<p?T('一起出发，蓝色跑得快！','Blue pulls ahead!'):seconds<s?T('P 波先到，S 波还在路上。','P is here. S is on the way.'):T('S 波也到了，相差 ','S arrives ')+(s-p).toFixed(1)+T(' 秒。',' s later.');
    if($('raceStatus').textContent!==status)$('raceStatus').textContent=status;
    cursor.style.left=(9+(trace.clientWidth-32)*seconds/80)+'px';
  }
  function clock(time) {
    raf=0;
    if(!running||!inView||document.hidden)return;
    seconds=Math.min(80,seconds+Math.min(100,time-lastTime)*.006);
    lastTime=time;
    if(seconds>=80)running=false;
    race();
    if(running)raf=requestAnimationFrame(clock);
  }
  function wake(){
    race();lastTime=performance.now();
    if(!raf && running)raf=requestAnimationFrame(clock);
  }
  $('racePlay').onclick=()=>{
    if(seconds>=80)seconds=0;
    running=!running;wake();
  };
  $('distance').addEventListener('input',()=>{seconds=reduceMotion?80:0;running=!reduceMotion;wake();});
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;wake();}).observe($('raceP'));
  document.addEventListener('visibilitychange',wake);
  window.addEventListener('resize',race);

  // An illustrative single-component trace, with physical arrival times in a homogeneous medium.
  function seismogram() {
    const canvas = $('seismogram');
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const ctx = canvas.getContext('2d');
    const ratio = Math.max(1, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const distance = Number($('distance').value);
    const p = distance / 6, s = distance / 3.5;
    $('distanceValue').value = distance + ' km';
    const gap = (s - p).toFixed(1);
    $('timeGap').value = 'S − P = ' + gap + ' s';
    $('timeGap').setAttribute('aria-label', T('S − P 时间差 ' + gap + ' 秒', 'S − P time gap ' + gap + ' s'));
    canvas.setAttribute('aria-label', T('P 波和 S 波到时', 'P and S arrival times') +
      ' ' + p.toFixed(1) + ' s, ' + s.toFixed(1) + ' s');
    const left = 9, width = w - 32, top = 31, bottom = h - 27;
    const mid = (top + bottom) / 2, x = t => left + width * t / 80;
    const mono = '12px "SFMono-Regular",Consolas,"Liberation Mono",monospace';
    function line(x1, y1, x2, y2, color) {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
      ctx.strokeStyle = color; ctx.stroke();
    }
    ctx.font = mono;
    ctx.lineWidth = 1;
    for (let t = 0; t <= 80; t += 5) {
      line(x(t), top, x(t), bottom, t % 10 === 0 ? '#dce5f3' : '#edf2fa');
      if (t % (w >= 444 ? 10 : 20) === 0) {
        ctx.textAlign = 'center';
        ctx.fillStyle = '#506782';
        ctx.fillText(t + (t === 80 ? ' s' : ''), x(t), h - 7);
      }
    }
    for (let i = 0; i <= 4; i++) line(left, top + (bottom - top) * i / 4, x(80), top + (bottom - top) * i / 4, i === 2 ? '#cad6e6' : '#e9eff6');
    ctx.fillStyle = '#2563eb0b';
    ctx.fillRect(x(p), top, x(s) - x(p), bottom - top);
    const tau = 2 * Math.PI;
    // Causal, decaying wave packets. The amplitude is normalized for display.
    function pulse(t, f, duration) {
      if (t <= 0) return 0;
      const q = tau * t * f;
      return (1 - Math.exp(-5 * t)) * Math.exp(-t / duration) *
        (.55 * Math.sin(q) + .36 * Math.sin(1.54 * q) + .28 * Math.sin(.77 * q) + .2 * Math.sin(2.6 * q));
    }
    ctx.lineJoin = 'round';
    ctx.lineWidth = 1.45;
    ctx.strokeStyle = '#174988';
    ctx.beginPath();
    for (let i = 0; i <= 2200; i++) {
      const t = 80 * i / 2200;
      const y = .6 * pulse(t - p, 1.28, 6) + pulse(t - s, .73, 10)
        + .012 * (Math.sin(9.2*t) + Math.cos(5.5*t) + .6*Math.sin(17*t));
      ctx.lineTo(x(t), mid - y * (bottom - top) * .4);
    }
    ctx.stroke();
    ctx.font = 'bold ' + (w < 390 ? '11px' : '12px') + mono.slice(4);
    ctx.lineWidth = 1.2;
    line(x(p), 18, x(s), 18, '#90a8c8');
    for (const [tag, t, color, direction] of [['P',p,'#1d4ed8',-1],['S',s,'#b44319',1]]) {
      line(x(t), 13, x(t), bottom, color);
      ctx.fillStyle = color;
      ctx.textAlign = direction < 0 ? 'right' : 'left';
      const title = tag + ' ' + t.toFixed(1) + ' s';
      const tw = ctx.measureText(title).width;
      const offset = direction < 0 ? Math.max(left + tw, x(t)-5) : Math.min(w - 4 - tw, x(t)+5);
      ctx.fillText(title, offset, 12);
      ctx.beginPath(); ctx.arc(x(t), mid, 3.5, 0, tau); ctx.fill();
    }
  }

  const labs = [
    ['index', '三维震源机制', '3D focal mechanisms', '旋转断层面，对照两种投影。', 'Rotate a fault and compare its projections.',
      '<circle cx="24" cy="24" r="19"/><path fill="currentColor" stroke="none" d="M24 5a19 19 0 0 1 19 19H24zm0 38A19 19 0 0 1 5 24h19z" transform="rotate(-24 24 24)"/>'],
    ['section_9_1_green_s_functions_the_moment_tensor_interactive_lab', '格林函数与地震矩张量', 'Green’s functions and the moment tensor', '叠加六个独立分量的响应。', 'Combine responses from six components.',
      '<path d="M11 6H6v36h5M37 6h5v36h-5M14 13h5m4 0h5m4 0h3M14 24h5m4 0h5m4 0h3M14 35h5m4 0h5m4 0h3M16.5 10.5v5m9-5v5m-9 6v5m17 6v5"/>'],
    ['chapter_9_source_theory_interactive_lab', '震源理论', 'Source theory', '比较单侧破裂与双侧破裂。', 'Compare unilateral and bilateral rupture.',
      '<path d="M3 24h42M13 10a14 14 0 0 1 0 28M19 6a18 18 0 0 1 0 36M27 4a20 20 0 0 1 0 40M13 16a8 8 0 0 0 0 16"/><circle cx="13" cy="24" r="3" fill="currentColor"/>'],
    ['section_9_4_9_7_magnitude_saturation_source_spectra_lab', '震级饱和与震源谱', 'Magnitude saturation and source spectra', '改变应力降，观察拐角频率。', 'Vary stress drop and track the corner frequency.',
      '<path d="M6 5v36h37M10 10h9q3 0 6 4l16 22M10 22h18q4 0 7 4l7 9"/><path stroke-dasharray="2 4" d="M22 8v33M32 8v33"/>'],
    ['finite_fault_inversion_lab', '有限断层反演', 'Finite-fault inversion', '从三格滑移到真实地震案例。', 'Go from three slip patches to a case study.',
      '<path d="M3 35 14 9h30L33 35zM9 22h30M24 9 13 35M34 9 23 35"/><path fill="currentColor" d="m19 22 5-13h10l-5 13z"/><path fill="currentColor" opacity=".35" d="m13 35 6-13h10l-6 13z"/>']
  ];
  function renderLabs() {
    $('labLinks').replaceChildren(...labs.map(([path,zh,en,descZh,descEn,drawing]) => {
      const entry = node('a','special');
      entry.href = path + '.html?lang=' + lang;
      entry.innerHTML = '<svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">' + drawing + '</svg>';
      const label = node('div');
      label.append(node('strong','',T(zh,en)),node('span','',T(descZh,descEn)));
      entry.append(label);
      return entry;
    }));
  }

  // Keep navigation local. A file:// browser can isolate storage for each HTML file.
  const normalize = s => s.normalize('NFKC').toLowerCase().replace(/[\s’'‘–—-]/g,'').replace(/卷积/g,'褶积');
  const chapterQuery = /^(?:\d+|[a-e])(?:\.\d+)*\.?$/;
  function matches(item, q) {
    const nq = normalize(q);
    if (chapterQuery.test(nq)) return (String(item.id).toLowerCase() + '.').startsWith(nq.endsWith('.') ? nq : nq + '.');
    return [item.en,item.zh].some(s => normalize(s).includes(nq));
  }
  function readProgress() {
    try {
      for (const section of allSections) {
        const key = doneKey(section);
        if (localStorage.getItem(key) === '1') done.add(section.id);
        else done.delete(section.id);
      }
    } catch { /* Storage is optional. */ }
  }
  const tPassed = n => T('自检答对 ', 'Self-checks passed ') + n + ' / ' + allSections.length;
  function showProgress() {
    $('completed').textContent = T('学习进度 ', 'Checklist ') + done.size + ' / ' + allSections.length;
    $('progress').value = done.size;
    $('progress').max = allSections.length;
    const passed = allSections.filter(s => saved('passed-' + s.id) === '1');
    $('passedCount').textContent = tPassed(passed.length);
    const recent = allSections.find(s => s.id === saved('last'));
    $('resume').hidden = !recent;
    if (recent) {
      $('resume').href = link(recent.chapter,recent);
      $('resume').textContent = T('继续学习 ','Resume ') + recent.id + ' · ' + recent[lang] + ' →';
    }
  }
  function sectionLine(ch, sec, q) {
    const li = node('li');
    const check = node('input');
    check.type = 'checkbox';
    check.checked = done.has(sec.id);
    check.setAttribute('aria-label', T('标记完成 ', 'Mark complete ') + sec.id + ' ' + sec[lang]);
    check.addEventListener('change', () => {
      const key = doneKey(sec);
      a.classList.toggle('done',check.checked);
      if (check.checked) done.add(sec.id);
      else done.delete(sec.id);
      try {
        if (check.checked) localStorage.setItem(key,'1');
        else localStorage.removeItem(key);
      } catch { $('storageNote').textContent = T('进度仅保留到本次关页。','Progress only lasts until you close the page.'); }
      showProgress();
    });
    const a = node('a');
    a.href = link(ch, sec);
    a.className = done.has(sec.id) ? 'done' : '';
    const label = node('span','label',sec[lang]);
    if (sec.sub && sec.sub.length) {
      const sub = node('small');
      for (const s of sec.sub) sub.append(node(q && matches(s,q) ? 'mark' : 'span','',s.id + ' ' + s[lang]));
      label.append(sub);
    }
    a.append(node('span','id',sec.id),label,node('span','page',pageLabel(sec.page)));
    if (saved('passed-' + sec.id) === '1') label.append(node('small','pass',T('✓ 自检通过','✓ Passed')));
    li.append(check,a);
    return li;
  }
  function toggle(section, open) {
    const list = section.querySelector('.list');
    if (!list) return;
    list.hidden = !open;
    section.querySelector('.fold').setAttribute('aria-expanded', String(open));
    if (!$('query').value.trim()) {
      if (open) opened.add(section.id);
      else opened.delete(section.id);
    }
  }
  function expansionLabel() {
    const lists = [...$('directory').querySelectorAll('.list')];
    const allOpen = lists.length > 0 && lists.every(list => !list.hidden);
    $('expand').textContent = allOpen ? T('全部收起','Collapse all') : T('全部展开','Expand all');
    $('expand').setAttribute('aria-expanded', String(allOpen));
  }
  function renderDirectory() {
    const out = $('directory');
    out.replaceChildren();
    const q = normalize($('query').value.replace(/^§\s*/, ''));
    let count = 0, appendix = false;
    for (const ch of course) {
      const match = matches(ch,q);
      const sections = match ? ch.sections : ch.sections.filter(sec =>
        matches(sec,q) || (sec.sub || []).some(sub => matches(sub,q)));
      if (!sections.length) continue;
      if (isNaN(ch.id) && !appendix) {
        appendix = true;
        out.append(node('h2','divider',T('附录','Appendices')));
      }
      const entry = node('section','chapter');
      entry.id = chapterId(ch);
      const bar = node('div','chapter-head');
      const title = node('h3');
      const titleLink = node('a','title');
      titleLink.href = link(ch,sections[0]);
      const num = isNaN(ch.id) ? ch.id.toUpperCase() : entry.id.slice(2);
      titleLink.append(node('span','number',num),node('span','',ch[lang]));
      const arrow = node('span','arrow','→');
      arrow.setAttribute('aria-hidden','true');
      titleLink.append(arrow);
      title.append(titleLink);
      const button = node('button','fold',T(sections.length+' 节',sections.length+(sections.length === 1 ? ' section' : ' sections')));
      button.type = 'button';
      button.setAttribute('aria-label', ch[lang] + T('小节目录',' sections'));
      button.insertAdjacentHTML('beforeend','<svg aria-hidden="true" width="15" height="15" viewBox="0 0 16 16"><path d="m3 6 5 5 5-5" stroke="currentColor" stroke-width="1.8" fill="none"/></svg>');
      const list = node('ul','list');
      list.id = entry.id + '-sections';
      button.setAttribute('aria-controls',list.id);
      button.addEventListener('click', () => { toggle(entry, list.hidden); expansionLabel(); });
      for (const sec of sections) list.append(sectionLine(ch,sec,q));
      bar.append(title,node('span','page',pageLabel(ch.page)),button);
      entry.append(bar,list);
      toggle(entry, !!q || opened.has(entry.id));
      out.append(entry);
      count += sections.length;
    }
    $('expand').hidden = count === 0;
    expansionLabel();
    const n = course.length - chapters;
    $('tally').textContent = q ? T(count+' 个匹配小节',count+(count === 1 ? ' matching section' : ' matching sections'))
      : T(chapters+' 章 · '+n+' 个附录 · '+count+' 节',chapters+' chapters · '+n+' appendices · '+count+' sections');
    if (!count) {
      const empty = node('div','empty',T('没有匹配项。试试“地震”或“9.4”。','No matches. Try “fault” or “9.4”.'));
      const clear = node('button','clear',T('清空搜索','Clear search'));
      clear.addEventListener('click', () => {
        $('query').value = '';
        renderDirectory();
      });
      empty.append(node('br'), clear);
      out.append(empty);
    }
  }
  function render() {
    document.documentElement.lang = T('zh-CN','en');
    document.title = T('地震学导论 · 交互实验室','Introduction to Seismology · Interactive labs');
    for (const el of document.querySelectorAll('[data-en]')) {
      el.textContent = el.dataset[lang];
    }
    for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', String(lang === b.dataset.lang));
    $('tryForce').href='course/ch02.html?lang='+lang+'#2.1';
    $('book').href='course/book-'+lang+'.pdf';
    race();
    $('reviewLink').href = 'course/review.html?lang=' + lang;
    $('progress').setAttribute('aria-label',T('学习进度','Learning progress'));
    $('query').placeholder = T('搜索中英文标题、节号','Search titles or section numbers');
    $('query').setAttribute('aria-label',$('query').placeholder);
    $('timeGap').setAttribute('aria-label', lang === 'en' ? 'S − P time gap' : 'S − P 时间差');
    if (course && course.length && course[0].sections && course[0].sections.length) {
      $('start').href = link(course[0],course[0].sections[0]);
    }
    $('storageNote').textContent = location.protocol === 'file:'
      ? T('直接打开本地文件时，浏览器可能不共享各页的自检记录。可在目录手动勾选。', 'Local files may not share self-checks. You can tick off sections here.')
      : T('勾选记录保存在本浏览器中。', 'Your checklist is saved in this browser.');
    renderDirectory();
    renderLabs();
    showProgress();
    seismogram();
  }
  function locate() {
    const id = location.hash.slice(1);
    if (!/^ch(?:\d{2}|[A-Za-z])$/.test(id)) return;
    if ($('query').value) { $('query').value = ''; renderDirectory(); }
    const chapter = $(id);
    if (chapter) {
      toggle(chapter, true);
      expansionLabel();
      chapter.scrollIntoView();
    }
  }
  $('distance').addEventListener('input',seismogram);
  $('distance').addEventListener('change',seismogram);
  $('query').addEventListener('input', () => {
    renderDirectory();
  });
  $('expand').addEventListener('click', () => {
    const open = !!$('directory').querySelector('.list[hidden]');
    for (const chapter of document.querySelectorAll('.chapter')) toggle(chapter,open);
    expansionLabel();
  });
  let beforePrint;
  window.addEventListener('beforeprint', () => {
    if (beforePrint) return;
    beforePrint = { query:$('query').value, expanded:[...opened] };
    $('query').value = '';
    renderDirectory();
    for (const list of $('directory').querySelectorAll('.list')) list.hidden = false;
  });
  window.addEventListener('afterprint', () => {
    if (!beforePrint) return;
    $('query').value = beforePrint.query;
    opened.clear();
    beforePrint.expanded.forEach(id => opened.add(id));
    beforePrint = null;
    renderDirectory();
  });
  $('print').addEventListener('click', () => window.print());
  for (const b of document.querySelectorAll('[data-lang]')) b.addEventListener('click', () => {
    lang = b.dataset.lang;
    const url = new URL(location.href);
    url.searchParams.set('lang',lang);
    try { history.replaceState(null,'',url); } catch {}
    render();
  });
  window.addEventListener('hashchange', () => {
    const next = new URL(location.href).searchParams.get('lang') === 'zh' ? 'zh' : 'en';
    if (next !== lang) { lang = next; render(); }
    locate();
  });
  window.addEventListener('storage', () => {readProgress(); renderDirectory(); showProgress();});
  window.addEventListener('pageshow', e => {if (e.persisted) {readProgress(); renderDirectory(); showProgress();}});
  if ('ResizeObserver' in window) new ResizeObserver(seismogram).observe($('seismogram'));
  else window.addEventListener('resize', seismogram);
  readProgress();
  render();
  locate();
})();
