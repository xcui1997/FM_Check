register("10.1", L => ({
  question:L("加载速度如何改变复发周期与同震滑移？","How does the loading rate affect recurrence time and coseismic slip?"),
  intro:L("把断层想成被弹簧缓慢拉动的滑块：剪应力线性积累，达到静摩擦峰值时突然滑动，掉到动摩擦残余值再锁住。改变加载速度、静动摩擦比或刚度，观察锯齿周期与滑移台阶怎样按标度变化。这里取动摩擦系数 μd=1 作为教学设定，使应力降与滑移量简明可算。","Imagine a fault as a block pulled by a spring: shear stress builds linearly, then slips suddenly at the static-friction peak and locks again at the dynamic residual. Vary loading speed, friction ratio or stiffness to see how the sawtooth period and slip steps scale. We set the dynamic friction coefficient μd=1 as a pedagogical choice so the stress drop and slip are easy to compute."),
  formula:L("D = (μs − μd)·σn ÷ k，T = D ÷ v","D = (μs − μd)·σn ÷ k, T = D ÷ v"),
  derivation:L("刚度 k（MPa/m）把远场加载速度 v（m/yr）转成剪应力积累速率 k·v（MPa/yr）。摩擦强度在静摩擦 μs·σn 与动摩擦 μd·σn 之间跃变，需积累 Δσ=(μs−μd)·σn 才触发事件，故同震滑移 D=Δσ/k、复发间隔 T=D/v；法向应力固定 σn=50 MPa，教学设定 μd=1。图中以动摩擦状态为基准，弹簧的相对伸长量为 (σ−σd)/k。加载端向右拉，滑块锁固，弹簧伸长。发生滑移时滑块向右追赶，伸长量骤减 D。核对 T∝1/v、D∝1/k、应力峰值不随 v 变。","Stiffness k (MPa/m) converts far-field loading v (m/yr) into shear-stress rate k·v (MPa/yr). Friction jumps between static μs·σn and dynamic μd·σn, so Δσ=(μs−μd)·σn must accumulate to trigger an event; coseismic slip D=Δσ/k and recurrence T=D/v, with normal stress fixed at σn=50 MPa and the pedagogical choice μd=1. Spring extension (σ−σd)/k is measured from the dynamic-friction state. The driver pulls right while the block is locked. When the block catches up, extension drops by D. Verify T∝1/v, D∝1/k and a peak stress independent of v."),
  limits:L("理想弹性回跳模型假设刚性远场、速率无关摩擦、固定法向应力与瞬时事件；忽略粘滑过渡、孔压变化、震后松弛与多段相互作用。真实断层在低速加载或高刚度下可能转为稳定蠕滑，此时弹性回跳计算失效；历史平均周期不等于具体地震预报。","The ideal elastic-rebound model assumes a rigid far field, rate-independent friction, fixed normal stress and instantaneous events; it neglects transitional stick-slip, pore pressure, postseismic relaxation and multi-segment interaction. Real faults at very low v or high stiffness may cross into stable creep, where the elastic-rebound calculation fails; a historical mean period is not a specific forecast."),
  steps:[
    L("固定 μs/μd=1.3、k=20 MPa/m，把 v 从 2 调到 8 mm/yr：记录周期 T 是否按反比缩短，台阶高度 D 是否保持 0.75 m 不变。","Hold μs/μd=1.3, k=20 MPa/m and move v from 2 to 8 mm/yr: check that T shortens inversely while the step D stays at 0.75 m."),
    L("固定 v=5 mm/yr，把 μs/μd 从 1.1 提到 1.5：观察 Δσ、D、T 是否同步增大，并用读数核对 T=D/v。","Fix v=5 mm/yr and raise μs/μd from 1.1 to 1.5: see whether Δσ, D, T all grow together and verify T=D/v from the readouts."),
    L("固定 μs/μd=1.3、v=5 mm/yr，把 k 从 10 提到 40 MPa/m：确认 D 与 T 都按 1/k 缩小，而峰值应力 μs·σn 不变。","Fix μs/μd=1.3, v=5 mm/yr and raise k from 10 to 40 MPa/m: confirm D and T both shrink as 1/k while the peak stress μs·σn stays fixed.")
  ],
  notes:[],
  controls:[
    {id:"v",label:L("加载速度","Loading speed"),unit:"mm/yr",min:0.5,max:10,step:0.1,value:5},
    {id:"r",label:L("静动摩擦比","Static/dynamic ratio"),unit:"",min:1.05,max:1.5,step:0.01,value:1.3},
    {id:"k",label:L("滑块刚度","Block stiffness"),unit:"MPa/m",min:5,max:50,step:1,value:20}
  ],
  presets:[
    {label:L("快速加载","Fast loading"),values:{v:10,r:1.3,k:20}},
    {label:L("高摩擦比","High friction ratio"),values:{v:5,r:1.5,k:20}},
    {label:L("软弹簧","Soft spring"),values:{v:5,r:1.3,k:5}}
  ],
  scene:L("弹簧-滑块粘滑机制示意","Spring-block stick-slip mechanism"),
  plot:L("弹簧伸长量与滑移台阶","Spring extension and slip steps"),
  animate:true,
  compute({v, r, k}, t) {
    const sigN = 50;
    const muD = 1;
    const muS = r;
    const dMu = muS - muD;
    const dSigma = dMu * sigN;
    const D = dSigma / k;
    const vM = v / 1000;
    const T = D / vM;
    const peak = muS * sigN;
    const trough = muD * sigN;
    const cycles = 4;
    const totalT = T * cycles;
    const stressSeries = [];
    const slipSeries = [];
    for (let c = 0; c < cycles; c++) {
      const t0 = c * T;
      const t1 = (c + 1) * T;
      const D0 = c * D;
      if (c === 0) {
        stressSeries.push([t0, trough]);
        slipSeries.push([t0, D0]);
      }
      stressSeries.push([t1, peak], [t1, trough]);
      slipSeries.push([t1, D0], [t1, (c + 1) * D]);
    }
    const phase = ((t % 1) + 1) % 1;
    const cyclePos = phase * cycles;
    const curCyc = Math.min(cycles - 1, Math.floor(cyclePos));
    const curFrac = (cyclePos - curCyc);
    const curStress = trough + dSigma * curFrac;
    const curSlip = D * curCyc;
    const curTime = T * (curCyc + curFrac);
    const showSlipBurst = (curCyc > 0 && curFrac < 0.08);
    const fmt = (x, n) => x.toFixed(n);
    return {
      metrics:[
        [L("复发周期","Recurrence"), T >= 100 ? fmt(T,0) : (T >= 10 ? fmt(T,1) : fmt(T,2)), "yr"],
        [L("同震滑移","Slip per event"), D >= 10 ? fmt(D,1) : (D >= 1 ? fmt(D,2) : fmt(D,3)), "m"],
        [L("应力降","Stress drop"), fmt(dSigma,1), "MPa"]
      ],
      insight:L("加载速度 " + fmt(v,1) + " mm/yr 时约每 " + (T >= 100 ? fmt(T,0) : (T >= 10 ? fmt(T,1) : fmt(T,2))) + " yr 复发一次、每次滑移 " + (D >= 10 ? fmt(D,1) : (D >= 1 ? fmt(D,2) : fmt(D,3))) + " m；速度加倍周期减半、滑移不变，而摩擦比与刚度共同决定滑移量。","At " + fmt(v,1) + " mm/yr events recur about every " + (T >= 100 ? fmt(T,0) : (T >= 10 ? fmt(T,1) : fmt(T,2))) + " yr with slip " + (D >= 10 ? fmt(D,1) : (D >= 1 ? fmt(D,2) : fmt(D,3))) + " m; doubling speed halves T with unchanged D, while friction ratio and stiffness set slip."),
      chart:{
        x:L("时间 (yr)","Time (yr)"),
        y:L("相对伸长量与滑移 (m)","Extension and slip (m)"),
        series:[
          {name:L("相对伸长 (σ−σd)/k","Extension (σ−σd)/k"),points:stressSeries.map(p=>[p[0], (p[1]-trough)/k]),color:"#2563eb",dots:false},
          {name:L("累计滑移","Cumulative slip"),points:slipSeries,color:"#db602a",dots:false}
        ],
        markers:[{x:curTime,y:(curStress-trough)/k,label:L("伸长","Extension")}],
        xlim:[0,Math.max(Math.min(600, 2*totalT),totalT)],
        ylim:[0,Math.max(Math.min(3.2, 2*D*cycles), D*cycles*1.07)]
      },
      paint(g) {
        g.rect(0,0,600,320,"#ffffff");
        const baseY = 260;
        const blockW = 120, blockH = 68;
        // The driver advances continuously. The block catches up by one
        // step only when a slip occurs, returning the spring to its baseline.
        const stepPx = 45;
        const posX = 94 + stepPx * curCyc;
        const wallX = 226 + stepPx * (curCyc + curFrac);
        const springY = baseY - blockH/2;
        const sx0 = posX + blockW/2, sx1 = wallX - 10;
        const sp = [[sx0, springY]];
        const nCoil = 7;
        for (let i = 0; i < nCoil * 2; i++) {
          const fx = sx0 + (sx1-sx0) * (i+0.5) / (nCoil*2);
          sp.push([fx, springY + (i % 2 === 0 ? -11 : 11)]);
        }
        sp.push([sx1, springY]);
        g.path(sp,"#854bc7",3,false,false);
        g.rect(wallX-10, baseY - 105, 16, 105, "#f0f5f9", "#192f4b", 2);
        g.line(wallX-2, baseY-105, wallX-2, baseY, "#192f4b", 2);
        g.rect(posX - blockW/2, baseY - blockH, blockW, blockH, "#edf4ff", "#192f4b", 2);
        g.text(posX, baseY - blockH/2, "M", "#192f4b", 18);
        for (let x = 20; x < 560; x += 22) {
          g.line(x, baseY, x+11, baseY+8, "#192f4b", 2);
        }
        g.line(20, baseY, 560, baseY, "#192f4b", 2);
        const barX = 450, barTop = 44, barH = 170, barW = 34;
        g.rect(barX, barTop, barW, barH, "#f0f5f9", "#192f4b", 2);
        const fillH = barH * (curStress / peak);
        g.rect(barX, barTop + barH - fillH, barW, fillH, "#2563eb");
        const statY = barTop;
        g.line(barX - 10, statY, barX + barW + 10, statY, "#db602a", 2, true);
        g.text(barX + barW/2, barTop - 16, L("静摩擦","Static"), "#db602a", 16);
        const dynY = barTop + barH * (1 - muD/muS);
        g.line(barX - 10, dynY, barX + barW + 10, dynY, "#008678", 2, true);
        g.text(barX + barW + 16, dynY, L("动摩擦","Dynamic"), "#008678", 16, "left");
        g.text(barX + barW/2, barTop + barH + 18, L("应力","Stress"), "#192f4b", 16);
        const arrowLen = Math.min(70, Math.max(18, 10 + v * 5));
        g.arrow(wallX - 2, baseY + 29, wallX - 2 + arrowLen, baseY + 29, "#008678", 3);
        g.text(wallX - 2 + arrowLen/2, baseY + 46, "v", "#008678", 16);
        g.text(wallX - 2, 132, L("加载端","Driver"), "#008678", 16);
        if (showSlipBurst) {
          g.arrow(posX-stepPx, 168, posX, 168, "#db602a", 3);
          g.text(posX - stepPx/2, 146, "D", "#db602a", 16);
        }
        g.text(300, 28, showSlipBurst ? L("同震滑移","Coseismic slip") : L("锁固积累","Locked loading"), showSlipBurst ? "#db602a" : "#192f4b", 18);
      }
    };
  },
  quiz:{
    q:L("模型参数为 v=5 mm/yr、μs=1.3、μd=1.0、σn=50 MPa、k=20 MPa/m，复发周期约为多少年？","With v=5 mm/yr, μs=1.3, μd=1.0, σn=50 MPa, k=20 MPa/m, roughly how many years is the recurrence period?"),
    options:[L("约 1.5 年","About 1.5 yr"),L("约 15 年","About 15 yr"),L("约 150 年","About 150 yr")],
    correct:2,
    why:L("Δσ=(1.3−1.0)×50=15 MPa，D=15/20=0.75 m，T=D/v=0.75 m÷5 mm/yr=150 yr。若完全漏换算将得到0.15而非150；15 yr 对应把 D 误作 0.075 m。","Δσ=(1.3−1.0)×50=15 MPa, D=15/20=0.75 m, T=D/v=0.75 m÷5 mm/yr=150 yr. Missing the 1000× metre-to-millimetre conversion entirely would give 0.15 rather than 150; 15 yr would come from wrongly taking D=0.075 m.")
  }
}));

;
register("10.2", L => ({
  question:L("主震后邻近断层受载如何影响触发？","How does mainshock loading affect triggering?"),
  intro:L("在距震源 8 km 的圆上，给每个位置指定一个示意应力张量。旋转接收断层，观察同一位置的剪应力与法向应力如何改变。右图独立计算归一化的余震率。","Rotate a receiver fault in an illustrative stress field 8 km from the source. See how shear and normal traction change at the same location. The normalized aftershock rate is a separate calculation."),
  formula:L("Δσₙ = nᵀ Δσ n，Δτ = sᵀ Δσ n，ΔCFS = Δτ + 0.4 Δσₙ，n(t) = K/(t+c)","Δσₙ = nᵀ Δσ n,  Δτ = sᵀ Δσ n,  ΔCFS = Δτ + 0.4 Δσₙ,  n(t) = K/(t+c)"),
  derivation:L("采用北、东坐标，方位角 θ 和走向 φ 从北顺时针量起。设径向单位向量为 r，径向拉伸、切向压缩的平面应力张量为 Δσ=A(2rrᵀ−I)。第 1 天在 8 km 处取 A=0.02 × 10^[1.5(Mw−6.5)] exp(−1/τr) MPa，τr 以天计。指定滑动方向 s=(cosφ,sinφ)，法向 n=(−sinφ,cosφ)。拉应力为正，无孔压变化。投影得到 Δτ=A sin 2(θ−φ)，Δσₙ=−A cos 2(θ−φ)。右图的参考时刻是 0.001 天，各曲线分别归一。","Angles θ (location) and φ (strike) run clockwise from north in north–east coordinates. With radial unit vector r, the planar tensor Δσ=A(2rrᵀ−I) represents radial tension and tangential compression. At 8 km on day one, set A=0.02 × 10^[1.5(Mw−6.5)] exp(−1/τr) MPa with τr in days. Choose slip s=(cosφ,sinφ) and normal n=(−sinφ,cosφ). Tension is positive and pore pressure is unchanged. Projection gives Δτ=A sin 2(θ−φ) and Δσₙ=−A cos 2(θ−φ). Each rate curve is normalized at 0.001 days."),
  limits:L("这是用于学习应力投影的二维假设场，没有求解实际断层位错。角度扫描采用 1° 间隔，等值峰只标一个。正 ΔCFS 表示给定方向更有利于滑动，不能据此预报地震。右图的余震率独立于应力图。","This prescribed 2-D field illustrates traction projection. It does not solve a finite-fault dislocation. The scan uses 1° steps and identifies one equivalent peak. Positive ΔCFS favors the specified slip sense but cannot predict an earthquake. The rate curve is independent of the stress map."),
  steps:[
    L("设 Mw=6.5、走向 45°、τr=30 d，右图三条归一化曲线均从 1 开始，晚段趋于平行斜率为 −1；把 c 从 0.05 d 增到 0.5 d 后，1 d 处的归一化速率由约 0.05 升至约 0.33，显示大 c 使早期衰减更缓（形状更平），而非更快下降。","At Mw=6.5, strike 45° and τr=30 days, all normalized rates begin at 1. Increasing c from 0.05 to 0.5 days raises the one-day ratio from about 0.05 to 0.33. The late log-log slopes approach −1."),
    L("在 Mw=6.5、τr=30 天时，将走向从 0° 改为 45°、90°。看正北测点的 ΔCFS 依次约为 −0.0077、−0.0193、+0.0077 MPa。极大值随走向旋转，峰高不变。","At Mw=6.5 and τr=30 days, set strike to 0°, 45° and 90°. At the northern station, ΔCFS is approximately −0.0077, −0.0193 and +0.0077 MPa. The peak rotates with the strike while its magnitude stays fixed.")
  ],
  notes:[],
  controls:[
    {id:"mw",label:L("主震矩震级","Mainshock Mw"),unit:"",min:5,max:8,step:0.1,value:6.5},
    {id:"phi",label:L("接收断层走向","Receiver strike"),unit:"°",min:0,max:90,step:1,value:45},
    {id:"tr",label:L("黏滞松弛时间","Viscoelastic relaxation"),unit:"d",min:1,max:100,step:1,value:30},
    {id:"c",label:L("Omori 参数 c","Omori c"),unit:"d",min:0.001,max:1,step:0.001,value:0.05}
  ],
  presets:[
    {label:L("强主震","Strong event"),values:{mw:7.5,phi:40,tr:60,c:0.02}},
    {label:L("小主震大 c","Small event, large c"),values:{mw:5.5,phi:20,tr:15,c:0.8}}
  ],
  scene:L("8 km 处库仑应力极坐标图（蓝=正 ΔCFS，橙=负 ΔCFS）","Polar map of Coulomb stress at 8 km (blue=positive ΔCFS, orange=negative ΔCFS)"),
  plot:L("归一化余震率双对数衰减（本节 c 与两条参考 c 各自归一）","Log-log normalized aftershock decay (this c and two references, each normalized)"),
  animate:false,
  compute({mw,phi,tr,c}, t){
    const mu=0.4;
    const phiR=phi*Math.PI/180;
    const sn=Math.cos(phiR), se=Math.sin(phiR), nn=-se, ne=sn;
    function F(th){
      // Unit-amplitude stress in north/east coordinates. Apply traction to n.
      const north=Math.cos(th), east=Math.sin(th);
      const dNN=2*north*north-1, dNE=2*north*east, dEE=2*east*east-1;
      const tN=dNN*nn+dNE*ne, tE=dNE*nn+dEE*ne;
      return (sn*tN+se*tE) + mu*(nn*tN+ne*tE);
    }
    const base=0.02*Math.pow(10,1.5*(mw-6.5));
    const decays=Math.exp(-1/tr);
    const dcfg=(r,th)=>base*F(th)*Math.pow(8/Math.max(r,0.5),3)*decays;
    let peak=-1e9, peakTh=0;
    for(let k=0;k<180;k++){
      const th=k*Math.PI/180;
      const v=dcfg(8,th);
      if(v>peak){peak=v;peakTh=th;}
    }
    const om=(td,cc)=>Math.pow(td+cc,-1.0);
    const rate0=om(0.001,c);
    const ratioAt1=om(1.0,c)/rate0;
    return {
      metrics:[
        [L("峰值 ΔCFS","Peak ΔCFS"),peak.toFixed(4),"MPa"],
        [L("正北 ΔCFS","ΔCFS due north"),dcfg(8,0).toFixed(4),"MPa"],
        [L("峰值方位角","Peak azimuth"),(peakTh*180/Math.PI).toFixed(0),"°"],
        [L("1 d 时相对率","Rel. rate at 1 d"),ratioAt1.toFixed(4),"1"]
      ],
      insight:L("峰值库仑应力 "+peak.toFixed(3)+" MPa 出现在方位角 "+(peakTh*180/Math.PI).toFixed(0)+"°，正值表示更利于滑动而不保证触发。c="+c.toFixed(3)+" d 时，归一化后 1 d 速率约 "+ratioAt1.toFixed(3)+"；本模型 c 由 0.05 d 增至 0.5 d 时该值由约 0.049 升至约 0.334，因此 c 越大早期衰减越缓，晚段都趋于斜率 −1。","Peak Coulomb stress "+peak.toFixed(3)+" MPa occurs near azimuth "+(peakTh*180/Math.PI).toFixed(0)+"°; positive values favor slip but do not guarantee triggering. With c="+c.toFixed(3)+" d the normalized rate at 1 d is about "+ratioAt1.toFixed(3)+"; when c rises from 0.05 d to 0.5 d this value goes from about 0.049 to 0.334, so larger c flattens the early decay, and all curves approach slope −1 at late times."),
      chart:{
        x:L("距主震时间 t (d)","Time since mainshock (d)"),
        y:L("归一化余震率 n(t)/n(t₀)","Normalized rate n(t)/n(t₀)"),
        logX:true,logY:true,
        xlim:[0.001,100],ylim:[1e-5,2],
        series:[
          {name:L("本节 c","This c"),points:Array.from({length:90},(_,i)=>{const td=0.001*Math.pow(1e5,i/89);return [td,om(td,c)/rate0];})},
          {name:L("参考 c=0.001 d","Ref c=0.001 d"),points:Array.from({length:90},(_,i)=>{const td=0.001*Math.pow(1e5,i/89);const r0=om(0.001,0.001);return [td,om(td,0.001)/r0];}),color:"#db602a",dash:true},
          {name:L("参考 c=0.5 d","Ref c=0.5 d"),points:Array.from({length:90},(_,i)=>{const td=0.001*Math.pow(1e5,i/89);const r0=om(0.001,0.5);return [td,om(td,0.5)/r0];}),color:"#008678",dash:true}
        ],
        markers:[{x:1,y:ratioAt1,label:"1 d"}]
      },
      paint(g){
        const cx=300,cy=160,R=135;
        for(let k=1;k<=3;k++)g.circle(cx,cy,R*k/3,"none","#e6eef8",1);
        g.line(cx-R,cy,cx+R,cy,"#cfd9e6",1,true);
        g.line(cx,cy-R,cx,cy+R,"#cfd9e6",1,true);
        const NA=72;
        // At fixed radius, use azimuth clockwise from north. Length encodes |ΔCFS|.
        for(let a=0;a<NA;a++){
          const th=a*2*Math.PI/NA;
          const m=dcfg(8,th)/Math.max(Math.abs(peak),1e-10);
          const dx=Math.sin(th),dy=-Math.cos(th);
          const rr=R*(0.32+0.66*Math.min(1,Math.abs(m)));
          g.line(cx+R*0.32*dx,cy+R*0.32*dy,cx+rr*dx,cy+rr*dy,
                 m>0?"#2563eb":"#db602a",3);
        }
        const dx=R*Math.sin(phiR),dy=-R*Math.cos(phiR);
        g.line(cx-dx,cy-dy,cx+dx,cy+dy,"#192f4b",3);
        g.circle(cx+dx,cy+dy,5,"#192f4b","none",2);
        g.text(cx,14,"N","#192f4b",14,"center");
        g.text(cx+R+13,cy,"E","#192f4b",14,"center");
        const px=cx+Math.sin(peakTh)*R, py=cy-Math.cos(peakTh)*R;
        g.arrow(cx,cy,px,py,"#008678",2);
        g.text(28,32,L("蓝=加载 + 橙=阴影","Blue=load, orange=shadow"),"#243754",16,"left");
        g.text(568,32,L("走向 "+phi+"°","strike "+phi+"°"),"#243754",16,"right");
        g.text(28,298,L("峰值 ΔCFS "+peak.toFixed(3)+" MPa","peak ΔCFS "+peak.toFixed(3)+" MPa"),"#243754",16,"left");
        g.text(574,298,L("正北 ","North ")+dcfg(8,0).toFixed(4)+" MPa","#243754",16,"right");
      }
    };
  },
  quiz:{
    q:L("某接收断层处 Δτ=+0.2 MPa、Δσn=−0.5 MPa（压缩）、ΔP=0、μ'=0.4，则 ΔCFS 为多少，是否促进触发？","On a receiver fault, Δτ=+0.2 MPa and Δσn=−0.5 MPa (compression), ΔP=0, μ'=0.4. What is ΔCFS and does it promote triggering?"),
    options:[L("0.0 MPa，数值中性，无净促进","0.0 MPa, neutral, no net promotion"),L("+0.4 MPa，明显促进","+0.4 MPa, clearly promotes"),L("−0.4 MPa，明确抑制","−0.4 MPa, clearly inhibits")],
    correct:0,
    why:L("按 ΔCFS=Δτ+μ'(Δσn+ΔP)=0.2+0.4×(−0.5)=0.2−0.2=0.0 MPa。剪应力增益正好被压缩引起的强度增加抵消，故数值上中性，既非促进也非抑制；若 μ' 取 0.6 则得 −0.1 MPa，转为轻微抑制，说明 μ' 的取值会改变临界判断。","ΔCFS=Δτ+μ'(Δσn+ΔP)=0.2+0.4×(−0.5)=0.2−0.2=0.0 MPa: shear gain is exactly cancelled by clamping, so it is neutral rather than promoting or inhibiting. With μ'=0.6 it would be −0.1 MPa, a mild shadow, showing how μ' shifts the threshold.")
  }
}));

;
register("10.3", L => ({
  question:L("窗口内事件增多算前兆吗？","Does a cluster of earthquakes indicate a precursor?"),
  intro:L("一个时间窗内出现的小震可能只是一次随机聚集。调整背景发生率、时间窗和报警阈值，观察误报率和报警后发生目标事件的概率有何不同。","Small earthquakes sometimes cluster by chance. Vary the background rate, window length and alarm threshold. Compare the false alarm rate with the probability of a target event given an alarm."),
  formula:"p = P(N ≥ m) = 1 − Σ_{k=0}^{m−1} e^(−μ) μ^k / k!,  μ = λ·W",
  derivation:L("设非前兆目录为泊松过程，平均每天 λ 次，窗口长 W 天，则窗口内期望计数 μ=λW。观测到 m 次或更多的上尾概率就是 p 值，取满足 p≤α 的最小 m 为临界阈值 m_c。计数达到或超过 m_c 即报警；低于阈值则不报警。在无目标事件的窗口中，计数≥m_c 的概率为假阳性率 FPR≤α。若前兆使期望计数增至 μ(1+β)，超过阈值的概率为真阳性率 TPR。由先验 π 与 FPR、TPR 可算报警后事件概率 = π·TPR / [π·TPR + (1−π)·FPR]。改变先验、背景率、窗口和 α，可验证低先验下即使 TPR 高，报警后概率仍可能很低。","Assume the non-precursor catalog is Poisson with rate λ per day; a window of W days has mean count μ=λW. The p-value of observing m or more is the upper tail; the smallest m with p≤α is the critical threshold m_c. Counting at least m_c triggers an alarm; below the threshold no alarm is issued. In windows without a target event, the probability of count ≥ m_c is the false positive rate FPR≤α. If a precursor raises the mean to μ(1+β), the alarm probability is TPR. From prior π, the posterior event probability is π·TPR/[π·TPR+(1−π)·FPR]. Vary the prior, rate, window and α to see why low priors keep the posterior low even at high TPR."),
  limits:L("泊松近似忽略余震丛集、时间相关与目录不完整；前兆按窗口内期望计数独立增加60%模拟，实际强度未知；每窗口单次检验，未做多重检验校正；警报后概率的先验由用户调节，真实值需由长期统计估计。","The Poisson model ignores aftershock clustering, temporal correlation and catalog incompleteness; the precursor is modeled as an independent 60% boost of the window mean; one test per window, no multiple-testing correction; the prior is user-adjustable, while a real prior must come from long-run statistics."),
  steps:[L("取 π=0.1、W=30 d、λ=0.1 次/d、α=0.05，读出 μ 与临界计数 m_c，观察右图 p 值曲线在 m_c 处是否穿过 α 虚线。","Set π=0.1, W=30 d, λ=0.1 /d, α=0.05; read μ and m_c and check the p-value curve crosses the α line at m_c."),L("固定其他参数，把先验 π 从 0.05 逐步增到 0.4，观察报警后概率的变化：即使 TPR 和 FPR 不变，低先验也会大幅压低警报后概率。","Fix the other controls and raise π from 0.05 to 0.4; watch the posterior grow even though TPR and FPR stay the same.")],
  notes:[],
  controls:[
    {id:"pi", label:L("先验概率","Prior"), unit:"", min:0.01, max:0.5, step:0.01, value:0.1},
    {id:"W", label:L("前兆窗口","Window"), unit:"d", min:1, max:60, step:1, value:30},
    {id:"lam", label:L("背景率","Background rate"), unit:"/d", min:0.02, max:2, step:0.02, value:0.1},
    {id:"alpha", label:L("显著性阈值","Significance"), unit:"", min:0.01, max:0.1, step:0.005, value:0.05}
  ],
  presets:[
    {label:L("低先验·宽窗","Low prior, wide window"), values:{pi:0.03, W:60, lam:0.1, alpha:0.05}},
    {label:L("高先验·高背景","High prior, high rate"), values:{pi:0.3, W:10, lam:1.2, alpha:0.01}}
  ],
  scene:L("前兆窗口与泊松计数","Precursor window and Poisson counts"),plot:L("p值与阈值","p-value versus event count"),
  animate:false,
  compute({pi, W, lam, alpha}, t){
    const mu = lam * W;
    const boost = 0.6;
    const muSig = mu * (1 + boost);
    function logFac(k){
      let s = 0;
      for(let i = 2; i <= k; i++) s += Math.log(i);
      return s;
    }
    function pmf(k, mean){
      if(mean <= 0) return k === 0 ? 1 : 0;
      return Math.exp(-mean + k * Math.log(mean) - logFac(k));
    }
    function tail(m, mean){
      if(m <= 0) return 1;
      if(mean <= 0) return m <= 0 ? 1 : 0;
      let s = 0;
      let p = pmf(m, mean);
      s += p;
      const kmax = Math.ceil(mean + 12 * Math.sqrt(mean + 1) + 20);
      for(let k = m + 1; k <= kmax; k++){
        p *= mean / k;
        s += p;
        if(s > 1) { s = 1; break; }
      }
      return Math.max(0, Math.min(1, s));
    }
    let mCrit = 0;
    while(mCrit <= 200 && tail(mCrit, mu) > alpha) mCrit++;
    const fpr = tail(mCrit, mu);
    const tpr = tail(mCrit, muSig);
    const post = (pi * tpr) / (pi * tpr + (1 - pi) * fpr + 1e-12);
    const maxShow = Math.max(mCrit + 2, Math.min(400, Math.ceil(mCrit + 6 * Math.sqrt(mCrit + 1)) + 6));
    const pts = [];
    for(let c = 0; c <= maxShow; c++) pts.push([c, tail(c, mu)]);
    const kTop = Math.max(6, Math.min(200, Math.max(Math.ceil(mCrit + 6 * Math.sqrt(mCrit + 1)) + 4, Math.ceil(mu + 5 * Math.sqrt(mu + 1)) + 3)));
    const bars = [];
    let pmax = 0;
    for(let k = 0; k <= kTop; k++){
      const v = pmf(k, mu);
      bars.push(v);
      if(v > pmax) pmax = v;
    }
    return{
      metrics:[
        [L("窗口均值μ","Mean μ"), mu.toFixed(2), L("次","events")],
        [L("临界计数","Critical count"), String(mCrit), L("次","events")],
        [L("报警后概率","Posterior"), post.toFixed(3), ""]
      ],
      insight:L(`λ=${lam.toFixed(2)} 次/d、W=${W} d 时 μ=${mu.toFixed(2)}，α=${alpha.toFixed(3)} 要求窗口计数≥${mCrit}（FPR≈${fpr.toFixed(4)}）；前兆使期望增至 ${muSig.toFixed(2)} 时 TPR=${(tpr*100).toFixed(1)}%。先验 ${(pi*100).toFixed(0)}% 下报警后概率≈${(post*100).toFixed(1)}%，即每次报警后未发生目标事件的条件概率约为 ${((1-post)*100).toFixed(1)}%。`,
        `With λ=${lam.toFixed(2)} /d and W=${W} d, μ=${mu.toFixed(2)}; α=${alpha.toFixed(3)} requires ≥${mCrit} events (FPR≈${fpr.toFixed(4)}). Precursor raises the mean to ${muSig.toFixed(2)}, giving TPR=${(tpr*100).toFixed(1)}%. At prior ${(pi*100).toFixed(0)}%, posterior event probability after an alarm ≈${(post*100).toFixed(1)}%, so the probability of no target event given an alarm is ${((1-post)*100).toFixed(1)}%.`),
      chart:{
        x:L("窗口事件数 m","Window event count m"),
        y:L("p 值","p-value"),
        xlim:[0, maxShow],
        ylim:[0, 1],
        series:[
          {name:L("p 值曲线","p-value"), points:pts, color:"#2563eb", dots:true},
          {name:L("α 水平线","α level"), points:[[0, alpha], [maxShow, alpha]], color:"#db602a", dash:true}
        ],
        markers:[{x:mCrit, y:fpr, label:"m_c"}]
      },
      paint(g){
        const x0=72, y0=262, w=502, h=177, bw=w/(kTop+1);
        const x=k=>x0+(k+0.5)*bw;
        const teal="#008678", orange="#bf4c1c", purple="#7941b8", ink="#192f4b";
        g.rect(24,13,13,13,teal);
        g.text(45,20,L("未报警","No alarm"),ink,15,"left");
        g.rect(167,13,13,13,orange);
        g.text(188,20,L("报警","Alarm"),ink,15,"left");
        g.text(571,20,"FPR "+(fpr*100).toFixed(1)+"%   TPR "+(tpr*100).toFixed(1)+"%",ink,15,"right");
        g.text(23,54,"P(N = m)",ink,15,"left");
        g.text(287,54,"μ = "+mu.toFixed(2),purple,16,"right");
        g.text(570,54,L("报警条件  m ≥ ","Alarm at m ≥ ")+mCrit,orange,16,"right");
        g.rect(x0,y0-h,w,h,"#f1f6fc");
        const top = Math.min(1,pmax*1.15);
        for (let i=0;i<=4;i++) {
          const y=y0-h*i/4;
          g.line(x0,y,x0+w,y,"#d5e2f0",1);
          g.text(x0-8,y,(top*i/4).toFixed(top<.1?3:2),ink,13,"right");
        }
        for(let k=0;k<=kTop;k++){
          const bh=bars[k]/top*h;
          if(bh>0)g.rect(x(k)-bw*.36,y0-bh,bw*.72,bh,k>=mCrit?orange:teal);
        }
        g.line(x0,y0,x0+w,y0,ink,1.5);
        g.line(x0,y0,x0,y0-h,ink,1.5);
        const step=[1,2,5,10,20,25,50].find(n=>n>=kTop/8);
        for(let k=0;k<=kTop;k+=step) {
          g.line(x(k),y0,x(k),y0+5,ink,1);
          g.text(x(k),y0+16,String(k),ink,13,"center");
        }
        g.text(x0+w/2,305,L("窗口内事件数 m","Events per window, m"),ink,15,"center");
        g.line(x(mu),y0-h,x(mu),y0,purple,2,true);
        g.line(x(mCrit),y0-h,x(mCrit),y0,orange,2,true);
      }
    };
  },
  quiz:{
    q:L("背景率λ=0.2次/d，窗口W=15 d，观测到窗口内7次小震。α=0.05下泊松显著性阈值约为多少？该计数是否达到阈值？","Rate λ=0.2 /d, window W=15 d, 7 events observed. At α=0.05 what is the Poisson threshold and does 7 reach it?"),
    options:[L("μ=3，阈值7次，7次恰好达阈值边缘","μ=3, threshold 7, 7 just reaches it"),L("μ=30，阈值约40次，未达到","μ=30, threshold ≈40, not reached"),L("μ=3，阈值约10次，未达到","μ=3, threshold ≈10, not reached")],
    correct:0,
    why:L("μ=λW=0.2×15=3。泊松上尾 P(N≥6)≈0.084>0.05，P(N≥7)≈0.0335≤0.05，故阈值为7次；观测7次刚好达到显著性边缘。","μ=λW=0.2×15=3. P(N≥6)≈0.084>0.05, P(N≥7)≈0.0335≤0.05, so the threshold is 7 and 7 sits just at the significance edge.")
  }
}));

;
register("10.4", L => ({
  question:L("地震发生是随机泊松吗？","Are earthquakes a stationary Poisson process?"),
  intro:L("地震目录有限，无法仅凭事后命中率证明前兆存在。用平稳泊松时窗概率与有记忆更新模型对比：共同平均复发间隔τ，固定时窗w，距上次事件a，分别计算条件概率。改变a和w，观察概率如何随“经过时间”变化。","A finite catalog cannot prove precursors from hit rates alone. Compare a stationary Poisson time-window probability with a memory-renewal model sharing the same mean recurrence τ. For fixed window w and elapsed time a, compute both conditional probabilities. Change a and w to see how probability depends on elapsed time."),
  formula:L("Poisson: P=1−exp(−w/τ)；Weibull 更新(k=2): P=1−exp[−((a+w)/s)²+(a/s)²]，s=2τ/√π","Poisson: P=1−exp(−w/τ); Weibull renewal(k=2): P=1−exp[−((a+w)/s)²+(a/s)²], s=2τ/√π"),
  derivation:L("平稳泊松过程无记忆，任意长度w时窗内至少一次事件的概率为1−exp(−w/τ)，τ是平均复发间隔。有记忆更新过程假设复发时间服从形状参数k=2的Weibull分布，尺度参数s=2τ/√π使均值仍为τ；距上次事件已过a后，未来w内的条件概率为1−exp[−((a+w)/s)²+(a/s)²]。比较两种模型在相同τ、a、w下的概率差，可显示有限目录如何混淆“经过时间依赖”与“前兆信号”。","A stationary Poisson process is memoryless; the chance of at least one event in any window w is 1−exp(−w/τ), where τ is the mean recurrence interval. The renewal model takes recurrence times as Weibull with shape k=2 and scale s=2τ/√π, keeping the same mean τ. Conditional on elapsed time a since the last event, the probability of an event within w is 1−exp[−((a+w)/s)²+(a/s)²]. Comparing the two models at the same τ, a, and w shows how a finite catalog can confuse elapsed-time dependence with a precursor signal."),
  limits:L("适用于独立事件、稳定速率、主震-余震已剔除的目录。Weibull k=2仅为展示记忆效应的简化模型，真实复发分布随断层和深度变化。时窗w应远小于τ；a<0无定义。所有概率均为模型估计，不构成具体时间地点预报或防灾警报。","Applies to independent events at a steady rate after removing aftershock sequences. The Weibull k=2 is a simplified teaching model; real recurrence distributions vary with fault and depth. Window w should be much smaller than τ; a<0 is undefined. All probabilities are model estimates, not specific time-place forecasts or hazard alerts."),
  steps:[
    L("设τ=20 yr，w=5 yr，扫描a从0到40 yr：Poisson概率保持常数，更新概率随a增大而持续升高，记录a=40 yr对应的概率。","Set τ=20 yr, w=5 yr, scan a from 0 to 40 yr: the Poisson probability stays constant, the renewal probability increases monotonically with a; note the probability at a=40 yr."),
    L("固定a=15 yr，改变w从1到15 yr：两条曲线都上升但更新模型上升更快，仅说明两者差异随 w 变化。","Fix a=15 yr and vary w from 1 to 15 yr: both curves rise but the renewal model rises faster, showing only that the difference between the two models varies with w."),
    L("切换τ=10 yr与τ=40 yr比较：固定a=15、w=5时，概率差分别约+0.354与−0.035，仅说明两模型差异幅度随 τ 的模型表现，不作识别能力断言。","Compare τ=10 yr and τ=40 yr: with a=15, w=5, the probability differences are ≈+0.354 and ≈−0.035, showing only how the gap between the two models scales with τ, with no claim about identifiability."),
    L("设a=30 yr、w=3 yr、τ=25 yr：用公式手算Poisson≈0.113，Weibull≈0.211，概率差约0.098，说明经过时间依赖可产生明显概率提升。","Set a=30 yr, w=3 yr, τ=25 yr: by hand Poisson≈0.113 and Weibull≈0.211, a difference of ≈0.098, showing elapsed-time dependence can produce a noticeable probability increase.")
  ],
  notes:[],
  controls:[
    {id:"tau",label:L("平均复发间隔","Mean recurrence"),unit:"yr",min:8,max:50,step:1,value:20},
    {id:"a",label:L("距上次事件","Elapsed time"),unit:"yr",min:0,max:50,step:0.5,value:12},
    {id:"w",label:L("时窗长度","Window length"),unit:"yr",min:1,max:15,step:0.5,value:5}
  ],
  presets:[
    {label:L("长间隔区","Long lapse region"),values:{tau:30,a:25,w:4}},
    {label:L("高活动区","Active region"),values:{tau:10,a:5,w:3}}
  ],
  scene:L("时间轴：上次事件、时窗与复发间隔","Timeline: last event, forecast window, recurrence"),
  plot:L("条件概率随经过时间变化","Conditional probability vs elapsed time"),
  animate:false,
  compute({tau,a,w}){
    const s = 2*tau/Math.sqrt(Math.PI);
    const Ppois = 1 - Math.exp(-w/tau);
    const exponentW = -Math.pow((a+w)/s,2) + Math.pow(a/s,2);
    const Pwei = 1 - Math.exp(exponentW);
    const diff = Pwei - Ppois;
    const N = 160;
    const curvePois = [];
    const curveWei = [];
    const amax = Math.max(20, tau*2.5, a + 5);
    const da = amax/N;
    for(let i=0;i<=N;i++){
      const ai = i*da;
      const pP = 1 - Math.exp(-w/tau);
      const expVal = -Math.pow((ai+w)/s,2) + Math.pow(ai/s,2);
      const pW = 1 - Math.exp(expVal);
      curvePois.push([ai, pP]);
      curveWei.push([ai, pW]);
    }
    const maxW = curveWei[N][1];
    const aAtMax = amax;
    return {
      metrics:[
        [L("Poisson 概率","Poisson probability"),Ppois.toFixed(3),""],
        [L("Weibull 更新概率","Weibull renewal probability"),Pwei.toFixed(3),""],
        [L("概率差","Probability difference"),diff.toFixed(3),""]
      ],
      insight:L("τ="+tau.toFixed(0)+" yr, a="+a.toFixed(1)+" yr, w="+w.toFixed(1)+" yr：Poisson="+Ppois.toFixed(3)+"，Weibull="+Pwei.toFixed(3)+"；概率差="+diff.toFixed(3)+"。更新模型随a单调上升，在a="+aAtMax.toFixed(1)+" yr 达到 "+maxW.toFixed(3)+"，而泊松始终为 "+Ppois.toFixed(3)+"，两者的绝对差可以先减小再增大。","At τ="+tau.toFixed(0)+" yr, a="+a.toFixed(1)+" yr, w="+w.toFixed(1)+" yr: Poisson="+Ppois.toFixed(3)+", Weibull="+Pwei.toFixed(3)+"; difference="+diff.toFixed(3)+". The renewal model increases monotonically with a, reaching "+maxW.toFixed(3)+" at a="+aAtMax.toFixed(1)+" yr, while Poisson stays at "+Ppois.toFixed(3)+", so their absolute difference can first decrease and then increase."),
      chart:{
        x:L("距上次事件 a (yr)","Elapsed time a (yr)"),
        y:L("时窗内至少一次的概率","Probability ≥1 event in window"),
        xlim:[0,amax],ylim:[0,1],
        series:[
          {name:L("Poisson 无记忆","Poisson memoryless"),points:curvePois,color:"#2563eb"},
          {name:L("Weibull 更新 k=2","Weibull renewal k=2"),points:curveWei,color:"#db602a"}
        ],
        markers:[
          {x:a,y:Ppois,label:L("P_P","P_P")},
          {x:a,y:Pwei,label:L("P_W","P_W")}
        ]
      },
      paint(g){
        g.rect(12,14,576,110,"#edf4ff","none",1);
        g.text(300,28,L("复发时间轴：上次事件与预测时窗","Recurrence timeline: last event and forecast window"),"#192f4b",16);
        const x0=40, x1=560, yMid=72;
        g.line(x0,yMid,x1,yMid,"#192f4b",2);
        const totalRange = Math.max(tau*2.2, a+w+8, 30);
        const scale = (x1-x0)/totalRange;
        const xLast = x0;
        const rightLimit = x0 + totalRange*scale;
        const xWinEnd = Math.min(x0 + (a+w)*scale, rightLimit);
        const xWinStart = Math.min(x0 + a*scale, rightLimit);
        g.circle(xLast,yMid,6,"#db602a","none",2);
        g.text(x0+4,yMid-14,L("上次事件","Last event"),"#db602a",16,"left");
        const winWidth = Math.max(4, xWinEnd-xWinStart);
        g.rect(xWinStart,yMid-16,winWidth,32,"#008678","none",1);

        const xTau = Math.min(x0 + tau*scale, rightLimit);
        g.line(xTau,58,xTau,88,"#854bc7",2,true);
        g.text(Math.min(xTau,x1-20),yMid+26,L("τ","τ"),"#854bc7",15,"center");
        g.text(x1-4,yMid+26,"a="+a.toFixed(1)+" yr","#192f4b",16,"right");
        g.text(x0+4,yMid+26,"w="+w.toFixed(1)+" yr","#192f4b",16,"left");

        const yBar=160;
        const barMax=360, barH=18, left=x0+86;
        g.text(x0,yBar-10,L("条件概率比较","Conditional probability comparison"),"#192f4b",16,"left");
        const wP = Ppois*barMax;
        const wW = Pwei*barMax;
        g.rect(left,yBar,wP,barH,"#2563eb","none",1);
        g.text(x0+4,yBar+barH/2+1,L("Poisson","Poisson"),"#2563eb",16,"left");
        g.text(left+barMax+12,yBar+barH/2+1,Ppois.toFixed(3),"#2563eb",16,"left");
        g.rect(left,yBar+barH+6,wW,barH,"#db602a","none",1);
        g.text(x0+4,yBar+barH+6+barH/2+1,L("Weibull","Weibull"),"#db602a",16,"left");
        g.text(left+barMax+12,yBar+barH+6+barH/2+1,Pwei.toFixed(3),"#db602a",16,"left");

        const yText = 230;
        g.text(x0,yText,L("当前参数：τ="+tau.toFixed(0)+" yr，a="+a.toFixed(1)+" yr，w="+w.toFixed(1)+" yr","Current: τ="+tau.toFixed(0)+" yr, a="+a.toFixed(1)+" yr, w="+w.toFixed(1)+" yr"),"#192f4b",16,"left");
        g.text(x0,yText+22,L("概率差 ΔP="+diff.toFixed(3)+"，Weibull在扫描上界a="+aAtMax.toFixed(1)+" yr达到最大","Difference ΔP="+diff.toFixed(3)+"; Weibull maximum at scan upper bound a="+aAtMax.toFixed(1)+" yr"),"#192f4b",16,"left");
        
        const yNote=300;
        g.line(x0,yNote,x1,yNote,"#f0f5f9",2);
        g.text(300,yNote+6,L("Poisson无记忆，Weibull有记忆；两者仅作模型比较","Poisson memoryless, Weibull memory; comparison only"),"#192f4b",15,"center");
      }
    };
  },
  quiz:{
    q:L("τ=25 yr、a=30 yr、w=3 yr 时，Poisson概率≈0.113，Weibull(k=2)概率≈0.211。这说明什么？","Given τ=25 yr, a=30 yr, w=3 yr, Poisson≈0.113 and Weibull(k=2)≈0.211. What does this imply?"),
    options:[
      L("更新模型显著优于泊松，可证明前兆存在","Renewal clearly beats Poisson, proving precursors exist"),
      L("两种模型概率差约0.098，经过时间依赖可产生明显提升，但不能据此区分前兆与记忆效应","The difference ≈0.098 shows elapsed-time dependence can raise probability, but cannot separate precursors from memory effects"),
      L("时窗概率与经过时间无关","Time-window probability is independent of elapsed time")
    ],
    correct:1,
    why:L("s=2×25/√π≈28.21 yr；p_P=1−exp(−3/25)=0.1131；p_W=1−exp[−((33/28.21)²)+((30/28.21)²)]=1−exp(−1.367+1.131)=1−exp(−0.236)=0.2114。概率差0.0983源于Weibull的记忆效应；Poisson与a无关，而Pwei随a增大，Ppois固定，因此差异取决于a和τ。","s=2×25/√π≈28.21 yr; p_P=1−exp(−3/25)=0.1131; p_W=1−exp[−((33/28.21)²)+((30/28.21)²)]=1−exp(−1.367+1.131)=1−exp(−0.236)=0.2114. The difference 0.0983 comes from the Weibull memory effect; Poisson is independent of a, while Pwei increases with a and Ppois stays fixed, so separation depends on a and τ.")
  }
}));

;
register("10.5", L => ({
  question:L("余震衰减参数如何由目录正演？","How does the modified Omori law describe aftershock decay?"),
  intro:L("主震后余震按大森律衰减。调节生产率 K、时间常数 c 与衰减指数 p，观察余震率曲线、30 天累计数及有限窗口内的半数时刻；p>1 时总余震收敛，半数时刻只依赖 c 与 p。","Vary productivity K, time offset c and decay exponent p in the modified Omori law. Compare the aftershock rate, cumulative count and half-time over 30 days. The infinite-time total is finite only for p > 1."),
  formula:L("n(t)=K/(t+c)^p ； p≠1 时 N(0,T)=K[(T+c)^(1−p)−c^(1−p)]/(1−p)","n(t)=K/(t+c)^p ; for p≠1, N(0,T)=K[(T+c)^(1−p)−c^(1−p)]/(1−p)"),
  derivation:L("余震率 n(t)=K/(t+c)^p，K 量纲为次·天^(p−1)，t 与 c 以天计，t 从主震起算。积分得 N(0,T)：p≠1 时为 K[(T+c)^(1−p)−c^(1−p)]/(1−p)，p=1 时为 K ln[(T+c)/c]。总余震数仅当 p>1 收敛为 K c^(1−p)/(p−1)，半数时刻 T½=c(2^(1/(p−1))−1)，与 K 无关。本节设置 30 天观测窗口，取累计数达到 N(0,30)/2 的时间作为有限窗口半数时刻。","The aftershock rate is n(t)=K/(t+c)^p with K in events·day^(p−1), t and c in days from the mainshock. Integrating gives N(0,T)=K[(T+c)^(1−p)−c^(1−p)]/(1−p) for p≠1 and K ln[(T+c)/c] for p=1. The total converges only for p>1, equal to K c^(1−p)/(p−1); the half-time T½=c(2^(1/(p−1))−1) is independent of K. This section uses a 30-day observation window and finds the finite-window half-time where the cumulative count reaches N(0,30)/2."),
  limits:L("大森律是经验统计律，不描述单次余震的物理触发；c 过小会使早期率发散，实际受目录完备性和主震后短时记录缺失限制。p≤1 时总余震发散，半数时刻必须在有限观测窗口内计算。本模型未包含震级分布与完备性校正，仅正演余震率与累计数。","Omori's law is empirical and statistical, not a physical trigger model for individual events; very small c makes early rates diverge and is limited in practice by catalog completeness and short-term post-mainshock gaps. For p≤1 the total diverges, so the half-time must be evaluated within a finite observation window. This model excludes magnitude distributions and completeness corrections; it only forward-models the aftershock rate and cumulative count."),
  steps:[
    L("取 K=100 次·天^(p−1)、c=0.1 天、p=1.1，读 30 天累计约 547.5 次；再把 p 降到 1.0，30 天累计切换为对数式 K ln[(30+c)/c]≈570.7 次。","Set K=100 events·day^(p−1), c=0.1 day, p=1.1 and read the 30-day total ≈547.5; then lower p to 1.0 and watch the 30-day total switch to the logarithmic form K ln[(30+c)/c]≈570.7."),
    L("保持 c=0.1 天、p=1.1，把 K 从 100 降到 50，确认累计数减半、有限窗口半数时刻不变，验证 T½ 与 K 无关。","Keep c=0.1 day, p=1.1 and lower K from 100 to 50; confirm the cumulative count halves while the finite-window half-time is unchanged, verifying T½ is independent of K."),
    L("固定 K=100、c=0.1 天，把 p 从 1.1 调到 1.4，观察 30 天累计数先降后升（1.1 时 547.5，1.2 时 539.4，1.4 时 563.9），累计曲线更趋前快后慢（早段占比增大），有限窗口半数时刻从约 1.06 天提前到约 0.34 天。","Fix K=100, c=0.1 day and raise p from 1.1 to 1.4; observe the 30-day total first decreases then increases (547.5 at p=1.1, 539.4 at p=1.2, 563.9 at p=1.4), with more concentration early, and the finite-window half-time moves earlier from about 1.06 days to about 0.34 days."),
  ],
  notes:[],
  controls:[
    {id:"K",label:L("生产率 K","Productivity K"),unit:L("次·天^(p−1)","events·day^(p−1)"),min:20,max:300,step:10,value:100},
    {id:"c",label:L("时间常数 c","Time constant c"),unit:L("天","days"),min:0.02,max:0.5,step:0.02,value:0.1},
    {id:"p",label:L("衰减指数 p","Decay exponent p"),unit:"",min:0.7,max:1.6,step:0.05,value:1.1}
  ],
  presets:[
    {label:L("典型序列","Typical sequence"),values:{K:100,c:0.1,p:1.1}},
    {label:L("临界 p=1","Critical p=1"),values:{K:100,c:0.1,p:1.0}},
    {label:L("快衰减 p=1.4","Fast decay p=1.4"),values:{K:100,c:0.1,p:1.4}}
  ],
  scene:L("大森律余震率衰减（对数纵轴）","Omori rate decay (log scale)"),
  plot:L("余震累计数 N(t)（30 天窗口）","Aftershock cumulative count N(t) over 30 days"),
  animate:true,
  compute({K,c,p}, t){
    const Tmax = 30;
    const N = 240;
    function rate(tt){ return K / Math.pow(tt + c, p); }
    function Nint(T){
      if(Math.abs(p - 1) < 1e-9){
        return K * Math.log((T + c) / c);
      }
      return K * (Math.pow(T + c, 1 - p) - Math.pow(c, 1 - p)) / (1 - p);
    }
    function halfTimeFinite(Twin){
      if(Twin <= 0) return 0;
      const target = Nint(Twin) / 2;
      if(target <= 0) return 0;
      if(Math.abs(p - 1) < 1e-9){
        const val = Math.sqrt(c * (Twin + c)) - c;
        return Math.max(0, Math.min(Twin, val));
      }
      const base = (Math.pow(c, 1 - p) + Math.pow(Twin + c, 1 - p)) / 2;
      const val = Math.pow(base, 1 / (1 - p)) - c;
      return Math.max(0, Math.min(Twin, val));
    }
    const total30 = Nint(Tmax);
    const halfT = total30 > 0 ? halfTimeFinite(Tmax) : null;
    const cumPts = [];
    for(let i = 0; i <= N; i++){
      const tt = Tmax * (i / N) ** 2;
      cumPts.push([tt, Nint(tt)]);
    }
    const markers = [];
    if(halfT !== null && halfT > 0 && halfT < Tmax){
      markers.push({x: halfT, y: Nint(halfT), label: "T½"});
    }
    const series = [
      {name: L("累计数 N(t)","Cumulative N(t)"), points: cumPts, color: "#db602a"}
    ];
    const metrics = [
      [L("30天总数","30-day total"), total30.toFixed(1), L("次","events")],
      [L("半数时刻","Half-time"), halfT === null ? L("无","none") : halfT.toFixed(2), halfT === null ? "" : L("天","days")],
      [L("初始率 n(0)","Initial rate n(0)"), rate(0).toFixed(1), L("次/天","events/day")]
    ];
    const insight = L(
      "30 天内累计约 " + total30.toFixed(1) + " 次，有限窗口半数时刻约 " + (halfT === null ? L("无定义","undefined") : halfT.toFixed(2) + " 天") + "；初始余震率约 " + rate(0).toFixed(1) + " 次/天。",
      "Within 30 days about " + total30.toFixed(1) + " events accumulate, the finite-window half-time is about " + (halfT === null ? "undefined" : halfT.toFixed(2) + " days") + ", and the initial rate is about " + rate(0).toFixed(1) + " events/day."
    );
    function paint(g){
      const x0 = 62, x1 = 552, y0 = 44, y1 = 255;
      g.rect(0, 0, 600, 320, "#ffffff");
      g.line(x0, y0, x0, y1, "#192f4b", 2);
      g.line(x0, y1, x1, y1, "#192f4b", 2);
      const logTop = Math.ceil(Math.log10(rate(0)));
      const logBottom = Math.floor(Math.log10(rate(Tmax)));
      const X = tt => x0 + (x1-x0)*tt/Tmax;
      const Y = v => y1 - (y1-y0)*(Math.log10(v)-logBottom)/(logTop-logBottom);
      for(let k=logBottom; k<=logTop; k++) {
        const y=Y(10**k);
        g.text(x0-6,y,"10^"+k,"#192f4b",14,"right");
        g.line(x0,y,x1,y,"#d5e0f0",1,true);
      }
      for(let tt=0;tt<=Tmax;tt+=5) g.text(X(tt),y1+16,String(tt),"#192f4b",14,"center");
      g.path(cumPts.map(([tt])=>[X(tt),Y(rate(tt))]), "#db602a", 2);
      const pt = t * Tmax, px = X(pt);
      g.line(px, y0, px, y1, "#854bc7", 2, true);
      g.circle(px, Y(rate(pt)), 5, "#854bc7", "#ffffff", 2);
      g.text(x0, 20, L("余震率 n(t)（次/天）","Rate n(t) (events/day)"), "#db602a", 16, "left");
      g.text(x1, 20, "n("+pt.toFixed(1)+") = "+rate(pt).toFixed(2), "#854bc7", 16, "right");
      g.text((x0+x1)/2, y1 + 46, L("时间 (天)","Time (days)"), "#192f4b", 16, "center");
    }
    return {
      metrics,
      insight,
      chart: {
        x: L("时间 (天)","Time (days)"),
        y: L("累计数","Cumulative count"),
        series,
        markers
      },
      paint
    };
  },
  quiz:{
    q:L("已知 K=100 次·天^(p−1)、c=0.1 天、p=1.1，求相对于无限时间内的总余震数，半数余震时刻最接近多少天？","Given K=100 events·day^(p−1), c=0.1 day, p=1.1, relative to the infinite-time total, the half-time is closest to how many days?"),
    options:[
      L("约 10 天","About 10 days"),
      L("约 102 天","About 102 days"),
      L("约 1023 天","About 1023 days")
    ],
    correct:1,
    why:L("T½=c(2^(1/(p−1))−1)=0.1×(2^10−1)≈102.3 天；与 K 无关。","T½=c(2^(1/(p−1))−1)=0.1×(2^10−1)≈102.3 days, independent of K.")
  }
}));

