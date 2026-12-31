// The drawing order doubles as a printable sequence of still frames at f=1.
(() => {
  'use strict';
  const {PI, sin, cos, exp, abs, sqrt, hypot, min, max} = Math;
  const tau = 2*PI, sky='#dceeff', mint='#d5f3e8', sand='#ffedcb', cloud='#fff', grey='#99b2c3', lilac='#8256b5', orange='#c9570a';
  const put = window.illustrate;
  const num=(x,d=1)=>Number(x).toFixed(d);
  const clip=x=>max(0,min(1,x));
  const curve=(n,point)=>Array.from({length:n+1},(_,k)=>point(k/n));
  const loop=(x,y,rx,ry)=>curve(96,a=>[x+rx*cos(tau*a),y+ry*sin(tau*a)]);
  const arc=(x,y,r,from,to)=>curve(96,a=>[x+r*sin(from+(to-from)*a),y-r*cos(from+(to-from)*a)]);
  const glow=(g,x,y,c,r=8)=>{
    g.dot(x,y,r*1.72,c+'30');
    g.dot(x,y,r+2,cloud);
    g.dot(x,y,r,c);
  };
  // Walk the pulse along successive segments, respecting the time in each layer.
  function travel(g,path,dt,time,c,r=8) {
    let k=0;
    while(k<dt.length-1 && time>dt[k]) time-=dt[k++];
    const a=path[k],b=path[k+1],u=clip(time/max(1e-6,dt[k]));
    glow(g,a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,c,r);
  }
  function clock(g,x,y,r,t,top,c){
    g.dot(x,y,r,cloud,c);
    for(let j=0;j<8;j++)g.dot(x+(r-6)*sin(j*PI/4),y-(r-6)*cos(j*PI/4),2,c);
    g.line(x,y,x+(r-9)*sin(tau*t/top),y-(r-9)*cos(tau*t/top),c,4);
    g.dot(x,y,4,c);
  }
  function race(g,h,v0,v1,f,tie) {
    const cross=2*h*sqrt((v1+v0)/(v1-v0)),d=tie?cross:12;
    const scale=tie?min(475/d,132/h):40;
    const y=83,b=y+h*scale,x=300-d*scale/2,X=600-x;
    const theta=Math.asin(v0/v1),run=h*Math.tan(theta),leg=h/cos(theta)/v0,fast=(d-2*run)/v1;
    const head=2*leg+fast,direct=d/v0,now=f*max(direct,head);
    const a=tie?g.blue:orange,c=tie?orange:g.blue;
    const path=[[x,y],[x+run*scale,b],[X-run*scale,b],[X,y]];
    g.rect(22,y,556,b-y,sky);g.rect(22,b,556,257-b,sand);
    g.text(g.L('打平距离  ','Tie at  ')+num(cross,2)+' km',300,30,g.ink,25);
    g.line(x,y,X,y,a,5);g.path(path,c,5);
    g.dot(x,y,10,g.ink);g.dot(X,y,13,g.teal);
    g.text(g.L('起点','Start'),x,54,g.ink,21);
    g.text(g.L('终点','Finish'),X,54,g.teal,21);
    if(b-y>48)g.text(num(v0)+' km/s',300,(y+b)/2,a,23);
    g.text(num(v1)+' km/s',300,b+26,c,22);
    travel(g,path,[leg,fast,leg],now,c,8);
    travel(g,[[x,y],[X,y]],[direct],now,a,tie&&f>.98?4:8);
    g.text(g.L('地面 ','Top ')+num(min(now,direct),2)+' s',146,278,a,24);
    g.text(g.L('地下 ','Below ')+num(min(now,head),2)+' s',448,278,c,24);
  }
  put('5.1',(g,v,i,f)=>race(g,v.h1,v.v0,v.v1,f,true));
  put('5.2',(g,v,i,f)=>race(g,v.h,v.v1,v.v2,f,false));
  put('5.3',(g,v,i,f)=>{
    const edge=[1/3,1/4.5,1/6],depth=[0,6,15,30],x=90+1270*v.p;
    const n=edge.filter(u=>v.p<u).length;
    g.text(g.L('能穿过几层？','How many layers?'),300,29,g.ink,25);
    edge.forEach((u,j)=>{
      const y=61+j*65,w=u*1270,c=[g.blue,orange,g.teal][j];
      g.text(depth[j]+'',54,y,g.muted,21);
      g.rect(90,y,w,60,[sky,sand,mint][j],8);g.line(90+w,y,90+w,y+60,c,5);
      g.text(num(1/u)+' km/s',100,y+30,c,21,'left');
    });
    const end=61+65*n;
    g.line(x,51,x,end,lilac,5);glow(g,x,51+(end-51)*f,lilac);
    if(f>.97)g.dot(x,end,8,lilac);
    g.text(g.L('到达深度  ','Depth reached  ')+depth[n]+' km',300,282,lilac,23);
  });
  put('5.4',(g,v,i,f)=>{
    const x=u=>127+531*u,y=(u,e=0)=>250-(3.6+e-4*u)*51;
    g.text(g.L('第一段慢一些，第二段就得快一些','Slower on one lap? Go faster on the other.'),300,31,g.ink,23);
    g.arrow(94,235,548,235,g.muted,2);g.arrow(94,235,94,55,g.muted,2);
    g.text(g.L('第一段用时','Time on lap 1'),403,269,g.muted);
    g.text(g.L('第二段','Lap 2'),37,145,g.muted,21,'center',66);
    for(const s of [-1,1])g.line(x(.05),y(.05,s*v.eps),x(.78),y(.78,s*v.eps),g.blue,3);
    const r=(1+2*v.smooth)/(2+v.smooth),u=3.6*r/(4*r+8+v.lam**2*(1-r*v.smooth)/8);
    if(i<2){const a=.08+.65*f;glow(g,x(a),y(a),g.teal,6);}
    g.dot(x(.2),y(.2),9,g.ink);
    g.text(g.L('真实','True'),x(.2),y(.2)-28,g.ink);
    glow(g,x(u),y(u),orange);
    g.text(g.L('猜测','Guess'),x(u),y(u)+31,orange);
  });
  put('5.5',(g,v,i,f)=>{
    const a=.8+v.ds,b=.8-v.ds,t=1.6*f;
    g.rect(28,41,280,109,sky,10);g.rect(28,151,280,109,sand,10);
    g.line(226,41,226,260,g.ink,3,true);
    [a,b].forEach((s,j)=>{
      const c=j?orange:g.blue,y=93+j*112;
      g.text(num(2/s,2)+' km/s',117,y,c,24);
      clock(g,373,y,37,min(s,max(t-j*a,0)),2,c);
      g.text(num(s,2)+' s',494,y,c,26);
    });
    g.dot(226,150,11,g.teal);
    travel(g,[[226,41],[226,150],[226,260]],[a,b],t,g.gold);
    g.text(g.L('总用时  ','Total time  ')+num(t,2)+' s',300,286,g.ink,24);
  });
  put('5.6',(g,v,i,f)=>{
    const n=Math.round(v.nz),h=218/n,w=152;
    const src=[[0,2],[1,2],[2,2],[3,2],[0,1],[3,1]],rec=[[0,0],[1,0],[2,0],[3,0],[1.5,1],[1.5,2]];
    const rays=src.flatMap(a=>rec.map(b=>[a,b])),map=([x,y])=>[72+x*w,40+y*109];
    for(let j=0;j<n;j++)for(let k=0;k<3;k++)g.rect(72+k*w,40+j*h,w,h,(j+k)%2?mint:sand,4,cloud);
    rays.forEach(([a,b],j)=>{
      const A=map(a),B=map(b),u=clip(f*2-(j%6)/6);
      g.line(...A,...B,'#00847850',1.7);
      if(j%3===1)g.dot(A[0]+u*(B[0]-A[0]),A[1]+u*(B[1]-A[1]),4,g.teal);
      g.dot(...A,5,g.ink);g.dot(...B,5,lilac);
    });
    for(let j=0;j<n;j++)for(let k=0;k<3;k++){
      const count=rays.filter(([a,b])=>{
        let lo=0,hi=1;
        for(let q=0;q<2;q++){
          const p=q?j*2/n:k,s=q?2/n:1,d=b[q]-a[q];
          if(abs(d)<1e-7){if(a[q]<p||a[q]>p+s)return false;continue;}
          const r=(p-a[q])/d,t=r+s/d;lo=max(lo,min(r,t));hi=min(hi,max(r,t));
        }
        return hi-lo>1e-6;
      }).length;
      const x=72+(k+.5)*w,y=40+(j+.5)*h;
      g.dot(x,y,10+count*.56,cloud,lilac);
      g.text((j+k)%2?'−6':'+6',x,y,lilac,21);
    }
    g.text(g.L('每公里多用或少用的时间 (%)','Extra or saved time per km (%)'),300,282,g.ink,22);
  });
  put('5.7',(g,v,i,f)=>{
    const a=v.cov*PI/360,c=Array.from({length:12},(_,j)=>v.cov===360?tau*j/12:(2*j/11-1)*a);
    g.text(g.L('从哪里听？','Where to listen?'),156,27,g.teal);
    g.text(g.L('放大的误差圈','Guess, zoomed in'),446,27,lilac);
    const mean=c.reduce((s,t)=>s+cos(t),0)/12;
    const rx=sqrt(c.reduce((s,t)=>s+(cos(t)-mean)**2,0)),ry=sqrt(c.reduce((s,t)=>s+sin(t)**2,0));
    g.path(loop(445,164,102,102*rx/ry),lilac,4,'#ede5fc');
    glow(g,445,164,g.blue,6);
    for(let j=0;j<3;j++)g.path(loop(154,164,102*f*(1-j*.25),102*f*(1-j*.25)),grey,2);
    c.forEach(t=>g.dot(154+105*cos(t),164+105*sin(t),9,g.teal,cloud));
    glow(g,154,164,orange,9);
  });
  put('5.8',(g,v,i,f)=>{
    const a=1/2.5,b=1/v.v2,c=1/6.2,A=24*sqrt(a*a-b*b),B=24*sqrt(a*a-c*c)+2*v.h2*sqrt(b*b-c*c);
    const x=42+.71*A/(a-b),X=42+.71*(B-A)/(b-c);
    const y=94+2.8*v.h2;
    g.text(g.L('哪条路先到？','Which route wins?'),300,28,g.ink,25);
    g.rect(42,60,497,34,mint);g.rect(42,94,497,y-94,sky);g.rect(42,y,497,225-y,sand);
    // Match each runner to a receiver on the surface. The depth scale is exaggerated.
    const run2=.71*12*b/sqrt(a*a-b*b),run3=.71*12*c/sqrt(a*a-c*c),run4=run3+.71*v.h2*c/sqrt(b*b-c*c);
    const paths=[
      [[42,60],[x,60]],
      [[42,60],[42+run2,94],[X-run2,94],[X,60]],
      [[42,60],[42+run3,94],[42+run4,y],[539-run4,y],[539-run3,94],[539,60]]
    ];
    const t2=12*a*a/sqrt(a*a-b*b),t3=12*a*a/sqrt(a*a-c*c),t4=v.h2*b*b/sqrt(b*b-c*c);
    const T=700*c+B;
    const times=[
      [(x-42)/.71*a],
      [t2,(X-42-2*run2)/.71*b,t2],
      [t3,t4,(497-2*run4)/.71*c,t4,t3]
    ];
    [g.teal,g.blue,orange].forEach((c,j)=>{
      const stop=[x,X,539][j],start=[42,x,X][j],path=paths[j];
      g.path(path,c,4);g.line(start,254,stop,254,c,15);
      g.line(stop,60,stop,243,c,2,true);
      g.dot(stop,60,6,c,cloud);
      travel(g,path,times[j],f*T,c,5);
    });
    g.text(g.L('近','Near'),42,282,g.ink,21,'left');g.text(g.L('远','Far'),539,282,g.ink,21,'right');
    g.text(num(v.h2,0)+' km',461,(94+y)/2,g.blue,21,'right');
  });
  put('6.1',(g,v,i,f)=>{
    const phase=tau*v.$t+PI/2-(i?0:(1-f)*PI/2);
    g.arrow(135,42,465,42,g.blue,4);
    g.line(38,111,562,111,grey,2);
    for(let j=-8;j<=8;j++){
      const x=300+30*j,X=x+24*sin(phase-tau*j/12);
      g.line(x,86,x,141,grey,2,true);
      g.dot(X,111,j?6:10,j?g.blue:orange,cloud);
    }
    [g.teal,orange].forEach((c,j)=>{
      const y=192+59*j;
      g.text(j?g.L('形变','Deformation'):g.L('运动','Motion'),178,y,c,23,'right');
      g.rect(203,y-14,330,28,sky,9);
      g.rect(203,y-14,330*cos(phase)**2,28,c,9);
    });
  });
  put('6.2',(g,v,i,f)=>{
    const r=2.8*v.r,A=v.r0/v.r;
    g.path(loop(160,153,r,r),g.blue,3,sky);
    g.path(loop(160,153,r,.36*r),g.blue,2,null,true);
    g.path(loop(160,153,r*f,r*f),g.teal,3);
    glow(g,160,153,orange);
    g.text(num(v.r,0)+' km',160,284,g.ink,23);
    g.text(g.L('波峰高度','Wave height'),444,43,g.blue,24);
    g.line(319,153,562,153,grey,2);
    g.path(curve(160,u=>[319+243*u,153-72*A*sin(tau*(2*u-f))]),g.teal,5);
    g.text(num(A*100,0)+'%',444,260,g.teal,28);
  });
  put('6.3',(g,v,i,f)=>{
    const a=v.ang*PI/180,sa=sin(a),ca=cos(a),sb=sa*v.b2/v.b1,cb=sqrt(max(0,1-sb*sb));
    const A=v.b1*ca,B=v.b2*v.dr*cb,R=((A-B)/(A+B))**2;
    const P=[272,151],S=[272-116*sa,151-116*ca],U=[272+116*sa,151-116*ca],D=[272+116*sb,151+116*cb];
    g.rect(22,22,556,129,sky,8);g.rect(22,151,556,137,mint,8);
    g.line(22,151,578,151,g.ink,3);g.line(272,28,272,278,grey,2,true);
    g.arrow(...S,...P,g.blue,5);g.arrow(...P,...U,orange,3+6*R);
    if(sb<1)g.arrow(...P,...D,g.teal,4+4*(1-R));
    else for(let j=0;j<4;j++)g.path(curve(80,u=>[236+195*u,163+26*j-11*exp(-j)*sin(tau*(u*2-f))]),g.teal,2);
    if(f<.5)travel(g,[S,P],[.5],f,g.blue);
    else{
      travel(g,[P,U],[.5],f-.5,orange,5+4*R);
      if(sb<1)travel(g,[P,D],[.5],f-.5,g.teal);
    }
    g.text(num(v.ang,0)+'°',75,100,g.blue,26);
    g.text(g.L('弹回','Back'),481,56,orange);
    g.text(num(R*100,1)+'%',481,91,orange,26);
    g.text(g.L('穿过','Through'),492,219,g.teal);
    g.text(num((1-R)*100,1)+'%',492,255,g.teal,26);
  });
  put('6.4',(g,v,i,f)=>{
    const u=i===0?.15*f:v.$t, theta=PI*(.75-.5*u), X=a=>300+302*cos(a),Y=a=>-166+302*sin(a);
    g.rect(25,47,550,105,sky,12);g.line(25,47,575,47,g.teal,4);
    g.path(curve(80,t=>[X(PI*(.75-.5*t)),Y(PI*(.75-.5*t))]),grey,3,null,true);
    g.path(curve(80,t=>[X(PI*(.75-.5*t*u)),Y(PI*(.75-.5*t*u))]),g.blue,4);
    glow(g,X(theta),Y(theta),g.blue);
    g.line(300,166,300,283,grey,2,true);g.line(48,225,552,225,grey,2);
    const wave=phase=>curve(160,t=>[48+504*t,225-54*exp(-18*(t-.5)**2)*cos(4*tau*(t-.5)-phase)]);
    g.path(wave(0),g.blue,4);
    if(i===2)g.path(wave(PI/2*f),orange,4);
  });
  put('6.5',(g,v,i,f,p)=>{
    const phase=tau*v.f*v.h/v.vs,boost=min(100,1/max(.00001,abs(cos(phase))));
    const swing=(12+23*Math.log10(boost)*2)*cos(tau*p);
    g.rect(54,93,278,149,mint,5);g.rect(54,242,278,40,sand,6);
    g.line(190,89,190,242,grey,2,true);
    for(let j=0;j<=6;j++){
      const dx=swing*cos(phase*j/6);
      g.rect(98+dx,87+24*j,180,18,g.teal,7);
      g.dot(190+dx,96+24*j,7,cloud);
    }
    g.arrow(190,60,190+swing,60,orange,4);
    g.text(num(v.f,2)+' Hz',466,92,g.ink,27);
    g.text(g.L('地面放大','Surface gain'),466,158,g.teal,22);
    g.text((boost>=100?'≥':'')+num(boost)+'×',466,203,g.teal,32);
  });
  put('6.6',(g,v,i,f,p)=>{
    const r=v.L/v.v/v.Q;
    g.text(num(v.L,0)+' km',300,27,g.ink,25);
    [1,5].forEach((hz,j)=>{
      const y=99+119*j,A=exp(-PI*hz*r),c=j?orange:g.blue;
      g.line(86,y,558,y,grey,2);
      g.path(curve(280,u=>[86+472*u,y-53*A*sin(tau*hz*(u*2-p))]),c,4);
      g.text(hz+' Hz',48,y,c,21);
    });
  });
  put('6.7',(g,v,i,f,p)=>{
    const A=v.v1*v.r1,B=v.v2*2.7,R=abs((A-B)/(A+B)),C=[152,154];
    g.rect(32,56,245,98,sky,8);g.rect(32,154,245,110,i?sand:sky,8);
    g.line(32,154,277,154,g.muted,2,true);
    g.line(152,60,152,257,g.blue,4);
    if(f<.5)travel(g,[[152,60],C],[.5],f,g.blue);
    else{
      travel(g,[C,[152,257]],[.5],f-.5,g.blue);
      if(R>.001)travel(g,[[167,154],[167,60]],[.5],f-.5,orange,5+10*R);
    }
    g.text(g.L('反射','Reflection'),153,29,g.ink,24);
    g.text(g.L('途中损失','Loss along the way'),435,29,g.ink,24);
    g.line(310,154,566,154,grey,2);
    const amp=u=>85*exp(-PI*4*u/v.Q);
    g.path(curve(200,u=>[310+256*u,154-amp(u)*cos(tau*(4*u-p))]),g.teal,4);
    g.path(curve(80,u=>[310+256*u,154-amp(u)]),g.muted,2,null,true);
    g.text('Q = '+num(v.Q,0),439,271,g.ink,23);
  });
  put('7.1',(g,v,i,f)=>{
    const q=i?v.$t:f/4,T=2*v.h/v.v;
    g.rect(31,63,311,177,sky,9);g.rect(31,240,311,44,sand,6);
    g.text(g.L('轻敲','Tap'),181,30,g.ink,23);
    g.line(31,63,342,63,g.teal,4);g.line(31,240,342,240,g.ink,4);
    g.arrow(169,63,169,240,g.blue,5);
    if(i)g.arrow(192,240,192,63,orange,3);
    g.text(num(v.h)+' km',69,152,g.muted,22,'left');
    if(q<=.5)glow(g,169,63+354*q,g.blue);
    else glow(g,192,63+354*(1-q),orange,6);
    clock(g,468,130,78,T*q,.5,g.blue);
    g.text(num(T*q,3)+' s',468,244,g.ink,27);
  });
  put('7.2',(g,v,i,f)=>{
    const t0=2*v.h/v.v;
    g.text(g.L('早','Early'),62,27,g.muted);g.text(g.L('晚','Late'),533,27,g.muted);
    g.text(num(v.vt,2)+' km/s',300,27,g.ink,23);
    const dots=curve(8,u=>{
      const time=vel=>hypot(t0,3*u/vel);
      return [300+520*(time(v.v)-time(v.vt)),66+u*205];
    });
    g.line(300,52,300,286,g.teal,3,true);
    dots.forEach(([x,y],j)=>{
      g.line(45,y,556,y,'#dce5eb',2);
      g.path(curve(40,t=>[x+58*(t-.5),y-11*(1-2*((t-.5)*6)**2)*exp(-((t-.5)**2)*36)]),g.blue,3);
      g.dot(x,y,6,g.blue);
    });
    g.line(40+520*f,52,40+520*f,286,g.gold,2);
  });
  put('7.3',(g,v,i,f)=>{
    const x=300-2*v.d,X=300+2*v.d;
    g.text(num(v.d,0)+' ms',300,30,g.ink,23);
    g.line(x,59,x,94,orange,5);g.line(X,59,X,94,orange,5);
    g.line(40,192,560,192,grey,2);
    const wiggle=dt=>{const a=PI*v.f*dt/4000;return (1-2*a*a)*exp(-a*a);};
    const y=u=>192-57*(wiggle(u-x)+wiggle(u-X));
    g.path(curve(230,u=>[40+520*u,y(40+520*u)]),g.blue,4);
    glow(g,40+520*f,y(40+520*f),g.teal,6);
    g.text(num(v.f,0)+' Hz',300,286,g.ink,23);
  });
  put('7.4',(g,v,i,f)=>{
    const S=112,z=65+S*v.z;
    g.rect(25,65,550,223,sky,8);g.line(25,65,575,65,g.teal,4);
    g.text(num(v.vm)+' km/s',300,29,g.ink,26);
    g.ctx.save();
    g.ctx.beginPath();g.ctx.rect(25,65,550,223);g.ctx.clip();
    for(let j=-2;j<=2;j++){
      const d=j*v.a/2,x=300+d*S,r=hypot(v.z,d)*S*v.vm/v.v;
      g.path(arc(x,65,r,PI/2,PI*1.5),g.blue,3);
      if(i===0&&f<1)g.path(arc(x,65,r*f,PI/2,PI*1.5),g.teal,2);
    }
    g.ctx.restore();
    for(let j=-2;j<=2;j++)g.dot(300+j*v.a/2*S,65,8,g.teal,cloud);
    glow(g,300,z,orange,8);
  });
  put('7.5',(g,v,i,f)=>{
    const path=u=>[80+434*u,66+442*(hypot(.35,1.45*u/2.5)-.35)];
    g.text(g.L('多等了  ','Extra wait  ')+num(v.st,0)+' ms',300,29,g.ink,24);
    g.path(curve(50,path),grey,4,null,true);
    curve(11,path).forEach(([x,y],j)=>{
      const Y=y+442*v.st/1000;
      g.line(x,y,x,Y,g.gold,3);
      g.dot(x,Y,7,g.blue);
      if(j===Math.round(f*11))glow(g,x,Y,g.blue,8);
    });
    g.arrow(40,65,40,251,g.muted,3);
    g.text(g.L('晚','Late'),44,276,g.muted,21);
  });
  put('7.6',(g,v,i,f)=>{
    const P=sqrt(1/6.3**2-v.p**2),S=sqrt((v.k/6.3)**2-v.p**2),delay=(S-P)*v.H;
    const y=73+v.H*3.2;
    g.rect(34,73,291,y-73,sky,5);g.rect(34,y,291,285-y,sand,4);
    g.line(34,73,325,73,g.teal,4);g.line(34,y,325,y,g.ink,3);
    g.text(g.L('地壳','Crust')+'  '+num(v.H,0)+' km',176,34,g.ink,23);
    const x=222;
    [[P,g.blue],[S,orange]].forEach(([q,c],j)=>{
      const X=x-v.p/q*(y-73);
      g.arrow(X,y,x,73,c,4);
      travel(g,[[X,y],[x,73]],[q/S],f,c,6);
      g.text(j?'Ps':'P',X+(j?14:-14),y+20,c,21);
    });
    g.text(g.L('相隔','Wait'),459,85,g.muted);
    g.text(num(delay,2)+' s',459,120,g.ink,26);
    g.arrow(361,179,567,179,grey,3);
    g.dot(372,179,9,g.blue);g.dot(372+delay*24,179,9,orange);
    g.text(g.L('早','Early'),381,221,g.blue,21);g.text(g.L('晚','Late'),546,221,orange,21);
  });
  put('7.7',(g,v,i,f)=>{
    const S=91,z=1.2,y=93+S*z,long=hypot(z,v.ap);
    g.rect(25,93,550,186,sky,8);
    g.text('±'+num(v.ap)+' km',300,36,g.ink,23);
    g.line(25,93,575,93,g.teal,4);
    for(let j=-4;j<=4;j++){
      const d=v.ap*j/4,s=hypot(z,d),X=300+S*d;
      g.line(300,y,X,93,grey,2);
      g.dot(X,93,7,g.teal);
      if(i===2 && f>1-s/long)travel(g,[[X,93],[300,y]],[s],s-(1-f)*long,orange,5);
      else if(i<2)travel(g,[[300,y],[X,93]],[s],long*f,g.blue,5);
    }
    glow(g,300,y,i===2?orange:g.blue,i===2?6+8*f:8);
    g.text(g.L('地下散射点','Scattering point'),300,251,g.ink,23);
  });
  put('7.8',(g,v,i,f)=>{
    const S=174,y=89+S*v.h,d=v.xs*S/2;
    const A=2*v.h/v.v,B=hypot(2*v.h,v.xs)/v.v,wait=v.st/1000;
    g.rect(26,89,548,y-89,sky,5);g.rect(26,y,548,25,sand,6);
    g.line(26,89,574,89,g.teal,4);g.line(26,y,574,y,g.ink,4);
    g.line(300,89,300,y,g.teal,4);
    const path=[[300-d,89],[300,y],[300+d,89]];
    g.path(path,g.blue,4);
    g.dot(300-d,89,8,g.ink);g.dot(300+d,89,8,g.ink);
    travel(g,path,[B/2,B/2],B*f,g.blue,7);
    travel(g,[[300,89],[300,y],[300,89]],[A/2,A/2],B*f,g.teal,7);
    g.text(num(v.xs,2)+' km',300,34,g.ink,24);
    g.text(g.L('直上直下 ','Vertical ')+num(A+wait,3)+' s',152,256,g.teal,22);
    g.text(g.L('斜着走 ','Slanted ')+num(B+wait,3)+' s',448,256,g.blue,22);
  });
  // Fundamental Love branch. Ratios match the equal-density lab (8.1)
  // or the two specified crustal densities used for 8.7.
  function love(T,h,b1,b2,density=1){
    let lo=b1,hi=b2;
    for(let j=0;j<34;j++){
      const c=(lo+hi)/2,q=sqrt(1/b1**2-1/c**2),s=sqrt(1/c**2-1/b2**2);
      if(tau*h*q/T>Math.atan2(density*b2*b2*s,b1*b1*q))hi=c;
      else lo=c;
    }
    return (lo+hi)/2;
  }
  put('8.1',(g,v,i,f,p)=>{
    const c=love(1/v.f,v.h,v.b1,v.b2), q=tau*v.f*sqrt(1/v.b1**2-1/c**2),s=tau*v.f*sqrt(1/c**2-1/v.b2**2);
    const sway=z=>z<=v.h?cos(q*z):cos(q*v.h)*exp(-s*(z-v.h));
    const phase=[1,2,4][i]*tau*f;
    g.rect(29,42,290,113,sky,8);g.rect(29,155,290,113,mint,8);
    g.line(29,155,319,155,g.ink,3);g.line(174,37,174,271,grey,3,true);
    for(const sign of [-1,1])g.path(curve(100,u=>[174+sign*97*sway(u*80),46+218*u]),grey,2,null,true);
    for(let j=0;j<15;j++){
      const z=80*j/14;
      g.dot(174+97*sway(z)*cos(phase),46+218*j/14,7,z<=40?g.blue:g.teal,cloud);
    }
    g.text(g.L('上层','Top')+'  '+num(v.b1)+' km/s',456,63,g.blue,22);
    g.text(g.L('波速','Wave speed'),456,121,g.muted,21);
    g.text(num(c,2)+' km/s',456,159,g.ink,29);
    g.text(g.L('下层','Base')+'  '+num(v.b2)+' km/s',456,246,g.teal,22);
  });
  put('8.2',(g,v,i,f,p)=>{
    // c/beta for the fixed Poisson ratio 0.25 in the demonstration.
    const x=.91940168676,a=sqrt(1-x*x/3),b=sqrt(1-x*x);
    const H=z=>exp(-tau*a*z)-2*a*b/(1+b*b)*exp(-tau*b*z);
    const V=z=>-a*exp(-tau*a*z)+2*a/(1+b*b)*exp(-tau*b*z);
    const phase=tau*p;
    g.rect(24,97,286,179,sky,9);g.arrow(45,33,283,33,g.blue,4);
    for(const z of [0,.2,.4,.6,.8,1]){
      const y=97+156*z;
      g.path(curve(60,u=>[47+235*u+28*H(z)*cos(phase-tau*(u-.5)),y-28*V(z)*sin(phase-tau*(u-.5))]),z===0?g.blue:grey,z===0?4:2);
    }
    glow(g,164.5+28*H(v.z)*cos(phase),97+156*v.z-28*V(v.z)*sin(phase),orange,6);
    g.text(g.L('同一放大倍数','Same zoom'),452,33,g.ink,22);
    g.path(loop(451,163,160*H(v.z),160*V(v.z)),g.teal,4);
    glow(g,451+160*H(v.z)*cos(phase),163-160*V(v.z)*sin(phase),orange);
  });
  put('8.3',(g,v,i,f,p)=>{
    const spread=v.B/6,base=1/(tau*spread),dt=v.D*spread*2*v.s*(4-v.f0*v.s)/64;
    const width=hypot(base,dt), times=[-dt,0,dt];
    g.text(num(v.D,0)+' km',300,27,g.ink,23);
    times.forEach((t,j)=>{
      const y=64+j*34,x=300+t*7,c=[orange,g.teal,g.blue][j];
      g.line(43,y,557,y,grey,2);glow(g,x,y,c,7);
    });
    g.line(300,48,300,264,grey,2,true);
    const hill=w=>curve(140,u=>[43+514*u,261-85*exp(-.5*((u-.5)*514/(w*5))**2)]);
    g.path([[43,261],...hill(width),[557,261]],null,0,sky);g.path(hill(width),g.blue,4);
    g.path(hill(base),g.muted,2,null,true);
    const [X,Y]=hill(width)[Math.round(f*140)];
    g.dot(X,Y,6,g.blue);
    g.text(g.L('持续时间约 ','Width ≈ ')+num(width*2.355)+' s',300,285,g.ink,22);
  });
  put('8.4',(g,v,i,f)=>{
    const a=v.delta*PI/180,T=tau-a,R=110,X=164,Y=154;
    g.dot(X,Y,R,sky);
    g.path(loop(X,Y,R,.34*R),grey,2);g.path(loop(X,Y,.43*R,R),grey,2);
    g.path(arc(X,Y,R,0,a),g.blue,6);g.path(arc(X,Y,R,0,-T),orange,6);
    g.dot(X,Y-R,9,g.ink);
    g.dot(X+R*sin(a),Y-R*cos(a),13,g.teal);
    [a,T].forEach((end,j)=>{
      const phi=min(end,T*f)*(j?-1:1),c=j?orange:g.blue;
      glow(g,X+R*sin(phi),Y-R*cos(phi),c,j?6:4);
      const y=89+j*115;
      g.text(j?g.L('绕远路','Long way'):g.L('抄近路','Short way'),432,y,c,23);
      g.text(num(end*6371/v.U/60)+g.L(' 分',' min'),432,y+41,c,27);
    });
  });
  put('8.5',(g,v,i,f)=>{
    const real=v.d*v.f/3.8,wrapped=real-Math.floor(real+.5),choice=wrapped+Math.round(v.n);
    clock(g,165,106,66,f,1,g.blue);clock(g,435,106,66,f-real,1,g.teal);
    g.text('A',72,104,g.blue,26);g.text('B',527,104,g.teal,26);
    g.arrow(250,105,350,105,g.muted,3);
    g.text(num(v.d,0)+' km',300,67,g.ink,21);
    g.line(65,222,535,222,grey,2);
    const start=i===2?1-f:0;
    if(i===2)g.path(curve(160,u=>[65+376*real*u,222-23*sin(tau*real*u)]),grey,2,null,true);
    g.path(curve(180,u=>{
      const w=start+u*(real-start);
      return [65+376*w,222-23*sin(tau*w)];
    }),g.blue,4);
    g.dot(65+376*real,222-23*sin(tau*real),7,g.teal);
    if(i===2&&f>.95)g.line(441,188,441,252,g.gold,3,true);
    if(i===2 && f>.5)g.text(g.L('加上整圈  ','Including full turn  ')+num(choice/v.f,0)+' s',300,278,g.ink,23);
    else if(choice>0)g.text(g.L('看指针相差  ','Hands apart  ')+num(choice/v.f,0)+' s',300,278,g.ink,23);
    else g.text(g.L('指针绕过了半圈','Past half a turn'),300,278,g.muted,22);
  });
  put('8.6',(g,v,i,f)=>{
    const n=Math.round(v.l),base=97,X=173,Y=155,beat=[1,1.5,2][i];
    const A=22*cos(tau*f*beat)*(i===2?-1:1);
    g.path(loop(X,Y,base,base),grey,2,null,true);
    const edge=curve(360,u=>{
      const r=base+A*sin(n*tau*u);
      return [X+r*cos(tau*u),Y+r*sin(tau*u)];
    });
    g.path(edge,g.blue,4,sky);
    for(let j=0;j<2*n;j++){
      const t=PI*j/n;
      g.dot(X+base*cos(t),Y+base*sin(t),4,g.ink);
    }
    g.text(g.L('赤道上的静点','Still spots on rim'),442,84,g.muted,22);
    g.text(String(2*n),442,123,g.ink,32);
    g.text(g.L('振动频率','Frequency'),442,192,g.muted,22);
    g.text(num(3680*sqrt(n*(n+1))/(tau*6371),2)+' mHz',442,231,g.blue,28);
  });
  const obsT=[8,14,20,28,38,50,62,76,90],offset=[.02,-.03,.01,-.02,.03,-.01,.02,-.02,.01];
  const obs=obsT.map((t,j)=>love(t,40,3.5,4.5,3.3/2.7)+offset[j]);
  put('8.7',(g,v,i,f)=>{
    const h=v.h*3.4;
    g.rect(28,52+h,147,208-h,mint,7);
    for(let j=0;j<Math.ceil(h/17);j++)g.rect(28,52+j*17,147,min(17,h-j*17),sky,4,cloud);
    g.line(28,52+h,175,52+h,g.blue,4);
    g.text(num(v.h,0)+' km',102,30,g.ink,24);
    const x=t=>221+3.42*t,y=c=>246-170*(c-3.5);
    g.arrow(220,255,220,48,g.muted,2);g.arrow(220,255,570,255,g.muted,2);
    g.text(g.L('波速','Speed'),247,28,g.muted,22);
    g.text(g.L('一次摆动花的时间','Time for one swing'),398,281,g.muted,21);
    const chart=curve(70,u=>[x(2+96*u),y(love(2+96*u,v.h,v.b1,v.b2,3.3/2.7))]);
    g.path(chart,g.blue,4);
    obsT.forEach((t,j)=>g.dot(x(t),y(obs[j]),6,g.ink,cloud));
    g.dot(...chart[Math.round(70*f)],6,g.blue);
  });
})();
