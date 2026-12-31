// A lesson is independent of the lab until the learner explicitly transfers a frame.
(() => {
  'use strict';
  const scripts = {}, pictures = {};
  window.teach = (id, steps) => { scripts[id] = steps; };
  window.illustrate = (id, paint) => { pictures[id] = paint; };
  const clamp = x => Math.max(0, Math.min(1,x));
  const ease = x => x*x*(3-2*x);
  const palette = {blue:'#1765c1',teal:'#008478',gold:'#e89617',red:'#d44e38',ink:'#173955',muted:'#607991'};
  function graphics(ctx, L) {
    const g = {ctx, L, ...palette};
    ctx.lineCap = ctx.lineJoin = 'round';
    function draw(stroke, width, fill, dash) {
      if (fill) { ctx.fillStyle=fill; ctx.fill(); }
      if (stroke && width>0) {
        ctx.lineWidth=width; ctx.strokeStyle=stroke;
        if (dash) ctx.setLineDash(Array.isArray(dash)?dash:[6,7]);
        ctx.stroke();
        if (dash) ctx.setLineDash([]);
      }
    }
    g.path = (points, stroke, width=3, fill=null, dashed=false) => {
      if (!points.length) return;
      ctx.beginPath();
      for (const [x,y] of points) ctx.lineTo(x,y);
      if (fill) ctx.closePath();
      draw(stroke,width,fill,dashed);
    };
    g.line = (a,b,c,d,color,width=3,dashed=false) => g.path([[a,b],[c,d]],color,width,null,dashed);
    g.arrow = (a,b,c,d,color,width=3,dashed=false) => {
      const distance=Math.hypot(c-a,d-b);
      if (distance<.1) return;
      const n=Math.min(distance*.52,8+width*1.7), x=(c-a)*n/distance, y=(d-b)*n/distance;
      g.line(a,b,c-x*.75,d-y*.75,color,width,dashed);
      g.path([[c,d],[c-x-y*.47,d-y+x*.47],[c-x+y*.47,d-y-x*.47]],null,0,color);
    };
    g.dot = (x,y,r,fill,stroke=null) => {
      ctx.beginPath();ctx.arc(x,y,Math.max(0,r),0,Math.PI*2); draw(stroke,2,fill);
    };
    g.rect = (x,y,w,h,fill,r=0,stroke=null) => {
      ctx.beginPath();
      if (r && ctx.roundRect) ctx.roundRect(x,y,w,h,r); else ctx.rect(x,y,w,h);
      draw(stroke,2,fill);
    };
    g.text = (text,x,y,color=g.ink,size=22,align='center',maxWidth=560) => {
      ctx.fillStyle=color;
      ctx.font='600 '+size+'px system-ui, -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(String(text),x,y,maxWidth);
    };
    return g;
  }
  // The same renderer supplies each illustrated page of the printable book.
  function still(canvas,id,model,L,i,f) {
    const steps=scripts[id], ctx=canvas.getContext('2d');
    const a=steps[Math.max(i-1,0)][0], b=steps[i][0];
    const v={$t:.25};
    for (const c of model.controls) v[c.id]=c.value;
    for (const key in b) {
      const start=a[key]??v[key], raw=start+(b[key]-start)*f;
      const c=model.controls.find(x=>x.id===key);
      v[key]=c?.step && c.step===c.max-c.min ? (f<.5?start:b[key]) : raw;
    }
    ctx.save();
    try {
      ctx.setTransform(canvas.width/600,0,0,canvas.height/310,0,0);
      ctx.clearRect(0,0,600,310);
      pictures[id](graphics(ctx,L),v,i,f,i+f);
    } finally { ctx.restore(); }
    return v;
  }
  function mount(root, {id,model,L,transfer,position=0,auto=true,extra=null}) {
    const steps=scripts[id];
    root.replaceChildren();
    root.hidden=!steps || !pictures[id];
    if (root.hidden) return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const n=steps.length, duration=4.8;
    let playing=false, speed=1, now=position, goal=n, last, frame, v, active=-1, visible=false;
    const create=(tag,cls,parent,text) => {
      const node=document.createElement(tag);
      node.className='fl-'+cls;
      if (text!==undefined) node.textContent=text;
      if (tag==='button') node.type='button';
      parent.append(node);
      return node;
    };
    const heading = window.FirstQuestions?.[id];
    const head=create('div','head',root);
    create('span','badge',head,L('看动画','Watch')).prepend('▶  ');
    create('h2','title',head,heading?L(...heading):model.scene);
    const body=create('div','body',root), left=create('div','left',body), right=create('div','right',body);
    const screen=create('div','screen',left), canvas=create('canvas','canvas',screen);
    canvas.width=1200; canvas.height=620;
    canvas.setAttribute('role','img');
    const bar=create('div','bar',left);
    const play=create('button','play',bar), range=create('input','range',bar);
    range.type='range';range.min=0;range.max=1000*n;range.step=1;
    range.setAttribute('aria-label',L('拖动动画进度','Scrub through the animation'));
    const slow=create('button','slow',bar,'1×');
    slow.title=L('切换半速或原速','Toggle half speed');
    slow.setAttribute('aria-label',slow.title);
    slow.setAttribute('aria-pressed','false');
    const large=create('button','large',bar,'⤢');
    large.title=L('放大动画','Enlarge the animation');
    large.setAttribute('aria-label',large.title);
    const modal=create('dialog','theater',root);
    const card=create('div','theater-card',modal);
    modal.setAttribute('aria-label',L('动画演示','Animated lesson'));
    const restore=()=>{
      if (modal.open) modal.close();
      root.insertBefore(body,modal);
      large.textContent='⤢';
      large.title=L('放大动画','Enlarge the animation');
      large.setAttribute('aria-label',large.title);
    };
    large.onclick=()=>{
      if (modal.open) restore();
      else {
        card.append(body);
        large.title=L('缩小并返回','Return to the page');
        large.setAttribute('aria-label',large.title);
        large.textContent='×';
        modal.showModal();
      }
      large.focus({preventScroll:true});
    };
    modal.oncancel=e=>{e.preventDefault();restore();};
    modal.onclick=e=>{if(e.target===modal)restore();};
    const info=create('div','info',right), count=create('span','count',info);
    const name=create('strong','name',info), caption=create('p','caption',right);
    caption.setAttribute('aria-live','polite');
    const list=create('div','list',right);
    const buttons=steps.map((s,i)=>{
      const button=create('button','step',list);
      create('span','num',button,i+1);
      create('span','label',button,L(s[1],s[2]));
      button.onclick=()=>{ seek(i,reduced); };
      return button;
    });
    const foot=create('div','foot',right);
    if (extra) extra(foot,create,()=>pause());
    let tryButton;
    if (transfer) {
      tryButton=create('button','try',foot,L('用这一步做实验 →','Try this step in the lab →'));
      tryButton.onclick=()=>{
        pause();if (modal.open) restore();transfer(v);
      };
    }
    const status=()=>{
      play.textContent=playing?L('Ⅱ 暂停','Ⅱ Pause'):now>=n?L('↻ 重播','↻ Replay'):L('▶ 播放','▶ Play');
      play.setAttribute('aria-pressed',String(playing));
    };
    function paint(){
      const i=Math.min(n-1,Math.floor(now)), f=ease(clamp((now-i)/.8));
      const step=steps[i];
      v=still(canvas,id,model,L,i,f);
      range.value=Math.round(now*1000);
      range.style.setProperty('--fill',now/n*100+'%');
      if (active===i) return;
      active=i;
      if (tryButton && id==='2.2') tryButton.textContent=i===0
        ? L('对比波动实验 →','Compare with a wave →') : L('用这一步做实验 →','Try this step in the lab →');
      count.textContent=L('第 '+(i+1)+' 步','Step '+(i+1))+' / '+n;
      name.textContent=L(step[1],step[2]);
      caption.textContent=L(step[3],step[4]);
      canvas.setAttribute('aria-label',caption.textContent);
      range.setAttribute('aria-valuetext',count.textContent+' · '+name.textContent);
      buttons.forEach((button,j)=>button.setAttribute('aria-current',String(i===j)));
    }
    function tick(time) {
      if(!playing || document.hidden || !visible) {frame=0;return;}
      const dt=Math.max(0,time-last);
      if(dt>=1000/30){
        now=Math.min(goal,now+Math.min(120,dt)*speed/(duration*1000));
        last=time;paint();
        if(now>=goal) return pause();
      }
      frame=requestAnimationFrame(tick);
    }
    function wake(){
      if(playing && visible && !document.hidden && !frame) {
        last=performance.now();frame=requestAnimationFrame(tick);
      }
    }
    function pause(){ playing=false;cancelAnimationFrame(frame);frame=0;status(); }
    function run(until=n){goal=until;playing=true;status();wake();}
    function seek(i,freeze){
      pause(); now=freeze?i+.9:i;paint(); if(!freeze) run(i===n-1?n:i+.94);
    }
    play.onclick=()=>{
      if(playing) return pause();
      if(now>=n) { now=0;paint(); }
      run();
    };
    // A horizontal gesture scrubs. Vertical swipes stay with page scrolling.
    let drag;
    canvas.title=L('左右拖动画面看每一步','Drag sideways to explore the steps');
    canvas.onpointerdown=e=>{
      if(!e.isPrimary || e.button!==0) return;
      canvas.setPointerCapture(e.pointerId);
      drag={x:e.clientX,y:e.clientY,entered:false,id:e.pointerId};
    };
    canvas.onpointermove=e=>{
      if(!drag || drag.id!==e.pointerId) return;
      const dx=Math.abs(e.clientX-drag.x);
      if(!drag.entered && (dx<6 || dx<Math.abs(e.clientY-drag.y)))return;
      drag.entered=true;
      const box=canvas.getBoundingClientRect();
      now=clamp((e.clientX-box.left)/box.width)*n;
      pause();paint();
    };
    canvas.onpointercancel=canvas.onlostpointercapture=()=>{drag=null;};
    canvas.onpointerup=e=>{
      if(!drag || drag.id!==e.pointerId) return;
      if(!drag.entered && Math.abs(e.clientX-drag.x)<6 && Math.abs(e.clientY-drag.y)<6)play.click();
      drag=null;
    };
    range.oninput=()=>{ now=range.valueAsNumber/1000; pause();paint(); };
    slow.onclick=()=>{
      speed=speed===1?.5:1;
      slow.textContent=speed+'×';slow.setAttribute('aria-pressed',String(speed!==1));
    };
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;wake();});
    observer.observe(canvas);
    document.addEventListener('visibilitychange',wake);
    if(reduced && !now) now=.9;
    paint();
    if (auto && !reduced && now<n) run(); else status();
    return {pause,get position(){return now;},get running(){return playing;},destroy(){
      pause();if (modal.open) restore();observer.disconnect();document.removeEventListener('visibilitychange',wake);
    }};
  }
  window.FirstLook={mount,scripts,pictures,still,graphics};
})();
