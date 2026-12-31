// Separate dynamic analogy. The chapter's static elasticity model contains no dissipation.
window.springDemo = L => (foot,create,pause) => {
  const btn=create('button','extra',foot,L('＋ 试试阻尼','＋ Try damping'));
  btn.onclick=()=>{
    pause();
    const dialog=create('dialog','bonus',foot.closest('.first-look'));
    const head=create('div','info',dialog);
    const title=create('strong','name',head,L('松手后，谁先停？','Let go. Which stops first?'));
    const close=create('button','close',head,'×');
    close.setAttribute('aria-label',L('关闭','Close'));
    dialog.setAttribute('aria-label',title.textContent);
    close.onclick=()=>dialog.close();
    create('p','note',dialog,L('两根一样的弹簧，下面那根多了一个像在蜂蜜里划动的活塞。把它们压短，再一起松开。','The two springs are twins. The lower one also has a piston, like a spoon moving through honey. Press both springs, then let go.'));
    const c=create('canvas','motion',dialog);
    c.width=1200;c.height=620;
    c.setAttribute('role','img');c.setAttribute('aria-label',title.textContent);
    const ctx=c.getContext('2d');ctx.scale(2,2);
    const g=FirstLook.graphics(ctx,L);
    const bar=create('div','bar',dialog);
    const name=create('label','name',bar,L('阻尼','Damping'));
    const strength=create('input','range',bar);
    strength.id=name.htmlFor='spring-damping';
    strength.type='range';strength.min=0;strength.max=80;strength.value=18;
    const value=create('output','count',bar);
    const action=create('div','bar',dialog);
    const go=create('button','play',action,L('松手','Let go')), reset=create('button','slow',action,L('再压一次','Press again'));
    create('p','note',dialog,L('弹簧让小块往回走，阻尼阻碍运动，把一部分机械能变成热。蓝色一排是假设完全没有能量损失的例子。','The spring pulls the block back. Damping resists motion and turns some energy into heat. Blue shows the ideal case with no energy loss.'));
    dialog.showModal();
    let t=0,frame=0,last,playing=false;
    const T=8;
    function draw() {
      ctx.clearRect(0,0,600,310);
      const z=Number(strength.value)/100;
      strength.style.setProperty('--fill',strength.value/80*100+'%');
      value.textContent='ζ = '+z.toFixed(2);
      g.line(327,15,327,292,'#829bb1',2,true);
      for(const j of [0,1]) {
        const y=88+j*138, color=j?g.teal:g.blue;
        const a=j?z:0,w=2*Math.PI/1.65,b=Math.sqrt(1-a*a);
        const x=327-114*Math.exp(-a*w*t)*(Math.cos(b*w*t)+a/b*Math.sin(b*w*t));
        g.text(j?L('带阻尼器','With damper'):L('无阻尼','No damping'),132,y-52,color,22);
        const spring=[[60,y],[80,y]];
        for(let k=0;k<20;k++)spring.push([80+(x-125)*(k+.5)/20,y+16*(k%2?1:-1)]);
        spring.push([x-45,y],[x-25,y]);
        g.path(spring,color,4);
        g.rect(48,y-33,13,82,g.ink,3);
        g.rect(x-26,y-26,52,52,color,9);
        g.dot(x,y,7,'#fff');
        if(j) {
          g.rect(61,y+29,121,23,'#b6dcd5',3,g.teal);
          g.line(84+(x-213)*.37,y+40,x,y+40,g.ink,4);
          g.line(x,y+40,x,y+26,g.ink,4);
          g.rect(81+(x-213)*.37,y+30,7,20,g.ink,1);
        }
        if(t===0)g.arrow(376,y,254,y,g.red,6);
      }
    }
    function stop(){cancelAnimationFrame(frame);playing=false;}
    function tick(at) {
      t=Math.min(T,t+Math.min(65,at-last)/1000);
      last=at;draw();
      if(t<T)frame=requestAnimationFrame(tick);
      else {stop();go.textContent=L('重播','Replay');}
    }
    function press(){stop();t=0;draw();go.textContent=L('松手','Let go');}
    go.onclick=()=>{
      if(playing){stop();go.textContent=L('继续','Resume');return;}
      if(t===T)t=0;
      last=performance.now();playing=true;
      go.textContent=L('暂停','Pause');
      frame=requestAnimationFrame(tick);
    };
    strength.oninput=reset.onclick=press;
    dialog.onclose=()=>{stop();dialog.remove();btn.focus({preventScroll:true});};
    draw();
  };
};
