// One controller per chapter. All diagrams, readouts and exported samples share a single result.
window.__REG = Object.create(null);
window.register = (id, factory) => { window.__REG[id] = factory; };

window.addEventListener('DOMContentLoaded', () => {
  'use strict';
  const $ = id => document.getElementById(id);
  const get = key => { try { return localStorage.getItem('shearer-' + key); } catch { return null; } };
  function set(key, value) {
    try { localStorage.setItem('shearer-' + key, value); } catch { /* Optional in file mode. */ }
  }
  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  const urlLang = () => new URL(location.href).searchParams.get('lang');
  let lang = urlLang() === 'zh' ? 'zh' : 'en';
  const t = (zh, en) => lang === 'zh' ? zh : en;
  const chapter = COURSE.find(c => c.id === document.body.dataset.chapter);
  const file = c => 'ch' + (/^\d/.test(c.id) ? c.id.padStart(2, '0') : c.id);
  const catalog = () => '../course.html?lang=' + lang + '#';
  const all = COURSE.flatMap(c => c.sections.map(s => ({ ...s, chapter: c })));
  const route = s => (s.chapter === chapter ? '' : file(s.chapter) + '.html?lang=' + lang) + '#' + s.id;
  const controls = new Map();
  let lesson, sec, model, result, choice, frame, lastTick, phase, activePreset;
  const view = window.CourseFigures({ t, $ , data: () => result, lang: () => lang, stop, fail });
  const rangeFill = input => input.style.setProperty('--progress',
    (100 * (input.valueAsNumber - Number(input.min)) / (input.max - input.min)) + '%');
  const values = () => Object.fromEntries(Array.from(controls, ([id, c]) => [id, c.input.valueAsNumber]));
  function remember() {
    if (model) set('params-' + sec.id, JSON.stringify({ values: values(), phase }));
  }
  function navigate() {
    const home = catalog() + file(chapter);
    for (const id of ['navCatalog','brandLink','catalogLink']) $(id).href = home;
    $('navLabs').href = catalog() + 'labs';
    $('chapterSelect').title = chapter[lang];
    $('chapterSelect').replaceChildren(...COURSE.map(c => {
      const name = isNaN(c.id) ? t('附录 ', 'Appendix ') + c.id : t('第 ' + c.id + ' 章', 'Chapter ' + c.id);
      return new Option(name + ' · ' + c[lang], file(c), false, chapter === c);
    }));
    const nav = $('sectionNav');
    nav.replaceChildren(...chapter.sections.map(s => {
      const a = el('a','section-link',s.id);
      a.append(el('span','section-suffix','  ' + s[lang]));
      a.title = a.textContent;
      a.setAttribute('aria-label',a.textContent);
      a.href = '#' + s.id;
      if (s.id === sec.id) {
        a.setAttribute('aria-current','page');
        a.classList.add('is-active');
      }
      return a;
    }));
    const current = nav.querySelector('[aria-current]');
    nav.classList.toggle('many-sections',chapter.sections.length > 3);
    nav.scrollLeft += current.getBoundingClientRect().left - nav.getBoundingClientRect().left
      - (nav.clientWidth - current.offsetWidth) / 2;
    const index = all.findIndex(s => s.id === sec.id);
    for (const [id, target] of [['prevLink', all[index-1]], ['nextLink', all[index+1]]]) {
      const a = $(id);
      a.href = target ? route(target) : home;
      a.textContent = target ? target.id + ' · ' + target[lang] : t('全书目录','Full contents');
      a.setAttribute('aria-label', a.getAttribute('aria-label') + ' ' + a.textContent);
    }
    $('ch9Labs').hidden = chapter.id !== '9';
    if (chapter.id === '9') {
      const labs = [
        ['index','三维震源机制与赤平投影','3D focal mechanisms and stereographic projection'],
        ['section_9_1_green_s_functions_the_moment_tensor_interactive_lab','格林函数与矩张量',"Green’s functions and the moment tensor"],
        ['chapter_9_source_theory_interactive_lab','震源理论','Source theory'],
        ['section_9_4_9_7_magnitude_saturation_source_spectra_lab','震级饱和与震源谱','Magnitude saturation and source spectra'],
        ['finite_fault_inversion_lab','有限断层反演','Finite-fault inversion']
      ];
      $('ch9LabsList').replaceChildren(...labs.map(([path,zh,en]) => {
        const li = el('li'), a = el('a','lab-link',t(zh,en));
        a.href = '../' + path + '.html?lang=' + lang;
        li.append(a);
        return li;
      }));
    }
  }
  function labels() {
    document.documentElement.lang = t('zh-CN','en');
    document.querySelectorAll('[data-zh][data-en]').forEach(e => { e.textContent = e.dataset[lang]; });
    document.querySelectorAll('[data-aria-zh]').forEach(e => e.setAttribute('aria-label',e.getAttribute('data-aria-' + lang)));
    for (const id of ['langEn','langZh']) $(id).setAttribute('aria-pressed',String($(id).dataset.lang === lang));
    document.title = sec.id + ' ' + sec[lang] + ' · ' + chapter[lang];
    $('sectionMeta').replaceChildren(el('strong','',sec.id),el('span','',sec[lang]),
      el('small','', t('教材第 ' + sec.page + ' 页','Textbook p. ' + sec.page)));
    navigate();
  }
  function selectPreset(index) {
    activePreset = index;
    Array.from($('presetsGroup').children).forEach((b,i) => {
      b.classList.toggle('is-active',index === i);
      b.setAttribute('aria-pressed',String(index === i));
    });
  }
  function update(c) {
    const {input, out, def} = c;
    out.textContent = input.value + (def.unit ? ' ' + def.unit : '');
    input.setAttribute('aria-valuetext',out.textContent);
    rangeFill(input);
  }
  function apply(seed = {}, pos = .25, index = -1) {
    stop();
    phase = Number.isFinite(pos) ? Math.max(0,Math.min(1,pos)) : .25;
    for (const [id,c] of controls) {
      c.input.value = Number.isFinite(seed[id]) ? seed[id] : c.def.value;
      update(c);
    }
    selectPreset(index);
    compute();
    remember();
  }
  function build() {
    $('presetsGroup').replaceChildren(...model.presets.map((p,i) => {
      const b = el('button','preset',p.label);
      b.onclick = () => apply(p.values,.25,i);
      return b;
    }));
    $('controlsRow').replaceChildren(...model.controls.map(def => {
      const box = el('div','control'), head = el('div','control-head'), line = el('div','control-input');
      const label = el('label','control-label',def.label), out = el('span','control-readout');
      const input = el('input','control-range');
      input.type = 'range';
      input.id = label.htmlFor = 'ctl-' + def.id;
      input.min = def.min;
      input.max = def.max;
      input.step = def.step || 'any';
      const c = {input,out,def};
      controls.set(def.id,c);
      input.oninput = () => { selectPreset(-1); update(c); compute(); remember(); };
      head.append(label,out);
      line.append(input);
      box.append(head,line);
      return box;
    }));
    $('playbackWrap').hidden = !model.animate;
  }
  function playState() {
    const label = frame ? t('暂停','Pause') : phase >= 1 ? t('重播','Replay') : t('播放','Play');
    $('playBtn').textContent = label;
    $('playBtn').setAttribute('aria-label',label);
    $('playBtn').setAttribute('aria-pressed',String(!!frame));
    $('insightLine').setAttribute('aria-live', frame ? 'off' : 'polite');
  }
  function stop() {
    if (frame) { cancelAnimationFrame(frame); remember(); }
    frame = 0;
    playState();
  }
  function tick(now) {
    if (!frame) return;
    if (document.hidden) return stop();
    if (now-lastTick >= 1000/30) {
      phase = Math.min(1,phase + Math.min(160,now-lastTick)*.00025);
      lastTick = now;
      compute();
      if (phase >= 1) stop();
    }
    if (frame) frame = requestAnimationFrame(tick);
  }
  function fail(error) {
    stop();
    result = null;
    view.clear();
    $('metricsRow').replaceChildren();
    $('insightLine').textContent = '';
    $('csvBtn').disabled = true;
    $('labError').textContent = model
      ? t('计算或绘图失败，已清空本次结果。请重置参数。','Calculation or drawing failed. Results cleared. Reset the parameters.')
      : t('此节未能载入，请检查课程文件是否解压完整。','Section unavailable. Check that all course files were extracted.');
    $('labError').hidden = false;
    console.error(sec.id,error);
  }
  const samplePhase = () => Math.min(phase,1-1e-9);
  function compute() {
    if (!model) return;
    $('scrub').value = Math.round(phase * 1000);
    rangeFill($('scrub'));
    if (!frame) playState();
    try {
      // Most modules wrap t modulo one. Show the left limit at the end of
      // the observation window instead of jumping to an unrelated first frame.
      const next = model.compute(values(),samplePhase());
      if (!next?.chart?.series || typeof next.paint !== 'function' || !Array.isArray(next.metrics)
          || /\b(?:NaN|Infinity|undefined)\b/.test(JSON.stringify([next.metrics,next.insight])))
        throw new Error('Missing or invalid result');
      result = next;
      view.draw();
      const row = $('metricsRow');
      if (row.childElementCount !== next.metrics.length) row.replaceChildren(...next.metrics.map(() => {
        const m = el('div','metric');
        m.append(el('span','metric-label'),el('span','metric-value'));
        return m;
      }));
      next.metrics.forEach(([label,value,unit],i) => {
        const box = row.children[i];
        if (box.firstChild.textContent !== label) box.firstChild.textContent = label;
        if (box.lastChild.textContent !== String(value) + (unit || ''))
          box.lastChild.replaceChildren(String(value),el('span','metric-unit',unit || ''));
      });
      if ($('insightLine').textContent !== next.insight) $('insightLine').textContent = next.insight || '';
      $('labError').hidden = true;
      $('csvBtn').disabled = false;
    } catch (error) { fail(error); }
  }
  function quiz() {
    const q = model.quiz;
    $('quizQuestion').textContent = q.q;
    const answered = choice !== null;
    $('quizOptions').replaceChildren(...q.options.map((text,i) => {
      const b = el('button','option',text);
      b.type = 'button';
      b.setAttribute('role','radio');
      b.setAttribute('aria-checked',String(choice === i));
      b.tabIndex = i === (choice ?? 0) ? 0 : -1;
      if (answered) {
        b.setAttribute('aria-disabled','true');
        b.classList.toggle('is-correct',i === q.correct);
        b.classList.toggle('is-wrong',i === choice && choice !== q.correct);
      } else {
        b.onclick = () => {
          choice = i;
          if (choice === q.correct) { set('passed-' + sec.id,'1'); set('done-' + sec.id,'1'); }
          quiz();
          $('quizOptions').children[i].focus({preventScroll:true});
        };
      }
      b.onkeydown = e => {
        const d = {ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
        if (!d) return;
        e.preventDefault();
        const list = $('quizOptions').children;
        list[(i+d+list.length)%list.length].focus();
      };
      return b;
    }));
    const feedback = $('quizFeedback');
    feedback.hidden = $('quizRetry').hidden = !answered;
    feedback.textContent = answered ? (choice === q.correct ? t('回答正确。','Correct. ') :
      t('本次未答对。正确答案为「','Incorrect. The answer is “') + q.options[q.correct] + t('」。','”. ')) + q.why : '';
    $('quizDone').textContent = t('本节自检已有答对记录。','You have passed this self-check.');
    $('quizDone').hidden = choice !== q.correct && get('passed-' + sec.id) !== '1';
  }
  function render(keep = false) {
    stop();
    const position = keep && lesson ? lesson.position : 0;
    const auto = !keep || !lesson || lesson.running;
    lesson?.destroy();
    lesson = null;
    $('firstLook').hidden = true;
    const previous = keep && model ? {values:values(),phase} : null;
    if (!keep) choice = null;
    controls.clear();
    result = model = null;
    view.clear();
    const id = location.hash.slice(1).replace(/^section[-_]?/i,'');
    sec = chapter.sections.find(s => s.id === id) || chapter.sections[0];
    labels();
    $('bookLink').textContent = t('下载图解讲义 ↗','Picture book ↗');
    $('bookLink').href = 'book-'+lang+'.pdf#page='+(all.findIndex(s=>s.id===sec.id)+3);
    const areas = ['expActions','figureTabs','figures','expArea','theoryArea','stepsArea','quizArea'];
    try {
      model = window.__REG[sec.id](t);
      for (const key of areas) $(key).hidden = false;
      const fields = {sectionQuestion:'question',sectionIntro:'intro',sceneTitle:'scene',plotTitle:'plot',
        formulaBox:'formula',derivationText:'derivation',limitsText:'limits'};
      for (const [key,k] of Object.entries(fields)) $(key).textContent = model[k] || '';
      $('stepsList').replaceChildren(...model.steps.map(text => el('li','',text)));
      $('notesArea').hidden = !model.notes?.length;
      $('notesList').replaceChildren(...(model.notes || []).map((text,i) => {
        const box = el('article','subnote'), sub = sec.sub[i];
        box.append(el('h3','subnote-title',sub ? sub.id + ' ' + sub[lang] : t('读图提示','Reading the figure')));
        box.append(el('p','subnote-body',text));
        return box;
      }));
      build();
      quiz();
      let saved;
      try { saved = JSON.parse(get('params-' + sec.id)); } catch { /* Restore defaults. */ }
      const seed = previous || saved;
      apply(seed?.values || {}, seed?.phase, keep ? activePreset : -1);
      set('last',sec.id);
    } catch (error) {
      model = null;
      for (const key of areas.concat('notesArea')) $(key).hidden = true;
      $('sectionQuestion').textContent = sec[lang];
      $('sectionIntro').textContent = '';
      fail(error);
    }
    if (model && window.FirstLook) {
      lesson=FirstLook.mount($('firstLook'), {
        id:sec.id, model, L:t, position, auto,
        extra:window.springDemo?.(t),
        transfer:v=>{
          apply(v,v.$t);
          const anchor=$('sectionQuestion');
          anchor.style.scrollMarginTop='130px';
          anchor.setAttribute('tabindex','-1');
          anchor.focus({preventScroll:true});
          anchor.scrollIntoView({block:'start'});
        }
      });
    }
  }
  $('quizRetry').onclick = () => { choice = null; quiz(); $('quizOptions').firstChild.focus({preventScroll:true}); };
  $('resetBtn').onclick = () => apply();
  $('scrub').oninput = () => { stop(); phase = $('scrub').valueAsNumber/1000; compute(); remember(); };
  $('playBtn').onclick = () => {
    if (frame) return stop();
    if (phase >= 1) phase = 0;
    lastTick = performance.now();
    frame = requestAnimationFrame(tick);
    playState();
  };
  $('csvBtn').onclick = () => { stop(); view.csv(sec.id, values(), samplePhase(), model); };
  $('chapterSelect').onchange = e => { location.href = e.target.value + '.html?lang=' + lang; };
  for (const id of ['langEn','langZh']) $(id).onclick = e => {
    lang = e.currentTarget.dataset.lang;
    const url = new URL(location.href);
    url.searchParams.set('lang',lang);
    try { history.replaceState(history.state,'',url.href); } catch { /* Isolated file URL. */ }
    render(true);
  };
  window.addEventListener('hashchange', () => {
    lang = urlLang() === 'zh' ? 'zh' : 'en';
    render();
    window.scrollTo(0,0);
  });
  window.addEventListener('pagehide', () => { stop(); remember(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  render();
});
