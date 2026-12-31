// Motion sketches use the same quantities as the lab. Repeated paths use a common replay clock.
(() => {
  'use strict';
  const show = window.illustrate;
  const {sin, cos, hypot, sqrt, exp, PI, min, max, abs, round, tan, asin, log} = Math;
  const tau=2*PI, clip=x=>max(0,min(x,1)), mix=(a,b,f)=>a+(b-a)*f;
  const sky='#dbeeff', sea='#ccefe8', peach='#ffdfac', purple='#7a4eb4', rust='#b95116', gray='#aac4da', white='#fff';
  const curve=(n,fn)=>Array.from({length:n+1},(_,j)=>fn(j/n,j));
  const wave=(g,fn,c,w=4)=>g.path(curve(250,fn),c,w);
  function glow(g,x,y,c,r=8){
    g.dot(x,y,r+7,c+'30');
    g.dot(x,y,r,c,white);
  }
  // Trace a polyline, with optional time weights per segment. Draw the whole path as a guide.
  function follow(g,pts,f,c=g.blue,weights,w=5){
    const d=weights||pts.slice(1).map(([x,y],j)=>hypot(x-pts[j][0],y-pts[j][1]));
    let rem=clip(f)*d.reduce((a,b)=>a+b,0), j=0;
    while(j<d.length-1 && rem>d[j]) rem-=d[j++];
    const a=pts[j],b=pts[j+1],s=clip(rem/max(1e-9,d[j]));
    const q=[mix(a[0],b[0],s),mix(a[1],b[1],s)];
    g.path(pts,c+'65',2,null,true);
    g.path([...pts.slice(0,j+1),q],c,w);
    glow(g,...q,g.red);
  }
  function bands(g,ys,colors=[sky,sea,peach],x=28,right=572){
    for(let j=0;j<ys.length-1;j++)g.rect(x,ys[j],right-x,ys[j+1]-ys[j],colors[j%colors.length]);
    for(let y of ys)g.line(x,y,right,y,'#8caec6',2);
  }
  function layerRay(v,h,p){
    const pts=[[0,0]],dt=[];
    let x=0,y=0;
    for(let j=0;j<v.length;j++){
      const s=p*v[j], c=sqrt(1-s*s);
      x+=h[j]*s/c; y+=h[j];
      dt.push(h[j]/(v[j]*c));
      pts.push([x,y]);
    }
    return {pts,dt,x,y};
  }
  const reflect=pts=>pts.concat(pts.slice(0,-1).reverse().map(([x,y])=>[2*pts.at(-1)[0]-x,y]));
  const label=(g,str,x,y,col,width=214,size=22)=>g.text(str,x,y,col,size,'center',width);
  show('1.1',(g,v,i,f)=>{
    const x=y=>40+520*(y-1700)/300;
    const year=i? v.ylim:1700+100*f;
    const data=[[1755,10,9,39],[1857,60,110,35],[1889,15,51,50],[1906,20,122,38],[1923,25,139,42],[1952,120,155,22],
      [1960,35,73,38],[1964,25,149,60],[1970,250,128,44],[1985,25,102,33],[1994,450,127,45],[1995,30,159,59]];
    g.line(40,55,560,55,gray,5);
    g.line(40,55,x(year),55,g.blue,6);
    for(let y of [1755,1889,1906,1960]){
      g.dot(x(y),55,9,year>=y?g.gold:gray,white);
      label(g,y===1755?g.L('里斯本 1755','Lisbon 1755'):y,x(y),y===1906?85:26,year>=y?g.ink:g.muted);
    }
    g.rect(30,108,540,147,sky,14);
    for(let k=1;k<10;k++)g.line(30+54*k,108,30+54*k,255,white,2);
    for(let k=1;k<5;k++)g.line(30,108+29*k,570,108+29*k,white,2);
    const seen=data.filter(([y,d])=>y<=year&&d<=v.dep);
    for(const [,d,u,w] of seen)glow(g,30+u*3,108+w*1.65,d<=70?g.red:d<=300?g.teal:purple,9);
    g.text(g.L('年代 ','Year ')+round(year)+'    ·    '+g.L('深度 ≤ ','Depth ≤ ')+round(v.dep)+' km    ·    '+seen.length+g.L(' 个点',seen.length===1?' dot':' dots'),300,282);
  });

  show('1.2',(g,v,i,f)=>{
    const trueH=min(2,v.t)+1.5*max(0,v.t-2), guess=v.t*v.v/2;
    const Y=h=>63+37*h;
    bands(g,[63,Y(2),Y(5),273]);
    g.text('2 km/s',109,99,g.ink);
    g.text('3 km/s',109,190,g.ink);
    g.text(g.L('回声','Echo')+'   '+v.t.toFixed(1)+' s',300,27);
    g.line(35,Y(trueH),565,Y(trueH),g.teal,6);
    g.line(35,Y(guess),565,Y(guess),g.blue,4,true);
    label(g,g.L('真实','Rock')+' '+trueH.toFixed(1)+' km',450,Y(trueH)+20,g.teal);
    label(g,g.L('估计','Guess')+' '+guess.toFixed(1)+' km',450,Y(guess)-20,g.blue);
    const d=(1-abs(2*f-1))*v.t/2;
    g.arrow(245,60,245,Y(trueH),rust,4);
    g.arrow(291,Y(trueH),291,60,rust,4);
    glow(g,f<0.5?245:291,Y(2*min(1,d)+3*max(0,d-1)),g.red);
  });

  show('3.1',(g,v,i,f)=>{
    const h=i?1:f, d=v.$t*197;
    const Y=x=>210-69*h*(exp(-(((x-300-d)/32)**2))+exp(-(((x-300+d)/32)**2)));
    g.line(40,210,560,210,gray,3,true);
    g.line(300,60,300,245,gray,2,true);
    wave(g,t=>[40+t*520,Y(40+t*520)],g.blue,6);
    for(let x=40;x<=560;x+=20)g.dot(x,Y(x),4,white,g.blue);
    glow(g,300,Y(300),g.red);
    if(!i&&h>.21)g.arrow(300,196,300,Y(300)+12,g.red,4);
    if(i)for(let dir of [-1,1])g.arrow(300+dir*(d+6),88,300+dir*(d+58),88,g.teal,5);
    g.text(g.L('绳子中间的红点','Red dot at the middle of the string'),300,276,g.ink);
  });

  show('3.2',(g,v,i,f)=>{
    const n=round(200/v.dx), count=i?n:max(1,round(f*n));
    const Y=t=>153-76*sin(t*tau), C=sqrt(70e9/2700)*v.dt/1000/v.dx;
    wave(g,t=>[55+490*t,Y(t)],gray,3);
    const dots=curve(count,(_,j)=>[55+490*j/n,Y(j/n)]);
    g.path(dots,C>1?rust:g.teal,4);
    for(let q of dots)g.dot(...q,7,C>1?rust:g.blue,white);
    const start=55+490*Math.floor(n/2)/n;
    g.arrow(start,46,start+490*C/n,46,C>1?rust:g.blue,5);
    g.line(start+490/n,22,start+490/n,68,g.muted,2,true);
    g.text(C>1?g.L('一步跑过了邻居！','One step skips a neighbor!'):g.L('两点之间','Gap between dots')+'  '+v.dx.toFixed(0)+' m',300,274,C>1?rust:g.ink);
  });

  show('3.3',(g,v,i,f)=>{
    const phase=i?v.$t:0.5*(f-1);
    g.arrow(68,40,532,40,g.muted,4);
    for(let r=0;r<3;r++)for(let j=0;j<11;j++){
      const x=60+48*j,y=104+62*r,k=tau*j/10;
      const dx=25*v.A*cos(k-phase*tau),dy=25*v.B*cos(k-phase*tau*17/30);
      g.dot(x,y,3,gray);
      g.arrow(x,y,x+dx,y,g.blue,4);
      g.arrow(x,y,x,y+dy,rust,4);
    }
    label(g,g.L('推挤 P','P • Push'),170,280,g.blue);
    label(g,g.L('横摇 S','S • Shake'),430,280,rust);
  });

  show('3.4',(g,v,i,f)=>{
    const ph=i?v.$t:-0.28*(1-f), x=200+285*ph;
    const Y=u=>101-42*cos((u-x)/285*tau);
    wave(g,t=>[30+540*t,Y(30+540*t)],g.blue);
    for(let u=x-285;u<=570;u+=285)if(u>30)g.line(u,60,u,173,gray,2,true);
    glow(g,x,59,g.gold,11);
    g.arrow(40,223,560,223,gray,3);
    g.line(200,184,200,255,g.muted,2,true);
    const q=200+87*cos(tau*ph);
    g.line(200,223,q,223,g.teal,6);
    glow(g,q,223,g.teal,11);
    g.text(g.L('浪尖往前','Crest moves ahead'),300,25,rust);
    g.text(g.L('小点来回','One dot moves back and forth'),300,278,g.teal);
  });

  show('3.5',(g,v,i,f)=>{
    const a=v.theta*PI/180, b=v.psi*PI/180;
    const shift=cos(tau*4*(i?v.$t:0.25*(f-1)));
    const track=(x,y,c)=>{
      g.line(183-x,148-y,183+x,148+y,c,4,true);
      if(hypot(x,y)>3)glow(g,183+x*shift,148+y*shift,c,10);
    };
    track(99*sin(a),-99*cos(a),rust);
    track(99*cos(a)*cos(b),99*sin(a)*cos(b),g.teal);
    g.arrow(183,148,183+126*sin(a),148-126*cos(a),g.blue,3);
    g.dot(444,146,81,sky);
    const r=sin(b);
    for(let j=1;j<=3;j++)g.dot(444,146,(18*j+11*shift)*r,'#785bab22',purple);
    g.dot(444,146,max(1,(13+7*shift)*r),purple);
    g.rect(369,242,150,10,sky,5);
    g.rect(369,242,150*r,10,purple,5);
    label(g,g.L('纸面上 P 和 SV','On paper • P & SV'),183,282,g.ink);
    label(g,g.L('朝你摇 SH','Toward you • SH'),444,282,purple);
  });

  show('3.6',(g,v,i,f)=>{
    const rad=(i?v.$t:0.1*f)*130;
    g.dot(163,157,rad,sky,g.blue);
    g.dot(163,157,7,g.red);
    g.dot(228,157,9,purple,white);
    g.line(163,158,227,158,purple,2,true);
    g.rect(177,173,116,31,'#ffffffdd',9);
    label(g,g.L('耳朵','Listener'),235,188,purple);
    const pulse=t=>{
      const x=(t-0.5)*4*PI, s=abs(x)<1e-6?1:sin(x)/x;
      return abs(x)<1e-6?0:2*s*(cos(x)-s)/x;
    };
    g.line(325,89,569,89,gray,2);
    wave(g,t=>[325+244*t,89+95*pulse(t)],purple,4);
    glow(g,325+244*rad/130,89+95*pulse(rad/130),g.red);
    for(let j=0;j<3;j++){
      g.rect(344+76*j,250-90/10**j,42,90/10**j,g.blue,1);
      g.text(['1×','10×','100×'][j],365+76*j,276,g.ink);
    }
    g.line(326,251,568,251,gray,2);
  });

  show('3.7',(g,v,i,f)=>{
    const n=round(v.nlam),c=0.7;
    // Sampled peak delays (ms) from the 2 ms lab traces, for 4 ... 24 points per wavelength.
    const delay=[28,18,12,8,6,6,4,4,2,2,2,2,2,2,2,2,2,0,0,0,0][n-4];
    const axis=x=>275+6*x;
    g.line(275,22,275,145,g.blue,3,true);
    for(let j=0;j<3;j++){
      const y=39+39*j;
      g.text([g.L('射线','Ray'),g.L('波数','Waves'),g.L('差分','Grid')][j],34,y,g.ink,22,'left');
      g.line(160,y,550,y,gray,2);
      glow(g,mix(160,axis(j===2?delay:0),i?1:f),y,[g.blue,rust,g.teal][j]);
    }
    g.text(g.L('速度','Speed'),36,185,g.ink,22,'left');
    g.line(160,183,550,183,g.blue,3);
    for(let j=1;j<=36;j++){
      const u=j/36,q=PI*u/n,k=asin(sin(c*q)/c);
      g.dot(160+390*u,183+1300*(1-q/k),4,rust);
    }
    g.text(g.L('波峰迟到 ','Delay ')+delay+' ms',300,285,g.teal);
  });

  show('3.8',(g,v,i,f)=>{
    const n=v.cmin/v.f/v.dx, Y=t=>109-59*sin(t*tau);
    wave(g,t=>[60+480*t,Y(t)],g.teal,5);
    for(let j=0;j<n;j++)if(i||j<=f*n){
      const x=60+480*j/n;
      g.line(x,42,x,176,gray,1.5);
      g.dot(x,Y(j/n),7,g.blue,white);
    }
    g.text(g.L('每波长点数 ','Dots per wave  ')+n.toFixed(1),300,210,n>=10?g.ink:rust);
    g.rect(188,248,350,22,sky,11);
    g.rect(188,248,350*(10/v.dx)**3,22,g.blue,11);
    g.text(g.L('内存','Memory'),110,259,g.ink);
  });

  show('3.9',(g,v,i,f)=>{
    const x=183,gap=4.4*v.dx,r=4.4*v.alpha*v.dt,C=r/gap;
    for(let j=-4;j<=4;j++){
      const px=x+j*gap;
      if(px<40||px>560)continue;
      g.dot(px,123,j===0?13:9,j===0?g.red:g.blue);
      if(px+gap<560)g.line(px+11,123,px+gap-11,123,gray,2,true);
    }
    const t=i?1:f;
    g.line(x+gap,63,x+gap,188,g.blue,2,true);
    g.arrow(x,78,x+r*t,78,C>Math.SQRT1_2?rust:g.teal,5);
    glow(g,x+r*t,123,g.gold);
    label(g,g.L('邻居','Neighbor'),x+gap,35,g.blue);
    g.text(g.L('一步走 ','One step  ')+(r*t/4.4).toFixed(1)+' m',300,208,g.ink);
    g.rect(58,249,484,18,sky,9);
    g.rect(58,249,484*clip(C*t/1.3),18,C*t>Math.SQRT1_2?rust:g.teal,9);
    g.line(58+484*Math.SQRT1_2/1.3,238,58+484*Math.SQRT1_2/1.3,278,g.ink,4);
  });

  show('3.10',(g,v,i,f)=>{
    bands(g,[65,250,287]);
    const a=[106,65],b=[300,250],c=[494,65];
    label(g,g.L('轻敲','Tap'),106,33,g.red);
    label(g,g.L('耳朵','Ear'),494,33,purple);
    g.dot(...a,9,g.red);g.dot(...c,9,purple);
    g.line(...a,...b,g.blue,5);g.line(...b,...c,rust,5);
    label(g,g.L('回声','Echo')+'  '+(v.$t*hypot(v.x,1200)/3000).toFixed(2)+' s',300,112,g.ink);
    if(!i)g.dot(...a,36*(1-f),'#d44e3812',g.red);
    const from=i<2?a:b, to=i<2?b:c, t=i?f:0;
    glow(g,mix(from[0],to[0],t),mix(from[1],to[1],t),g.gold,11);
  });

  function matchSpan(target, upper, span) {
    let low=0;
    for(let n=0;n<34;n++){
      const p=(low+upper)/2;
      if(span(p)<target)low=p;else upper=p;
    }
    return low;
  }
  function flag(g,x,y){
    g.line(x,y,x,y-42,g.ink,3);
    g.path([[x+1,y-42],[x+30,y-34],[x+1,y-24]],null,0,g.red);
    g.dot(x,y,6,g.ink,white);
  }
  show('4.1',(g,v,i,f)=>{
    const ray=p=>layerRay([v.v1,v.v2],[v.h,v.h],p);
    const {pts,dt}=ray(matchSpan(v.D,1/max(v.v1,v.v2),p=>ray(p).x));
    const screen=pts.map(([x,y])=>[192+12*x,35+12*y]);
    bands(g,[35,155,275],[sky,v.v2>=5?sea:peach]);
    for(let j=0;j<2;j++){
      const s=j?v.v2:v.v1;
      label(g,s.toFixed(1)+' km/s',101,89+120*j,g.ink,129);
      g.arrow(55,116+120*j,55+s*13,116+120*j,j?g.teal:g.blue,4);
    }
    g.line(...screen[0],...screen[2],gray,3,true);
    g.dot(...screen[0],8,g.blue);
    g.dot(...screen[2],8,g.teal);
    g.dot(...screen[1],8,g.gold,white);
    g.line(screen[1][0],100,screen[1][0],210,g.muted,2,true);
    follow(g,screen,f,g.blue,dt);
  });

  // A layered "cake". The smooth gradient is a circular arc clipped at the reflecting base.
  show('4.2',(g,v,i,f)=>{
    const h=3*v.dz, n=round(v.N), smooth=v.b>0;
    const c=Array.from({length:smooth?n:3},(_,k)=>smooth?2+v.b*h*(k+0.5)/n:2+k);
    const {pts,dt,x}=layerRay(c,c.map(()=>h/c.length),v.p);
    const scale=min(213/h,209/x), top=65;
    const project=([u,z])=>[316+(u-x)*scale,top+z*scale];
    const screen=reflect(pts).map(project);
    if(!smooth){
      bands(g,[0,1,2,3].map(j=>top+scale*j*v.dz));
      for(let j=0;j<3;j++){
        const y=top+scale*v.dz*(j+0.5);
        label(g,(2+j)+' km/s',73,y-9,g.ink,84,21);
        g.arrow(43,y+11,43+16*(2+j),y+11,g.ink,3);
      }
    } else {
      const wash=g.ctx.createLinearGradient(0,top,0,top+h*scale);
      wash.addColorStop(0,sky);wash.addColorStop(.48,sea);wash.addColorStop(1,peach);
      bands(g,[top,top+h*scale],[wash]);
      for(let k=1;k<n;k++){
        const y=top+h*scale*k/n;
        g.line(28,y,572,y,'#4c708736',1.5);
      }
      const r=1/(v.b*v.p),c0=2*v.p;
      const arc=curve(80,t=>{
        const u=(2+v.b*h*t)*v.p;
        return [r*(sqrt(1-c0*c0)-sqrt(1-u*u)),h*t];
      });
      const arcScreen=reflect(arc).map(project);
      g.path(arcScreen,purple,8);
      g.dot(...arcScreen.at(-1),8,purple,white);
      label(g,n+g.L(' 层',' layers'),88,top+scale*h*0.62,g.blue,112);
      label(g,g.L('弯路','Curve'),88,top+scale*h*0.83,purple,112);
    }
    g.line(28,top+h*scale,572,top+h*scale,'#966d44',5);
    const [sx]=screen[0], [rx]=screen.at(-1);
    flag(g,rx,top);
    g.dot(sx,top,9,g.gold,white);
    g.text(g.L('起点','Start'),sx-15,30,g.ink,22,'right');
    g.text(g.L('回到地面','Return'),rx<447?rx+38:rx-19,30,g.teal,22,rx<447?'left':'right',110);
    for(let j=1;j<screen.length-1;j++)if(n<=8)g.dot(...screen[j],5,g.blue,white);
    follow(g,screen,f,g.blue,[...dt,...dt.slice().reverse()],smooth?3.5:5);
  });

  show('4.3',(g,v,i,f)=>{
    const calc=p=>{
      const ray=layerRay([3,6],[2,v.h2],p);
      return [2*ray.x,2*(ray.dt[0]+ray.dt[1])];
    };
    const [x,t]=calc(v.p), intercept=t-v.p*x;
    const X=x=>116+22*x,Y=y=>263-48*y;
    g.arrow(116,263,116,25,g.ink,3);
    g.arrow(116,263,564,263,g.ink,3);
    label(g,g.L('时间','Time'),63,43,g.ink,91);
    label(g,g.L('距离','Distance'),490,288,g.ink);
    wave(g,q=>{
      const [offset,time]=calc(0.154*q);
      return [X(offset),Y(time)];
    },g.blue,5);
    const end=min(19.5,(4.8-intercept)/v.p);
    g.line(X(0),Y(intercept),X(end),Y(intercept+v.p*end),g.gold,9);
    g.dot(X(0),Y(intercept),7,g.teal,white);
    g.line(X(x),Y(t),X(x),Y(0),g.red,2,true);
    glow(g,X(x),Y(t),g.red);
    label(g,intercept.toFixed(2)+' s',62,Y(intercept),g.teal,92);
    if(i===0)glow(g,X(end*f),Y(intercept+v.p*end*f),g.gold,5);
  });

  // Integrate a ray in a linear gradient using sin(angle) = p * speed.
  function gradientRay(v0,b,p,z,steps=64){
    const c0=sqrt(max(0,1-(v0*p)**2));
    return curve(steps,t=>{
      const depth=t*(2-t)*z,st=(v0+b*depth)*p;
      return [p?(c0-sqrt(max(0,1-st*st)))/(b*p):0,depth];
    });
  }
  show('4.4',(g,v,i,f)=>{
    const top=65,h=v.h,vc=5+0.075*h,fast=vc+0.8,goal=150;
    const project=([x,z])=>[46+1.83*x,top+3.8*z];
    const section=(p,deep)=>{
      const cap=gradientRay(5,0.075,p,h);
      const layers=layerRay([vc,vc-v.dv,fast].slice(0,deep?3:2),[24-h,15,8],p);
      const path=cap.concat(layers.pts.slice(1).map(([x,z])=>[cap.at(-1)[0]+x,h+z]));
      if(deep){
        const [dx,dz]=path.at(-1);
        return path.concat(gradientRay(fast,0.04,p,(1/p-fast)/0.04).slice(1).map(([x,z])=>[dx+x,dz+z]));
      }
      return path;
    };
    const upper=gradientRay(5,.075,1/vc,h);
    const lower=section(1/(fast+0.13),true);
    const bounce=section(matchSpan(goal/2,1/vc,p=>section(p,false).at(-1)[0]),false);
    bands(g,[top,top+24*3.8,top+39*3.8,279],[sky,peach,sea]);
    const shadeStart=project([2*upper.at(-1)[0],0])[0];
    const shadeEnd=project([2*lower.at(-1)[0],0])[0];
    g.rect(shadeStart,top-10,shadeEnd-shadeStart,15,'#e8961744',6);
    flag(g,...project([goal,0]));
    g.dot(46,top,8,g.red,white);
    label(g,g.L('慢层','Slow layer'),511,185,rust,115);
    for(let j=0;j<=i;j++){
      const ray=reflect([upper,lower,bounce][j]).map(project),c=[g.blue,g.teal,rust][j];
      if(j<i)g.path(ray,c,4);else follow(g,ray,f,c);
      g.dot(...ray.at(-1),6,c,white);
    }
  });

  show('4.5',(g,v,i,f)=>{
    const b=.004,p=v.p,u=v.v0,w=u+b*v.H;
    const a=sqrt(1-(p*u)**2),d=sqrt(1-(p*w)**2);
    const T=2*log(w*(1+a)/(u*(1+d)))/b,X=2*(a-d)/(p*b);
    const pts=reflect(gradientRay(u,b,p,v.H)).map(([x,z])=>[300+4*(x-X/2),52+4*z]);
    bands(g,[52,172],[sky]);
    follow(g,pts,f);
    g.text(g.L('来回用时','Round trip')+'  '+T.toFixed(2)+' s',300,25,g.ink);
    const scale=25*(i?1:f),k=56+scale*p*X;
    g.rect(56,197,k-56,39,g.blue,5);
    g.rect(k,197,scale*(T-p*X),39,g.teal,5);
    g.line(56+25*T,180,56+25*T,249,g.ink,3);
    label(g,'pX = '+(p*X).toFixed(2)+' s',153,272,g.blue);
    label(g,'τ = '+(T-p*X).toFixed(2)+' s',430,272,g.teal);
  });

  show('4.6',(g,v,i,f)=>{
    const cx=181,cy=154,r=125,a=v.D*PI/180;
    const point=t=>[cx+r*sin(a*t),cy-r*cos(a*t)];
    g.dot(cx,cy,r,sky,g.blue);
    g.dot(cx,cy,80,sea);
    g.dot(cx,cy,39,peach);
    g.dot(cx,cy,6,g.ink);
    g.path(curve(100,point),g.teal,6);
    for(let q of [point(0),point(1)])g.line(cx,cy,...q,g.muted,2,true);
    follow(g,[point(0),point(1)],f,g.blue);
    g.dot(...point(0),8,g.gold,white);g.dot(...point(1),8,g.red,white);
    label(g,g.L('地表夹角','Angle'),448,81,g.muted);
    label(g,round(v.D)+'°',448,122,g.blue,230,33);
    label(g,g.L('穿过的距离','Path length'),448,185,g.muted);
    label(g,round(12742*sin(a/2))+' km',448,224,g.ink,242,28);
  });

  show('4.7',(g,v,i,f)=>{
    const R=v.R, z=v.z,flat=depth=>-R*log(1-depth/R),s=0.21;
    const left=(depth,t)=>[154+(R-depth)*s*sin(0.32*t),71+s*(R-(R-depth)*cos(.32*t))];
    const right=(depth,t)=>[450+127*t,71+flat(depth)*s];
    for(let [j,point] of [left,right].entries()){
      for(let k=0;k<4;k++){
        const map=(depth,t)=>point(depth,t*2-1);
        g.path(curve(40,t=>map(k*z/4,t)).concat(curve(40,t=>map((k+1)*z/4,1-t))),white,2,[sky,'#bddbf2',sea,'#93dbcc'][k]);
      }
      for(let t of [-1,-.5,0,.5,1])g.line(...point(0,t),...point(z,t),g.muted,2,true);
      glow(g,...point(z*f,0),j?g.teal:g.blue);
      label(g,round(j?flat(z):z)+' km',j?450:154,259,j?g.teal:g.blue);
    }
    label(g,g.L('弯着','Curved'),154,34,g.blue);
    label(g,g.L('铺平','Flat'),450,34,g.teal);
    g.text(g.L('同时到达','Both arrive in')+'  '+(z/v.v0).toFixed(1)+' s',300,288,g.ink);
  });

  show('4.8',(g,v,i,f)=>{
    const a=v.theta*PI/180,p=sin(a)/v.v0;
    const {pts,dt}=layerRay([v.v0,v.v0*(1+v.dv/100),v.v0],[50,100,50],p);
    const project=([x,z])=>[159+1.16*x,42+1.16*z];
    bands(g,[42,100,216,274],[sky,v.dv<0?peach:v.dv>0?sea:sky,sky]);
    const ref=reflect([[0,0],[200*tan(a),200]]).map(project);
    g.path(ref,g.muted,4,null,true);
    const ray=reflect(pts).map(project);
    follow(g,ray,f,g.blue,[...dt,...dt.slice().reverse()]);
    const t=dt.reduce((a,b)=>a+2*b,0);
    label(g,(v.v0*(1+v.dv/100)).toFixed(1)+' km/s',96,157,g.ink,128);
    label(g,g.L('用时','Travel time'),486,146,g.muted,149);
    label(g,t.toFixed(1)+' s',486,181,g.ink);
    g.dot(...ref[2],7,g.muted,white);
    g.dot(...ray.at(-1),8,g.red,white);
  });

  // Head waves use the critical angle in each layer and the remaining run along the boundary.
  function race(g,h,speed,range,i,f,chapter){
    const h1=h[0],h2=h[1],yb=chapter===9?4:4.5;
    const project=([x,z])=>[52+496*x/range,81+z*yb];
    bands(g,[81,81+h1*yb,81+(h1+h2)*yb,286]);
    const tracks=[[[0,0],[range,0]]],times=[range/speed[0]],weights=[[times[0]]];
    for(let j=1;j<=2;j++){
      const ray=layerRay(speed.slice(0,j),h.slice(0,j),1/speed[j]);
      const t=(range-2*ray.x)/speed[j];
      if(t<0)continue;
      const returnPts=ray.pts.slice().reverse().map(([x,z])=>[range-x,z]);
      tracks.push(ray.pts.concat(returnPts));
      weights.push([...ray.dt,t,...ray.dt.slice().reverse()]);
      times.push(t+2*ray.dt.reduce((a,b)=>a+b,0));
    }
    const clock=f*max(...times);
    tracks.forEach((pts,j)=>{
      const color=[g.blue,rust,g.teal][j],x=112+188*j;
      const screen=pts.map(project);
      label(g,['Pg','Pb','Pn'][j]+'  '+times[j].toFixed(1)+' s',x,32,color,175);
      follow(g,screen,clock/times[j],color,weights[j],4);
    });
    g.text(round(range)+' km',300,270,g.ink);
  }
  show('4.9',(g,v,i,f)=>race(g,[v.h,v.H-v.h],[6,6.6,8],v.X,i,f,9));
  show('4.11',(g,v,i,f)=>race(g,[v.h1,v.h2],[5,6.5,8],v.xmax,i,f,11));

  show('4.10',(g,v,i,f)=>{
    const d=12742*sin(v.delta*PI/360),p=d/10.2,s=d/6;
    const X=t=>55+0.309*t, x=55+d/19,time=s*f;
    for(let j=0;j<2;j++){
      const y=54+j*64,col=j?rust:g.blue;
      g.text(j?'S':'P',30,y,col);
      g.line(55,y,x,y,gray,4);
      glow(g,mix(55,x,clip(time/(j?s:p))),y,col);
      g.line(x,y-18,x,y+18,col,3);
    }
    g.line(55,200,560,200,gray,2);
    for(let j=0;j<2;j++){
      const t=j?s:p,col=j?rust:g.blue;
      wave(g,u=>[X(t)+u*52,200-(j?28:45)*sin(8*PI*u)*exp(-3*u)],col,3);
      g.line(X(t),215,X(t),262,col,2,true);
    }
    g.line(X(p),254,X(s),254,g.muted,3);
    g.text(round(s-p)+' s',X((p+s)/2),280);
  });

  show('A.1',(g,v,i,f)=>{
    const x=163,y=155,r=132,core=r*3480/6371;
    g.dot(x,y,r,sky,g.blue);
    g.dot(x,y,core,peach,rust);
    g.dot(x,y,r*1221.5/6371,g.gold,white);
    const probe=(i?v.R:6371+(v.R-6371)*f)*r/6371;
    g.line(x,y,x+r,y,g.muted,2,true);
    glow(g,x+probe,y,g.ink);
    label(g,probe>core?g.L('固体地幔','Solid mantle'):g.L('液体外核','Liquid core'),440,39,g.ink);
    g.rect(325,79,235,178,probe>core?sky:peach,14);
    for(let j=0;j<2;j++){
      const c=j?rust:g.blue,y=122+89*j;
      g.text(j?'S':'P',350,y,c);
      if(j&&probe<=core){
        g.line(439,y-16,471,y+16,rust,5);
        g.line(439,y+16,471,y-16,rust,5);
        continue;
      }
      for(let n=0;n<12;n++){
        const a=tau*(n/6-f);
        g.dot(382+n*14+(j?0:8*cos(a)),y+(j?22*cos(a):0),4.6,c);
      }
    }
    label(g,'R = '+round(v.R)+' km',444,281,g.ink);
  });

  show('B.1',(g,v,i,f)=>{
    const x=297,y=155,w=68*v.h,scale=0.43;
    g.rect(x-w,y-w,2*w,2*w,sky,3,g.blue);
    for(let j=-1;j<=1;j++){
      for(let k=-1;k<=1;k++){
        if(!j&&!k)continue;
        const X=w*j,Y=w*k;
        const dx=scale*(1.5*X+v.s*Y),dy=scale*(0.8*Y+v.s*X);
        g.arrow(x+X,y-Y,x+X+dx,y-Y-dy,g.teal,4);
        glow(g,x+X+f*dx,y-Y-f*dy,g.teal,4);
      }
    }
    const patch=[[-1,-1],[-1,1],[1,1],[1,-1],[-1,-1]].map(([u,vv])=>[
      x+0.48*w*(u+scale*v.s*vv),y-0.48*w*(vv+scale*v.s*u)
    ]);
    g.path(patch,rust,4,'#ffdfac99');
    label(g,g.L('盒子边长','Side length'),513,125,g.muted,143);
    g.text((2*v.h).toFixed(1),513,159,g.ink,28);
    label(g,g.L('向外的风','Outward flow'),85,125,g.muted,143);
    g.text((2.9*(2*v.h)**3).toFixed(1),85,159,g.teal,28);
  });

  show('B.2',(g,v,i,f)=>{
    const a=[147,204],b=[300,204],c=[300+153*cos(v.dphi),204-153*sin(v.dphi)];
    g.path(curve(80,t=>[300+153*cos(t*PI),204-153*sin(t*PI)]),gray,2,null,true);
    g.arrow(...a,...b,g.blue,12);
    g.arrow(...b,mix(b[0],c[0],i?1:f),mix(b[1],c[1],i?1:f),rust,8);
    const d=i?c:[mix(b[0],c[0],f),204],length=hypot(a[0]-d[0],a[1]-d[1]);
    g.line(...a,a[0],238,gray,2,true);
    g.line(...d,d[0],d[1]+34,gray,2,true);
    if(length>4)g.arrow(a[0],238,d[0],d[1]+34,g.teal,6);else glow(g,a[0],238,g.teal,4);
    glow(g,...a,g.blue);glow(g,...d,rust);
    g.text(g.L('起点到终点','Start to finish')+'   '+(length/76.5).toFixed(3)+' m',300,282,g.teal);
  });

  // Rays of the same linear slowness field as C.1, advanced by equal travel times.
  show('C.1',(g,v,i,f)=>{
    const a=v.a/100,angle=v.ang*PI/180;
    const x=300,y=153,s=5.05,step=(i?18:8+10*f)/60;
    g.rect(34,48,532,212,'#e7f5ff',18);
    for(let j=1;j<=9;j++)g.line(34+53.2*j,48,34+53.2*j,260,white,1.5);
    for(let j=1;j<4;j++)g.line(34,48+53*j,566,48+53*j,white,1.5);
    if(a===0)g.text(g.L('一样快','Equal speeds'),300,25,g.ink);
    const gx=a*cos(angle)/20,gy=a*sin(angle)/20;
    const rings=Array.from({length:6},()=>[]);
    for(let k=0;k<=88;k++){
      let u=0,w=0,theta=tau*k/88;
      for(let j=1;j<=60;j++){
        const slow=1+gx*u+gy*w;
        const d=step/slow;
        const turn=d*(gy*cos(theta)-gx*sin(theta))/slow;
        u+=d*cos(theta+turn/2);
        w+=d*sin(theta+turn/2);
        theta+=turn;
        if(j%10===0)rings[j/10-1].push([x+s*u,y-s*w]);
      }
    }
    rings.forEach((ring,j)=>g.path(ring,j===5?g.blue:g.teal,j===5?5:2.5));
    glow(g,x,y,g.red);
    if(a>0){
      const dx=198*cos(angle),dy=-130*sin(angle);
      label(g,g.L('慢','Slower'),x+dx,y+dy,rust,94);
      label(g,g.L('快','Faster'),x-dx,y-dy,g.blue,94);
    }
  });

  show('D.1',(g,v,i,f)=>{
    const b=(v.v2-v.v1)/v.h;
    const stop=v.p?min(v.h,(1/v.p-v.v1)/b):v.h;
    const ray=gradientRay(v.v1,b,v.p,stop);
    const turn=stop<v.h;
    const pts=(turn?reflect(ray):ray).map(([x,z])=>[51+x*6.15,90+6.15*z]);
    const wash=g.ctx.createLinearGradient(0,90,0,213);
    wash.addColorStop(0,sky);wash.addColorStop(1,peach);
    bands(g,[90,213],[wash]);
    const dt=pts.slice(1).map(([x,y],j)=>{
      const [x0,y0]=pts[j],speed=v.v1+b*((y+y0)/2-90)/6.15;
      return hypot(x-x0,y-y0)/speed;
    });
    follow(g,pts,f,g.blue,dt);
    if(turn)g.dot(...pts[64],7,g.gold,white);
    label(g,g.L('慢','Slow')+'  3 km/s',463,52,g.ink,192);
    label(g,g.L('快','Fast')+'  5 km/s',463,255,rust,192);
  });

  show('E.1',(g,v,i,f)=>{
    const n=2*round((v.N-1)/2)+1,offset=round(v.tau/v.dt);
    const X=j=>37+j*9;
    const input=curve(40,(_,j)=>exp(-0.5*((j*v.dt-.2)/.05)**2)-.6*exp(-.5*((j*v.dt-.55)/.07)**2));
    const y=curve(39+n,(_,j)=>Array.from({length:n},(_,k)=>input[j-k]||0).reduce((a,b)=>a+b,0)/n);
    const end=i===2?14:i===1?round(10+4*f+18*sin(f*PI)):round(10*f);
    const right=min(40,end),left=max(0,right-n+1);
    g.line(34,93,568,93,gray,2);
    g.line(34,236,568,236,gray,2);
    g.rect(X(left)-5,28,(right-left)*9+10,116,'#ffe29688',5,g.gold);
    g.path(input.map((u,j)=>[X(j),93-56*u]),g.blue,4);
    for(let j=left;j<=right;j++)g.dot(X(j),93-56*input[j],4,g.blue,white);
    g.path(y.map((u,j)=>[X(j+offset),236-56*u]),g.teal,4);
    glow(g,X(end+offset),236-56*y[end],g.teal,7);
    g.text(g.L('窗口','Window')+' × '+n,482,54,g.ink);
    g.text('+'+v.tau.toFixed(2)+' s',481,199,g.teal);
  });

  show('E.2',(g,v,i,f)=>{
    const T=i?v.T:0.1+0.4*f;
    const len=round(T*128);
    const input=curve(len-1,(_,j)=>cos(tau*v.f1*j/128));
    g.line(46,74,558,74,gray,2);
    g.rect(46,29,512*T/3,90,sky,5);
    g.path(input.map((u,j)=>[46+512*j/(3*128),74-34*u]),g.blue,3);
    g.line(46,252,558,252,gray,2);
    for(let k=0;k<=10;k++)g.text(k,46+51.2*k,277,k===5?rust:g.muted);
    g.line(302,146,302,252,g.gold,3,true);
    const spectrum=curve(80,(u,k)=>{
      let a=0,b=0;
      for(let j=0;j<len;j++){
        const ph=tau*k*j/1024;
        a+=input[j]*cos(ph);
        b+=input[j]*sin(ph);
      }
      return [46+512*u,252-188*hypot(a,b)/len];
    });
    g.path(spectrum,g.teal,4);
    g.text(T.toFixed(1)+' s',108,147,g.blue);
    g.text('Hz',550,204,g.muted);
  });

  show('E.3',(g,v,i,f)=>{
    const phi=v.theta*PI/180;
    const shape=x=>82*exp(-(((x-300)/135)**2));
    const dot=x=>[x,154-shape(x)*cos((x-300)*tau/67.5+phi)];
    g.line(33,154,567,154,gray,2);
    g.line(300,47,300,259,gray,2,true);
    for(let sign of [-1,1])wave(g,t=>[33+534*t,154+sign*shape(33+534*t)],g.teal,4);
    wave(g,t=>dot(33+534*t*(i?1:f)),g.blue,4);
    glow(g,...dot(i?300:33+534*f),rust);
    g.text(round(v.theta)+'°',300,279,g.ink,24);
  });
})();
