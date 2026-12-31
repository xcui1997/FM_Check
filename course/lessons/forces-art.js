(() => {
  'use strict';
  const clamp=x=>Math.max(0,Math.min(1,x)), tau=2*Math.PI;
  const gray='#9eb8cc', pale='#d8eef9', coral='#dc6127', dark='#a23f16';
  function grid(g,x,y,w,h,n,shear=0) {
    const at=(i,j)=>[x+w*(i/n-.5)+shear*(.5-j/n),y+h*(j/n-.5)];
    g.path([at(0,0),at(n,0),at(n,n),at(0,n)],g.ink,3,pale);
    for(let k=1;k<n;k++){
      g.line(...at(k,0),...at(k,n),'#679abe',2);
      g.line(...at(0,k),...at(n,k),'#679abe',2);
    }
    return at;
  }
  function squeeze(g,x,y,w,h,force) {
    for (const side of [-1,1]){
      const end=x+side*(w/2+8);
      g.rect(end-7,y-h/2-7,14,h+14,'#425b74',4);
      for (const d of [-.33,0,.33]) g.arrow(end+side*(12+force),y+d*h,end+side*9,y+d*h,g.red,5);
    }
  }
  function magnify(g,x,y,w,h,x2,y2,width,height){
    for(const s of [-1,1])g.line(x+w/2,y+s*h/2,x2-width/2,y2+s*height/2,g.gold,2,true);
    g.rect(x-w/2,y-h/2,w,h,'#ffe5a6',2,g.gold);
    g.rect(x2-width/2,y2-height/2,width,height,'#fff2cf',4,g.gold);
  }
  function cut(g,x,y,angle,span,n,s,f){
    const nx=Math.cos(angle),ny=-Math.sin(angle),ux=-ny,uy=nx;
    const X=x+n*nx, Y=y+n*ny, U=x+s*ux, V=y+s*uy;
    const q=X+s*ux, r=Y+s*uy;
    g.line(x-ux*span,y-uy*span,x+ux*span,y+uy*span,g.ink,5);
    g.line(x-nx*span,y-ny*span,x+nx*span,y+ny*span,gray,2,true);
    g.arrow(x,y,q,r,g.blue,6);
    if(f>0) {
      g.line(X,Y,X+(q-X)*f,Y+(r-Y)*f,g.teal,2,true);
      g.line(U,V,U+(q-U)*f,V+(r-V)*f,coral,2,true);
      g.arrow(x,y,x+(X-x)*f,y+(Y-y)*f,coral,5);
      g.arrow(x,y,x+(U-x)*f,y+(V-y)*f,g.teal,5);
    }
    g.dot(x,y,6,g.ink,'white');
  }
  window.illustrate('2.1',(g,v,i,f)=>{
    const {L}=g, z=i===0?0:i===1?f:1, x=300-143*z, y=147;
    if(i===0)v.sxx=-60*(.12+.88*f);
    const load=-v.sxx/60, w=(218-45*load)*(1-.27*z), h=178-38*z;
    if(!i)g.rect(191,y-h/2,218,h,null,2,gray);
    const at=grid(g,x,y,w,h,5);
    squeeze(g,x,y,w,h,load*(83-35*z));
    if(i<2) {
      const k=1+.08*Math.sin(Math.PI*f);
      g.rect(...at(2,2),w/5*k,h/5*k,'#ffe5a6',2,g.gold);
    }
    if(i>0){
      const cx=x+291*z, ww=w/5+(212-w/5)*z, hh=h/5+(212-h/5)*z;
      magnify(g,x,y,w/5,h/5,cx,y,ww,hh);
      if(i===1){
        for(const d of [-1,1]) for(const py of [-.32,0,.32])
          g.arrow(cx+d*(ww/2+39*z),y+hh*py,cx+d*(ww/2+3),y+hh*py,g.red,4);
      } else {
        // Positive x is right, positive y is up. t = (-60 cos a, 0) MPa.
        const a=v.az*Math.PI/180, sn=v.sxx*Math.cos(a)**2, sh=v.sxx*Math.cos(a)*Math.sin(a);
        cut(g,cx,y,a,102,sn*1.72,sh*1.72,i===3?f:0);
      }
    }
    if(i===0) g.text(L('两边一起挤','Push from both sides'),300,276,g.red,24);
    if(i===1) g.text(L('小格子里的推力','A push on each side'),300,283,g.ink,22);
    if(i===2) {
      g.text(L('切面转了 ','Tilt ')+Math.round(v.az)+'°',148,271,g.ink);
      g.text(L('蓝色是合力方向','Blue shows the push'),448,283,g.blue,21,'center',280);
    }
    if(i===3) {
      g.text(L('垂直压紧','Press across'),151,260,dark,22);
      g.text(L('沿缝推动','Slide along'),151,289,g.teal,22);
      g.text(L('各 30 MPa','30 MPa each'),448,283,g.ink);
    }
  });
  window.illustrate('2.2',(g,v,i,f)=>{
    const {L}=g;
    if(i<2){
      const x=i===0?232+136*f:368-219*f, y=153;
      const w=i===0?240:240-62*f,h=i===0?144:144-27*f;
      if(i===0) {
        g.rect(112,y-h/2,240,h,null,3,gray);
        g.arrow(232,48,368,48,g.teal,5);
      }
      const at=grid(g,x,y,w,h,5);
      const cx=x, cy=y;
      if(i===1) {
        const x2=cx+(434-cx)*f, width=(w/5)*(1-f)+(170-72*f)*f, height=(h/5)*(1-f)+140*f;
        if(f>.55)g.rect(x2-85,cy-height/2,170,height,null,0,gray);
        magnify(g,cx,cy,w/5,h/5,x2,cy,width,height);
        for(const d of [-1,1]) {
          g.dot(x2+d*width/2,cy,9,d>0?g.blue:g.red,'white');
          if(f>.55) g.arrow(x2+d*(width/2+68*f),cy,x2+d*(width/2+14),cy,g.red,5);
        }
      }
      for(const a of [2,3]) g.dot(at(a,2)[0],cy,7,a===2?g.red:g.blue,'white');
      g.text(i?L('看两个点之间的空隙','Watch the gap close'):L('两个点一起走','Both dots travel together'),300,269,g.ink,24);
      return;
    }
    const isS=i===3;
    v.wave=+isS;v.$t=f===1?1:isS?f:(.5+1.5*f)%1;
    const cols=16;
    function location(k,j) {
      const delta=19*Math.sin(tau*(k/cols*1.5-v.$t));
      return [60+30*k+(isS?0:delta),155+31*j-(isS?delta:0)];
    }
    for(let j=-2;j<=2;j++)g.path(Array.from({length:65},(_,k)=>location(k/4,j)),gray,2);
    for(let k=0;k<=cols;k++){
      g.line(...location(k,-2),...location(k,2),gray,2);
      for(let j=-2;j<=2;j++) g.dot(...location(k,j),j===0?5:3,j===0?g.blue:'#6d97b4');
    }
    const cell=[location(7,-1),location(8,-1),location(8,0),location(7,0)];
    g.path(cell,g.gold,3,'#ffe5a6');
    for(let k=7;k<=8;k++) g.dot(...location(k,0),8,k===7?g.red:g.blue,'white');
    g.text(L('波向右','Wave'),133,37,g.teal);
    g.arrow(207,36,495,36,g.teal,4);
    g.dot(207+273*f,36,8,g.teal,'white');
    g.text(isS?L('S 波   ·   点上下摆','S wave   ·   Dots bob up and down'):L('P 波   ·   点左右摆','P wave   ·   Dots move left and right'),300,274,g.ink,22);
  });
  function spring(g,x,y,len,stiff){
    const points=[[x,y],[x+14,y]];
    for(let j=0;j<24;j++) points.push([x+14+(len-28)*(j+.5)/24,y+(j%2?1:-1)*20]);
    points.push([x+len-14,y],[x+len,y]);
    g.path(points,stiff?g.teal:g.blue,stiff?5:3.5);
  }
  window.illustrate('2.3',(g,v,i,f)=>{
    const {L}=g;
    if(i===3) {
      const k=55*f;
      g.rect(200,77,200,147,null,0,gray);
      grid(g,300,150,200,147,5,k);
      for(let d of [-1,1]) {
        const y=150-d*86;
        g.arrow(300-68*d,y,300+68*d,y,g.teal,5);
        g.arrow(300+d*111,150,300+d*228,150,g.red,5);
      }
      g.text(L('沿表面推','Push along the faces'),300,28,g.teal);
      g.text(L('两边仍在拉','Keep pulling outward'),300,275,g.red);
      return;
    }
    if(i===0)v.exx=.01+.19*f;
    const end=293+137*v.exx;
    g.line(293,25,293,250,gray,2,true);
    for (const j of (i<2?[0]:[0,1])) {
      const y=i<2?151:80+122*j;
      g.rect(70,y-46,15,92,g.ink,4);
      spring(g,85,y,end-85,j);
      g.rect(end-4,y-32,14,64,g.ink,3);
      const force=(j?v.lam+2*v.mu:35)*v.exx;
      g.arrow(end+14,y,end+14+2.08*force,y,g.red,6);
      if(i===2)g.text(j?L('硬','Stiff'):L('软','Soft'),41,y,j?g.teal:g.blue,21,'center',56);
    }
    if(i<2) {
      g.line(293,88,end,88,g.gold,4);
      for (const x of [293,end])g.line(x,79,x,97,g.gold,4);
    }
    g.text(i===2?L('拉开一样远','Same stretch'):L('红箭头表示拉力','Red shows the pull'),300,276,g.ink,23);
  });
  window.illustrate('2.4',(g,v,i,f)=>{
    const {L}=g;
    const result=window.__REG['2.4'](L).compute(v,.25);
    if(i===3) {
      const normal=Number(result.metrics[2][1]),shear=Number(result.metrics[3][1]);
      const k=125/Math.hypot(normal,shear);
      g.path([[86,258],[322,51],[490,51],[254,258]],null,0,'#deecf7');
      cut(g,289,154,-.85,150,-k*normal,k*shear,f);
      g.text(L('压紧','Clamp'),103,86,dark);
      g.text(L('沿缝推','Slide'),485,199,g.teal);
      g.text(L('摩擦会阻止滑动','Friction resists sliding'),300,286,g.ink,21);
      return;
    }
    const actual=[1,.75,.5].map(s=>s-.25*(2.25-s));
    const guess=Number(result.metrics[0][1]), nu=Number(result.metrics[1][1]);
    for(let j=0;j<3;j++) {
      const y=62+j*72, dx=actual[j]*415*(i===0?f:1);
      const end=140+dx+415*actual[0]*v.noise/100*[1,-.5,-1][j];
      g.text(L('尺子 ','Ruler ')+(j+1),76,y,g.ink,21,'center',107);
      g.rect(140,y-14,366,28,'#dbe7f1',5);
      for(let k=0;k<13;k++)g.line(140+k*30,y-13,140+k*30,y-8,gray,2);
      g.rect(Math.min(140,end),y-8,Math.abs(end-140),16,g.blue,5);
      if(i===0)g.arrow(end+65,y,end+9,y,g.red,4);
      if(i>0) {
        const s=[1,.75,.5][j], fitted=(s-nu*(2.25-s))*30/guess;
        g.dot(140+415*fitted*(i===1?f:1),y,10,g.gold,'white');
      }
    }
    g.text(i===0?L('蓝条越长，缩短越多','Longer bar means more shortening'):L('猜出的硬度  ','Stiffness estimate  ')+guess.toFixed(1)+' GPa',300,271,g.ink,22);
  });
})();
