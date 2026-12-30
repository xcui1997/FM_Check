register("5.1", L => ({
  question:L("如何由走时曲线反推地下界面速度？","What does the head-wave travel-time curve tell us about the deeper layer?"),
  intro:L("设想浅层覆盖层下方有更快的岩层。地震波既能沿地表直达，也能沿界面滑行后上行。我们在同一张图上比较直达波与首波的到时；首波走时曲线的斜率只由下伏层速度决定，截距与层厚和速度组合相关。","Imagine a slow surface layer over a faster layer. The direct wave travels at ground level, while the head wave glides along the interface and returns upward. On one travel-time plot the head-wave slope reveals the deeper velocity; its intercept couples with layer thickness and both velocities."),
  formula:L("T首 = X/v1 + 2h1·√(1/v0² − 1/v1²)","T_head = X/v1 + 2h1·√(1/v0² − 1/v1²)"),
  derivation:L("设覆盖层速度 v0（km/s）、厚度 h1（km），下伏层速度 v1>v0。直达波到时 T0=X/v0；当入射角取临界角 sinθc=v0/v1 时，折射波沿界面以 v1 传播并沿原折射路径上行，每段斜程长度 h1/cosθc，用时 h1/(v0 cosθc)，加上滑行段，化为首波到时公式。斜率 dT/dX=1/v1 给出下伏层速度，截距 ti=2h1√(1/v0²−1/v1²) 在已知 v0、v1 后反解 h1。实验按解析式逐点计算走时并在图上比较两族直线，验证首波在交叉距离后最早。","Let the surface layer have speed v0 (km/s) and thickness h1 (km), with a faster layer v1>v0. The direct arrival is T0=X/v0. When the ray reaches the interface at the critical angle sinθc=v0/v1, it travels along the interface at v1 and returns along the same refracted path; each slant leg h1/cosθc adds time h1/(v0 cosθc), so the total head-wave time is X/v1 + 2h1√(1/v0² − 1/v1²). Its slope 1/v1 measures the deeper speed, while the intercept ti=2h1√(1/v0² − 1/v1²) yields h1 once v0 and v1 are known. The plot updates both families analytically and shows that the head wave is earliest beyond the crossover distance."),
  limits:L("仅适用于水平、均匀、单层覆盖且 v1>v0 的模型；忽略曲率、界面起伏、多次波与噪声。若出现低速夹层则首波缺失，斜率法失效；有限偏移距与噪声使截距不稳定，深度分辨率随界面加深急剧下降。","Valid for a flat, uniform overburden over one faster layer with v1>v0; curvature, interface topography, multiples and noise are neglected. A low-velocity zone removes the head wave and breaks the slope method, while limited offsets and noise destabilise the intercept; depth resolution degrades rapidly with interface depth."),
  steps:[L("保持 h1=1.2 km、v0=2.0 km/s，把 v1 从 3.0 调到 7.0 km/s，读出首波斜率与交叉距离的变化。","Keep h1=1.2 km and v0=2.0 km/s; sweep v1 from 3.0 to 7.0 km/s and read how the head-wave slope and crossover distance change."),
    L("选择近场放大 1，固定 v1=5.0 km/s，把 h1 从 0.5 增到 2.0 km，确认直线斜率不变而截距与交叉距离增大。","Set near-field zoom to 1 and v1=5.0 km/s. Increase h1 from 0.5 to 2.0 km and confirm the slope stays the same while intercept and crossover distance grow."),
    L("切回全程 0，把偏移距滑块移到 120 km，图上探针读数应与公式 T首=X/v1+2h1√(1/v0²−1/v1²) 一致。","Return to full range (0) and move the offset slider to 120 km; the probe reading must match T_head=X/v1+2h1√(1/v0²−1/v1²).")],
  notes:[],
  controls:[
    {id:"v0",label:L("地表层速度","Surface speed"),unit:"km/s",min:1.0,max:2.8,step:0.1,value:2.0},
    {id:"v1",label:L("下伏层速度","Deeper speed"),unit:"km/s",min:3.0,max:7.0,step:0.1,value:5.0},
    {id:"h1",label:L("覆盖层厚度","Layer thickness"),unit:"km",min:0.4,max:3.0,step:0.05,value:1.2},
    {id:"Xq",label:L("探测偏移距","Probe offset"),unit:"km",min:20,max:170,step:5,value:120},
    {id:"zoom",label:L("近场放大（0 全程，1 放大）","Near field (0 full, 1 zoom)"),unit:"",min:0,max:1,step:1,value:1}
  ],
  presets:[
    {label:L("薄层低速","Thin slow layer"),values:{v0:1.8,v1:4.0,h1:0.6,Xq:80,zoom:1}},
    {label:L("厚层高速","Thick fast layer"),values:{v0:2.5,v1:6.5,h1:2.2,Xq:150,zoom:0}}
  ],
  scene:L("交叉距离处的两条射线","Ray paths at crossover"),
  plot:L("直达波与首波走时曲线","Direct and head-wave travel-time curves"),
  animate:false,
  compute(ctrl, t){
    var v0 = ctrl.v0;
    var v1 = Math.max(ctrl.v1, v0 + 0.2);
    var h1 = ctrl.h1;
    var Xq = ctrl.Xq;
    var sinTh = v0 / v1;
    var cosTh = Math.sqrt(1 - sinTh * sinTh);
    var k = cosTh / v0;
    var ti = 2 * h1 * k;
    var slope1 = 1 / v1;
    var Xc = ti / (1 / v0 - 1 / v1);
    var zoom = ctrl.zoom === 1;
    var xmax = zoom ? Math.max(10, Math.ceil(1.45*Xc)) : 180;
    var n = 120;
    var direct = [];
    var head = [];
    var i, xs;
    var Xmin = 2 * h1 * sinTh / cosTh;
    head.push([Xmin, Xmin / v1 + ti]);
    for (i = 0; i <= n; i++) {
      xs = xmax * i / n;
      direct.push([xs, xs / v0]);
      if (xs > Xmin) {
        head.push([xs, xs / v1 + ti]);
      }
    }
    var TqHead = Xq / v1 + ti;
    var TqDir = Xq / v0;
    var probeT = Math.min(TqHead, TqDir);
    var ymax = Math.max(xmax / v0, xmax / v1 + ti) * 1.08;
    ymax = zoom ? Math.ceil(ymax) : Math.ceil(ymax / 5) * 5;
    var leadTime = TqDir - TqHead;
    return {
      metrics:[
        [L("交叉距离","Crossover Xc"), Xc.toFixed(1), "km"],
        [L("截距时","Intercept ti"), ti.toFixed(3), "s"],
        [L("直达波减首波走时","Direct − head"), leadTime.toFixed(2), "s"]
      ],
      insight:L("交点 Xc≈"+Xc.toFixed(1)+" km 后首波先到；首波斜率为 "+slope1.toFixed(3)+" s/km，仅随 v1 变化；截距 "+ti.toFixed(3)+" s 随 h1="+h1.toFixed(2)+" km 变化。在偏移距 "+Xq.toFixed(0)+" km 处首波到时 "+TqHead.toFixed(3)+" s，直达波 "+TqDir.toFixed(3)+" s。","Beyond the crossover Xc≈"+Xc.toFixed(1)+" km the head wave arrives first; its slope "+slope1.toFixed(3)+" s/km depends only on v1, while the intercept "+ti.toFixed(3)+" s changes with h1="+h1.toFixed(2)+" km. At "+Xq.toFixed(0)+" km the head wave arrives at "+TqHead.toFixed(3)+" s versus "+TqDir.toFixed(3)+" s for the direct wave.")+(zoom?L(" 近场虚线是首波外推，短于临界距离时没有实际首波。切换至 0 查看全程探针。"," The dashed line extrapolates to the intercept. No head wave exists below the critical distance. Choose 0 for the full probe range."):""),
      chart:{
        x:L("偏移距 X (km)","Offset X (km)"),
        y:L("走时 T (s)","Travel time T (s)"),
        xlim:[0, xmax],
        ylim:[0, ymax],
        series:[
          {name:L("直达波","Direct"), points:direct, color:"#2563eb", dots:false},
          {name:L("首波","Head"), points:head, color:"#db602a", dots:false},
          ...(zoom?[{name:L("截距外推","Extrapolation"),points:[[0,ti],head[0]],color:"#854bc7",dash:true}]:[])
        ],
        markers:[
          {x:Xc, y:Xc / v0, label:L("交叉点","Crossover")},
          ...(Xq<=xmax?[{x:Xq,y:probeT,label:L("探针","Probe")}]:[]),
          ...(zoom?[{x:0,y:ti,label:"tᵢ"}]:[])
        ]
      },
      paint(g){
        // Keep the physical aspect ratio at the crossover. The full offset range is in the plot.
        const left=46, right=554, surf=64;
        const scale=Math.min((right-left)/Xc, 152/h1);
        const xS=300-Xc*scale/2, xG=300+Xc*scale/2;
        const yInt=surf+h1*scale, run=0.5*Xmin*scale;
        const incident=xS+run, exit=xG-run;
        g.rect(18,surf,564,yInt-surf,"#edf4ff","none");
        g.rect(18,yInt,564,280-yInt,"#fff3e6","none");
        g.line(18,surf,582,surf,"#718096",1.5);
        g.line(18,yInt,582,yInt,"#ba815c",1.5);
        g.line(xS,44,xG,44,"#879ab4",1,true);
        g.text(300,24,L("交叉距离 ","Crossover ")+Xc.toFixed(2)+" km","#263859",18);
        g.line(xS,surf,xG,surf,"#2563eb",3);
        g.arrow(xS,surf,incident,yInt,"#db602a",3);
        g.arrow(incident,yInt,exit,yInt,"#db602a",3);
        g.arrow(exit,yInt,xG,surf,"#db602a",3);
        g.line(incident,surf,incident,yInt,"#879ab4",1.2,true);
        g.circle(xS,surf,5,"#192f4b","#fff",1);
        g.circle(xG,surf,5,"#008678","#fff",1);
        g.text(xS,44,"S","#192f4b",16);
        g.text(xG,44,"G","#008678",16);
        g.text(300,(surf+yInt)/2,"v₀ = "+v0.toFixed(1)+" km/s","#2053ac",17);
        g.text(300,yInt+24,"v₁ = "+v1.toFixed(1)+" km/s","#aa4711",17);
        g.text(34,261,"h₁ = "+h1.toFixed(2)+" km","#394e6b",17,"left");
        g.text(566,261,"i_c = "+(Math.asin(sinTh)*180/Math.PI).toFixed(1)+"°","#394e6b",17,"right");
        g.text(300,302,L("交点处两波同到","At crossover both arrive at")+" "+(Xc/v0).toFixed(3)+" s","#263859",17);
      }
    };
  },
  quiz:{
    q:L("走时曲线上首波斜率为 0.20 s/km，截距 0.30 s，已知 v0=2.0 km/s，则下伏层速度与层厚约为多少？","A head-wave slope is 0.20 s/km with intercept 0.30 s. Given v0=2.0 km/s, what are the deeper speed and layer thickness?"),
    options:[
      L("v1≈4.0 km/s，层厚约 1.6 km","v1≈4.0 km/s, h1≈1.6 km"),
      L("v1≈5.0 km/s，层厚约 0.33 km","v1≈5.0 km/s, h1≈0.33 km"),
      L("v1≈2.5 km/s，层厚约 0.33 km","v1≈2.5 km/s, h1≈0.33 km")
    ],
    correct:1,
    why:L("首波斜率 0.20 s/km 给出 v1=1/0.20=5.0 km/s。截距 ti=0.30 s，由 ti=2h1√(1/v0²−1/v1²) 得 h1=0.30/(2×0.458)≈0.33 km。","The slope 0.20 s/km gives v1=1/0.20=5.0 km/s. With ti=0.30 s, h1=0.30/(2×0.458)≈0.33 km.")
  }
}));

;
register("5.2", L => ({
  question:L("怎样由首至走时曲线反演层速度与厚度？","How can first arrivals constrain layer velocities and thickness?"),
  intro:L("折射勘探中，炮检距 X 与首至走时 T 构成分段直线：每段斜率倒数是该层速度，第二段截距藏上覆层厚度。拖动速度、厚度与噪声，看分段拟合与反演值如何变化。","On a first-arrival plot, each straight segment has slope 1/v. The intercept of the refracted branch also constrains the thickness of the upper layer. Change the velocities, layer thickness and noise to test the fitted model."),
  formula:L("T=min(t_直, t_折)，t_直=X/v₁，t_折=X/v₂+2h·cos i_c/v₁，sin i_c=v₁/v₂","T=min(t_dir, t_ref), t_dir=X/v₁, t_ref=X/v₂+2h·cos i_c/v₁, sin i_c=v₁/v₂"),
  derivation:L("水平两层时直达波走时 X/v₁；首波沿界面以 v₂ 滑行，上下行路径给出 t_折=X/v₂+2h·cos i_c/v₁，临界角满足 sin i_c=v₁/v₂。首至取二者较小者，两线交于交叉偏移距 X×=2h·√((v₂+v₁)/(v₂−v₁))，而 2h·tan i_c 只是首波开始可达距；超过 X× 后折射波才是首至。对两段首至分别做最小二乘直线拟合，斜率倒数得速度、截距 b₂ 代入 h=b₂v₁/(2cos i_c) 得厚度，并用真值校核误差。","For two horizontal layers the direct wave gives X/v₁; the head wave glides at v₂, so t_ref=X/v₂+2h·cos i_c/v₁ with sin i_c=v₁/v₂. The first arrival is the smaller of the two; they cross at X×=b₂/(1/v₁−1/v₂)=2h·√((v₂+v₁)/(v₂−v₁)), while 2h·tan i_c is only where the head wave first becomes traceable; beyond X× the refracted wave arrives first. Least-squares lines to each segment give velocity from reciprocal slope and thickness from intercept b₂ via h=b₂v₁/(2cos i_c), checked against the true model."),
  limits:L("假定水平均匀两层、首至仅为直达波与首波、分段边界已知、噪声为确定性合成扰动、零均值近似；v₁ 接近 v₂ 时 cos i_c→0、厚度反演发散，偏移距过小时第二段点少也不稳定，此时应改用层析或加权拟合。","Assumes flat homogeneous two layers, first arrivals are only direct and head waves, known breakpoint, deterministic synthetic approximately zero-mean noise; as v₁ approaches v₂, cos i_c→0 and thickness inversion diverges, and too-small offsets leave the second segment poorly constrained—use tomography or weighted fitting then."),
  steps:[
    L("设 v₁=2.0 km/s、h=0.8 km、v₂=5.0 km/s、噪声 20 ms，观察拟合速度相对误差是否在 5% 内，并读出交叉偏移距约 2.44 km。","Set v₁=2.0 km/s, h=0.8 km, v₂=5.0 km/s, noise 20 ms; check whether fitted velocity errors stay within 5% and read the crossover offset near 2.44 km."),
    L("把噪声升到 60 ms 再把 h 减到 0.4 km，比较两段拟合斜率与厚度误差的变化，解释为何小厚度时截距法更敏感。","Raise noise to 60 ms then cut h to 0.4 km; compare the two fitted slopes and thickness errors and explain why intercept inversion is more sensitive for thin layers.")
  ],
  notes:[
    L("例题中两层首波公式 T=X/v₂+2h cos i_c/v₁ 含临界角 i_c，由 sin i_c=v₁/v₂ 确定。取 v₁=2.0、v₂=5.0 km/s 时 i_c≈23.6°、cos i_c≈0.917；若拟合截距 b₂=0.30 s，则 h=0.30×2.0/(2×0.917)≈0.33 km，cos i_c 正是反演厚度的关键系数。","In the two-layer example T=X/v₂+2h cos i_c/v₁ contains the critical angle i_c given by sin i_c=v₁/v₂. With v₁=2.0, v₂=5.0 km/s, i_c≈23.6° and cos i_c≈0.917; a fitted intercept b₂=0.30 s gives h=0.30×2.0/(2×0.917)≈0.33 km, so cos i_c is the key coefficient of thickness inversion."),
    L("实验对已知分段等权拟合。对比观测点与拟合直线，观察噪声如何改变拟合参数。实测数据若有可靠的方差估计，可按方差倒数加权。","The two known branches are fitted with equal weights. Compare picks with the lines as noise changes. Field picks with known variances could instead be weighted by inverse variance.")
  ],
  controls:[
    {id:"v1",label:L("第一层速度","Layer-1 velocity"),unit:"km/s",min:1.2,max:3.0,step:0.1,value:2.0},
    {id:"v2",label:L("第二层速度","Layer-2 velocity"),unit:"km/s",min:3.5,max:7.0,step:0.1,value:5.0},
    {id:"h",label:L("第一层厚度","Layer-1 thickness"),unit:"km",min:0.3,max:2.0,step:0.1,value:0.8},
    {id:"sig",label:L("走时噪声","Travel-time noise"),unit:"ms",min:0,max:80,step:5,value:20}
  ],
  presets:[
    {label:L("干净数据","Clean data"),values:{v1:2.0,v2:5.0,h:0.8,sig:0}},
    {label:L("强噪声","High noise"),values:{v1:1.8,v2:4.6,h:1.2,sig:60}}
  ],
  scene:L("两层折射首波射线与临界角示意","Two-layer head-wave ray path and critical angle"),
  plot:L("首至走时 T(X) 与分段直线拟合","First-arrival T(X) with piecewise linear fits"),
  animate:false,
  compute({v1,v2,h,sig},t){
    const V2=Math.max(v2,v1+0.1);
    const sinC=Math.min(v1/V2,0.999);
    const cosC=Math.sqrt(Math.max(1-sinC*sinC,1e-6));
    const ic=Math.asin(sinC);
    const tanC=sinC/cosC;
    const b2=2*h*cosC/v1;
    const Xc=b2/(1/v1-1/V2);
    const Xmax=12;
    const xs=[],tTrue=[],tNoisy=[];
    const N=80;
    for(let i=0;i<=N;i++){
      const x=Xmax*i/N;
      const tDir=x/v1, tRef=x/V2+b2;
      const T=Math.min(tDir,tRef);
      xs.push(x); tTrue.push(T);
      const n1=Math.sin(7.3*x+1.1)+0.6*Math.sin(13.7*x);
      const n2=Math.cos(5.1*x+0.4)+0.5*Math.sin(11.3*x);
      const eps=(n1+n2)/Math.sqrt(2*1.36);
      tNoisy.push(T+(sig/1000)*eps);
    }
    function ls(xsA,ysA,lo,hi){
      const sel=[];
      for(let i=0;i<xsA.length;i++){ if(xsA[i]>lo-1e-9&&xsA[i]<=hi+1e-9) sel.push([xsA[i],ysA[i]]); }
      const n=sel.length;
      if(n<2) return {s:NaN,b:NaN,n};
      let mx=0,my=0;
      for(const p of sel){mx+=p[0];my+=p[1];}
      mx/=n;my/=n;
      let sxx=0,sxy=0;
      for(const p of sel){sxx+=(p[0]-mx)*(p[0]-mx);sxy+=(p[0]-mx)*(p[1]-my);}
      if(sxx<1e-12) return {s:NaN,b:NaN,n};
      const s=sxy/sxx;
      return {s,b:my-s*mx,n};
    }
    const seg1=ls(xs,tNoisy,-1e-9,Xc);
    const seg2=ls(xs,tNoisy,Xc,Xmax+1e-9);
    const v1hat=1/seg1.s;
    const v2hat=1/seg2.s;
    const ok=isFinite(v1hat)&&isFinite(v2hat)&&isFinite(seg2.b)&&v1hat>0&&v2hat>v1hat&&seg2.b>0;
    const sinChat=ok?Math.min(v1hat/v2hat,0.999):0.999;
    const cosChat=Math.sqrt(Math.max(1-sinChat*sinChat,1e-6));
    const hHat=ok?(seg2.b*v1hat)/(2*cosChat):NaN;
    const err1=Math.abs(v1hat-v1)/v1*100;
    const err2=Math.abs(v2hat-V2)/V2*100;
    const errH=Math.abs(hHat-h)/h*100;
    const fit1End=isFinite(seg1.s)&&isFinite(seg1.b)?seg1.s*Xc+seg1.b:NaN;
    const fit2End=isFinite(seg2.s)&&isFinite(seg2.b)?seg2.s*Xmax+seg2.b:NaN;
    const series=[
      {name:L("真值","True"),points:xs.map((x,i)=>[x,tTrue[i]]),color:"#192f4b",dash:true},
      {name:L("含噪首至","Noisy"),points:xs.map((x,i)=>[x,tNoisy[i]]),color:"#2563eb",dots:true}
    ];
    if(isFinite(seg1.s)&&isFinite(seg1.b)&&isFinite(fit1End)){
      series.push({name:L("拟合 1","Fit 1"),points:[[0,seg1.b],[Math.min(Xc,Xmax),seg1.s*Math.min(Xc,Xmax)+seg1.b]],color:"#db602a"});
    }
    if(isFinite(seg2.s)&&isFinite(seg2.b)&&isFinite(fit2End)){
      series.push({name:L("拟合 2","Fit 2"),points:[[Xc,seg2.s*Xc+seg2.b],[Xmax,fit2End]],color:"#008678"});
    }
    const markers=[];
    if(isFinite(Xc)&&Xc>=0&&Xc<=Xmax){
      markers.push({x:Xc,y:Xc/V2+b2,label:"X×"});
    }
    const metrics=[
      [L("v₁ 反演","v₁ inv."),isFinite(v1hat)&&v1hat>0?v1hat.toFixed(2):"—","km/s"],
      [L("v₂ 反演","v₂ inv."),ok?v2hat.toFixed(2):"—","km/s"],
      [L("h 反演","h inv."),isFinite(hHat)?hHat.toFixed(2):"—","km"]
    ];
    const f=(v)=>isFinite(v)?v.toFixed(1):"—";
    const insight=!ok ? L(
      "交叉距离 "+Xc.toFixed(2)+" km。12 km 测线内数据不足或噪声使拟合速度不满足 0 < v₁ < v₂，无法可靠估计厚度。尝试减薄上层、增大速度对比或降低噪声。",
      "Crossover at "+Xc.toFixed(2)+" km. The 12 km array lacks usable arrivals or noise prevents a physical fit. Try a thinner top layer, stronger velocity contrast or less noise."
    ) : L(
      "拟合相对误差：v₁ "+f(err1)+"%、v₂ "+f(err2)+"%、h "+f(errH)+"%；交叉偏移距 "+Xc.toFixed(2)+" km，临界角 "+(ic*180/Math.PI).toFixed(1)+"°。",
      "Relative fit errors: v₁ "+f(err1)+"%, v₂ "+f(err2)+"%, h "+f(errH)+"%; crossover "+Xc.toFixed(2)+" km, critical angle "+(ic*180/Math.PI).toFixed(1)+"°."
    );
    return {
      metrics, insight,
      chart:{x:L("偏移距 (km)","Offset (km)"),y:L("走时 (s)","Travel time (s)"),series,markers},
      paint(g){
        const xL=58,xR=542,ySurf=60,yInt=ySurf+h*484/12;
        const XmaxP=12;
        const xmap=x=>xL+(xR-xL)*Math.min(Math.max(x,0),XmaxP)/XmaxP;
        g.rect(xL,ySurf,xR-xL,yInt-ySurf,"#edf4ff","none");
        g.rect(xL,yInt,xR-xL,217-(yInt-ySurf),"#f0f5f9","none");
        g.arrow(xL,ySurf,xR,ySurf,"#db602a",2);
        g.line(xL,yInt,xR,yInt,"#008678",2);
        g.text(xL,ySurf-16,L("地表","Surface"),"#192f4b",16,"left");
        g.text(xL,yInt+18,L("界面","Interface"),"#008678",16,"left");
        const D=xmap(h*Math.tan(ic))-xL;
        const px=xL+D;
        g.arrow(xL,ySurf,px,yInt,"#2563eb",2);
        g.arrow(px,yInt,xR-D,yInt,"#2563eb",2);
        g.arrow(xR-D,yInt,xR,ySurf,"#2563eb",2);
        g.circle(px,yInt,5,"#854bc7","none");
        g.line(px,yInt,px,ySurf,"#637a99",1,true);
        g.text((xL+xR)/2,ySurf-16,L("直达波","Direct")+" · 12 km","#b34c14",17);
        g.text((xL+xR)/2,yInt+23,L("滑行首波","Head wave"),"#2563eb",17);
        g.text(xL+16,205,"v₁ = "+v1.toFixed(2)+" km/s","#273b59",17,"left");
        g.text(xR-16,205,"v₂ = "+V2.toFixed(2)+" km/s","#008678",17,"right");
        g.text(xR-16,247,"i_c = "+(ic*180/Math.PI).toFixed(1)+"°","#854bc7",17,"right");
        g.text(xL+16,247,"h = "+h.toFixed(2)+" km","#273b59",17,"left");
        g.text(300,300,L("临界距离 ","Critical offset ")+(2*h*tanC).toFixed(2)+" km    ·    "+L("交叉距离 ","Crossover ")+Xc.toFixed(2)+" km","#374e6f",16);
      }
    };
  },
  quiz:{
    q:L("两层模型中拟合得第二段截距 b₂=0.30 s，已知 v₁=2.0 km/s、v₂=5.0 km/s，上覆层厚度约为多少？","In a two-layer model the fitted second-segment intercept is b₂=0.30 s with v₁=2.0 km/s and v₂=5.0 km/s; how thick is the overburden?"),
    options:[L("约 0.30 km","≈ 0.30 km"),L("约 0.33 km","≈ 0.33 km"),L("约 0.75 km","≈ 0.75 km")],
    correct:1,
    why:L("sin i_c=v₁/v₂=0.4，cos i_c≈0.917，h=b₂v₁/(2cos i_c)=0.30×2.0/(2×0.917)≈0.33 km。","sin i_c=v₁/v₂=0.4 gives cos i_c≈0.917, so h=b₂v₁/(2cos i_c)=0.30×2.0/(2×0.917)≈0.33 km.")
  }
}));

;
register("5.3", L => ({
  question:L("给定层速度，如何用 τ(p) 反求厚度？","How can we recover layer thicknesses from τ(p) at known velocities?"),
  intro:L("固定三层速度模型，计算不同射线参数 p 的截距 τ(p)。随着 p 增大，射线可到达的深度变浅；收集足够多 p 的 τ 样本后，可用三角方程反解各层厚度。本实验展示 τ(p) 采样、穿透深度与不稳定区。","With a fixed three-layer model, compute the intercept τ(p) at different ray parameters p. As p grows, the ray reaches shallower depth. Collect enough τ samples at different p, then invert layer thicknesses by triangular equations. This lab shows τ(p) sampling, penetration depth and unstable regions."),
  formula:L("τ(p)=2 Σ_{uᵢ>p} hᵢ√(uᵢ²−p²),  uᵢ=1/vᵢ,  p=dT/dX","τ(p)=2 Σ_{uᵢ>p} hᵢ√(uᵢ²−p²),  uᵢ=1/vᵢ,  p=dT/dX"),
  derivation:L("对水平恒速层，射线参数 p 必须小于该层慢度 uᵢ 才能穿过它；往返截距项为 2hᵢ√(uᵢ²−p²)，z 向下为正，hᵢ 是层厚，uᵢ=1/vᵢ 是慢度。τ 对 p 求导给出水平距离 x=−dτ/dp，因此 x 是水平距离而非转折深度。把三个 p 的 τ 样本代入三角方程组可反解厚度 h₁,h₂,h₃。本节用数值差分观察导数并对比真深度。","For horizontal constant-velocity layers, a ray with parameter p below slowness uᵢ can cross it; the round-trip intercept term is 2hᵢ√(uᵢ²−p²), z positive downward, hᵢ thickness, uᵢ=1/vᵢ slowness. Differentiation gives horizontal distance x=−dτ/dp, so x is horizontal distance, not turning depth. Three τ samples at different p give triangular equations for h₁,h₂,h₃. This lab uses numerical differences and compares with true depths."),
  limits:L("水平恒速分层、界面或模型底反射的往返P波、无转换与梯度。p 必须小于射线将穿越各层的慢度；p 接近某层慢度时 √(u²−p²) 趋零，∂τ/∂h 趋零，数值差分导数发散，反演厚度极不稳定。真实地球的连续梯度需 Herglotz–Wiechert 积分，离散层只是可解的简化模型。","Horizontal constant-velocity layers, interface or model-bottom reflected P waves, no conversions or gradients. p must be below the slowness of every layer crossed; as p approaches a layer's slowness, √(u²−p²)→0, so ∂τ/∂h tends to zero and numerical differences/conditioning worsen, making thickness inversion unstable. Real continuous gradients require the Herglotz–Wiechert integral; discrete layers are only a solvable simplified model."),
  steps:[
    L("固定模型 v₁=3.0, v₂=4.5, v₃=6.0 km/s，层厚 6, 9, 15 km。把 p 从 0.05 拖到 0.30 s/km，读 τ 与穿透深度。p=0.05 时三层全计入，τ≈12.62 s；垂直分层解析值 12.622 s，差异仅来自显示舍入。","With v₁=3.0, v₂=4.5, v₃=6.0 km/s and thickness 6, 9, 15 km, drag p from 0.05 to 0.30 s/km. At p=0.05 all three layers count and τ≈12.62 s; the analytic layered value is 12.622 s, with only display rounding."),
    L("在 p=0.20 s/km（小于 u₂=0.222 但大于 u₃=0.167）射线可抵达第三层顶界面，穿透深度为 15 km，第三层 τ 项不计入；p=0.28 s/km 时 p 介于 u₂=0.222 与 u₁=0.333 之间，射线在第一、二层界面 6 km 处反射，穿透深度只有 6 km。","At p=0.20 s/km (below u₂=0.222 but above u₃=0.167) the ray reaches the third-layer top at 15 km and the third τ term is excluded; at p=0.28 s/km, p lies between u₂=0.222 and u₁=0.333, reflection occurs at the 6 km interface and penetration depth is only 6 km."),
    L("把 τ 采样点数调到 64、微分步长 ε=0.002，将 p 从 0.20 提至 0.22，再把 ε 增至 0.004 对比跨界提示。观察 x=−Δτ/Δp 迅速增大；这里反解厚度最不稳定，需避免只用近临界样本。","Set τ samples to 64 and ε=0.002, increase p from 0.20 to 0.22, then compare the crossing warning at ε=0.004. The numerical x=−Δτ/Δp grows rapidly; thickness inversion from near-critical samples is unstable, so avoid using only those.")],
  notes:[
    L("层状模型的截距对厚度线性：τ(pⱼ)=2Σ_{uᵢ>pⱼ} hᵢ√(uᵢ²−pⱼ²)。若三个 p 对应的射线分别恰好穿过一、二、三层，依次排列，就得到三角线性方程组，可直接反解 h₁,h₂,h₃。例如 p=0.05, 0.20, 0.28 分别到达 30, 15, 6 km，第三个方程中仅含 h₁ 项，第二个方程中含 h₁,h₂ 项，使厚度可递推求解。","The intercept is linear in thickness: τ(pⱼ)=2Σ_{uᵢ>pⱼ} hᵢ√(uᵢ²−pⱼ²). Take three p values such that the corresponding rays cross exactly one, two, and three layers respectively, in order; the triangular linear system solves h₁,h₂,h₃ directly. For example p=0.05, 0.20, 0.28 reach 30, 15, 6 km; the third-layer term vanishes in the second equation and only h₁ appears in the third, allowing recursive solution."),
    L("实际 τ(p) 由走时曲线得到：p=dT/dX 是走时曲线的斜率，截距 τ=T−pX。有限偏移覆盖使 p 网格两端没有数据，端点附近反演不可靠。本实验的 p 范围 0.05–0.30 跨过 u₃=0.167 与 u₂=0.222，低端样本可穿全部三层，故可反演全部三层，但 p 近 0.222 时数据噪声会被放大。","In the field, τ(p) comes from the travel-time curve: p=dT/dX is its slope, and τ=T−pX. Finite offset coverage leaves no data at the p-grid ends, so inversion near endpoints is unreliable. This lab's p range 0.05–0.30 covers parts below all three slownesses, enough to invert all layers, but noise is amplified near p≈0.222.")],
  controls:[
    {id:"p",label:L("射线参数 p","Ray parameter p"),unit:"s/km",min:0.05,max:0.30,step:0.01,value:0.15},
    {id:"eps",label:L("微分步长 ε","Diff. step ε"),unit:"s/km",min:0.002,max:0.02,step:0.002,value:0.01},
    {id:"npt",label:L("τ 采样点数","τ samples"),unit:"",min:24,max:64,step:4,value:40}
  ],
  presets:[
    {label:L("抵达第三层顶","Top of layer 3"),values:{p:0.20,eps:0.01,npt:40}},
    {label:L("近临界","Near-critical"),values:{p:0.22,eps:0.002,npt:56}}
  ],
  scene:L("层状慢度与射线参数","Layer slowness and ray parameter"),
  plot:L("τ(p) 截距曲线与数值导数","τ(p) intercept curve and numerical derivative"),
  animate:false,
  compute({p,eps,npt}, t) {
    const layers=[
      {u:1/3.0,h:6.0,color:"#2563eb",v:3.0},
      {u:1/4.5,h:9.0,color:"#db602a",v:4.5},
      {u:1/6.0,h:15.0,color:"#008678",v:6.0}
    ];
    const totalDepth=layers.reduce((a,l)=>a+l.h,0);
    
    function tauAt(pp){
      let s=0;
      for(const l of layers){
        const val=l.u*l.u - pp*pp;
        if(val>0) s += 2*l.h*Math.sqrt(val);
      }
      return s;
    }
    
    function penetrationDepth(pval){
      let top=0;
      for(const l of layers){
        if(pval < l.u){ top += l.h; }
        else { return top; }
      }
      return totalDepth;
    }
    
    const zTurn=penetrationDepth(p);
    const tauP=tauAt(p);
    
    const xDist = layers.reduce((s,l)=> p < l.u ? s + 2*l.h*p/Math.sqrt(l.u*l.u - p*p) : s, 0);
    
    const curveN=Math.max(8,Math.round(npt));
    const series=[];
    for(let i=0;i<=curveN;i++){
      const pp=0.02 + (0.32-0.02)*i/curveN;
      series.push([pp, tauAt(pp)]);
    }
    
    function paint(g){
      const X0=70, X1=560, Y0=45, Y1=245;
      const zmax=totalDepth;
      const yOf=z=>Y0 + (z/zmax)*(Y1-Y0);
      g.rect(X0, Y0, X1-X0, Y1-Y0, "#f0f5f9", "#192f4b", 2);
      const uMin=0, uMax=0.40;
      const xOf=u=>X0 + ((u-uMin)/(uMax-uMin))*(X1-X0);
      
      let top=0;
      layers.forEach(l=>{
        const bot=top+l.h;
        const yT=yOf(top), yB=yOf(bot);
        g.rect(X0,yT,xOf(l.u)-X0,yB-yT,l.color+"23","none");
        g.line(xOf(l.u),yT,xOf(l.u),yB,l.color,3);
        g.line(X0, yB, X1, yB, "#192f4b", 2);
        g.text(X1-10, (yT+yB)/2, "v = "+(1/l.u).toFixed(1)+" km/s", l.color, 16, "right");
        top=bot;
      });
      
      g.text(X0-8, yOf(0), "0", "#192f4b", 16, "right");
      g.text(X0-8, yOf(6), "6", "#192f4b", 16, "right");
      g.text(X0-8, yOf(15), "15", "#192f4b", 16, "right");
      g.text(X0-8, yOf(30), "30", "#192f4b", 16, "right");
      g.text(X0, Y0-18, L("深度 z (km)","Depth z (km)"), "#192f4b", 16, "left");
      g.text(X1-4, Y1+18, "u (s/km)", "#192f4b", 16, "right");
      
      for (let i=0;i<4;i++)g.text(xOf(i/10),Y1+18,(i/10).toFixed(1),"#465d76",15);
      const pxPix=xOf(p), yT=yOf(zTurn);
      g.line(pxPix,Y0,pxPix,yT,"#854bc7",3);
      g.line(pxPix,yT,pxPix,Y1,"#854bc7",1,true);
      g.text(538,24,"p="+p.toFixed(2)+" s/km","#854bc7",17,"right");
      g.circle(pxPix,yT,5,"#854bc7","#fff",1);
      g.text(300,300,L("p < uᵢ 的层可穿透。反射深度 ","Layers with p < uᵢ transmit. Reflection depth ")+zTurn.toFixed(0)+" km","#2a476a",16);
    }
    return {
      metrics:[
        [L("τ(p) 截距","τ(p) intercept"), tauP.toFixed(3), "s"],
        [L("穿透深度","Penetration depth"), zTurn.toFixed(0), "km"],
        [L('中心差分 x','Finite-diff. x'),(p-eps>=0 && penetrationDepth(p-eps)===penetrationDepth(p+eps))?((tauAt(p-eps)-tauAt(p+eps))/(2*eps)).toFixed(4):L('跨界','Crossing'),'km'],
        [L("x=−dτ/dp","x=−dτ/dp"), xDist.toFixed(1), "km"]
      ],
      insight:L("p="+p.toFixed(2)+" s/km，射线穿透至 "+zTurn.toFixed(0)+" km，τ="+tauP.toFixed(3)+" s，解析导数给出水平距离 x="+xDist.toFixed(1)+" km（同层内取小 ε 作差分可逼近该值；跨层时差分因 p、p+ε 落入不同层而失真）。同层内中心差分 x≈[τ(p-ε)-τ(p+ε)]/(2ε)，若 p-ε<0 或跨越临界 p，说明步长过大。p 越接近层慢度 0.333/0.222/0.167，导数越大，厚度反演越不稳。","At p="+p.toFixed(2)+" s/km the ray penetrates to "+zTurn.toFixed(0)+" km, τ="+tauP.toFixed(3)+" s, analytic derivative gives x="+xDist.toFixed(1)+" km (with a small ε difference within the same layer, numerical difference can approach this value; across layers, the difference is distorted because p and p+ε fall in different layers). Within the same layer, central difference x≈[τ(p-ε)-τ(p+ε)]/(2ε), if p-ε<0 or crossing a critical p, the step is too large. As p nears a layer slowness 0.333/0.222/0.167, the derivative grows and thickness inversion becomes unstable."),
      chart:{
        x:L("射线参数 p (s/km)","Ray parameter p (s/km)"),
        y:L("τ(p) (s)","τ(p) (s)"),
        xlim:[0,0.32],
        series:[{name:L("τ(p)","τ(p)"),points:series,color:"#2563eb",dots:false}],
        markers:[{x:p,y:tauP,label:L("当前 p","Selected p")}]
      },
      paint
    };
  },
  quiz:{
    q:L("三层模型 v₁=3.0, v₂=4.5, v₃=6.0 km/s，层厚 6, 9, 15 km。若用三个 p 样本反解三厚度，哪组可按方程对角递增次序逐层求出 h₁,h₂,h₃？","For the 3-layer model v₁=3.0, v₂=4.5, v₃=6.0 km/s (thickness 6, 9, 15 km), which set of three p samples forms a triangular system solvable layer-by-layer for h₁,h₂,h₃?"),
    options:[
      L("p=0.05,0.20,0.28","p=0.05,0.20,0.28"),
      L("p=0.20, 0.25, 0.28，全部大于 u₃=0.167","p=0.20, 0.25, 0.28, all above u₃=0.167"),
      L("p=0.19,0.21,0.30","p=0.19,0.21,0.30")
    ],
    correct:0,
    why:L("取 p=0.05,0.20,0.28：第三式仅含 h₁・2√(u₁²−p²)（对角非零）可直接得 h₁，代入第二式得 h₂，再代入第一式得 h₃，按此顺序组成下三角系统。另两组的 p 全部 >u₃=0.167，三式中 u₃ 项全为零，h₃ 不出现、矩阵秩不足，无法逐层求解。注意 ∂τ/∂h=2√(u²−p²) 只趋零，不会发散，病态来自对角元变小而非发散。","Take p=0.05,0.20,0.28: the third equation contains only h₁·2√(u₁²−p²) (nonzero diagonal) so h₁ is obtained directly, substitution gives h₂ then h₃, forming an lower-triangular system solvable layer-by-layer. The other two sets have all p > u₃=0.167, so the u₃ term is zero in all three equations, h₃ never appears, the matrix is rank-deficient and no layer-by-layer solution exists. Note ∂τ/∂h=2√(u²−p²) only tends to zero, it does not diverge; ill-conditioning comes from a shrinking diagonal.")
  }
}));

;
register("5.4", L => ({
  question:L("走时误差能把速度约束多紧？","How does uncertainty in travel times limit our estimates of velocity?"),
  intro:L("用两层慢度模型反演浅部与深部速度：只测一次穿过两层的总走时，走时等于各层慢度乘层内路径长度。比较阻尼与一阶差分平滑两种正则化，并在走时误差界内求速度可行域与上下包络。","A two-layer slowness model uses one total travel time through both layers: travel time equals slowness times path length in each layer. Compare damping with first-difference smoothing, then find the feasible velocity polygon and upper/lower bounds under a travel-time error tolerance."),
  formula:"d = L₁s₁ + L₂s₂,  min ‖Ls − d‖² + λ²[(1−a)‖s‖² + a‖Ds‖²]",
  derivation:L("两层路径长度固定为 L₁=4 km、L₂=8 km，慢度 s（s/km）满足 d = L·s。观测走时为 d₀，正则化解由 (LᵀL + λ²[(1−a)I + aDᵀD])s = Lᵀd₀ 给出，其中 D=[1,−1]。误差包络用满足 |Ls−d₀|≤ε 且慢度在 0.05–0.8 s/km 的可行域，对每层取极大极小得到速度界 1/s。","With fixed path lengths L₁=4 km and L₂=8 km, slowness s (s/km) satisfies d=L·s. The regularized solution solves (LᵀL+λ²[(1−a)I+aDᵀD])s=Lᵀd₀ with D=[1,−1]. Error bounds take max/min of each layer slowness over the feasible set |Ls−d₀|≤ε with slowness in 0.05–0.8 s/km, then convert to velocity 1/s."),
  limits:L("路径固定、忽略折射；走时误差等权独立；两层速度恒正。正则化不增加独立数据，仅改变分辨率与方差权衡。","Paths are fixed and refraction is ignored; travel-time errors are independent and equally weighted; layer velocities are positive. Regularization adds no independent data—it only shifts the resolution/variance trade-off."),
  steps:[
    L("设 ε=0.02 s、λ=0.3、光滑权重 0.5，读出两层速度上下界与可行域宽度，核对真值是否落在可行域内。","Set ε=0.02 s, λ=0.3, smoothing 0.5; read upper/lower velocity bounds and feasible widths, and verify the true values lie inside."),
    L("把 λ 从 0.01 调到 1：残差随 λ 增大而上升，模型范数随之下降；把光滑权重从 0 调到 1，比较阻尼与差分平滑的差异。","Change λ from 0.01 to 1: residual rises and model norm falls; change smoothing 0→1 to compare damping with first-difference smoothing."),
    L("把 ε 从 0.02 增到 0.06 s，记录两层包络宽度变化，并与先验框截断（0.05–0.8 s/km）和路径长度差异（L₁=4、L₂=8 km）一起解释为何宽度不必同比例变化。这里的速度界主要由先验截断决定。","Raise ε from 0.02 to 0.06 s, record the width change in both layers, and explain how the prior box and unequal paths limit changes in width. The bounds here are dominated by the prior.")
  ],
  notes:[],
  controls:[
    {id:"eps", label:L("走时误差","Travel-time error"), unit:"s", min:0.005, max:0.08, step:0.005, value:0.02},
    {id:"lam", label:L("正则化强度","Regularization"), unit:"", min:0.01, max:1, step:0.01, value:0.3},
    {id:"smooth", label:L("光滑权重","Smoothing weight"), unit:"", min:0, max:1, step:0.05, value:0.5}
  ],
  presets:[
    {label:L("紧约束","Tight bounds"), values:{eps:0.01, lam:0.6, smooth:0.2}},
    {label:L("宽约束","Loose bounds"), values:{eps:0.06, lam:0.05, smooth:0.9}}
  ],
  scene:L("两层慢度可行域与包络","Two-layer slowness feasible region and envelope"),
  plot:L("两层速度界与正则解","Velocity bounds and regularized solution"),
  animate:false,
  compute({eps, lam, smooth}, t) {
    const L1 = 4, L2 = 8;
    const sMin = 0.05, sMax = 0.8;
    const sTrue = [0.20, 0.35];
    const vTrue = sTrue.map(s => 1/s);
    const dObs = L1*sTrue[0] + L2*sTrue[1];
    const a = smooth;
    const damp = 1 - a;
    const diff = a;
    
    const Nmat = [
      [L1*L1 + lam*lam*(damp + diff), L1*L2 - lam*lam*diff],
      [L1*L2 - lam*lam*diff, L2*L2 + lam*lam*(damp + diff)]
    ];
    const bvec = [L1*dObs, L2*dObs];
    const det = Nmat[0][0]*Nmat[1][1] - Nmat[0][1]*Nmat[1][0];
    const sRegRaw = [
      (bvec[0]*Nmat[1][1] - bvec[1]*Nmat[0][1])/det,
      (Nmat[0][0]*bvec[1] - Nmat[0][1]*bvec[0])/det
    ];
    const sReg = sRegRaw.map(s => Math.max(sMin, Math.min(sMax, s)));
    const pred = L1*sReg[0] + L2*sReg[1];
    const resid = Math.abs(pred - dObs);
    const normS = Math.sqrt(sReg[0]**2 + sReg[1]**2);
    const roughness = Math.abs(sReg[0] - sReg[1]);
    
    const feasiblePts = [];
    for (let i = 0; i < 2; i++) {
      const val = i === 0 ? dObs - eps : dObs + eps;
      const s1lo = Math.max(sMin, (val - L2*sMax)/L1);
      const s1hi = Math.min(sMax, (val - L2*sMin)/L1);
      if (s1lo <= s1hi + 1e-12) {
        const s2lo = Math.max(sMin, (val - L1*s1hi)/L2);
        const s2hi = Math.min(sMax, (val - L1*s1lo)/L2);
        feasiblePts.push([s1lo, Math.min(sMax, Math.max(sMin, (val - L1*s1lo)/L2))], [s1hi, Math.min(sMax, Math.max(sMin, (val - L1*s1hi)/L2))]);
      }
    }
    const lower1 = feasiblePts.length ? Math.min(...feasiblePts.map(p => p[0])) : sMin;
    const upper1 = feasiblePts.length ? Math.max(...feasiblePts.map(p => p[0])) : sMax;
    const lower2 = feasiblePts.length ? Math.min(...feasiblePts.map(p => p[1])) : sMin;
    const upper2 = feasiblePts.length ? Math.max(...feasiblePts.map(p => p[1])) : sMax;
    
    const vLower = [1/Math.max(upper1, sMin), 1/Math.max(upper2, sMin)];
    const vUpper = [1/Math.min(lower1, sMax), 1/Math.min(lower2, sMax)];
    const widthV = [vUpper[0]-vLower[0], vUpper[1]-vLower[1]];
    const widthS = [upper1-lower1, upper2-lower2];
    
    const vReg = sReg.map(s => 1/s);
    const v1Str = vReg[0].toFixed(2);
    const v2Str = vReg[1].toFixed(2);
    const w0Str = widthV[0].toFixed(2);
    const w1Str = widthV[1].toFixed(2);
    
    const metrics = [
      [L("残差","Residual"), resid.toFixed(3), "s"],
      [L("慢度范数","Slowness norm"), normS.toFixed(3), "s/km"],
      [L("层间差","Difference"), roughness.toFixed(3), "s/km"]
    ];
    
    const insight = L(
      "ε="+eps.toFixed(3)+" s, λ="+lam.toFixed(2)+", 光滑权重 "+smooth.toFixed(2)+": 正则速度 v₁="+v1Str+", v₂="+v2Str+" km/s; 速度包络宽 "+w0Str+"/"+w1Str+" km/s; 残差 "+resid.toFixed(3)+" s.",
      "ε="+eps.toFixed(3)+" s, λ="+lam.toFixed(2)+", smoothing "+smooth.toFixed(2)+": regularized v₁="+v1Str+", v₂="+v2Str+" km/s; velocity widths "+w0Str+"/"+w1Str+" km/s; residual "+resid.toFixed(3)+" s."
    );
    
    const depths = [1, 2];
    const sRegPlot = sReg.map(s => +s.toFixed(4));
    const sLowPlot = [lower1, lower2].map(s => +s.toFixed(4));
    const sUpPlot = [upper1, upper2].map(s => +s.toFixed(4));
    const vLowPlot = vLower.map(v => +v.toFixed(3));
    const vUpPlot = vUpper.map(v => +v.toFixed(3));
    const vRegPlot = vReg.map(v => +v.toFixed(3));
    
    return {
      metrics,
      insight,
      chart: {
        x: L("层号","Layer number"),
        y: L("速度 (km/s)","Velocity (km/s)"),
        xlim: [0.5, 2.5],
        ylim: (() => {
          const lo = Math.max(1.0, Math.min(...vLowPlot) - 0.5);
          const hi = Math.max(...vUpPlot) + 0.5;
          return [lo, Math.max(hi, lo + 0.5)];
        })(),
        series: [
          {name: L("正则解","Regularized"), points: depths.map((z,i) => [z, vRegPlot[i]]), color: "#2563eb"},
          {name: L("上界","Upper"), points: depths.map((z,i) => [z, vUpPlot[i]]), color: "#008678", dash: true},
          {name: L("下界","Lower"), points: depths.map((z,i) => [z, vLowPlot[i]]), color: "#db602a", dash: true}
        ],
        markers: [
          {x: 1, y: vRegPlot[0], label: "v₁"},
          {x: 2, y: vRegPlot[1], label: "v₂"}
        ]
      },
      paint(g) {
        g.rect(12, 14, 576, 292, "#f0f5f9", "none");
        
        const x0 = 70, x1 = 330, y0 = 48, y1 = 282;
        g.line(x0, y1, x1, y1, "#192f4b", 2);
        g.line(x0, y0, x0, y1, "#192f4b", 2);
        g.text(x1 + 8, y1 + 14, L("s₁ (s/km)","s₁ (s/km)"), "#192f4b", 16, "left");
        g.text(x0 - 8, y0 - 10, L("s₂ (s/km)","s₂ (s/km)"), "#192f4b", 16, "right");
        
        const sAxisMin = 0, sAxisMax = 0.85;
        const sx = s => x0 + (s - sAxisMin)/(sAxisMax - sAxisMin)*(x1 - x0);
        const sy = s => y1 - (s - sAxisMin)/(sAxisMax - sAxisMin)*(y1 - y0);
        
        for (let k = 0; k <= 4; k++) {
          const val = k * 0.2;
          g.line(x0, sy(val), x1, sy(val), "#dfe6ed", 1, true);
          g.text(x0 - 8, sy(val), val.toFixed(1), "#5b6b80", 15, "right");
          g.line(sx(val), y0, sx(val), y1, "#e8edf3", 1, true);
          g.text(sx(val), y1 + 16, val.toFixed(1), "#5b6b80", 15, "center");
        }
        
        const clipLine = (val) => {
          const seg = [];
          const s1lo = Math.max(sMin, (val - L2*sMax)/L1);
          const s1hi = Math.min(sMax, (val - L2*sMin)/L1);
          if (s1lo <= s1hi + 1e-12) {
            const p1 = [s1lo, Math.max(sMin, Math.min(sMax, (val - L1*s1lo)/L2))];
            const p2 = [s1hi, Math.max(sMin, Math.min(sMax, (val - L1*s1hi)/L2))];
            if (Math.abs(p1[1] - p2[1]) > 1e-12 || Math.abs(p1[0] - p2[0]) > 1e-12) seg.push(p1, p2);
          }
          return seg;
        };
        
        const topSeg = clipLine(dObs + eps);
        const botSeg = clipLine(dObs - eps);
        
        if (topSeg.length === 2 && botSeg.length === 2 && feasiblePts.length >= 4) {
          const ordered = [botSeg[0], botSeg[1], [sMax,sMin], topSeg[1], topSeg[0]];
          g.path(ordered.map(p => [sx(p[0]), sy(p[1])]), "#008678", 1.5, "#0086782a", false);
        }
        if (topSeg.length === 2) g.path(topSeg.map(p => [sx(p[0]), sy(p[1])]), "#2563eb", 2, "none", false);
        if (botSeg.length === 2) g.path(botSeg.map(p => [sx(p[0]), sy(p[1])]), "#2563eb", 2, "none", false);
        
        g.circle(sx(sReg[0]), sy(sReg[1]), 5, "#db602a", "#ffffff", 2);
        g.text(sx(sReg[0]) + 10, sy(sReg[1]) - 10, L("正则","reg"), "#db602a", 15, "left");
        
        g.circle(sx(sTrue[0]), sy(sTrue[1]), 4, "#192f4b", "none", 2);
        g.text(sx(sTrue[0]) - 10, sy(sTrue[1]) + 18, L("真","true"), "#192f4b", 15, "right");
        
        const bx0 = 390, bx1 = 560, by0 = 48, by1 = 282;
        g.line(bx0, by1, bx1, by1, "#192f4b", 2);
        g.line(bx0, by0, bx0, by1, "#192f4b", 2);
        g.text(bx1,by1+14,L("速度 (km/s)","Speed (km/s)"),"#192f4b",16,"right");
        g.text(bx0,by0-12,L("层号","Layer"),"#192f4b",16,"left");
        
        const vAxisMin = Math.max(1.0, Math.min(...vLowPlot) - 0.5);
        const vAxisMax = Math.max(vAxisMin + 0.5, Math.max(...vUpPlot) + 0.5);
        const vx = v => bx0 + (v - vAxisMin)/(vAxisMax - vAxisMin)*(bx1 - bx0);
        const vy = depth => by0 + (depth - 0.5)/(2.5 - 0.5)*(by1 - by0);
        
        g.text(bx0 - 4, vy(1), "1", "#5b6b80", 15, "right");
        g.text(bx0 - 4, vy(2), "2", "#5b6b80", 15, "right");
        
        g.line(vx(vLower[0]), vy(1), vx(vUpper[0]), vy(1), "#2563eb", 3);
        g.line(vx(vLower[1]), vy(2), vx(vUpper[1]), vy(2), "#2563eb", 3);
        
        g.line(vx(vUpper[0]) - 4, vy(1), vx(vUpper[0]) + 4, vy(1), "#008678", 3);
        g.line(vx(vLower[0]) - 4, vy(1), vx(vLower[0]) + 4, vy(1), "#008678", 3);
        g.line(vx(vUpper[1]) - 4, vy(2), vx(vUpper[1]) + 4, vy(2), "#008678", 3);
        g.line(vx(vLower[1]) - 4, vy(2), vx(vLower[1]) + 4, vy(2), "#008678", 3);
        
        g.path([[vx(vUpper[0]), vy(1)], [vx(vUpper[1]), vy(2)]], "#008678", 2, "none", true);
        g.path([[vx(vLower[0]), vy(1)], [vx(vLower[1]), vy(2)]], "#008678", 2, "none", true);
        
        g.circle(vx(vReg[0]), vy(1), 4, "#db602a", "#ffffff", 2);
        g.circle(vx(vReg[1]), vy(2), 4, "#db602a", "#ffffff", 2);
        
        g.circle(vx(vTrue[0]), vy(1), 3, "#192f4b", "none", 2);
        g.circle(vx(vTrue[1]), vy(2), 3, "#192f4b", "none", 2);
      }
    };
  },
  quiz: {
    q: L("本模型先验框固定，若 ε 从 0.02 增至 0.04 s，慢度平面内可行域面积如何变化？","If travel-time error ε increases from 0.02 to 0.04 s with regularization fixed, how does the feasible region area change?"),
    options: [
      L("增加但略小于两倍","Increases to just under twice its former size"),
      L("严格翻倍","Strictly doubles"),
      L("减小","Decreases")
    ],
    correct: 0,
    why: L("在 0.05≤s₁,s₂≤0.8 内，4s₁+8s₂=3.6 穿过右下角。误差带面积为 0.1875ε−ε²/64；ε 从 0.02 增至 0.04 s，面积约增至 1.997 倍。","The line 4s₁+8s₂=3.6 passes through the lower-right corner of the prior box. Clipping gives area 0.1875ε−ε²/64. From ε=0.02 to 0.04 s the area grows by a factor of about 1.997.")
  }
}));

;
register("5.5", L => ({
  question:L("为什么走时反演得不到唯一速度模型？","Why is travel-time inversion non-unique?"),
  intro:L("同一组初至走时能被许多不同速度结构同样精确地拟合。用一个两层等厚模型，调节慢度差、噪声和阻尼，观察总走时不变但深度中间接收点如何打破等价解族。","The same first-arrival times can be fit equally well by many velocity structures. Using a two-layer equal-thickness model, adjust slowness contrast, noise and damping to see how total time stays constant while a mid-depth receiver breaks the equivalent-solution family."),
  formula:L("T = h(s₁ + s₂)，ΔT = T₁ − T₂ = h·δs","T = h(s₁ + s₂), ΔT = T₁ − T₂ = h·δs"),
  derivation:L("设两层等厚 h，慢度 s₁ = 1/v₁、s₂ = 1/v₂，射线垂直通过两层，总走时 T = h(s₁ + s₂)。若 s₁ 增 δ 且 s₂ 减 δ，总走时不变，说明仅凭总走时无法分辨 s₁ 与 s₂；在两层界面加一个接收点，测得第一层走时 T₁ = h·s₁，即可唯一确定 s₁，再由 T 求出 s₂。两层各自单程时间之差 ΔT = T₁ − T₂ = h·δs，反映两层慢度差异。噪声使 T 的测量误差放大为慢度不确定度 Δs = σ/h；阻尼 λ 向先验模型收缩，减小波动但引入偏差。S 矩阵奇异值比反映两层约束的相对强度：加界面接收后奇异值比从 0（仅底面秩 1）变为约 0.382。","With two equal layers of thickness h and slownesses s₁ = 1/v₁, s₂ = 1/v₂, vertical rays give total time T = h(s₁ + s₂). If s₁ increases by δ and s₂ decreases by δ, total time is unchanged, so T alone cannot separate s₁ and s₂; adding a receiver at the interface measures T₁ = h·s₁, fixing s₁, then s₂ follows from T. The one-way travel-time difference between the layers is ΔT = T₁ − T₂ = h·δs, expressing the slowness contrast. Noise σ in T propagates to slowness uncertainty Δs = σ/h; damping λ pulls the solution toward the prior, reducing fluctuation but adding bias. The singular value ratio of S with interface receiver is √((3−√5)/(3+√5)) ≈ 0.382, while bottom-only data give rank 1 and ratio 0."),
  limits:L("假设两层等厚、层内速度均匀、射线垂直、走时误差独立且标准差已知。忽略横向变化、射线弯曲、反射波和界面倾斜；当层厚过小使走时差低于噪声水平，或阻尼远大于数据约束时，反演结果退化。","Assumes two equal-thickness layers, constant velocity in each layer, vertical rays, and independent travel-time errors with known standard deviation. Ignores lateral changes, ray bending, reflected phases and dipping interfaces; results degrade when layer thickness is so small that travel-time differences fall below noise, or when damping greatly exceeds data constraints."),
  steps:[L("设慢度差 δs = 0.10 s/km、噪声 1 ms、阻尼 0.05 km²，观察奇异值比约为 0.382；界面接收使 s₁ 的后验不确定度小于仅底面接收时的值。","Set δs = 0.10 s/km, noise = 1 ms and damping = 0.05 km². Check the singular value ratio near 0.382. The interface receiver reduces the posterior uncertainty of s₁ compared with bottom-only data."),
    L("把噪声从 1 ms 升到 8 ms，观察两层速度后验范围随 σ/h 扩大；再增大阻尼 λ 到 0.45，观察范围收缩但解向先验值偏移。","Raise noise from 1 ms to 8 ms and observe both layers' velocity posterior ranges grow as σ/h; then increase damping λ to 0.45 and watch the ranges shrink while the solution shifts toward the prior."),
    L("保持阻尼 0.05，把慢度差从 0 调到 0.25 s/km，观察真值沿固定的等价解直线移动，验证总走时约束只固定慢度和。","Keep damping at 0.05 and vary δs from 0 to 0.25 s/km; observe the true model moving along a fixed line of constant s₁ + s₂, verifying that total-time data constrain only the slowness sum.")],
  notes:[L("图中直线表示仅用底面走时的解族；椭圆加入界面走时，并在剖面右侧放大显示。取先验精度 λI/σ²，后验协方差为 σ²(GᵀG+λI)⁻¹。σ=0 为零噪声极限。","The line uses bottom time alone. The ellipse also uses the interface time and is enlarged beside the section. Prior precision λI/σ² gives posterior covariance σ²(GᵀG+λI)⁻¹. Zero noise denotes the limiting case.")],
  controls:[
    {id:"ds",label:L("慢度差 δs","Slowness contrast δs"),unit:"s/km",min:0,max:0.25,step:0.01,value:0.10},
    {id:"noise",label:L("走时噪声","Travel-time noise"),unit:"ms",min:0,max:8,step:0.5,value:1},
    {id:"lambda",label:L("阻尼 λ","Damping λ"),unit:"km²",min:0,max:0.5,step:0.01,value:0.05}
  ],
  presets:[
    {label:L("界面接收","Interface receiver"),values:{ds:0.10,noise:1,lambda:0.05}},
    {label:L("高噪声","High noise"),values:{ds:0.10,noise:8,lambda:0.05}},
    {label:L("强阻尼","Strong damping"),values:{ds:0.10,noise:2,lambda:0.45}}
  ],
  scene:L("两层模型与界面接收的射线","Two-layer model and interface-receiver rays"),
  plot:L("s₁–s₂ 平面上等价解族与后验范围","Equivalent-solution family and posterior range in s₁–s₂ plane"),
  animate:false,
  compute({ds, noise, lambda}, t){
    const h = 2.0;
    const sPrior = 0.40;
    const sTrue1 = sPrior + ds/2;
    const sTrue2 = sPrior - ds/2;
    const dTotalTrue = h*(sTrue1 + sTrue2);
    const dIntTrue = h*sTrue1;
    const sig = noise/1000;
    const n1 = noise>0 ? sig*Math.sin(2.3) : 0;
    const n2 = noise>0 ? sig*Math.sin(4.0) : 0;
    const dObsTotal = dTotalTrue + n1;
    const dObsInt = dIntTrue + n2;
    const rows = [[h,h],[h,0]];
    const dObs = [dObsTotal, dObsInt];
    let a11=lambda, a12=0, a22=lambda;
    let b1=lambda*sPrior, b2=lambda*sPrior;
    for(let j=0;j<2;j++){
      const g1=rows[j][0], g2=rows[j][1];
      a11 += g1*g1; a12 += g1*g2; a22 += g2*g2;
      b1 += g1*dObs[j]; b2 += g2*dObs[j];
    }
    const det = a11*a22 - a12*a12;
    const s1 = (b1*a22 - b2*a12)/det;
    const s2 = (b2*a11 - b1*a12)/det;
    const invA = [[a22/det, -a12/det],[-a12/det, a11/det]];
    const sd1 = Math.sqrt(Math.max(0, sig*sig*invA[0][0]));
    // One bottom receiver contributes the rank-one row [h,h].
    // With no damping the null direction remains unconstrained, even at zero noise.
    const sdBottom = lambda > 0
      ? sig*Math.sqrt((h*h + lambda)/(lambda*(2*h*h + lambda))) : null;
    const sd2 = Math.sqrt(Math.max(0, sig*sig*invA[1][1]));
    const v1 = 1/s1;
    const v2 = 1/s2;
    const v1lo = 1/Math.max(0.05, s1+sd1);
    const v1hi = 1/Math.max(0.05, s1-sd1);
    const v2lo = 1/Math.max(0.05, s2+sd2);
    const v2hi = 1/Math.max(0.05, s2-sd2);
    const GtG = [[2*h*h, h*h],[h*h, h*h]];
    const trG = GtG[0][0]+GtG[1][1];
    const detG = GtG[0][0]*GtG[1][1]-GtG[0][1]*GtG[1][0];
    const discG = Math.sqrt(Math.max(0, trG*trG-4*detG));
    const svMax = Math.sqrt((trG+discG)/2);
    const svMin = Math.sqrt(Math.max(0,(trG-discG)/2));
    const ratio = svMax>0 ? svMin/svMax : 0;
    const R = [[
      invA[0][0]*GtG[0][0]+invA[0][1]*GtG[1][0],
      invA[0][0]*GtG[0][1]+invA[0][1]*GtG[1][1]
    ],[
      invA[1][0]*GtG[0][0]+invA[1][1]*GtG[1][0],
      invA[1][0]*GtG[0][1]+invA[1][1]*GtG[1][1]
    ]];
    const RdiagMean = (R[0][0]+R[1][1])/2;
    const sumSlowness = dObsTotal / h;
    const bias1 = s1 - sTrue1;
    const bias2 = s2 - sTrue2;
    const rmsBias = Math.sqrt((bias1*bias1+bias2*bias2)/2);
    const s1Min = sPrior - 0.15;
    const s1Max = sPrior + 0.15;
    const nPts = 61;
    const ptsLine = [];
    for(let k=0;k<nPts;k++){
      const x = s1Min + (s1Max-s1Min)*k/(nPts-1);
      const y = sumSlowness - x;
      ptsLine.push([x,y]);
    }
    const ptsPost = [];
    const sigma2 = sig*sig;
    const cov12 = sigma2*invA[0][1];
    const var1 = sigma2*invA[0][0];
    const var2 = sigma2*invA[1][1];
    const sdW = Math.sqrt(var1);
    for(let a=0;a<=80;a++){
      const ang = 2*Math.PI*a/80;
      const dx = sdW*Math.cos(ang);
      const dy = sdW>1e-12 ? (cov12/sdW)*Math.cos(ang) + Math.sqrt(Math.max(0, var2 - (cov12*cov12/var1)))*Math.sin(ang) : 0;
      ptsPost.push([s1+dx, s2+dy]);
    }
    return {
      metrics:[
        [L("v₁ 速度","v₁"),v1.toFixed(3),"km/s"],
        [L("v₂ 速度","v₂"),v2.toFixed(3),"km/s"],
        [L("奇异值比","S-val ratio"),ratio.toFixed(3),""],
        [L("分辨度","Resolution diag"),RdiagMean.toFixed(3),""]
      ],
      insight:L(
        "s₁ 的后验标准差（s/km）仅用底面为 " + (sdBottom===null ? "无约束" : sdBottom.toFixed(5)) +
        "，加入界面后为 " + sd1.toFixed(5) + "。仅用底面时奇异值比为 0，加入界面后为 " + ratio.toFixed(3) +
        "。阻尼越强，解越接近先验慢度 0.40 s/km。分辨率矩阵对角均值为 " + RdiagMean.toFixed(3) + "。",
        "Posterior standard deviation of s₁ (s/km) with the bottom receiver alone is " +
        (sdBottom===null ? "unbounded" : sdBottom.toFixed(5)) + ". Adding the interface receiver gives " +
        sd1.toFixed(5) + ". The singular value ratio changes from 0 to " + ratio.toFixed(3) +
        ". Stronger damping pulls the estimate toward 0.40 s/km. Mean diagonal resolution is " + RdiagMean.toFixed(3) + "."),
      chart:{
        x:L("s₁ (s/km)","s₁ (s/km)"),
        y:L("s₂ (s/km)","s₂ (s/km)"),
        series:[
          {name:L("等价解族 s₁+s₂=T/h","Equivalent set s₁+s₂=T/h"),points:ptsLine,color:"#2563eb"},
          {name:L("后验 1σ 椭圆","Posterior 1σ ellipse"),points:ptsPost,color:"#db602a",dots:true}
        ],
        markers:[
          {x:sTrue1,y:sTrue2,label:L("真值","True")},
          {x:s1,y:s2,label:L("解","Est.")}
        ],
        xlim:[s1Min,s1Max],
        ylim:[sPrior-0.155,sPrior+0.155]
      },
      paint(g){
        const navy="#192f4b", teal="#008678", orange="#db602a";
        g.rect(22,46,266,112,"#edf4ff",navy,1);
        g.rect(22,158,266,112,"#e1f3ef",navy,1);
        g.text(226,26,L("震源","Shot"),navy,16);
        g.circle(226,46,6,navy);
        for(let j=0;j<2;j++){
          const y=46+112*j, color=j?orange:teal;
          g.arrow(226,y+8,226,y+105,color,3);
          g.circle(226,y+112,6,color);
          g.text(44,y+35,L("层 "+(j+1),"Layer "+(j+1))+" · 2 km",navy,16,"left");
          g.text(44,y+62,(1/(j?sTrue2:sTrue1)).toFixed(2)+" km/s",navy,17,"left");
          g.text(44,y+89,j?"T₂ = h s₂":"T₁ = h s₁",color,16,"left");
        }
        g.text(155,294,"T = h(s₁ + s₂)",navy,16);
        const zoom=72/Math.max(sd2,0.00001);
        g.text(444,26,L("后验 1σ · 局部放大","Posterior 1σ · enlarged"),navy,16);
        g.line(340,126,550,126,"#a3b4c8",1);
        g.line(444,45,444,207,"#a3b4c8",1);
        g.text(559,126,"s₁",navy,16);
        g.text(466,51,"s₂",navy,16);
        if(sig>0)g.path(ptsPost.map(([x,y])=>[444+(x-s1)*zoom,126-(y-s2)*zoom]),orange,2,"#db602a24");
        g.circle(444,126,4,orange);
        g.text(444,230,L("速度区间 (km/s)","Speed ranges (km/s)"),navy,16);
        g.text(444,260,"v₁   "+v1lo.toFixed(3)+" – "+v1hi.toFixed(3),teal,17);
        g.text(444,288,"v₂   "+v2lo.toFixed(3)+" – "+v2hi.toFixed(3),orange,17);
      }
    };
  },
  quiz:{
    q:L("两层等厚模型仅底面接收时，T = h(s₁+s₂) 不变意味着什么？","In a two-layer equal-thickness model with only a bottom receiver, what does invariant T = h(s₁+s₂) imply?"),
    options:[
      L("s₁ 和 s₂ 都被唯一确定","Both s₁ and s₂ are uniquely determined"),
      L("只能确定 s₁+s₂，单独 s₁ 或 s₂ 无法分辨","Only s₁+s₂ is determined, s₁ and s₂ individually are not resolved"),
      L("噪声被完全消除","Noise is completely removed")
    ],
    correct:1,
    why:L("总走时只约束慢度和；任何满足 s₁+s₂ = T/h 的 (s₁,s₂) 都给出相同 T，故 s₁ 与 s₂ 不能单独确定。在界面加接收点后测 T₁ = h·s₁，s₁ 才被唯一确定，再由 T 得 s₂。","Total time constrains only the slowness sum; any (s₁,s₂) with s₁+s₂ = T/h gives the same T, so s₁ and s₂ remain unresolved. Adding an interface receiver measuring T₁ = h·s₁ uniquely fixes s₁, then s₂ follows from T.")
  }
}));

;
register("5.6", L => ({
  question: L("怎样由走时残差恢复二维慢度修正量？", "How do travel-time residuals reveal variations in slowness?"),
  intro: L("把震源和台站连成直线射线，穿过地下块体的长度越长，该块体的慢度异常对走时残差的贡献越大。本节在二维块体网格上按直线路径累加慢度扰动，用阻尼最小二乘反演，并观察覆盖、阻尼与噪声对恢复质量的影响。", "The longer a ray travels through a block, the more that block contributes to the time residual. Explore a 2-D slice of the tomography problem with straight rays. Compare the effects of ray coverage, damping and noise on the reconstructed slowness."),
  formula: L("δt = Σ Lᵢ δsᵢ ,  δs ≈ −δv/v²", "δt = Σ Lᵢ δsᵢ ,  δs ≈ −δv/v²"),
  derivation: L("直线射线近似下，走时残差 δt（观测减预测，单位 s）等于沿线慢度扰动 δs（s/km）乘以路径长度 Lᵢ（km）的求和，离散为 A·δs = δt，A 的行是射线、列是块体，元素为射线在块内的长度（km）。加阻尼 λ（此处 λ=无量纲滑块值×cellW×cellH，单位 km²；本节仅演示小规模正规方程）得 δs = (AᵀA + λI)⁻¹Aᵀδt。波速变快时 δv>0，故 δs<0、残差为负。这里用速度 5.0 km/s 的基准把百分比幅值换算成真实慢度扰动，若某块无射线覆盖则其列为零、解为零，只能靠先验约束。", "Under straight-ray theory the travel-time residual δt (observed minus predicted, s) is the sum of slowness perturbation δs (s/km) times path length Lᵢ (km), discretised as A·δs = δt, rows are rays, columns blocks, entries are ray lengths inside a block (km). Damping λ (λ equals the dimensionless slider value times cellW times cellH, units km²; this demo uses small normal equations only) gives δs = (AᵀA + λI)⁻¹Aᵀδt. Faster velocity means δv>0 hence δs<0 and negative residuals. A 5.0 km/s background converts percent amplitudes to real slowness perturbations; an uncovered block has a zero column, solves to zero, and needs a prior."),
  limits: L("仅适用于直线射线、弱扰动（|δv/v|≪1）与小角度偏差；块体平均慢度假定异常均匀，忽略边界折射与射线弯曲。网格块数接近或超过独立射线数时反演欠定，λ 过大会压扁幅值，过小会放大噪声与伪影。有限频效应、射线弯曲与大角度临界折射均使该线性近似失效。", "Valid only for straight rays, weak perturbations (|δv/v|≪1) and small-angle deviations; block-average slowness assumes uniform anomalies and ignores boundary refraction and ray bending. When blocks approach or exceed independent rays the inversion is underdetermined; large λ flattens amplitudes, small λ amplifies noise and artefacts. Finite-frequency effects, ray bending and large-angle critical refraction break this linear approximation."),
  steps: [
    L("取竖向块数 nz=3、阻尼 0.5、噪声 0.5 ms，观察覆盖交叠图与棋盘真值、反演幅值；核对有射线穿过的块体符号正确、幅值接近真值。", "Set blocks down nz=3, damping 0.5, noise 0.5 ms and read the coverage map plus the checkerboard true and recovered amplitudes; check that well-crossed blocks keep the right sign and near-true amplitude."),
    L("把阻尼升到 4.0，反演幅值应被压扁、恢复误差增大；再将阻尼调低到 0.1、噪声升到 80 ms，观察噪声造成的偏差。", "Raise damping to 4.0: recovered amplitudes should flatten and error grows; then lower damping to 0.1 and raise noise to 80 ms to inspect noise-induced bias.")
  ],
  notes: [
    L("射线在块体内的长度由源—台线段与块边界求交得到。若某块从未被射线穿过，其设计矩阵列全为零，正规方程中该分量由 λI 强制为零解——这是无约束，不代表真实无异常。", "Ray length inside a block comes from intersecting the source–receiver segment with block edges. A block never crossed has an all-zero design-matrix column, so the λI term forces its normal-equation component to zero: unconstrained, not truly anomaly-free."),
    L("阻尼最小二乘把正规方程每个模态压缩为 α/(α+λ)，小奇异值方向被强烈衰减，因此结果更平滑、噪声伪影被压低，但真实异常幅值也被削弱，需要在误差与分辨率间权衡。", "Damped least squares compresses each normal-equation mode to α/(α+λ), strongly attenuating small singular values; results become smoother and noise artefacts shrink, but true amplitudes are also weakened—trade off error against resolution."),
    L("棋盘测试中正负交替的块体若以正确符号返回且幅值误差小于约三成，说明覆盖良好；若某块恢复近零或符号翻转，则提示射线覆盖稀疏或分辨力不足。", "In a checkerboard test, alternating blocks returned with correct sign and amplitude error below roughly 30% indicate good coverage; near-zero or sign-flipped blocks signal sparse rays or insufficient resolution."),
    L("有限频核把点射线扩展为香蕉状加权敏感带，相邻射线交叉时可共享敏感区以探测射线间空白；点射线只沿几何路径取样，两者对同一异常给出不同残差预测。", "Finite-frequency kernels widen a point ray into a banana-shaped weighted sensitivity band; near-crossing rays share sensitive zones that probe gaps, whereas point rays sample only the geometric path, giving different residual predictions for the same anomaly.")
  ],
  controls: [
    { id: "nz", label: L("竖向块数", "Blocks down"), unit: "", min: 2, max: 4, step: 1, value: 3 },
    { id: "lam", label: L("阻尼系数", "Damping"), unit: "", min: 0.1, max: 5, step: 0.1, value: 0.5 },
    { id: "noise", label: L("噪声", "Noise"), unit: "ms", min: 0, max: 80, step: 0.1, value: 0.5 }
  ],
  presets: [
    { label: L("低阻尼低噪声", "Low damping and noise"), values: { nz: 4, lam: 0.2, noise: 0.1 } },
    { label: L("高阻尼高噪声", "Strong damping and noise"), values: { nz: 2, lam: 4.0, noise: 2.5 } }
  ],
  scene: L("射线与块体覆盖示意图", "Ray coverage across blocks"),
  plot: L("棋盘真值与反演慢度扰动对比", "Checkerboard true vs recovered slowness perturbation"),
  animate: false,
  compute({ nz, lam, noise }, t) {
    const V0 = 5.0;
    const s0 = 1 / V0;
    const AMP = 0.06;
    const cols = 3, rows = nz, n = rows * cols;
    const Wkm = 90, Hkm = 60;
    const src = [[0, 60], [30, 60], [60, 60], [90, 60], [0, 30], [90, 30]];
    const rcv = [[0, 0], [30, 0], [60, 0], [90, 0], [45, 30], [45, 60]];
    const rays = [];
    for (let i = 0; i < src.length; i++) for (let j = 0; j < rcv.length; j++) {
      rays.push([src[i], rcv[j]]);
    }
    const cellLen = (p, q, cx, cz) => {
      const x0 = cx * Wkm / cols, x1 = (cx + 1) * Wkm / cols;
      const z0 = cz * Hkm / rows, z1 = (cz + 1) * Hkm / rows;
      const dx = q[0] - p[0], dz = q[1] - p[1];
      const totalLen = Math.sqrt(dx * dx + dz * dz);
      if (totalLen < 1e-12) return 0;
      let t0 = 0, t1 = 1;
      const clip = (du, u0, umin, umax, maxDim) => {
        if (Math.abs(du) < 1e-12) {
          return u0 >= umin && (u0 < umax || (umax === maxDim && u0 === umax));
        }
        const ta = (umin - u0) / du, tb = (umax - u0) / du;
        const tlo = Math.min(ta, tb), thi = Math.max(ta, tb);
        t0 = Math.max(t0, tlo);
        t1 = Math.min(t1, thi);
        return t0 < t1;
      };
      if (!clip(dx, p[0], x0, x1, Wkm)) return 0;
      if (!clip(dz, p[1], z0, z1, Hkm)) return 0;
      const lo = Math.max(0, t0), hi = Math.min(1, t1);
      if (hi <= lo) return 0;
      return (hi - lo) * totalLen;
    };
    const A = [];
    for (const [p, q] of rays) {
      const row = new Array(n).fill(0);
      for (let cz = 0; cz < rows; cz++) for (let cx = 0; cx < cols; cx++)
        row[cz * cols + cx] = cellLen(p, q, cx, cz);
      A.push(row);
    }
    const cover = new Array(n).fill(0);
    for (const row of A) for (let k = 0; k < n; k++) if (row[k] > 0) cover[k] += 1;
    const sTrue = Array.from({ length: n }, (_, k) => {
      const cx = k % cols, cz = Math.floor(k / cols);
      const sign = ((cx + cz) % 2 === 0 ? 1 : -1);
      return sign * AMP * s0;
    });
    const dt = A.map(row => row.reduce((s, v, k) => s + v * sTrue[k], 0));
    const m = rays.length;
    const noiseScale = noise * 1e-3;
    const perturb = dt.map((_,i) => Math.sin((i+1)*12.34)+Math.cos((i+1)*1.37));
    const noiseRms = Math.sqrt(perturb.reduce((a,d)=>a+d*d,0)/m);
    const dtObs = dt.map((d, i) => d + noiseScale*perturb[i]/noiseRms);
    const AtA = Array.from({ length: n }, () => new Array(n).fill(0));
    const Atd = new Array(n).fill(0);
    A.forEach((row, i) => {
      for (let a = 0; a < n; a++) {
        if (!row[a]) continue;
        Atd[a] += row[a] * dtObs[i];
        for (let b = 0; b < n; b++) if (row[b]) AtA[a][b] += row[a] * row[b];
      }
    });
    const cellW = Wkm / cols, cellH = Hkm / rows;
    const cellDim = Math.sqrt(cellW * cellH);
    const lamScale = lam * cellDim * cellDim;
    for (let a = 0; a < n; a++) AtA[a][a] += lamScale;
    const M = AtA.map((r, i) => r.concat([Atd[i]]));
    for (let a = 0; a < n; a++) {
      let piv = a;
      for (let b = a + 1; b < n; b++) if (Math.abs(M[b][a]) > Math.abs(M[piv][a])) piv = b;
      if (Math.abs(M[piv][a]) < 1e-16) continue;
      [M[a], M[piv]] = [M[piv], M[a]];
      const dv = M[a][a];
      for (let c = a; c <= n; c++) M[a][c] /= dv;
      for (let b = 0; b < n; b++) if (b !== a) {
        const f = M[b][a];
        if (f === 0) continue;
        for (let c = a; c <= n; c++) M[b][c] -= f * M[a][c];
      }
    }
    const rec = M.map(r => r[n]);
    let errSum = 0, cnt = 0;
    rec.forEach((v, k) => { if (cover[k] > 0) { errSum += Math.abs(v - sTrue[k]) / Math.abs(sTrue[k]); cnt++; } });
    const meanErr = cnt ? errSum / cnt * 100 : 100;
    const covered = cover.filter(c => c > 0).length;
    const rmsData = Math.sqrt(dtObs.reduce((s, d) => s + d * d, 0) / dtObs.length) * 1e3;
    const recPred = A.map((row, i) => row.reduce((s, v, k) => s + v * rec[k], 0));
    const rmsFit = Math.sqrt(recPred.reduce((s, d, i) => s + (d - dtObs[i]) * (d - dtObs[i]), 0) / recPred.length) * 1e3;
    const truePct = sTrue.map(v => v / s0 * 100);
    const recPct = rec.map(v => v / s0 * 100);
    const metrics = [
      [L("棋盘均值恢复误差", "Mean recovery error"), meanErr.toFixed(1), "%"],
      [L("走时残差 RMS", "Residual RMS"), rmsData.toFixed(2), "ms"],
      [L("覆盖块数", "Covered blocks"), String(covered), L("块", "blocks")]
    ];
    const insight = L(
      `棋盘慢度扰动 ±${(AMP * 100).toFixed(0)}% 时走时残差 RMS 为 ${rmsData.toFixed(2)} ms；阻尼 ${lam}、噪声 ${noise} ms 下已覆盖块的平均恢复误差 ${meanErr.toFixed(1)}%，数据拟合残差 ${rmsFit.toFixed(2)} ms。增大阻尼可压低噪声伪影但放大恢复误差。`,
      `With checkerboard slowness perturbation ±${(AMP * 100).toFixed(0)}%, residual RMS is ${rmsData.toFixed(2)} ms; at damping ${lam} and noise ${noise} ms the mean recovery error over covered blocks is ${meanErr.toFixed(1)}% and data-fit RMS is ${rmsFit.toFixed(2)} ms. Larger damping suppresses noise artefacts but increases recovery error.`
    );
    return {
      metrics, insight,
      chart: {
        x: L("块体编号", "Block index"), y: L("慢度扰动 (%)", "Slowness perturbation (%)"),
        xlim: [0, n + 1], ylim: [-AMP * 100 * 1.6, AMP * 100 * 1.6],
        series: [
          { name: L("真值棋盘", "True checker"), points: truePct.map((v, k) => [k + 1, v]), dots: true },
          { name: L("反演结果", "Recovered"), points: recPct.map((v, k) => [k + 1, v]), dots: true }
        ]
      },
      paint(g) {
        const bx = 24, by = 22, bw = 552, bh = 240;
        g.line(bx, by, bx, by + bh, "#192f4b", 2);
        g.line(bx, by + bh, bx + bw, by + bh, "#192f4b", 2);
        const cw = bw / cols, ch = bh / rows;
        for (let k = 0; k < n; k++) {
          const cx = k % cols, cz = Math.floor(k / cols);
          const sign = ((cx + cz) % 2 === 0 ? 1 : -1);
          g.rect(bx + cx * cw, by + cz * ch, cw, ch, sign > 0 ? "#edf4ff" : "#f0f5f9", "#cfd8e3", 2);
        }
        for (const [p, q] of rays) {
          const sx = bx + (p[0] / Wkm) * bw, sy = by + (p[1] / Hkm) * bh;
          const rx = bx + (q[0] / Wkm) * bw, ry = by + (q[1] / Hkm) * bh;
          g.line(sx, sy, rx, ry, "rgba(0,134,120,0.48)", 1.5);
        }
        const maxCover = Math.max(1, ...cover);
        for (let k = 0; k < n; k++) {
          const cx = k % cols, cz = Math.floor(k / cols);
          const x0 = bx + cx * cw, y0 = by + cz * ch;
          const rad = cover[k] > 0 ? 3 + 9 * (cover[k] / maxCover) : 3;
          g.circle(x0 + cw / 2, y0 + ch / 2 - 10, rad, "none", "#854bc7", 2);
          g.text(x0 + cw / 2, y0 + ch / 2 + 22, recPct[k].toFixed(1), "#192f4b", 16);
        }
        src.forEach(p => g.circle(bx + p[0] / Wkm * bw, by + p[1] / Hkm * bh, 5, "#192f4b"));
        rcv.forEach(q => g.rect(bx + q[0] / Wkm * bw - 5, by + q[1] / Hkm * bh - 5, 10, 10, "#854bc7"));
        g.text(bx, 284, L("射线穿过块体，紫色圆示覆盖量，块内为反演%", "Rays cross blocks; purple circle = coverage; number = recovered %"), "#192f4b", 16, "left");
      }
    };
  },
  quiz: {
    q: L("某块体从未被任何射线穿过，阻尼最小二乘反演给出的修正量是什么？", "What correction does damped least squares give a block that no ray crosses?"),
    options: [
      L("等于真值，因为阻尼项自动填充", "Equal to the truth, damping fills it in"),
      L("为零，因为对应设计矩阵列为零", "Zero, because its design-matrix column is zero"),
      L("随阻尼增大而增大", "It grows with damping")
    ],
    correct: 1,
    why: L("该块体对应 A 的列全为零，故 AᵀA 的相应行列及 Aᵀδt 分量均为零，正规方程 (AᵀA+λI)δs=Aᵀδt 中 λI 使该分量解为零。无射线信息时反演只能返回零，这是无约束而非真实无异常，需加先验或增加射线覆盖；阻尼增大不能凭空注入信息，也不会使其增大。", "Its column of A is all zero, so its row and column of AᵀA and the Aᵀδt component vanish; the λI term in (AᵀA+λI)δs=Aᵀδt forces that component to zero. Without ray information the inversion returns zero—unconstrained, not truly anomaly-free; add priors or more rays. Damping cannot invent information nor make it grow.")
  }
}));

;
register("5.7", L => ({
  question: L("台站方位如何决定震源定位精度？","How does station coverage affect earthquake location uncertainty?"),
  intro: L("同一群台站记录同一次地震，台站围成一圈和挤在一条线上，定位精度差别很大。拖动方位覆盖与到时误差，看误差椭圆怎样被拉长。","The same stations record one event, but precision changes greatly with geometry. Vary azimuth coverage and pick error to watch the error ellipse stretch."),
  formula: L("tᵢ = t₀ + Rᵢ/v，δm = (GᵀG)⁻¹Gᵀr，Σ = σ²(GᵀG)⁻¹","tᵢ = t₀ + Rᵢ/v,  δm = (GᵀG)⁻¹Gᵀr,  Σ = σ²(GᵀG)⁻¹"),
  derivation: L("以震源位置(x,y)和发震时刻t₀为未知向量m，深度固定为8 km。台站i到时 tᵢ=t₀+Rᵢ/v，Rᵢ为震源到台站的距离(km)，v为P波速度(km/s)。雅可比矩阵G的第i行是[∂tᵢ/∂x,∂tᵢ/∂y,∂tᵢ/∂t₀]，用观测减预测的到时残差r（单位s）作高斯牛顿更新。Σ=σ²(GᵀG)⁻¹给出置信椭圆，σ为到时读取误差(s)。本实验用合成到时迭代反演，对比方位覆盖90°与360°时椭圆主轴比。","With unknown m=(x,y,t₀) at fixed depth 8 km, arrival tᵢ=t₀+Rᵢ/v, Rᵢ source-station distance (km), v P velocity (km/s). Row i of Jacobian G is [∂tᵢ/∂x,∂tᵢ/∂y,∂tᵢ/∂t₀]; Gauss-Newton updates with arrival residual r=observed−predicted in seconds. Σ=σ²(GᵀG)⁻¹ yields the error ellipse, σ the pick error (s). Synthetic arrivals iterate to compare axis ratios at 90° vs 360° azimuth coverage."),
  limits: L("假设均匀速度、无界面折射、到时误差独立同分布高斯。深度固定为8 km以避免深度与t₀强耦合（否则同半径台网下深度与发震时刻列近共线）；方位缺口会沿平行于缺口的方向拉长水平误差。强非线性时线性化可能不收敛。","Assumes uniform velocity, no refraction, i.i.d. Gaussian picks. Depth is fixed at 8 km to avoid strong depth-t₀ coupling; azimuth gaps elongate horizontal error parallel to the gap, and deep events are poorly constrained laterally. Linearization may fail for strong nonlinearity."),
  steps: [
    L("固定σ=20 ms、速度6 km/s，把方位覆盖从90°拖到360°，记录误差椭圆长轴/短轴比的变化。","Hold σ=20 ms and v=6 km/s, drag azimuth coverage from 90° to 360° and record the major/minor axis ratio of the error ellipse."),
    L("对比覆盖360°与90°时定位误差和椭圆轴比，观察扇区收窄如何放大特定方向的误差（始终使用 12 台，隔离覆盖角的影响）。","Compare the axis ratio and location error between 360° and 90° coverage; use the same 12 stations to isolate the effect of coverage."),
    L("把迭代步数从3增到8，观察残差平方和收敛曲线与轨迹是否贴近真实震源。","Increase iterations from 3 to 8 and watch the residual sum of squares converge and the trajectory approach the true source.")
  ],
  notes: [
    L("均匀半空间中，台站均匀包围震源时G的x、y两列近似正交，GᵀG接近各向同性，误差椭圆近圆；若台站全在一条线上，垂直于台站线的方向几乎不改变到时，该方向误差按灵敏度降低而放大，椭圆被拉长。","In a homogeneous half-space, stations evenly surrounding the source give nearly orthogonal x,y columns of G and near-isotropic GᵀG, so the error ellipse is nearly circular. Collinear stations barely change arrivals perpendicular to the line, inflating the corresponding error and stretching the ellipse."),
    L("双差定位对两个事件的到时做差，设计矩阵中同时保留两事件的定位未知量，其信号几乎只来自两事件的相对位置差，台站到事件的公共路径项在方程中抵消，共享的路径误差被压制，因此相对定位常优于绝对定位，但要求两个事件波形与到时足够相似。","Double-difference uses differential arrivals of two events: G retains both event positions, common station-path terms cancel, and shared path errors are suppressed, so relative locations often beat absolute ones, provided the two events' waveforms and picks are similar.")
  ],
  controls: [
    {id:"cov", label:L("方位覆盖","Azimuth coverage"), unit:"°", min:90, max:360, step:10, value:240},
    {id:"sig", label:L("到时误差","Pick error"), unit:"ms", min:5, max:60, step:5, value:20},
    {id:"v", label:L("P波速度","P velocity"), unit:"km/s", min:5, max:8, step:0.5, value:6},
    {id:"it", label:L("迭代步数","Iterations"), unit:"", min:3, max:8, step:1, value:6}
  ],
  presets: [
    {label:L("良好覆盖","Wide azimuth"), values:{cov:360, sig:20, v:6, it:6}},
    {label:L("窄方位","Narrow arc"), values:{cov:90, sig:20, v:6, it:6}}
  ],
  scene: L("地图：台站、迭代轨迹与置信椭圆","Map: stations, iteration path and confidence ellipse"),
  plot: L("迭代残差平方和","Residual sum of squares vs iteration"),
  animate: false,
  compute({cov, sig, v, it}, t) {
    const N = 12, r = 25;
    const x0 = 0, y0 = 0, z0 = 8, t0 = 0;
    const sigS = sig / 1000;
    const st = [];
    const full = cov >= 359.5;
    const nUse = N;
    const sectorRad = (cov / 2) * Math.PI / 180;
    for (let k = 0; k < nUse; k++) {
      const ang = full
        ? (k / nUse) * 2 * Math.PI
        : (k - (nUse - 1) / 2) * (2 * sectorRad / (nUse - 1));
      st.push({ x: r * Math.cos(ang), y: r * Math.sin(ang), z: 0 });
    }
    const obs = st.map((s, k) =>
      t0 + Math.hypot(s.x - x0, s.y - y0, s.z - z0) / v +
      sigS * 0.5 * Math.sin(1.7 * k + 0.8));
    const predict = (m, k) => m[2] + Math.hypot(st[k].x - m[0], st[k].y - m[1], st[k].z - z0) / v;
    let m = [5, -4, 0.5];
    const path = [[m[0], m[1]]];
    const hist = [];
    let rss = 0;
    const maxit = Math.max(3, Math.round(it));
    for (let itn = 0; itn <= maxit; itn++) {
      const G = [], rr = [];
      rss = 0;
      for (let k = 0; k < st.length; k++) {
        const dx = m[0] - st[k].x, dy = m[1] - st[k].y, dz = z0 - st[k].z;
        const R = Math.hypot(dx, dy, dz) || 1e-6;
        G.push([dx / (R * v), dy / (R * v), 1]);
        const rk = obs[k] - predict(m, k);
        rr.push(rk);
        rss += rk * rk;
      }
      hist.push([itn, rss * 1e6]);
      if (itn === maxit) break;
      const A = [[0,0,0],[0,0,0],[0,0,0]];
      const b = [0,0,0];
      for (let k = 0; k < st.length; k++) {
        const gk = G[k], bk = rr[k];
        for (let i = 0; i < 3; i++) {
          b[i] += gk[i] * bk;
          for (let j = 0; j < 3; j++) A[i][j] += gk[i] * gk[j];
        }
      }
      const M = A.map((row, i) => row.concat([b[i]]));
      for (let i = 0; i < 3; i++) {
        let p = i;
        for (let q = i + 1; q < 3; q++) if (Math.abs(M[q][i]) > Math.abs(M[p][i])) p = q;
        [M[i], M[p]] = [M[p], M[i]];
        const piv = M[i][i] || 1e-9;
        for (let j = i; j < 4; j++) M[i][j] /= piv;
        for (let q = 0; q < 3; q++) if (q !== i) {
          const f = M[q][i];
          for (let j = i; j < 4; j++) M[q][j] -= f * M[i][j];
        }
      }
      m[0] += M[0][3]; m[1] += M[1][3]; m[2] += M[2][3];
      path.push([m[0], m[1]]);
    }
    const err = Math.hypot(m[0] - x0, m[1] - y0);
    const A3 = [[0,0,0],[0,0,0],[0,0,0]];
    for (let k = 0; k < st.length; k++) {
      const dx = m[0] - st[k].x, dy = m[1] - st[k].y, dz = z0 - st[k].z;
      const R = Math.hypot(dx, dy, dz) || 1e-6;
      const g = [dx / (R * v), dy / (R * v), 1];
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) A3[i][j] += g[i] * g[j];
    }
    const aug = A3.map((row, i) => row.concat([0,1,2].map(c => i === c ? 1 : 0)));
    for (let i = 0; i < 3; i++) {
      let p = i;
      for (let q = i + 1; q < 3; q++) if (Math.abs(aug[q][i]) > Math.abs(aug[p][i])) p = q;
      [aug[i], aug[p]] = [aug[p], aug[i]];
      const piv = aug[i][i] || 1e-9;
      for (let j = 0; j < 6; j++) aug[i][j] /= piv;
      for (let q = 0; q < 3; q++) if (q !== i) {
        const f = aug[q][i];
        for (let j = 0; j < 6; j++) aug[q][j] -= f * aug[i][j];
      }
    }
    const Cxx = aug[0][3] * sigS * sigS, Cxy = aug[0][4] * sigS * sigS;
    const Cyy = aug[1][4] * sigS * sigS;
    const ev = (Cxx + Cyy) / 2;
    const ed = Math.sqrt(((Cxx - Cyy) / 2) ** 2 + Cxy ** 2);
    const lmax = ev + ed, lmin = Math.max(ev - ed, 1e-14);
    const theta = 0.5 * Math.atan2(2 * Cxy, Cxx - Cyy);
    const aKm = Math.sqrt(lmax), bKm = Math.sqrt(lmin);
    const ratio = aKm / Math.max(bKm, 1e-6);
    return {
      metrics: [
        [L("定位误差","Location error"), err.toFixed(2), "km"],
        [L("椭圆轴比","Ellipse axis ratio"), ratio.toFixed(2), ""],
        [L("残差RMS","Residual RMS"), (Math.sqrt(rss / st.length) * 1000).toFixed(1), "ms"]
      ],
      insight: L("覆盖" + cov.toFixed(0) + "°、σ=" + sig.toFixed(0) + " ms 时定位误差约 " +
        err.toFixed(2) + " km，椭圆轴比 " + ratio.toFixed(2) + "；方位缺口越大，平行于缺口的误差越大。",
        "At " + cov.toFixed(0) + "° coverage and σ=" + sig.toFixed(0) +
        " ms the location error is about " + err.toFixed(2) + " km with axis ratio " +
        ratio.toFixed(2) + "; larger azimuth gaps stretch error parallel to them."),
      chart: {
        x: L("迭代次数","Iteration"), y: L("残差平方和 (ms²)","Sum of squares (ms²)"),
        series: [{ name: L("残差平方和","Residual SOS"), points: hist.map(p => [p[0], p[1]]), dots: true }],
        markers: [{ x: 0, y: hist[0][1], label: L("初值","start") }]
      },
      paint(g) {
        const cx = 165, cy = 171, sc = 4.9;
        const toX = x => cx + x * sc;
        const toY = y => cy - y * sc;
        g.rect(12, 14, 576, 292, "#f0f5f9", "none", 1);
        g.line(toX(-24), cy, toX(24), cy, "#c7d4e6", 2);
        g.line(cx, toY(-24), cx, toY(24), "#c7d4e6", 2);
        st.forEach(s => g.circle(toX(s.x), toY(s.y), 6, "#008678", "#192f4b", 2));
        const pts = [];
        for (let k = 0; k <= 60; k++) {
          const a = k / 60 * 2 * Math.PI;
          const ex = aKm * Math.cos(a), ey = bKm * Math.sin(a);
          const rx = ex * Math.cos(theta) - ey * Math.sin(theta);
          const ry = ex * Math.sin(theta) + ey * Math.cos(theta);
          pts.push([447+105*rx/aKm, 155-105*ry/aKm]);
        }
        g.line(331,155,563,155,"#a3b4c8",1);
        g.line(447,43,447,266,"#a3b4c8",1);
        g.path(pts, "#854bc7", 2, "rgba(133,75,199,0.12)", false);
        g.circle(447,155,4,"#2563eb");
        g.text(447,289,"a = "+aKm.toFixed(3)+" · b = "+bKm.toFixed(3)+" km","#854bc7",16);
        const p2 = path.map(p => [toX(p[0]), toY(p[1])]);
        for (let k = 1; k < p2.length; k++)
          g.line(p2[k-1][0], p2[k-1][1], p2[k][0], p2[k][1], "#2563eb", 2, false);
        p2.forEach((p, k) =>
          g.circle(p[0], p[1], k === p2.length - 1 ? 5 : 3, "#2563eb", "none", 1));
        g.circle(toX(x0), toY(y0), 7, "#db602a", "#192f4b", 2);
        g.text(toX(x0) + 12, toY(y0) - 12, L("真震源","true"), "#db602a", 16, "left");
        const last = p2[p2.length - 1];
        const lx = Math.min(Math.max(last[0] + 12, 20), 540);
        const ly = Math.min(Math.max(last[1] + 18, 40), 296);
        g.text(lx, ly, L("解","sol"), "#2563eb", 16, "left");
        g.text(20, 30, L("方位覆盖 "+cov.toFixed(0)+"°","Azimuth "+cov.toFixed(0)+"°"),
          "#192f4b", 16, "left");
        g.text(447,30,L("解附近 · 1σ 放大图","1σ around estimate · enlarged"),"#192f4b",16);
      }
    };
  },
  quiz: {
    q: L("台站只集中在震源东侧90°扇区，误差椭圆长轴大致沿什么方向？为什么？","Stations lie only in a 90° fan east of the source. Roughly which direction is the ellipse major axis, and why?"),
    options: [L("南北方向，因为东西位置几乎不被约束","North-south, since east-west position is barely constrained"), L("东西方向，东西位移的到时效应易与t0混淆","East–west, because the arrival-time shift in that direction can mimic a change in origin time"), L("竖直方向，因为深度完全独立","Vertical, since depth is independent")],
    correct: 1,
    why: L("台站集中在东侧，东西位移在所有台站上产生几乎相同的到时变化，与发震时刻t0的效应难以区分，因而该方向约束较弱，误差椭圆沿东西向拉长；南北位移产生的到时差异在不同台站间更大，因此南北方向约束相对较好。","With stations clustered east, east-west shifts produce nearly identical arrival changes at all stations, easily absorbed by origin time t0, so that direction is weakly constrained and the ellipse stretches east-west; north-south shifts create larger differential arrival changes among stations, giving better constraint.")
  }
}));

;
register("5.8", L => ({
  question: L("能否用首波走时反演出两层地壳厚度与速度？", "Can first arrivals reveal the thickness and speed of a crustal layer?"),
  intro: L("沿一条 700 km 的台阵布设 180 台地震仪，记录不同震中距的首波到时。首波只在高速界面滑行，走时曲线由直达波与两段折射波构成。你调节高速层厚度、速度与噪声，观察三段拟合如何恢复模型，并用前向回算的 RMS 残差自检。", "A 700 km array of 180 seismographs records first arrivals across distance. Head waves glide only along fast interfaces, so the travel-time curve consists of a direct wave plus two refractor branches. Adjust fast-layer thickness, speed and noise, watch three-segment fitting recover the model, and check with forward-modelled RMS residuals."),
  formula: L("t(x) = x·s₂ + 2h₁√(s₁²−s₂²)；t(x) = x·s₃ + 2h₁√(s₁²−s₃²) + 2h₂√(s₂²−s₃²)，sᵢ = 1/vᵢ", "t(x) = x·s₂ + 2h₁√(s₁²−s₂²); t(x) = x·s₃ + 2h₁√(s₁²−s₃²) + 2h₂√(s₂²−s₃²), sᵢ = 1/vᵢ"),
  derivation: L("设覆盖层速度 v₁=2.5 km/s、厚 h₁=12 km；高速层速度 v₂ 可调、厚 h₂ 可调；基底速度 v₃=6.2 km/s，满足 v₁<v₂<v₃。近段直达波 t=x/v₁；超过临界距离 x₁₂ 后第 2 层折射波出现，斜率 1/v₂，截距 b₂=2h₁√(s₁²−s₂²)；超过 x₂₃ 后基底折射波出现，斜率 1/v₃，截距 b₃=2h₁√(s₁²−s₃²)+2h₂√(s₂²−s₃²)。反演时由第 2 层折射段斜率定 v₂，由基底段斜率定 v₃，再由 b₂ 求 h₁，由 b₃−2h₁√(s₁²−s₃²) 求 h₂，最后前向回算全程走时求 RMS。", "Let the cover layer have speed v₁=2.5 km/s and thickness h₁=12 km, the fast layer speed v₂ and thickness h₂ adjustable, and the basement v₃=6.2 km/s, with v₁<v₂<v₃. Near offsets follow the direct wave t=x/v₁. Beyond critical distance x₁₂ the layer-2 head wave appears with slope 1/v₂ and intercept b₂=2h₁√(s₁²−s₂²); beyond x₂₃ the basement head wave appears with slope 1/v₃ and intercept b₃=2h₁√(s₁²−s₃²)+2h₂√(s₂²−s₃²). Inversion first determines v₂ from the layer-2 segment slope, v₃ from the basement slope, h₁ from b₂, then h₂ from b₃−2h₁√(s₁²−s₃²); finally it forward-computes all travel times for the RMS residual."),
  limits: L("平层、各向同性、常速、忽略曲率与地形；只取首波。覆盖层 2.5 km/s 与基底 6.2 km/s 固定，高速层 5.0–6.0 km/s 可调且必须 v₂<v₃ 使基底折射存在。若 v₂ 接近 v₃，第 2、3 支的斜率差和截距差 b₃−b₂ 都缩小，h₂ 的估计对拾取误差更加敏感。噪声增大残差并造成反演参数偏差。", "Plane, isotropic, constant-velocity layers; curvature and topography neglected; first arrivals only. Cover 2.5 km/s and basement 6.2 km/s are fixed; the fast layer is adjustable from 5.0 to 6.0 km/s and must stay below v₃ for the basement refractor to exist. As v₂ approaches v₃, the slopes of branches 2 and 3 converge and the intercept difference b₃−b₂ narrows. The estimate of h₂ becomes more sensitive to picking errors. Noise inflates residuals and biases inverted parameters."),
  steps: [
    L("按默认参数（h₂=20 km、v₂=5.5 km/s、σ=0）运行，应看到三段走时：直达波、第 2 层折射、基底折射，且基底段斜率最平坦；此时 RMS 应接近 0 ms，反演 h₂ 误差小于 0.5 km。", "Run defaults (h₂=20 km, v₂=5.5 km/s, σ=0): three branches appear—direct, layer-2 refraction, basement refraction—with the basement segment having the flattest slope; RMS should stay below 1 ms and h₂ error below 0.5 km."),
    L("把噪声抬到 σ=10 ms：RMS 应升到约 9.4 ms；在整条测线的尺度上，散点与理论线仍接近重合；反演 h₂ 误差增大，说明噪声直接影响截距差的求取稳定性。", "Raise noise to σ=10 ms: RMS rises to roughly 9.4 ms, though picks nearly overlap the curves on the full time scale; inverted h₂ error grows, showing noise directly destabilizes intercept-difference estimation."),
    L("保持 σ=10 ms，把 v₂ 提到 6.0 km/s（贴近 v₃）：第2层斜率更接近基底斜率，比较 h₂ 估计和偏差。相同截距扰动对应更大厚度误差，单次噪声实现未必体现这一趋势。", "Keep σ=10 ms and raise v₂ to 6.0 km/s (close to v₃): the layer-2 slope approaches the basement slope, compare h₂ and its error. Sensitivity to intercept error grows, although a single noise realization may mask this trend.")
  ],
  notes: [],
  controls: [
    { id: "h2", label: L("高速层厚度", "Fast-layer thickness"), unit: "km", min: 8, max: 40, step: 2, value: 20 },
    { id: "v2", label: L("高速层速度", "Fast-layer speed"), unit: "km/s", min: 5.0, max: 6.0, step: 0.25, value: 5.5 },
    { id: "s", label: L("噪声标准差", "Noise σ"), unit: "ms", min: 0, max: 20, step: 2, value: 0 }
  ],
  presets: [
    { label: L("干净数据标准", "Clean standard"), values: { h2: 24, v2: 5.25, s: 0 } },
    { label: L("含 10 ms 噪声", "10 ms noise"), values: { h2: 20, v2: 5.5, s: 10 } }
  ],
  scene: L("台阵走时曲线与模型剖面", "Array travel-time curve and model section"),
  plot: L("首至走时曲线与观测点", "First-arrival times and observations"),
  animate: false,
  compute({ h2, v2, s }, t) {
    const v1 = 2.5, v3 = 6.2, h1 = 12, n = 180, Lmax = 700;
    const v2c = Math.min(Math.max(v2, v1 + 0.2), v3 - 0.2);
    const s1 = 1 / v1, s2 = 1 / v2c, s3 = 1 / v3;
    const r12 = Math.sqrt(Math.max(s1 * s1 - s2 * s2, 0));
    const r23 = Math.sqrt(Math.max(s2 * s2 - s3 * s3, 0));
    const r13 = Math.sqrt(Math.max(s1 * s1 - s3 * s3, 0));
    const b2true = 2 * h1 * r12;
    const b3true = 2 * h1 * r13 + 2 * h2 * r23;
    const x12 = Math.max(0, Math.min(Lmax, b2true / Math.max(s1 - s2, 1e-9)));
    const x23 = Math.max(x12, Math.min(Lmax, (b3true - b2true) / Math.max(s2 - s3, 1e-9)));
    
    // Generate deterministic pseudo-noise from sinusoidal components
    const xs = [];
    for (let i = 0; i < n; i++) xs.push(1 + (Lmax - 1) * i / (n - 1));
    const noise = [];
    for (let i = 0; i < n; i++) {
      noise.push(Math.sin(i * 12.9898 + 1.7) + 0.5 * Math.sin(i * 7.1 + 3.2));
    }
    const scale = s / 1000;
    
    // Generate observed points with noise on true first-arrival times
    const pts = [];
    for (let i = 0; i < n; i++) {
      const x = xs[i];
      let tt;
      if (x < x12) tt = x * s1;
      else if (x < x23) tt = x * s2 + b2true;
      else tt = x * s3 + b3true;
      tt += scale * noise[i] * 1.2;
      pts.push([x, tt]);
    }
    
    // Segment assignment follows the exact first-arrival envelope:
    // direct where x < x12; layer-2 refraction where x12 <= x < x23; basement refraction where x >= x23
    const seg = [];
    for (let i = 0; i < n; i++) {
      const x = xs[i];
      seg.push(x < x12 ? 0 : (x < x23 ? 1 : 2));
    }
    
    // Fit each segment with ordinary least squares
    const fit = (idx) => {
      let sx = 0, sy = 0, sxx = 0, sxy = 0, c = 0;
      for (let i = 0; i < n; i++) {
        if (seg[i] !== idx) continue;
        const x = pts[i][0], y = pts[i][1];
        sx += x; sy += y; sxx += x * x; sxy += x * y; c++;
      }
      if (c < 3) return null;
      const den = c * sxx - sx * sx;
      if (Math.abs(den) < 1e-9) return null;
      const m = (c * sxy - sx * sy) / den;
      const b = (sy - m * sx) / c;
      return { m, b, n: c };
    };
    
    const f1 = fit(0);
    const f2 = fit(1);
    const f3 = fit(2);
    
    // Invert velocities from slopes with sanity bounds
    let rv2 = v2c, rv3 = v3;
    if (f2 && f2.m > 0) {
      const cand = 1 / f2.m;
      if (isFinite(cand) && cand > v1 + 0.05 && cand < v3 - 0.05) rv2 = cand;
    }
    if (f3 && f3.m > 0) {
      const cand = 1 / f3.m;
      if (isFinite(cand) && cand > rv2 + 0.05) rv3 = cand;
    }
    
    // Recompute slownesses and ray parameters
    const rs1 = 1 / v1, rs2 = 1 / rv2, rs3 = 1 / rv3;
    const rr12 = Math.sqrt(Math.max(rs1 * rs1 - rs2 * rs2, 0));
    const rr23 = Math.sqrt(Math.max(rs2 * rs2 - rs3 * rs3, 0));
    const rr13 = Math.sqrt(Math.max(rs1 * rs1 - rs3 * rs3, 0));
    
    // Invert h1 from b2 (layer-2 intercept). Fallback to basement if layer-2 missing.
    let rh1 = h1;
    if (f2 && rr12 > 1e-6) {
      rh1 = Math.max(2, Math.min(60, f2.b / (2 * rr12)));
    } else if (f3 && rr13 > 1e-6) {
      rh1 = Math.max(2, Math.min(60, (f3.b - 2 * h1 * rr13) / (2 * rr13) + h1));
    }
    
    // Invert h2 directly from b3 - 2*h1*r13 (correct formula, not b3-b2)
    let h2Unresolved = false;
    let rh2;
    if (f3 && rr23 > 1e-6) {
      const term = f3.b - 2 * rh1 * rr13;
      rh2 = Math.max(1, Math.min(60, term / (2 * rr23)));
    } else {
      h2Unresolved = true;
      rh2 = 1;
    }
    
    // Forward model with inverted parameters
    const A2r = 2 * rh1 * rr12;
    const A3r = 2 * rh1 * rr13 + 2 * rh2 * rr23;
    const x12r = Math.max(0, A2r / Math.max(rs1 - rs2, 1e-9));
    const x23r = Math.max(x12r, (A3r - A2r) / Math.max(rs2 - rs3, 1e-9));
    
    // Compute RMS residual against true first-arrival times
    let ss = 0;
    for (let i = 0; i < n; i++) {
      const x = xs[i];
      let tr;
      if (x < x12r) tr = x * rs1;
      else if (x < x23r) tr = x * rs2 + A2r;
      else tr = x * rs3 + A3r;
      ss += (pts[i][1] - tr) ** 2;
    }
    const rms = Math.sqrt(ss / n) * 1000;
    
    // Errors
    const vErr = Math.abs(rv2 - v2c) / v2c * 100;
    const hErr = Math.abs(rh2 - h2);
    
    // Build theoretical curves as piecewise first-arrival envelope
    const curve1 = [], curve2 = [], curve3 = [];
    const N1 = Math.max(5, Math.min(100, Math.ceil(x12 * 2)));
    for (let i = 0; i <= N1; i++) {
      const x = x12 * i / N1;
      curve1.push([+x.toFixed(1), +(x * s1).toFixed(3)]);
    }
    if (x23 > x12) {
      const N2 = Math.max(5, Math.min(100, Math.ceil((x23 - x12) * 2)));
      for (let i = 0; i <= N2; i++) {
        const x = x12 + (x23 - x12) * i / N2;
        curve2.push([+x.toFixed(1), +(x * s2 + b2true).toFixed(3)]);
      }
    }
    const N3 = Math.max(5, Math.min(100, Math.ceil((Lmax - x23) * 2)));
    for (let i = 0; i <= N3; i++) {
      const x = x23 + (Lmax - x23) * i / N3;
      curve3.push([+x.toFixed(1), +(x * s3 + b3true).toFixed(3)]);
    }
    
    const ymax = Math.max(...pts.map(p => p[1]), curve3.length > 0 ? curve3[curve3.length - 1][1] : 0);
    const ylimTop = Math.max(1, Math.ceil((ymax + 1) / 2) * 2);
    
    return {
      metrics: [
        [L("RMS 残差", "RMS residual"), rms.toFixed(1), "ms"],
        [L("高速层速度", "Fast speed"), rv2.toFixed(2), "km/s"],
        [L("高速层厚度", "Fast thickness"), rh2.toFixed(3), "km"]
      ],
      insight: L(`台阵长 700 km；反演 v₂=${rv2.toFixed(2)} km/s（真值 ${v2c.toFixed(2)}，偏差 ${vErr.toFixed(1)}%），h₂=${rh2.toFixed(3)} km（真值 ${h2.toFixed(1)}，误差 ${hErr.toFixed(3)} km），RMS=${rms.toFixed(1)} ms。`, "Array length 700 km; inverted v₂=" + rv2.toFixed(2) + " km/s (true " + v2c.toFixed(2) + ", bias " + vErr.toFixed(1) + "%), h₂=" + rh2.toFixed(3) + " km (true " + h2.toFixed(1) + ", error " + hErr.toFixed(3) + " km), RMS=" + rms.toFixed(1) + " ms."),
      chart: {
        x: L("震中距 (km)", "Epicentral distance (km)"),
        y: L("走时 (s)", "Travel time (s)"),
        series: [
          { name: L("直达波", "Direct"), points: curve1, color: "#008678", dash: true },
          { name: L("第 2 层折射", "Layer-2 refraction"), points: curve2, color: "#2563eb" },
          { name: L("基底折射", "Basement refraction"), points: curve3, color: "#db602a" },
          { name: L("观测点", "Observed"), points: pts.map(p => [+p[0].toFixed(1), +p[1].toFixed(3)]), color: "#854bc7", dots: true }
        ],
        markers: [
          { x: +x12.toFixed(1), y: +(x12 * s1).toFixed(2), label: L("x₁₂", "x₁₂") },
          { x: +x23.toFixed(1), y: +(x23 * s3 + b3true).toFixed(2), label: L("x₂₃", "x₂₃") }
        ],
        xlim: [0, Lmax + 4],
        ylim: [0, ylimTop]
      },
      paint(g) {
        // Layout: left panel shows layered model, right panel shows travel-time sketch
        const x0 = 24, w = 260, topY = 44;
        const y1 = topY + 48, y2 = y1 + 48, y3 = y2 + 48;
        
        // Cover layer
        g.rect(x0, y1, w, 48, "#edf4ff", "#2563eb", 2);
        g.text(x0 + w / 2, y1 + 13, L("覆盖层 v₁=2.5 km/s", "Cover v₁=2.5 km/s"), "#2563eb", 16);
        
        // Fast layer
        g.rect(x0, y2, w, 48, "#f0f5f9", "#db602a", 2);
        g.text(x0 + w / 2, y2 + 13, L("高速层 v₂=" + v2c.toFixed(2), "Fast v₂=" + v2c.toFixed(2)), "#db602a", 16);
        
        // Basement
        g.rect(x0, y3, w, 48, "#f0f5f9", "#192f4b", 2);
        g.text(x0 + w / 2, y3 + 24, L("基底 v₃=6.2 km/s", "Basement v₃=6.2 km/s"), "#192f4b", 16);
        
        // Stations on surface
        for (let i = 0; i < 10; i++) {
          const xx = x0 + 12 + i * (w - 24) / 9;
          g.circle(xx, y1 - 10, 3.5, "#854bc7", "#192f4b", 1);
        }
        g.text(x0 + w / 2, y1 - 26, L("台站", "Stations"), "#192f4b", 16);
        
        g.text(x0+w/2,y1+35,"h₁ = "+h1+" km","#2563eb",16);
        g.text(x0+w/2,y2+35,"h₂ = "+h2.toFixed(1)+" km","#db602a",16);

        // Right panel: travel-time curves
        const px = 320, py0 = 50, pw = 260, ph = 200;
        g.line(px, py0 + ph, px + pw, py0 + ph, "#192f4b", 2);
        g.line(px, py0, px, py0 + ph, "#192f4b", 2);
        g.text(px - 6, py0 - 14, "t (s)", "#192f4b", 16, "left");
        g.text(px + pw, py0 + ph + 24, "x (km)", "#192f4b", 16, "right");
        
        const sx = (x) => px + (x / Lmax) * pw;
        const sy = (tt) => py0 + ph - (tt / ylimTop) * ph;
        
        // Direct wave
        g.path([[sx(0), sy(0)], [sx(x12), sy(x12 * s1)]], "#008678", 2, "none", true);
        
        // Layer-2 refraction
        if (x23 > x12) {
          g.path([[sx(x12), sy(x12 * s2 + b2true)], [sx(x23), sy(x23 * s2 + b2true)]], "#2563eb", 2);
        }
        
        // Basement refraction
        g.path([[sx(x23), sy(x23 * s3 + b3true)], [sx(Lmax), sy(Lmax * s3 + b3true)]], "#db602a", 2);
        
        // Observed points sampled every 4th station
        for (let i = 0; i < n; i += 4) {
          const p = pts[i];
          if (p[1] >= 0 && p[1] <= ylimTop) {
            g.circle(sx(p[0]), sy(p[1]), 2.4, "#854bc7", "none", 1);
          }
        }
        
        // Branch labels placed away from lines and points
        g.text(sx(x12 * 0.45), sy(x12 * s1 * 0.45) - 16, L("直达波", "Direct"), "#008678", 16, "center");
        if (x23 > x12) {
          g.text(sx((x12 + x23) / 2), sy(((x12 + x23) / 2) * s2 + b2true) - 16, L("第2层折射", "Layer-2 refr."), "#2563eb", 16, "center");
        }
        g.text(sx((x23 + Lmax) / 2), sy(((x23 + Lmax) / 2) * s3 + b3true) + 20, L("基底折射", "Basement refr."), "#db602a", 16, "center");
      }
    };
  },
  quiz: {
    q: L("若基底折射波斜率给出 v₃=6.2 km/s，第 2 层折射波斜率给出 v₂=5.5 km/s，且基底段截距 b₃=12.142 s，求高速层厚度 h₂。（已知 v₁=2.5 km/s，h₁=12 km）", "If the basement slope gives v₃=6.2 km/s, the layer-2 slope gives v₂=5.5 km/s, and the basement intercept b₃=12.142 s, find the fast-layer thickness h₂. (Given v₁=2.5 km/s, h₁=12 km)"),
    options: [
      L("约 20 km", "About 20 km"),
      L("约 30 km", "About 30 km"),
      L("约 8 km", "About 8 km")
    ],
    correct: 0,
    why: L("先求 2h₁√(1/v₁²−1/v₃²)=2×12×√(1/2.5²−1/6.2²)=24×0.36604≈8.785 s。再由 h₂=(b₃−2h₁√(s₁²−s₃²))/(2√(s₂²−s₃²))≈(12.142−8.785)/(2×0.083924)≈20.0 km。", "First compute 2h₁√(1/v₁²−1/v₃²)=2×12×√(1/2.5²−1/6.2²)=24×0.36604≈8.785 s. Then h₂≈(12.142−8.785)/(2×0.083924)≈20.0 km.")
  }
}));

