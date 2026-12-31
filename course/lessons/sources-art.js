// Small visual experiments accompanying the full source, recurrence and instrument labs.
(() => {
  'use strict';
  const {sin,cos,abs,PI,sqrt,exp,round,max,min,pow} = Math;
  const tau=2*PI, rad=PI/180;
  const ice='#e5f1ff', mint='#cbefe6', cream='#ffebbf', gray='#d5e3eb', plum='#8151b6', sun='#c05d10';
  const series=(n,fn)=>Array.from({length:n+1},(_,j)=>fn(j/n,j));
  const clamp=x=>max(0,min(1,x));
  const txt=(g,s,x,y,w=240,col=g.ink,size=22)=>g.text(s,x,y,col,size,'center',w);
  function star(g,x,y,r=15) {
    g.path(series(16,(_,j)=>[x+cos(j*PI/8)*r*(j%2?.52:1),y+sin(j*PI/8)*r*(j%2?.52:1)]),sun,2,'#ffd269');
  }
  function receiver(g,x,y) {
    g.dot(x,y,12,'#eb701c','#fff');
    g.dot(x-3,y-3,3,'#ffdfba');
  }
  function meter(g,x,y,w,amount,color,h=22) {
    g.rect(x,y,w,h,'#e1ebf1',h/2);
    if(amount>0)g.rect(x,y,clamp(amount)*w,h,color,h/2);
  }
  function rings(g,x,y,r,p,col,n=3) {
    const ctx=g.ctx;
    ctx.save();
    for(let k=0;k<n;k++){
      const t=(p+k/n)%1;ctx.globalAlpha=.88-.76*t;
      g.dot(x,y,r*t,null,col);
    }
    ctx.restore();
  }
  function frame(g,x,y,w,h,paint){
    const c=g.ctx;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();paint();c.restore();
  }
  function trace(g,signal,f,label) {
    g.rect(302,57,273,205,'#f1f6fa',21,gray);
    for(let x=334;x<572;x+=35)g.line(x,69,x,250,gray,1);
    for(let y=90;y<251;y+=35)g.line(315,y,561,y,gray,1);
    g.line(316,160,560,160,'#99afc1',2,true);
    const points=series(140,u=>[318+240*u,160-signal(u)]);
    const length=3+round(clamp(f*1.26)*138);
    g.path(points,'#b5c9db',3);
    g.path(points.slice(0,length),g.blue,5);
    g.dot(...points[length-1],6,g.blue,'#fff');
    txt(g,label,438,31,270);
  }
  // The station moves around the same double couple. A negative sign flips the trace.
  window.illustrate('9.1',(g,{az},i,f,p)=>{
    const a=az*rad,amp=cos(2*a),x=153,y=159;
    for(let j=0;j<4;j++){
      const pts=series(60,u=>{
        const t=j*PI/2+(u-.5)*PI/2,r=98*abs(cos(2*t));
        return [x+r*cos(t),y-r*sin(t)];
      });
      g.path(pts,j%2?plum:g.blue,3,j%2?'#e4d1fa':'#bbdbff');
    }
    rings(g,x,y,116,p,g.teal,2);
    g.dot(x,y,113,null,'#b3c8d7');
    g.line(x,y,x+113*cos(a),y-113*sin(a),sun,3,true);
    star(g,x,y);
    receiver(g,x+113*cos(a),y-113*sin(a));
    txt(g,round(az)+'°',153,290,220,sun);
    trace(g,u=>u<.22||u>.78?0:amp*78*sin((u-.22)/.56*PI)**2,f,
      g.L('记录下的晃动','Recorded motion'));
    txt(g,abs(amp)<.01?g.L('没有这一下','No pulse'):amp>0?g.L('向上','Up'):g.L('向下','Down'),438,287,245,g.blue);
  });

  // Lower-hemisphere equal-area map at a 45 degree dip.
  function globe(g,x,y,r,az,rake,dots) {
    const a=az*rad,b=rake*rad,k=Math.SQRT1_2;
    const n=[k*cos(a),-k*sin(a),k],s=[cos(b)*sin(a)-sin(b)*k*cos(a),cos(b)*cos(a)+sin(b)*k*sin(a),sin(b)*k];
    function amp(u,v){
      const z=u*u+v*v-1, h=sqrt(1-z);
      const proj=w=>w[0]*h*u+w[1]*h*v+w[2]*z;
      return proj(n)*proj(s);
    }
    g.dot(x,y,r,dots?'#f1f7fb':'#c9e6ff');
    if(dots){
      for(let j=1;j<=5;j++)for(let l=0;l<j*6;l++){
        const t=(l+.21)*tau/(6*j),u=cos(t)*j*.18,v=sin(t)*j*.18,vv=amp(u,v);
        g.dot(x+r*u,y-r*v,2.2+abs(vv)*7,vv>0?'#da5a22':g.blue);
      }
    } else {
      // Use short horizontal runs for the two compressional regions.
      for(let row=1-r;row<r;row+=2){
        let start=null;
        for(let j=-r;j<=r;j++){
          const hit=j*j+row*row<r*r && amp(j/r,-row/r)>0;
          if(hit && start===null)start=j;
          if(!hit && start!==null){
            g.rect(x+start,y+row-1,j-start,2.3,'#ffb770'); start=null;
          }
        }
      }
    }
    for(const v of [n,s]){
      const l=Math.hypot(v[0],v[1]),u=[v[1]/l,-v[0]/l,0],w=[v[2]*v[0]/l,v[2]*v[1]/l,-l];
      g.path(series(90,t=>{
        const h=1/sqrt(1-sin(PI*t)*w[2]);
        return [x+r*h*(cos(PI*t)*u[0]+sin(PI*t)*w[0]),y-r*h*(cos(PI*t)*u[1]+sin(PI*t)*w[1])];
      }),g.ink,2.8);
    }
    g.dot(x,y,r,null,g.ink);
  }
  window.illustrate('9.2',(g,{rake},i,f)=>{
    const a=rake*rad,dx=cos(a)-sin(a),dy=-cos(a)-sin(a);
    // A sliding tile on an inclined face. Diagonals give along-strike and up-dip directions.
    const tile=(x,y,w,h)=>[[x-w,y],[x,y-h],[x+w,y],[x,y+h]];
    const tx=149,ty=149;
    const plate=tile(tx,ty,122,88);
    g.path([plate[0],plate[3],plate[2],[271,171],[149,259],[27,171]],'#547398',2,'#92b5d7');
    g.path(plate,'#547398',2,'#d9e9f6');
    for(let j=-1;j<=1;j++){
      g.line(92+j*30,105-j*22,206+j*30,193-j*22,'#96b9d7',2,true);
    }
    const h=37*(i===0?f:1),x=tx+h*dx,y=ty+h*.72*dy;
    const front=tile(x,y-13,61,44);
    g.path([front[0],front[3],front[2],[x+61,y],[x,y+44],[x-61,y]],sun,2,'#efa749');
    g.path(front,sun,2,cream);
    g.arrow(x-24*dx,y-13-18*dy,x+27*dx,y-13+20*dy,g.red,6);
    txt(g,g.L('看石块滑动','Watch the slide'),149,30);
    globe(g,443,151,101,0,rake,false);
    g.dot(443,151,4,g.ink);
    txt(g,g.L('从下半球看','Lower half'),443,30);
    txt(g,g.L('斜坡','Slope')+' ↘',150,284,190,g.muted);
    txt(g,g.L('橙色先被挤','Orange squeezes first'),443,284,256,sun);
  });
  window.illustrate('9.3',(g,{rake},i,f)=>{
    const strength=sin(rake*rad)*(i===0?f:1);
    globe(g,157,151,111,30,rake,true);
    g.dot(157,151,12,null,g.ink);
    g.line(170,151,341,106,g.muted,2,true);
    g.line(170,151,341,196,g.muted,2,true);
    g.rect(320,91,255,120,'#fff',18,gray);
    for(const dir of [-1,1]){
      const a=447+dir*65,b=447+dir*(65-34*strength);
      g.dot(a,156,11,'#f0f4fa','#abc1d2');
      g.dot(b,156,15,strength>0?'#da5a22':abs(strength)<.01?g.muted:g.blue,'#fff');
      g.arrow(a,120,b,120,strength>0?sun:g.blue,4);
    }
    txt(g,g.L('正下方的一对小珠','A pair just below'),447,55,245);
    txt(g,abs(strength)<.01?g.L('不挤也不拉','No push or pull'):strength>0?g.L('靠近','Closer'):g.L('分开','Farther apart'),447,248,230);
    txt(g,g.L('球心指向正下方','Center points down'),157,286,276,g.muted);
  });
  window.illustrate('9.4',(g,{phi},i,f)=>{
    const a=phi*rad,dx=cos(a),dy=sin(a);
    const dt=20/2.45*(1-.7*dx);
    const x=300+240*dx,y=150-101*dy;
    frame(g,20,26,560,175,()=>{
      const u=f;
      for(let k=0;k<=5;k++) {
        const time=u-.2*k;
        if(time>0)g.dot(191+43.6*k,150,312*time,null,'#6eadde');
      }
    });
    g.line(191,150,409,150,'#b4c8d8',10);
    g.line(191,150,191+218*f,150,g.teal,10);
    for(let k=0;k<6;k++)g.dot(191+43.6*k,150,7,.2*k<=f?g.teal:g.muted,'#fff');
    g.arrow(194,186,402,186,g.teal,5);
    g.line(300,150,x,y,sun,2,true);
    receiver(g,x,y);
    const lx=min(514,max(86,x)),ly=y<75?y+33:y-33;
    g.rect(lx-60,ly-15,120,30,'#fff9eb',10);
    txt(g,g.L('接收点','Listener'),lx,ly,115,sun);
    g.rect(28,213,544,79,'#e9f2fa',15);
    txt(g,g.L('收到的六声','Six taps'),112,237,152);
    txt(g,dt.toFixed(2)+' s',112,267,152,g.blue);
    const gap=330*dt/(20/2.45*1.7);
    g.line(203,254,541,254,'#99afc1',2);
    for(let j=0;j<6;j++) {
      const xx=208+gap*j/5;
      g.line(xx,236,xx,272,j/5<=f?g.blue:'#8bb5db',6);
    }
  });
  window.illustrate('9.5',(g,{a,D,$t},i,f)=>{
    const r=a*8.6,dx=43*D*(i===0?f:1),amount=5*D/a;
    rings(g,154,150,121,$t,g.blue,3);
    g.dot(154,150,r,ice,g.blue);
    g.line(154-r,150,154+r,150,'#7f9fbb',2,true);
    for(const d of [-1,1])g.arrow(154-d*dx,150-d*18,154+d*dx,150-d*18,sun,5);
    g.line(154-r,257,154+r,257,g.ink,2);
    for(const d of [-1,1])g.line(154+d*r,251,154+d*r,263,g.ink,2);
    txt(g,g.L('宽 ','Width ')+(2*a).toFixed(0)+' km',154,284);
    txt(g,g.L('滑了 ','Slip ')+D.toFixed(1)+' m',440,77,258,sun,25);
    txt(g,g.L('放松了多少？','Stress released'),440,135,252);
    meter(g,313,163,254,amount*1.65,g.blue,34);
    g.line(523,154,523,205,g.ink,2,true);
    txt(g,(7/16*30*PI*D/a).toFixed(2)+' MPa',440,232,230,g.blue,27);
  });
  window.illustrate('9.6',(g,{eta,$t},i,f)=>{
    const n=round(eta*10);
    for(let j=0;j<10;j++){
      const x=57+54*j;
      const b=j<n;
      const width=i===0?54-12*f:42;
      g.rect(x-width/2,36,width,49,b?g.blue:g.teal,i===0?9*f:9);
      g.line(x-12,43,x+11,43,b?'#8cc4fc':'#75d3bb',3);
    }
    const edge=30+n*54;
    g.arrow((30+edge)/2,94,153,131,g.blue,4);
    g.arrow((570+edge)/2,94,447,131,g.teal,4);
    rings(g,153,194,59,i===0?f*$t:$t,g.blue,4);
    star(g,153,194,11+eta*11);
    g.rect(380,150,135,88,mint,13,g.teal);
    const crack=[[444,151],[431,175],[459,188],[438,209],[455,237]];
    g.path(crack,g.teal,3+(1-eta)*9);
    txt(g,g.L('波带走 ','Waves  ')+n+'/10',153,278,250,g.blue,24);
    txt(g,g.L('撕开岩石 ','Breaking rock  ')+(10-n)+'/10',447,278,270,g.teal,24);
  });
  window.illustrate('9.7',(g,{mw,$t},i,f,p)=>{
    const km=5+195*(.1+.8*$t);
    const value=3.5+1.5*mw-3.5*Math.log10(km/10);
    const x=56+km*2.48;
    g.rect(23,22,554,193,ice,18);
    const ground=156;
    frame(g,23,23,554,193,()=>{
      g.path([[23,133],[127,54],[173,108],[228,78],[328,153],[461,98],[577,139],[577,184],[23,184]],null,0,'#cde4e9');
      g.rect(23,ground,554,60,'#e5c494');
      g.line(23,ground,577,ground,g.teal,6);
      g.line(23,184,577,184,'#caa66a',3);
      rings(g,56,196,518,p,g.red,6);
    });
    star(g,56,193,18);
    const home=x+(value-4)*1.6*sin(tau*3.5*p);
    g.rect(home-31,111,62,43,'#fff9e3',3,g.ink);
    g.path([[home-41,111],[home,79],[home+41,111]],g.ink,3,'#f27254');
    g.rect(home-19,127,14,27,g.teal,3);g.rect(home+4,123,17,16,'#93cafa',3,g.ink);
    g.rect(home-52,31,104,35,'#fff',12);
    txt(g,round(km)+' km',home,48,98);
    txt(g,'M '+mw.toFixed(1),91,261,123,g.red,25);
    meter(g,173,244,392,(value-4)/10,g.blue,31);
    txt(g,g.L('小屋的晃动','Shaking at the house'),365,227,302,g.blue,21);
  });
  window.illustrate('9.8',(g,{N},i,f)=>{
    const n=4*round(N/4),side=206,w=side/n;
    const tmax=20/(2*3.5*.8), duration=tmax+1;
    const pulse=(t,k)=>max(0,1-2*abs(t-abs((k+.5)/n-.5)*2*tmax-.5));
    const time=duration*f;
    const vals=series(190,u=>{
      let h=0;
      for(let k=0;k<n;k++)h+=pulse(u*duration,k);
      return h;
    });
    const peak=max(...vals);
    for(let k=0;k<n;k++){
      const delay=abs((k+.5)/n-.5)*2*tmax;
      const shade=delay/tmax;
      const slipped='rgb('+round(99-shade*89)+','+round(210-shade*94)+','+round(187-shade*68)+')';
      const color=time<delay?'#dae6ee':pulse(time,k)>.08?g.gold:slipped;
      for(let j=0;j<n;j++)g.rect(34+k*w,58+j*w,w-1,w-1,color,1);
    }
    g.arrow(130,151,43,151,g.ink,4);
    g.arrow(144,151,231,151,g.ink,4);
    txt(g,g.L('从中间开始','Start in the middle'),137,30,232);
    txt(g,n+' × '+n,137,286,200,g.teal);
    txt(g,g.L('叠在一起','Add the waves'),422,30);
    g.rect(276,58,298,206,'#eef5fa',16);
    const points=vals.map((z,j)=>[292+264*j/190,238-149*z/peak]);
    g.line(293,238,555,238,'#9db2c3',2);
    for(let k=0;k<n/2;k++){
      g.path(series(120,u=>[292+264*u,238-149*2*pulse(u*duration,k)/peak]),'#e9a441',2);
    }
    g.path(points,'#a5c5df',3);
    g.path(points.slice(0,round(f*190)+1),g.blue,5);
    g.dot(...points[round(f*190)],6,g.blue,'#fff');
    txt(g,g.L('时间','Time')+' →',422,286,250,g.muted);
  });
  window.illustrate('9.9',(g,{v},i,f,p)=>{
    const q=30*v/31.5576;
    const phase=i===0?p:i===1?1+f+2.5*f*f:4.5+6*f-2*f*f;
    txt(g,g.L('两块岩石','Two rocks'),172,34);
    const shift=phase*32;
    for(const d of [-1,1]){
      const y=d<0?66:152;
      g.rect(36,y,272,83,d<0?'#9fc7df':'#b6d9ca',11,g.ink);
      frame(g,41,y+6,262,71,()=>{
        for(let j=-2;j<11;j++){
          const x=40+36*j+((-d*shift)%36);
          g.line(x,y+76,x+38,y+8,d<0?'#80adca':'#9cc4b0',6);
        }
      });
      const l=27+v*1.11;
      g.arrow(172+d*l,y+41,172-d*l,y+41,g.ink,6);
    }
    g.line(42,151,303,151,'#f39249',3+q*.15);
    for(let j=0;j<7;j++){
      const r=(.58+.42*cos(j+phase*tau))*q*.22+2;
      g.dot(61+37*j,151,r,'#e85125');g.dot(61+37*j,151,r*.6,'#ffe88f');
    }
    txt(g,round(v)+g.L(' 毫米 / 年',' mm / year'),172,273,270);
    txt(g,g.L('每秒生出的热','Heat per second'),458,85,214,sun);
    meter(g,358,126,200,q/62,'#eb622d',42);
    txt(g,q.toFixed(1)+' mW/m²',458,213,222,sun,24);
  });
  window.illustrate('9.10',(g,{th},i,f,p)=>{
    const a=th*rad,R=cos(2*a),D=1/(1-.6*cos(a));
    const x=150+109*cos(a),y=161-109*sin(a);
    g.dot(150,161,109,ice,'#b0c9db');
    for(let k=0;k<4;k++){
      const part=(p+.25*k)%1;
      g.dot(150+45*(1-part),161,part*75,null,'#65a8d1');
    }
    g.line(150,161,x,y,sun,2,true);
    g.arrow(102,161,218,161,g.teal,6);
    star(g,150,161);
    receiver(g,x,y);
    txt(g,g.L('裂缝往右开','Crack moves right'),150,25,260,g.teal);
    txt(g,round(th)+'°',150,287,215,sun);
    trace(g,u=>R*D*34*exp(-(((u-.55)*D/.16)**2)),f,g.L('同一次地震','Same quake'));
    txt(g,abs(R)<.01?g.L('没有晃动','No pulse'):g.L('波峰相对高度 ','Relative peak ')+(R*D).toFixed(2),438,286,268,g.blue);
  });

  function spring(g,x0,y0,x1,y1,color=g.ink) {
    const h=x0!==x1;
    const pts=[[x0,y0]];
    for(let j=0;j<=16;j++){
      const u=.1+.8*j/16;
      const d=(j===0||j===16)?0:(j%2?9:-9);
      pts.push([x0+u*(x1-x0)+(h?0:d),y0+u*(y1-y0)+(h?d:0)]);
    }
    pts.push([x1,y1]);
    g.path(pts,color,3.5);
  }
  window.illustrate('10.1',(g,{$t},i,f)=>{
    // Four slips per model cycle. Show the first jump in slow motion.
    const u=$t*4,slipped=u>=1,extension=u-(slipped?1:0);
    const x=50+(slipped?103:0),handle=278+103*u,y=158;
    g.rect(26,201,548,38,'#debc8f',8);
    g.line(29,201,571,201,'#906539',4);
    for(let j=0;j<7;j++)g.line(51+j*75,216,78+j*75,216,'#caa26d',5);
    g.rect(50,189,103,9,'#c49b64',3);
    g.rect(x,124,103,75,'#fff0d2',9,sun);
    g.rect(x,124,35,75,'#ef8672',8);
    g.line(x+35,126,x+35,197,sun,2);
    g.line(x+53,140,x+85,140,'#e8bb74',4);
    spring(g,x+103,y,handle,y,plum);
    g.rect(handle-5,130,12,56,g.ink,5);
    g.arrow(handle+13,y,handle+61,y,g.teal,5);
    // Hand with thumb and three fingers closes on the handle.
    const handX=handle+(i===0?(1-f)*80:0);
    g.rect(handX-11,99,53,38,'#f2b669',10,'#a66116');
    for(let j=0;j<3;j++)g.rect(handX-10+13*j,116,14,26,'#ffcf8a',7,'#a66116');
    g.rect(handX-22,102,24,18,'#ffcf8a',8,'#a66116');
    g.rect(handX+26,94,28,45,g.teal,6);
    txt(g,g.L('拉力','Pull'),82,55,116,g.blue,24);
    meter(g,155,41,382,(1+.3*extension)/1.3,g.blue,27);
    g.line(537,30,537,79,g.red,6);
    if(i===2&&slipped){
      g.arrow(53,163,139,163,g.red,5);
      for(let j=0;j<3;j++)g.line(73+j*14,124-j*3,84+j*14,133-j*3,g.gold,4);
    }
    txt(g,i===2&&slipped?g.L('滑了一步，拉力变小','The pull drops as it slips'):g.L('桌面摩擦把橡皮拽住','Friction holds the eraser'),300,272,536,i===2?g.red:g.ink,24);
  });
  window.illustrate('10.2',(g,{phi},i,f,p)=>{
    const a=phi*rad,x=162,y=153;
    // Fixed-radius angular samples use the lab's shear + friction × normal stress.
    const effect=t=>sin(2*(t-a))-.4*cos(2*(t-a));
    g.dot(x,y,120,'#f6fafc',gray);
    g.line(x,31,x,275,gray,2,true);
    g.line(x-120,y,x+120,y,gray,2,true);
    rings(g,x,y,103,p,g.muted,2);
    for(let j=0;j<72;j++){
      const t=j*tau/72,dx=sin(t),dy=-cos(t),m=effect(t),r=54+56*abs(m);
      g.line(x+54*dx,y+54*dy,x+r*dx,y+r*dy,m>0?g.blue:'#e48027',4);
    }
    star(g,x,y,22);
    const val=effect(PI/2),col=val>.0001?g.blue:val<-.0001?sun:g.muted;
    g.line(x+93,y,358,87,g.muted,2,true);
    g.line(x+93,y,358,219,g.muted,2,true);
    g.dot(x+93,y,10,col,g.ink);
    g.dot(453,151,88,'#fff',gray);
    const dx=sin(a),dy=-cos(a),ox=-dy,oy=dx;
    const segment=(j,k)=>[453+j*dx+k*ox,151+j*dy+k*oy];
    g.path([segment(-68,0),segment(68,0)],g.ink,6);
    for(const d of [-1,1]){
      const len=36*abs(val);
      g.arrow(...segment(-len*d,34*d),...segment(len*d,34*d),col,5);
    }
    txt(g,g.L('邻居的裂缝','Nearby crack'),452,34,235);
    txt(g,abs(val)<.03?g.L('变化很小','Little change'):val>0?g.L('更容易滑','Easier to slip'):g.L('更难滑','Harder to slip'),452,275,248,col,25);
    txt(g,g.L('从上往下看','View from above'),161,293,248,g.muted,21);
  });
  window.illustrate('10.3',(g,{W,lam},i,f)=>{
    const mean=W*lam;
    let pmf=exp(-mean),sum=pmf,threshold=1;
    while(sum<.95 && threshold<100){pmf*=mean/threshold;sum+=pmf;threshold++;}
    const count=mean*(i===0?.15+.85*f:1);
    const x=73,y=253;
    g.rect(x-12,43,187,218,'#edf7fb',26,'#86aabe');
    g.rect(x-19,33,201,23,'#d5edf7',8,'#86aabe');
    for(let k=0;k<Math.ceil(count);k++){
      const h=clamp(count-k);
      const px=x+34+45*(k%3),py=228-43*Math.floor(k/3);
      const yy=py-(1-h)*185;
      g.dot(px,yy,19,g.teal,'#fff');
      g.dot(px-5,yy-6,4,'#a1ded1');
    }
    txt(g,g.L('平均 ','Average ')+mean.toFixed(1),153,285,215,g.teal,23);
    txt(g,round(W)+g.L(' 天',' days'),426,47,250,g.ink,28);
    for(let j=0;j<30;j++){
      const xx=314+j%10*23,yy=80+26*Math.floor(j/10);
      g.rect(xx,yy,18,21,j<W?g.blue:gray,4);
    }
    // Alarm threshold of the Poisson tail with alpha = .05.
    const c=421;
    g.path([[c-18,224],[c-11,215],[c-11,204],[c-8,196],[c,193],[c+8,196],[c+11,204],[c+11,215],[c+18,224]],sun,2,cream);
    g.dot(c,229,5,sun);
    for(const d of [-1,1]){
      g.line(c+21*d,193,c+30*d,184,sun,3);
      g.line(c+24*d,208,c+37*d,207,sun,3);
    }
    txt(g,g.L('至少 '+threshold+' 颗才响铃','Bell at '+threshold+' or more'),425,264,284,sun,23);
  });
  window.illustrate('10.4',(g,{a,w},i,f)=>{
    const begin=52+15*a,end=begin+15*w;
    const actual=i===0?.1+.9*f:1;
    const prob1=1-exp(-w/20),prob2=1-exp(-PI*((a+w)**2-a*a)/1600);
    g.arrow(46,79,563,79,g.ink,3);
    for(let j=0;j<=30;j+=5)g.line(52+15*j,71,52+15*j,88,g.ink,2);
    g.rect(begin,59,end-begin,39,'#a7e4d5',5,g.teal);
    txt(g,w.toFixed(0)+g.L(' 年',' yr'),(begin+end)/2,79,max(55,end-begin-7),g.teal);
    g.dot(52,79,9,'#ee862a','#fff');
    txt(g,g.L('上次地震','Last quake'),90,31,150,sun);
    txt(g,g.L('已经等了 '+a.toFixed(0)+' 年',a.toFixed(0)+' yr since quake'),300,125,459,g.muted);
    for(const [j,v,label,color] of [[0,prob1,g.L('每次重来','Fresh dice'),g.blue],[1,prob2,g.L('记得多久','Remembers'),sun]]){
      const y=187+j*65;
      txt(g,label,99,y,152,color);
      meter(g,184,y-14,297,v*actual,color,28);
      txt(g,round(v*100)+'%',534,y,83,color,25);
    }
  });
  window.illustrate('10.5',(g,{$t},i,f)=>{
    const days=$t*30,rate=100/pow(.1+days,1.1);
    const density=rate/(100/pow(.1,1.1));
    const n=round(300*sqrt(density));
    g.rect(27,63,546,149,ice,17);
    for(let j=0;j<n;j++){
      const x=40+abs((sin((j+1)*247.55)*84342)%519);
      const y=74+((abs(sin(j*19.76)*54261)+f*248)%124);
      g.line(x,y,x-2,y+6,'#82b5dd',2); g.dot(x-2,y+7,3,g.blue);
    }
    txt(g,g.L('第 '+days.toFixed(1)+' 天','Day '+days.toFixed(1)),300,30,457,g.ink,26);
    txt(g,g.L('此刻的快慢','Current rate'),145,254,220,g.muted);
    txt(g,rate.toFixed(1)+g.L(' 次 / 天',' per day'),412,253,296,g.blue,26);
    txt(g,g.L('点的疏密表示快慢','Denser dots mean more frequent shocks'),300,289,540,g.muted,20);
  });

  function gauge(g,base,relative,damping){
    const x=149,top=base-88,floor=base+86,massY=base+relative;
    g.rect(x-90,top,180,174,'#f0f7ff',11,g.teal);
    g.rect(x-99,floor-6,198,18,g.teal,6);
    g.line(x-85,base,x+85,base,'#7498b6',2.5,true);
    if(damping){
      const y=base+15;
      g.rect(x+43,y-70,23,110,'#d2eceb',6);
      g.rect(x+43,y+40-damping*100,23,damping*100,'#6cc6bb',5);
    }
    spring(g,x,top,x,massY-14,plum);
    g.dot(x,massY,16,g.blue,'#fff');
    g.dot(x-5,massY-5,4,'#97ceff');
    g.line(x-78,top,x+78,top,g.teal,8);
    if(abs(relative)>14)g.arrow(x-47,base,x-47,massY,g.blue,4);
  }
  function gain(r,h){return r*r/Math.hypot(1-r*r,2*h*r);}
  window.illustrate('11.1',(g,{zeta},i,f,p)=>{
    const a=tau*p*2,ground=151-13*sin(a),relative=13/(2*zeta)*cos(a);
    gauge(g,ground,relative,zeta);
    txt(g,g.L('阻尼','Damping')+' '+zeta.toFixed(2),149,283,260,g.teal);
    txt(g,g.L('晃动放大多少？','How much motion?'),433,33,270);
    const pts=series(220,u=>[307+250*u,240-35*gain(2*u,zeta)]);
    g.rect(292,60,281,195,'#eef5fa',18);
    g.line(307,240,557,240,'#9ab8d2',2);
    g.line(432,68,432,239,'#9ab8d2',2,true);
    g.path(pts,g.blue,4);
    const y=240-35/(2*zeta);
    g.dot(432,y,8,g.red,'#fff');
    txt(g,(1/(2*zeta)).toFixed(1)+'×',505,y<107?83:y-38,95,g.red,26);
    txt(g,g.L('慢        合拍        快','Slow       Match       Fast'),432,282,270,g.muted);
  });
  window.illustrate('11.2',(g,{A,C,T},i,f,p)=>{
    const high=(C+10)/40;
    const phase=i<2?p*2:i===2?4+2*f-.6*f*f:5.4+.8*f;
    g.rect(25,52,244,180,ice,17);
    g.dot(78,91,22,'#ffcd6c');
    const waves=series(150,u=>[25+244*u,171-(8+.7*A)*sin((u*16/T-phase)*tau)]);
    g.path([...waves,[269,232],[25,232]],null,0,'#77c5da');
    g.path(waves,g.blue,4);
    g.line(25,116,268,116,g.ink,5);
    g.line(242,118,242,230,'#557791',7);
    if(high>0){
      const x=38+145*high;
      g.ctx.save(); g.ctx.globalAlpha=min(1,high*4);
      g.rect(x,70,82,40,'#cfa7ef',8,plum);
      for(let j=0;j<3;j++)g.rect(x+8+23*j,77,17,15,'#fff',3);
      for(const k of [15,63])g.dot(x+k,108,8,g.ink);
      g.ctx.restore();
    }
    txt(g,g.L('海边','By the sea'),145,29,235);
    txt(g,g.L('慢拍间隔 ','Slow beat every ')+T.toFixed(0)+' s',145,270,264,g.blue);
    const peak=302+268*Math.log(100/T)/Math.log(2000);
    g.line(302,221,570,221,g.ink,2);
    const hill=(x,w,h,color,fill)=>{
      const pts=series(100,t=>{const xx=302+268*t;return [xx,221-h*exp(-(((xx-x)/w)**2))];});
      g.path([...pts,[570,221],[302,221]],null,0,fill);
      g.path(pts,color,4);
    };
    hill(550,41,9+92*high,plum,'#e5d8f7');
    hill(peak,27,A*3.25,sun,cream);
    txt(g,g.L('海浪','Sea'),peak,196-A*3.25,95,sun);
    txt(g,g.L('车轮','Bus'),536,188-92*high,87,plum);
    txt(g,g.L('地震仪听到的节拍','Beats we pick up'),437,33,263);
    txt(g,g.L('慢','Slow'),335,257,93,g.muted);
    txt(g,g.L('快','Fast'),540,257,84,g.muted);
    g.arrow(381,257,493,257,g.muted,3);
  });
  window.illustrate('11.3',(g,{delta,thickness},i,f)=>{
    const delay=delta/100*thickness/4.5;
    const dist=thickness*4.35;
    const x0=96,end=x0+dist;
    const along=.08+.92*f;
    txt(g,g.L('穿过 ','Through ')+round(thickness)+' km',300,31,456,g.ink,24);
    for(const d of [0,1]){
      const y=90+75*d, speed=1/(1+d*delta/100);
      const color=d?g.teal:g.blue;
      g.rect(85,y-30,dist+36,61,d?mint:ice,14);
      txt(g,d?g.L('乙','B'):g.L('甲','A'),52,y,54,color,25);
      const x=x0+dist*along*speed;
      g.line(x0,y,end,y,'#adc0d0',2,true);
      const dx=20+25*along;
      g.path(series(62,t=>[x-t*dx,y-19*sin(t*tau*1.5)*sin(t*PI)]),color,4);
      g.dot(x,y,10,color,'#fff');
    }
    g.line(end,56,end,206,g.ink,3,true);
    // Magnify the small lag at the finish without stretching the travel distance.
    txt(g,g.L('放大看终点','At the finish'),137,237,224,g.muted,21);
    txt(g,g.L('相差 ','Gap  ')+delay.toFixed(2)+' s',137,272,224,g.ink,25);
    g.rect(259,222,308,66,'#eef5f9',12);
    for(let d=0;d<=1;d++) {
      const xx=301+delay*d*239;
      g.path(series(80,t=>{
        const u=270+285*t;
        return [u,241+28*d-15*exp(-(((u-xx)/8)**2))];
      }),d?g.teal:g.blue,3);
      g.dot(xx,226+28*d,5,d?g.teal:g.blue);
    }
    if(delay>.07)g.arrow(301,252,301+delay*239-7,252,g.ink,2.5,true);
  });
  window.illustrate('11.4',(g,{f:frequency,h},i,f)=>{
    const cycles=[0,1.25,3.5][i]+f*[1.25,2.25,4.25][i];
    const a=tau*cycles,r=frequency*20,lag=Math.atan2(2*h*r,1-r*r);
    const drive=t=>-29*sin(t),move=t=>-29*gain(r,h)*sin(t-lag);
    gauge(g,141+drive(a),move(a),0);
    txt(g,g.L('晃动节拍 ','Beat ')+frequency.toFixed(3)+' Hz',148,287,257);
    for(const j of [0,1]){
      const y=91+134*j,col=j?g.blue:g.teal;
      const path=series(120,t=>{
        const th=a-(1-t)*tau*1.5;
        return [306+t*244,y+.63*(drive(th)+(j?move(th):0))];
      });
      g.line(296,y,561,y,gray,2,true);
      g.path(path,col,4);
      g.dot(...path[120],7,col,'#fff');
      txt(g,j?g.L('小球的运动','Ball motion'):g.L('盒子的运动','Case motion'),427,y-62,255,col);
    }
  });
})();
