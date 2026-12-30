register("8.1", L => ({
  question:L("单低速层如何控制勒夫波频散？","How does a single low-speed layer control Love-wave dispersion?"),
  intro:L("把较软的沉积层盖在较硬的基底上，横向（SH）晃动的波被束缚在层内来回反射，只有 β1<c<β2 的速度区间能形成导波。频率越高，波越集中在层顶，相速度越低并趋向 β1；读图时看每条曲线在哪个频率“出生”，再看它如何向右下弯。","Put a softer sediment layer on a stiffer basement: horizontally (SH) shaking waves are trapped and bounce inside the layer, and only speeds β1<c<β2 can be guided. Higher frequency confines the wave near the surface, so phase speed drops toward β1; read where each curve is born, then how it bends down-right."),
  formula:L("tan(qh) = μ2·s/(μ1·q)，q=ω√(1/β1² − 1/c²)，s=ω√(1/c² − 1/β2²)","tan(qh) = μ2·s/(μ1·q), q=ω√(1/β1² − 1/c²), s=ω√(1/c² − 1/β2²)"),
  derivation:L("勒夫波是纯 SH 运动：层内是上行与下行平面波的叠加，半空间只允许随深度衰减的解。自由表面剪切应力为零，界面位移与应力连续，消去振幅即得 tan(qh)=μ2·s/(μ1·q)。这里 h 为层厚，β1、β2 为层与半空间的 S 波速度，μ 为剪切模量（本实验取 μ=β²，即假设密度相同；实际 μ=ρβ²），ω=2πf 为角频率，c 为相速度且 β1<c<β2。方程在给定 f 下对 c 有多条离散解，本实验对各阶 n 用单调方程求解并核对各阶截止频率。","A Love wave is pure SH motion: up- and down-going plane waves superpose in the layer, while the half-space allows only a solution decaying with depth. Zero shear traction at the free surface and continuity of displacement and stress at the interface eliminate the amplitudes and give tan(qh)=μ2·s/(μ1·q). Here h is layer thickness, β1 and β2 the S-wave speeds of layer and half-space, μ the shear modulus (here μ=β², i.e. equal densities assumed; in general μ=ρβ²), ω=2πf the angular frequency, c the phase speed with β1<c<β2. At fixed f the equation has several discrete roots in c; this experiment solves each mode n with a monotonic root equation and checks its cutoff frequency."),
  limits:L("假设层与半空间均匀各向同性、界面平整、SH 与 P-SV 解耦、无衰减散射，只适用于侧向均匀且 β1<β2 的情形。β1 越接近 β2，导波越弱、分支越挤；频率很高时近场不再能分解为面波简正模。h=0 时无导波支，仅取极限值。","Assumes a homogeneous isotropic layer and half-space, a flat interface, SH decoupled from P-SV, no attenuation or scattering, and lateral homogeneity with β1<β2. As β1 approaches β2 the guided modes weaken and branches crowd; at very high frequency the near field no longer decomposes into surface-wave normal modes. At h=0 no guided branch exists, only the limiting value is shown."),
  steps:[
    L("取 h=40 km、β1=3.0 km/s、β2=4.5 km/s，把 f 从 0.01 Hz 调到 0.5 Hz：观察基阶始终存在且 c 从接近 4.5 km/s 单调降到接近 3 km/s；记下 f=0.05 Hz 处的 c 与分支条数（此时应只有基阶，第一高阶截止约 0.0503 Hz 略高于 0.05）。","Set h=40 km, β1=3.0 km/s, β2=4.5 km/s and sweep f from 0.01 to 0.5 Hz: the fundamental always exists and c falls monotonically from near 4.5 to near 3 km/s; record c and the number of branches at f=0.05 Hz (only the fundamental should appear; the first higher mode cuts off near 0.0503 Hz, just above 0.05)."),
    L("把 h 加倍到 80 km，所有高阶截止频率应减半（第一高阶降到约 0.025 Hz）；再固定 f=0.1 Hz 把层速 β1 提高到 3.8 km/s，比较 c 逼近 β1 的程度与可见分支数量的变化。","Double h to 80 km: all higher-mode cutoffs should halve (first higher mode down to about 0.025 Hz). Then fix f=0.1 Hz and raise the layer speed β1 to 3.8 km/s to compare how close c sits to β1 and how the number of visible branches changes.")
  ],
  notes:[
    L("单层解析解把层内 SH 位移写成 cos(qz)（自由表面应力为零）与半空间衰减指数 exp(−s(z−h)) 的匹配，界面处应力连续正是 tan(qh) 方程。截止发生在 s=0 即 c=β2，此时 tan(qh)=0 要求 qh=nπ（n=1,2,…），得 f_n=n/(2h√(1/β1²−1/β2²))；基阶 n=0 对应 qh<π/2，没有正截止频率，f→0 时 c→β2。","The analytic single-layer solution writes SH displacement inside the layer as cos(qz) (zero surface traction) matched to the decaying half-space factor exp(−s(z−h)); stress continuity at the interface is exactly the tan(qh) equation. Cutoff occurs at s=0, i.e. c=β2, where tan(qh)=0 requires qh=nπ (n=1,2,…), giving f_n=n/(2h√(1/β1²−1/β2²)). The fundamental n=0 has qh<π/2 and no positive cutoff frequency: as f→0, c→β2.")
  ],
  controls:[
    {id:"h",label:L("层厚","Thickness"),unit:"km",min:5,max:80,step:1,value:40},
    {id:"b1",label:L("层内 S 波速","Layer S speed"),unit:"km/s",min:2,max:3.8,step:0.05,value:3},
    {id:"b2",label:L("半空间 S 波速","Half-space S speed"),unit:"km/s",min:4,max:5,step:0.05,value:4.5},
    {id:"f",label:L("频率","Frequency"),unit:"Hz",min:0.01,max:1,step:0.005,value:0.1}
  ],
  presets:[
    {label:L("薄沉积层","Thin sediment"),values:{h:20,b1:3,b2:4.5,f:0.2}},
    {label:L("厚低速层","Thick low-speed"),values:{h:60,b1:2.8,b2:4.2,f:0.08}}
  ],
  scene:L("层内 SH 驻波与半空间衰减示意","SH standing wave in layer and decay in half-space"),
  plot:L("相速度–频率频散曲线（最多绘前5支）","Phase speed vs frequency branches (max first 5)"),
  animate:true,
  compute({h,b1,b2,f}, t){
    const EPS = 1e-10;
    const b1min = 2, b1max = 3.8, b2min = 4, b2max = 5;
    let b1c = Math.min(Math.max(b1,b1min),Math.min(b1max,b2 - 0.2));
    let b2c = Math.min(Math.max(b2,b2min),b2max);
    if (b2c <= b1c + 0.2) {
      b2c = Math.min(b2max, b1c + 0.2 + EPS);
    }
    const mu1 = b1c*b1c, mu2 = b2c*b2c;
    const om = 2*Math.PI*f;
    const cmin = b1c + EPS, cmax = b2c - EPS;
    const hEff = Math.max(0, Math.min(h, 80));

    function qOf(c) {
      return om*Math.sqrt(Math.max(0, 1/(b1c*b1c) - 1/(c*c)));
    }
    function sOf(c) {
      return om*Math.sqrt(Math.max(0, 1/(c*c) - 1/(b2c*b2c)));
    }

    function solve(freq, n) {
      if (hEff <= 0) return NaN;
      const A = 2*freq*hEff*Math.sqrt(Math.max(0, 1/(b1c*b1c) - 1/(b2c*b2c)));
      if (n >= A) return NaN;
      const wj = 2*Math.PI*freq;
      function G(c) {
        const q = wj*Math.sqrt(Math.max(0, 1/(b1c*b1c) - 1/(c*c)));
        const s = wj*Math.sqrt(Math.max(0, 1/(c*c) - 1/(b2c*b2c)));
        if (q < 1e-12) return -n*Math.PI - 1;
        return q*hEff - Math.atan2(mu2*s, mu1*q) - n*Math.PI;
      }
      let lo = cmin, hi = cmax;
      let glo = G(lo);
      if (!isFinite(glo) || glo > 0) return NaN;
      for (let k = 0; k < 55; k++) {
        const mid = 0.5*(lo + hi);
        const gmid = G(mid);
        if (isFinite(gmid) && gmid > 0) {
          hi = mid;
        } else {
          lo = mid;
          glo = gmid;
        }
      }
      const r = 0.5*(lo + hi);
      return isFinite(r) ? r : NaN;
    }

    const roots = [];
    const A0 = 2*f*hEff*Math.sqrt(Math.max(0, 1/(b1c*b1c) - 1/(b2c*b2c)));
    const totalModes = (hEff > 0 && A0 > 0) ? Math.ceil(A0) : 0;
    const modeCap = Math.ceil(A0) + 1;
    for (let n = 0; n < Math.min(totalModes, modeCap); n++) {
      const r = solve(f, n);
      if (isFinite(r)) roots.push(r);
    }
    const c0 = roots.length > 0 ? roots[0] : NaN;

    function cutoffN(n) {
      if (hEff <= 0) return NaN;
      const dd = 1/(b1c*b1c) - 1/(b2c*b2c);
      if (dd <= 1e-12) return NaN;
      return n/(2*hEff*Math.sqrt(dd));
    }
    const cut1 = cutoffN(1);
    const cutoffDisp = (!isFinite(cut1)) ? L("无高阶","none") : (cut1 <= 1 ? cut1.toFixed(3) : ">1");

    const NF = 160, fminPlot = 0.01, fmaxPlot = 1.0;
    const nbMax = 5;
    const branchRoots = [[],[],[],[],[]];
    if (hEff > 0) {
      for (let jf = 0; jf <= NF; jf++) {
        const fj = fminPlot + (fmaxPlot - fminPlot)*jf/NF;
        const Af = 2*fj*hEff*Math.sqrt(Math.max(0, 1/(b1c*b1c) - 1/(b2c*b2c)));
        const nAtF = Math.ceil(Af);
        for (let n = 0; n < Math.min(nAtF, nbMax); n++) {
          const cr = solve(fj, n);
          if (isFinite(cr)) {
            branchRoots[n].push([fj, cr]);
          }
        }
      }
    }

    const bnames = [L("基阶","Fundamental"),L("一阶","1st"),L("二阶","2nd"),L("三阶","3rd"),L("四阶","4th")];
    const bcols = ["#2563eb","#db602a","#008678","#854bc7","#192f4b"];
    const series = [];
    for (let bi = 0; bi < nbMax; bi++) {
      if (branchRoots[bi].length > 2) {
        series.push({name:bnames[bi],color:bcols[bi],points:branchRoots[bi],dots:false});
      }
    }
    if (series.length === 0) {
      series.push({name:L("无捕获模","No guided mode"),color:"#db602a",points:[[fminPlot,b1c],[fmaxPlot,b1c]]});
    }

    const markers = [];
    if (isFinite(c0)) {
      markers.push({x:f, y:c0, label:L("当前","Now")});
    }

    const cTxt = isFinite(c0) ? c0.toFixed(3) : "—";
    const nModes = roots.length;
    const insight = L(
      "在 f="+f.toFixed(3)+" Hz 共解出 "+nModes+" 条分支（理论上限 "+totalModes+" 条），基阶相速度 "+cTxt+" km/s，落在 β1="+b1c.toFixed(2)+" 与 β2="+b2c.toFixed(2)+" 之间；层厚 "+hEff.toFixed(0)+" km 使第一高阶截止约 "+(isFinite(cut1)?cut1.toFixed(4):"—")+" Hz。",
      "At f="+f.toFixed(3)+" Hz there are "+nModes+" branches (theoretical maximum "+totalModes+"); the fundamental phase speed is "+cTxt+" km/s, between β1="+b1c.toFixed(2)+" and β2="+b2c.toFixed(2)+". Layer thickness "+hEff.toFixed(0)+" km sets the first higher-mode cutoff near "+(isFinite(cut1)?cut1.toFixed(4):"—")+" Hz."
    );

    return {
      metrics:[
        [L("当前相速度","Phase speed"), cTxt, "km/s"],
        [L("当前分支数","Branches"), String(nModes), L("条","")],
        [L("第一高阶截止","First cutoff"), cutoffDisp, "Hz"]
      ],
      insight:insight,
      chart:{
        x:L("频率 (Hz)","Frequency (Hz)"),
        y:L("相速度 (km/s)","Phase speed (km/s)"),
        series:series,
        markers:markers,
        xlim:[0,1],
        ylim:[b1c,b2c]
      },
      paint(g){
        const x0 = 100, x1 = 560, y0 = 44, y1 = 246;
        const cMid = (x0 + x1)/2;
        const maxDepth = Math.max(hEff*3, 60, 120);
        const depthScale = (y1 - y0)/Math.max(maxDepth, 1e-6);
        const yInt = Math.min(y1, y0 + hEff*depthScale);
        const layerH = Math.max(yInt - y0, 2);

        g.rect(x0, y0, x1 - x0, layerH, "#edf4ff", "none", 1);
        g.rect(x0, yInt, x1 - x0, y1 - yInt, "#f0f5f9", "none", 1);
        g.line(x0, yInt, x1, yInt, "#192f4b", 2, false);

        g.text(x0 - 8, y0 + 12, L("自由面","Surface"), "#008678", 16, "right");
        g.text(x0 - 8, Math.min(yInt + 12, y1 - 6), L("界面","Interface"), "#db602a", 16, "right");
        g.text(x1 - 6, y1 - 10, L("半空间","Half-space"), "#854bc7", 16, "right");
        g.text(cMid, 22, L("深度 (km)","Depth (km)"), "#192f4b", 16);

        const tph = (t !== undefined && isFinite(t)) ? t : 0.25;
        const ph = 2*Math.PI*(tph-.25);
        let qUse, sUse;
        if (hEff > 0 && isFinite(c0)) {
          qUse = qOf(c0);
          sUse = sOf(c0);
        } else {
          qUse = Math.PI/(2*Math.max(hEff, 1e-3));
          sUse = 1/Math.max(hEff, 1);
        }
        const amp = Math.min(110, (x1 - x0)*0.25);
        const K = 48;
        const zq = qUse*hEff;

        const pts = [];
        for (let i = 0; i <= K; i++) {
          const zr = i/K;
          const yy = y0 + zr*hEff*depthScale;
          pts.push([cMid + amp*Math.cos(qUse*zr*hEff)*Math.cos(ph), yy]);
        }
        g.path(pts, "#2563eb", 3, "none", false);

        const dec = Math.cos(zq)*Math.cos(ph);
        const hp = [];
        for (let i2 = 0; i2 <= K; i2++) {
          const dd = (i2/K)*(maxDepth - hEff);
          const yy2 = yInt + dd*depthScale;
          hp.push([cMid + amp*dec*Math.exp(-sUse*dd), yy2]);
        }
        g.path(hp, "#854bc7", 3, "none", false);

        g.line(cMid, y0, cMid, y1, "#dbe4ef", 2, true);

        const nMax = Math.floor(zq/Math.PI+0.5);
        for (let n = 1; n <= nMax; n++) {
          const zn = ((n-0.5)*Math.PI)/Math.max(qUse, 1e-9);
          if (zn <= hEff && zn >= 0) {
            g.circle(cMid, y0 + zn*depthScale, 3, "#192f4b", "none", 2);
          }
        }

        const arrY = y0 + Math.max(4, Math.min(layerH*0.5, y1 - y0 - 4));
        const dir = Math.cos(ph) >= 0 ? 1 : -1;
        const arrHalf = Math.min(55, (x1 - x0)*0.18);
        g.arrow(cMid - arrHalf*dir, arrY, cMid + arrHalf*dir, arrY, "#db602a", 2);

        g.text(x0 + 8, y0 + 16, "h="+hEff.toFixed(0)+" km", "#008678", 16, "left");
        g.text(x1 - 8, y0 + 16, isFinite(c0) ? ("c="+c0.toFixed(2)+" km/s") : L("无导波","no mode"), "#2563eb", 16, "right");
        g.text(x0 + 8, y1 + 22, L("节点数 ","nodes ")+nMax, "#008678", 16, "left");
        g.text(x1 - 8, y1 + 22, "β1="+b1c.toFixed(2)+"  β2="+b2c.toFixed(2), "#854bc7", 16, "right");
      }
    };
  },
  quiz:{
    q:L("单层厚 40 km、β1=3 km/s、β2=4.5 km/s，其第一高阶模的截止频率约为多少？","For a 40 km layer with β1=3 km/s and β2=4.5 km/s, roughly what is the first higher-mode cutoff frequency?"),
    options:[L("约 0.025 Hz","about 0.025 Hz"),L("约 0.050 Hz","about 0.050 Hz"),L("约 0.50 Hz","about 0.50 Hz")],
    correct:1,
    why:L("截止时 s=0 即 c=β2，tan(qh)=0 要求 qh=nπ（n≥1），故 f_n=n/(2h√(1/β1²−1/β2²))。取 n=1：2×40×√(1/9−1/20.25)≈19.88，f₁≈0.0503 Hz，即约 0.05 Hz。基阶 n=0 无正截止频率。","At cutoff s=0, so c=β2 and tan(qh)=0 requires qh=nπ (n≥1), giving f_n=n/(2h√(1/β1²−1/β2²)). With n=1: 2×40×√(1/9−1/20.25)≈19.88, so f₁≈0.0503 Hz, i.e. about 0.05 Hz. The fundamental n=0 has no positive cutoff frequency.")
  }
}));

;
register("8.2", L => ({
  question:L("自由表面条件如何决定瑞利波速度与椭圆极化？","How does the free surface constrain Rayleigh-wave speed and polarization?"),
  intro:L("地震记录中瑞利波振幅大、衰减慢，是近地表破坏的主力。这里把泊松比、频率和深度变成滑块，测量波速比、地表椭圆长宽比和振幅随深度的衰减，从而看清自由表面 P–SV 耦合的后果。","Large, slowly attenuating Rayleigh arrivals dominate near-surface damage. Here Poisson ratio, frequency and depth become sliders; you measure the speed ratio, surface ellipse aspect ratio and depth decay to see the consequence of free-surface P–SV coupling."),
  formula:L("(2 − c²/β²)² − 4√(1 − c²/α²)√(1 − c²/β²) = 0","(2 − c²/β²)² − 4√(1 − c²/α²)√(1 − c²/β²) = 0"),
  derivation:L("均匀半空间自由表面要求正应力与切应力同时为零，SV 与 P 退逝波叠加后相速度 c 满足瑞利方程。由 β/α=√((1−2ν)/(2(1−ν))) 先求 α，再数值解出 x=c/β。位移随深度按 e^(−2π·a·z/λ) 与 e^(−2π·b·z/λ) 的线性组合衰减（a=√(1−x²β²/α²), b=√(1−x²)），水平与垂直分量相位差 90°，质点走椭圆；本实验用滑块验证 x≈0.92、长宽比随深度变化与水平分量翻转深度。","Vanishing normal and shear traction on the free surface superposes evanescent P and SV waves, leaving a single phase velocity c solving the Rayleigh equation. From β/α=√((1−2ν)/(2(1−ν))) we get α, then solve numerically for x=c/β. Displacement decays as a linear combination of e^(−2π·a·z/λ) and e^(−2π·b·z/λ) (a=√(1−x²β²/α²), b=√(1−x²)); horizontal and vertical components differ by 90°, giving elliptical particle motion. The sliders verify x≈0.92, aspect-ratio change with depth and the depth where the horizontal component flips sign."),
  limits:L("假设均匀各向同性弹性半空间、单频平面波、无衰减与层状结构；ν 取 0.10–0.45，接近 0.5 时 α 发散、计算不稳定。z 以波长为单位，深部指数衰减仅为近似；实际地层速度梯度会改变极化与穿透深度。","Assumes a homogeneous isotropic elastic half-space, single-frequency plane waves, no attenuation or layering; ν spans 0.10–0.45 and α diverges as ν→0.5. Depth is measured in wavelengths; the exponential decay is exact for this single-frequency half-space but is perturbed by real velocity gradients, which alter polarization and penetration."),
  steps:[
    L("置 ν=0.25、f=0.2 Hz、z=0（地表），读数应给出 c/β≈0.9194、地表长宽比约 0.68，观察椭圆逆行方向；再把 z 调到 0.3λ 可见转为顺行。","Set ν=0.25, f=0.2 Hz, z=0 (surface): read c/β≈0.9194, surface aspect ≈0.68, and watch the retrograde ellipse; then set z=0.3λ to see it turn prograde."),
    L("把 z 从 0 加到 3λ，记录振幅下降倍数并找出长宽比 H/V 为零（即水平分量过零）的深度，确认此处之后变为顺行。","Raise z from 0 to 3λ, record the amplitude drop and locate the depth where the aspect ratio H/V is zero, i.e. where the horizontal component vanishes, confirming prograde beyond.")
  ],
  notes:[],
  controls:[
    {id:"nu",label:L("泊松比","Poisson ratio"),unit:"",min:0.1,max:0.45,step:0.01,value:0.25},
    {id:"f",label:L("频率","Frequency"),unit:"Hz",min:0.05,max:0.5,step:0.01,value:0.2},
    {id:"z",label:L("深度","Depth"),unit:"λ",min:0,max:3,step:0.05,value:0}
  ],
  presets:[
    {label:L("强刚性浅层","Stiff shallow"),values:{nu:0.15,f:0.1,z:0}},
    {label:L("近不可压深部","Near-incompressible deep"),values:{nu:0.42,f:0.45,z:1.6}}
  ],
  scene:L("x–z 平面瑞利波质点椭圆轨迹","Rayleigh particle ellipses in the x–z plane"),
  plot:L("振幅随深度衰减与长宽比曲线","Amplitude decay and aspect ratio vs depth"),
  animate:true,
  compute({nu, f, z}, t) {
    const beta = 3.0;
    const r2 = (1 - 2 * nu) / (2 * (1 - nu));
    const r = Math.sqrt(Math.max(1e-6, r2));
    let lo = 0.5, hi = 0.999;
    const F = (x) => {
      const a = Math.sqrt(Math.max(0, 1 - x * x * r * r));
      const b = Math.sqrt(Math.max(0, 1 - x * x));
      return (2 - x * x) * (2 - x * x) - 4 * a * b;
    };
    for (let i = 0; i < 90; i++) {
      const mid = (lo + hi) / 2;
      if (F(mid) > 0) hi = mid; else lo = mid;
    }
    const x = (lo + hi) / 2;
    const c = x * beta;
    const lambda = c / f;
    const a = Math.sqrt(Math.max(0, 1 - x * x * r * r));
    const b = Math.sqrt(Math.max(0, 1 - x * x));
    const k = 2 * Math.PI / lambda;
    const ks = k * lambda;
    const H = (dz) => Math.exp(-ks * a * dz) - (2 * a * b / (1 + b * b)) * Math.exp(-ks * b * dz);
    const V = (dz) => -a * Math.exp(-ks * a * dz) + (2 * a / (1 + b * b)) * Math.exp(-ks * b * dz);
    const horiz = H(z);
    const vert = V(z);
    const absH = Math.abs(horiz);
    const absV = Math.abs(vert);
    const aspect = absV > 1e-6 ? absH / absV : Math.abs(H(z)) > 1e-6 ? 99 : 0;
    const signNote = horiz < 0 ? L("（水平分量反向）"," (horizontal component reversed)") : "";

    const xs = [], hArr = [], vArr = [], asArr = [];
    const N = 120;
    let maxAs = 0;
    for (let i = 0; i <= N; i++) {
      const dz = 3 * i / N;
      const hh = Math.abs(H(dz));
      const vv = Math.abs(V(dz));
      xs.push(dz);
      hArr.push(hh);
      vArr.push(vv);
      const ratio = vv > 1e-6 ? Math.min(hh / vv, 99) : (Math.abs(H(dz)) > 1e-6 ? 99 : 0);
      asArr.push(ratio);
      if (ratio > maxAs && ratio < 99) maxAs = ratio;
    }
    const yTop = Math.max(1.2, Math.min(6, Math.ceil((maxAs + 0.2) * 10) / 10));
    const yMarker = Math.min(Math.min(aspect, 99), yTop);
    const zMarker = Math.min(z, 3);
    const phaseOn = 2 * Math.PI * t;
    const surfaceAspect = Math.abs(H(0)) / Math.max(1e-6, Math.abs(V(0)));

    return {
      metrics:[
        [L("波速比 c/β","Speed ratio c/β"), x.toFixed(4), ""],
        [L("长宽比 H/V","Aspect H/V"), aspect.toFixed(2), ""],
        [L("波速 c","Speed c"), c.toFixed(3), "km/s"]
      ],
      insight:L("当前 λ=" + lambda.toFixed(2) + " km；z=" + z.toFixed(2) + "λ 处 |水平|=" + absH.toFixed(3) + "、|垂直|=" + absV.toFixed(3) + "，长宽比 H/V=" + aspect.toFixed(2) + signNote + "；c/β=" + x.toFixed(4) + "，地表长宽比=" + surfaceAspect.toFixed(2) + "。", "At λ=" + lambda.toFixed(2) + " km and z=" + z.toFixed(2) + "λ, |H|=" + absH.toFixed(3) + ", |V|=" + absV.toFixed(3) + ", H/V=" + aspect.toFixed(2) + signNote + "; c/β=" + x.toFixed(4) + ", surface aspect=" + surfaceAspect.toFixed(2) + "."),
      chart:{
        x:L("深度 z (λ)","Depth z (λ)"),
        y:L("振幅 / 长宽比","Amplitude / aspect ratio"),
        series:[
          {name:L("|水平|","|Horizontal|"),points:xs.map((d, i) => [d, hArr[i]]),dots:false},
          {name:L("|垂直|","|Vertical|"),points:xs.map((d, i) => [d, vArr[i]]),dots:false},
          {name:L("长宽比 H/V","Aspect H/V"),points:xs.map((d, i) => [d, asArr[i]]),dash:true,dots:false}
        ],
        markers:[{x:zMarker,y:yMarker,label:L("当前","Now")}],
        xlim:[0,3],ylim:[0,yTop]
      },
      paint(g) {
        const cx0 = 64, cy0 = 44, w = 468, h = 212;
        g.rect(cx0, cy0, w, h, "#f0f5f9");
        g.line(cx0, cy0, cx0, cy0 + h, "#192f4b", 2);
        g.line(cx0, cy0, cx0 + w, cy0, "#192f4b", 2);
        g.text(cx0 + w - 6, cy0 - 14, "x", "#192f4b", 16, "right");
        g.text(cx0 - 16, cy0 + 10, "z", "#192f4b", 16, "right");
        const maxZ = 3;
        const zPix = (dz) => cy0 + (dz / maxZ) * h;
        const h0 = H(0);
        const v0 = V(0);
        const ratioSign = Math.sign(h0 / v0);
        const magH0 = Math.abs(h0);
        const magV0 = Math.abs(v0);
        const commonScale = 26 / Math.max(magH0, magV0);
        const nDep = 10;
        g.text(cx0,296,"λ = "+lambda.toFixed(1)+" km   ·   z = "+(lambda*z).toFixed(1)+" km","#243754",16,"left");
        for (let i = 0; i <= nDep; i++) {
          const dz = maxZ * i / nDep;
          const hh = H(dz);
          const vv = V(dz);
          const y = zPix(dz);
          g.line(cx0, y, cx0 + w, y, "#d0dcec", 1, true);
          const aH = hh * commonScale;
          const aV = vv * commonScale;
          const cx = cx0 + w * 0.54;
          const pts = [];
          for (let j = 0; j <= 36; j++) {
            const th = 2 * Math.PI * j / 36;
            const px = cx + aH * Math.cos(th);
            const pz = y + aV * Math.sin(th);
            pts.push([px, pz]);
          }
          const col = hh >= 0 ? "#2563eb" : "#008678";
          g.path(pts, col, 2, "none", false);
          const ell = phaseOn;
          const px = cx + aH * Math.cos(ell);
          const pz = y - aV * Math.sin(ell);
          g.circle(px, pz, 4, "#db602a", "none", 2);
        }
        const yc = zPix(Math.min(z, 3));
        g.line(cx0, yc, cx0 + w, yc, "#854bc7", 2, true);
        g.text(cx0 + 8, yc - 8, L("当前","Now"), "#854bc7", 16, "left");
        g.text(cx0 + w * 0.75, cy0 - 14, L("质点椭圆","Ellipses"), "#243754", 16, "center");
        g.text(cx0 + w - 12, cy0 + h - 10, L("蓝:正水平","Blue: +H"), "#2563eb", 16, "right");
        g.text(cx0 + w - 12, cy0 + h + 12, L("青:负水平","Cyan: -H"), "#008678", 16, "right");
      }
    };
  },
  quiz:{
    q:L("均匀泊松体 ν=0.25 时，瑞利波速约为横波速度的多少？","For a Poisson solid ν=0.25, the Rayleigh speed is about what fraction of shear speed?"),
    options:[L("约 0.70β","about 0.70β"),L("约 0.92β","about 0.92β"),L("约 1.05β","about 1.05β")],
    correct:1,
    why:L("解瑞利方程得 c/β≈0.9194，速度始终小于 β，因为瑞利波是 P、SV 退逝波的组合，能量约束在自由表面附近。","Solving the Rayleigh equation gives c/β≈0.9194, always below β, because the Rayleigh wave is an evanescent P–SV combination trapped near the free surface.")
  }
}));

;
register("8.3", L => ({
  question:L("多频成分为何随距离展宽？","Why do multifrequency pulses broaden with distance?"),
  intro:L("频率相近的成分若有不同的群延迟，到达时就会拉开。这里用高斯包络近似，比较相同初始脉冲在强频散与无频散情况下的到时和半高宽。","Nearby frequencies can have different group delays. Compare the arrival time and full width at half maximum (FWHM) of the same Gaussian pulse with and without dispersion."),
  formula:L("U = dω/dk，t_env = D/U₀，σ₀ = 1/(2πσ_f)，w/w₀ = √[1 + (D σ_f g′/σ₀)²]，g = 1/U","U = dω/dk, t_env = D/U₀, σ₀ = 1/(2πσ_f), w/w₀ = √[1 + (D σ_f g′/σ₀)²], g = 1/U"),
  derivation:L("取 c(f)=c₀+s(f−f₀)，c₀=4 km/s。由 k=2πf/c 得 U=c²/(c−fs)，中心频率处群慢度的导数 g′=−2s(c₀−f₀s)/c₀³。高斯振幅谱的标准差 σ_f=B_eff/6。将群延迟在 f₀ 附近线性化，输出包络标准差 σ=√[σ₀²+(Dσ_f g′)²]，半高宽 w=2√(2 ln 2)σ。无频散时 w=w₀。图中两条包络以到时对齐、按峰值归一，便于直接比较。","Use c(f) = c₀ + s(f − f₀) with c₀ = 4 km/s. From k = 2πf/c we get U = c²/(c − fs). The derivative of group slowness at f₀ is g′ = −2s(c₀ − f₀s)/c₀³. The Gaussian amplitude spectrum has standard deviation σ_f = B_eff/6. Linearizing group delay near f₀ gives the envelope standard deviation σ = √[σ₀² + (Dσ_f g′)²] and width w = 2√(2 ln 2)σ. Without dispersion, w = w₀. Both envelopes are centered on the arrival and scaled to unit peak for comparison."),
  limits:L("为保留中心频率附近的局部近似，取 B_eff=min(B,f₀)。介质均匀，忽略衰减和散射。图示载波按中心频率传播，省略频散产生的啁啾，空间图在接收点附近采用当地包络宽度。时间从源包络峰起算，尾部可延伸到负时刻。","The local approximation uses B_eff = min(B, f₀) to keep the spectrum near the carrier. The medium is uniform, with no attenuation or scattering. The illustrative carrier omits the dispersive chirp. The spatial view uses the local envelope width near the receiver. Times are relative to the source peak, so Gaussian tails can extend to negative times."),
  steps:[
    L("比较强频散和无频散预设。两者均取 f₀=B=0.10 Hz、D=5000 km。初始半高宽约 22.5 s。把 s 从 0 调到 2 km/s/Hz 后，核对半高宽约为 51.7 s，即初始值的 2.30 倍。","Compare the strong and nondispersive presets at f₀ = B = 0.10 Hz and D = 5000 km. The initial FWHM is about 22.5 s. Raising s from 0 to 2 km/s/Hz increases the width to about 51.7 s, or 2.30 times its initial value."),
    L("保持强频散预设的频率和斜率，把 D 从 100 增到 5000 km。比较接收包络与初始宽度参考线，核对 t=D/U₀。","Keep the frequency and slope of the strong preset. Increase D from 100 to 5000 km. Compare the received envelope with the source-width reference and check t = D/U₀."),
    L("固定 f₀=0.1 Hz、B=0.02 Hz、s=1.2 km/s/Hz，将 D 从 500 增至 2500 km。半高宽仅从约 112.4 s 增至 112.5 s。解释为何窄带脉冲难以看出展宽。","Set f₀ = 0.1 Hz, B = 0.02 Hz and s = 1.2 km/s/Hz. Raise D from 500 to 2500 km. The FWHM increases only from about 112.4 to 112.5 s. Why is broadening hard to see in this narrow band?")
  ],
  notes:[],
  controls:[
    {id:"f0",label:L("中心频率","Central freq"),unit:"Hz",min:0.02,max:0.2,step:0.01,value:0.1},
    {id:"B",label:L("频带宽度","Bandwidth"),unit:"Hz",min:0.005,max:0.10,step:0.005,value:0.02},
    {id:"D",label:L("传播距离","Distance"),unit:"km",min:100,max:5000,step:100,value:2000},
    {id:"s",label:L("相速度斜率","Phase-velocity slope"),unit:"km/s/Hz",min:-1,max:2,step:0.1,value:1.2}
  ],
  presets:[
    {label:L("强频散远距","Strong dispersion"),values:{f0:0.1,B:0.10,D:5000,s:2}},
    {label:L("非频散","Nondispersive"),values:{f0:0.1,B:0.10,D:5000,s:0}},
    {label:L("窄带近距","Narrow band"),values:{f0:0.12,B:0.005,D:800,s:0.8}}
  ],
  scene:L("脉冲空间波列与包络展宽","Pulse wave train and envelope broadening"),
  plot:L("群速度与相速度频散曲线","Group- and phase-speed dispersion curves"),
  animate:true,
  compute({f0,B,D,s}, t){
    const c0=4.0, PI=Math.PI;
    const cf0=c0;
    const denom0=cf0 - f0*s;
    const U0=denom0>1e-9 ? (cf0*cf0)/denom0 : NaN;
    const cAt = f => c0 + s * (f - f0);
    const kAt = f => { const c = cAt(f); return c > 0.05 ? 2 * PI * f / c : NaN; };
    const Uf = f => { const c = cAt(f), dn = c - f * s; return dn > 1e-9 && c > 0.05 ? (c * c) / dn : NaN; };
    const effectiveB=Math.min(B,f0), fA=f0-effectiveB/2, fB=f0+effectiveB/2;
    if(!(U0>0) || !isFinite(U0) || !(fB>fA)){
      return {
        metrics:[[L("群速度 U₀","Group speed U₀"),L("无效","Invalid"),"km/s"],[L("包络到时 t","Envelope arrival t"),"—","s"],[L("半高宽 w","FWHM w"),"—","s"]],
        insight:L("当前 f0、s 组合使 c−f·s≤0，群速度无定义，无法形成前传包络；请减小斜率 s 或降低中心频率 f0。","With these f0 and s, c−f·s≤0 so the group velocity is undefined and no forward envelope exists; reduce slope s or lower f0."),
        chart:{x:L("频率 (Hz)","Frequency (Hz)"),y:L("速度 (km/s)","Speed (km/s)"),series:[],markers:[],xlim:[0.01,0.25]},
        paint(g){ 
          g.rect(12,14,576,292,"#f7faff","#c9d9f2",1);
          g.text(300,160,L("无效参数组合","Invalid parameters"),"#c0392b",20,"center"); 
        }
      };
    }
    const tEnv=D/U0;
    const sigmaF=effectiveB/6;
    const sigma0=1/(2*PI*sigmaF), dInvU=-2*s*denom0/(c0**3);
    const sigmaT=Math.hypot(sigma0, D*sigmaF*dInvU);
    const widthRatio=sigmaT/sigma0;
    const sourceWidth=2*Math.sqrt(2*Math.log(2))*sigma0;
    const Tc=1/f0;
    const tL=tEnv-2.8*sigmaT, tR=tEnv+2.8*sigmaT;
    const Nt=Math.min(3400,Math.max(240,Math.ceil((tR-tL)/(Tc/12))+1));
    const dt=(tR-tL)/(Nt-1);
    const amp=[], env=[], envN=[], sourceEnv=[];
    const k0=kAt(f0), wCar=2*PI*f0;
    for(let i=0;i<Nt;i++){
      const tt=tL+i*dt;
      const e=Math.exp(-0.5*Math.pow((tt-tEnv)/sigmaT,2));
      const phase=wCar*tt-k0*D;
      amp.push([tt,e*Math.cos(phase)]);
      env.push([tt,e]);
      envN.push([tt,-e]);
      sourceEnv.push([tt,Math.exp(-0.5*((tt-tEnv)/sigma0)**2)]);
    }
    const fwhm=2*Math.sqrt(2*Math.log(2))*sigmaT;
    const Unow=Uf(f0);
    const shift=((t||0)-0.5)*Tc;
    const seriesGrp=[], seriesPh=[], fmin=0.01, fmax=0.25, M=200;
    for(let i=0;i<=M;i++){
      const f=fmin+(fmax-fmin)*i/M;
      const c=cAt(f);
      if(c>0.05 && c<30) seriesPh.push([f,c]);
      const u=Uf(f);
      if(isFinite(u) && u>0 && u<30) seriesGrp.push([f,u]);
    }
    const metrics=[
      [L("群速度 U₀","Group speed U₀"),U0.toFixed(2),"km/s"],
      [L("包络到时 t","Envelope arrival t"),tEnv.toFixed(1),"s"],
      [L("接收半高宽 w","Received FWHM w"),fwhm.toFixed(1),"s"],
      [L("展宽比 w/w₀","Width ratio w/w₀"),widthRatio.toFixed(4),""]
    ];
    const note=B>effectiveB ? L("带宽已限为 "+effectiveB.toFixed(3)+" Hz。","The bandwidth is capped at "+effectiveB.toFixed(3)+" Hz. ") : "";
    const insight=note+L(
      `D=${D} km，包络峰到时 ${tEnv.toFixed(1)} s。源包络半高宽 ${sourceWidth.toFixed(2)} s，接收包络半高宽 ${fwhm.toFixed(2)} s。两者的比值为 ${widthRatio.toFixed(4)}，无频散时恰为 1。`,
      `At ${D} km the envelope peaks at ${tEnv.toFixed(1)} s. Its FWHM changes from ${sourceWidth.toFixed(2)} s at the source to ${fwhm.toFixed(2)} s at the receiver. The width ratio is ${widthRatio.toFixed(4)}. Without dispersion it equals 1.`
    );
    return {
      metrics,
      insight,
      chart:{
        x:L("频率 (Hz)","Frequency (Hz)"),
        y:L("速度 (km/s)","Speed (km/s)"),
        series:[
          {name:L("群速度 U(f)","Group speed U(f)"),points:seriesGrp,color:"#2563eb"},
          {name:L("相速度 c(f)","Phase speed c(f)"),points:seriesPh,color:"#db602a",dash:true}
        ],
        markers:[{x:f0,y:Math.min(Unow,28),label:L("U₀","U₀")}],
        xlim:[fmin,fmax]
      },
      paint(g){
        g.rect(12,14,576,292,"#f7faff","#c9d9f2",1);
        const xL=58, xR=560, yTop=82, yMid=248, yAmp=38;
        // Top panel: spatial wave train
        g.text(72,40,L("空间波列","wave train"),"#192f4b",16,"left");
        g.text(xR,40,L("D="+D.toFixed(0)+" km","D="+D.toFixed(0)+" km"),"#192f4b",16,"right");
        g.line(xL,yTop,xR,yTop,"#192f4b",2);
        g.line(xL,yTop,xL,56,"#192f4b",2);
        g.text(xR,yTop+20,L("x (km)","x (km)"),"#192f4b",16,"right");
        const sigmaX=sigmaT*U0, span=5.6*sigmaX+Tc*U0;
        const sx=v=>xL+(0.5+(v-D)/span)*(xR-xL);
        const kEnv=1/Math.max(sigmaX,1e-3);
        const xCw=D+shift*U0;
        g.line(sx(D),yTop-35,sx(D),yTop+36,"#008678",1,true);
        g.text(sx(D),135,L("台站 D","Receiver D"),"#008678",16);
        let pts=[], eP=[], eN=[];
        const Mx=Math.min(3400,Math.max(250,Math.ceil(span*f0/c0*12)));
        for(let i=0;i<=Mx;i++){
          const xx=D+span*(i/Mx-0.5);
          const e=Math.exp(-0.5*Math.pow((xx-xCw)*kEnv,2));
          const ph=k0*xx-wCar*(tEnv+shift);
          pts.push([sx(xx),yTop-30*e*Math.cos(ph)]);
          eP.push([sx(xx),yTop-30*e]);
          eN.push([sx(xx),yTop+30*e]);
        }
        g.path(eP,"#db602a",2,false,true);
        g.path(eN,"#db602a",2,false,true);
        g.path(pts,"#2563eb",2);
        // Bottom panel: time waveform at distance D
        g.text(72,165,L("源宽度参考（虚线）","Source width (dashed)"),"#854bc7",15,"left");
        g.text(xR,165,L("接收包络（实线）","Received envelope (solid)"),"#ae441b",15,"right");
        g.text(72,196,L("时间波形","Time trace"),"#192f4b",16,"left");
        g.line(xL,yMid,xR,yMid,"#192f4b",2);
        g.line(xL,yMid,xL,204,"#192f4b",2);
        
        const tx=v=>xL+((v-tL)/Math.max(tR-tL,1e-6))*(xR-xL);
        const apT=amp.map(([tt,a])=>[tx(tt),yMid-a*yAmp]);
        const eT=env.map(([tt,e])=>[tx(tt),yMid-e*yAmp]);
        const enT=envN.map(([tt,e])=>[tx(tt),yMid-e*yAmp]);
        g.path(enT,"#db602a",2);
        g.path(apT,"#2563eb",2);
        g.path(eT,"#db602a",2.5);
        g.path(sourceEnv.map(([tt,e])=>[tx(tt),yMid-e*yAmp]),"#854bc7",2,false,true);
        const xpk=tx(tEnv);
        g.line(xpk,200,xpk,yMid,"#008678",2,true);
        g.circle(xpk,yMid-yAmp,5,"#008678");
        g.text(Math.min(Math.max(xpk,100),505),yMid-yAmp-16,L("t=D/U₀","t=D/U₀"),"#008678",16,"center");
        g.text(xL+2,yMid+16,tL.toFixed(0)+" s","#192f4b",16,"left");
        g.text(xR-2,yMid+16,tR.toFixed(0)+" s","#192f4b",16,"right");
        const wLp=tx(tEnv-fwhm/2), wRp=tx(tEnv+fwhm/2);
        g.line(wLp,yMid-yAmp/2,wLp,yMid+10,"#854bc7",2);
        g.line(wRp,yMid-yAmp/2,wRp,yMid+10,"#854bc7",2);
        g.text(Math.min((wLp+wRp)/2,505),yMid+49,L("半高宽 ","FWHM ")+fwhm.toFixed(1)+" s","#854bc7",16,"center");
      }
    };
  },
  quiz:{
    q:L("一窄带脉冲中心频率 0.1 Hz、相速度 4 km/s 且 dc/df=1.5 km/s/Hz，传播 2000 km，包络峰到时最接近哪个值？","A narrowband pulse at 0.1 Hz with phase speed 4 km/s and dc/df=1.5 km/s/Hz travels 2000 km. What is the closest envelope peak arrival time?"),
    options:[
      L("500 s（相速度到时）","500 s (phase arrival)"),
      L("481 s（群速度到时）","481 s (group arrival)"),
      L("870 s（错误群速度）","870 s (wrong group speed)")
    ],
    correct:1,
    why:L("k=2πf/c，dk/df=(2π/c)(1−f·s/c)。代入 f=0.1 Hz、c=4 km/s、s=1.5 得 1−f·s/c=1−0.0375=0.9625，故 U=c/0.9625=4.156 km/s，D/U=481.2 s；包络能量按群速度到达，约 481 s。载波波峰对应相速度到时 500 s，二者不同。","k=2πf/c so dk/df=(2π/c)(1−f·s/c). With f=0.1 Hz, c=4 km/s, s=1.5, 1−f·s/c=1−0.0375=0.9625, hence U=c/0.9625=4.156 km/s and D/U=481.2 s; the envelope energy arrives at the group velocity, about 481 s. The carrier wave peaks give the phase arrival 500 s, and the two are distinct.")
  }
}));

;
register("8.4", L => ({
  question:L("球面大圆短弧与长弧如何影响面波到时与振幅？","How do the two great-circle paths affect surface-wave arrivals and amplitudes?"),
  intro:L("把地震波看成沿全球球面大圆传播的能量：短弧先至，长弧后至，近对跖处能量聚焦使振幅增大。拖动角距离与群速，观察两条弧的走时差和几何因子如何随 Δ 变化。","Treat surface waves as energy travelling along great circles on a global sphere: the short arc arrives first, the long arc later, and near the antipode focusing raises amplitude. Drag angular distance and group velocity to see how the two-arc lag and geometric factor vary with Δ."),
  formula:"T_short = R·Δ / U,  T_long = R·(2π−Δ) / U,  A ∝ |sinΔ|⁻¹ᐟ²",
  derivation:L("设地球为半径 R=6371 km 的均匀球面，面波沿大圆传短弧角距 Δ 与长弧 2π−Δ（弧度）。球面上波前周长正比于 |sinΔ|，因此同能量面波的振幅按 A∝|sinΔ|^-1/2 变化：Δ=90° 时因子为 1，Δ=150° 时约 1.41，Δ=160° 时约 1.71，Δ=170° 时约 2.40，近对跖聚焦使振幅增强，而 Δ→0° 与 180° 处发散失效。走时 T=R·θ/U 使用群速 U，短弧与长弧的到时差为 R(2π−2Δ)/U。","Assume a uniform sphere of radius R=6371 km, with surface waves travelling along great circles over the short angular span Δ and the long span 2π−Δ, both in radians. On a sphere, wavefront circumference is proportional to |sinΔ|, so equal-energy amplitude scales as A∝|sinΔ|^-1/2: the factor equals 1 at Δ=90°, about 1.41 at Δ=150°, 1.71 at Δ=160°, and 2.40 at Δ=170° where near-antipodal focusing amplifies the signal, and diverges near Δ→0° and 180° where this first-order picture fails. Travel time T=R·θ/U uses group velocity U, so the long arc lags the short arc by R(2π−2Δ)/U."),
  limits:L("均匀球面、单一群速、无衰减与散射的一阶模型；|sinΔ|^-1/2 在 Δ→0° 与 Δ→180° 发散失效，需有限频率与高阶振型描述。忽略频散、横向非均匀、绕行多次及深度依赖，群速不随周期变化。","First-order model: uniform sphere, single group velocity, no attenuation or scattering. The |sinΔ|^-1/2 factor diverges near the source (Δ→0°) and antipode (Δ→180°), where finite-frequency higher modes take over. Dispersion, lateral heterogeneity, multiple orbits and depth dependence are neglected; group velocity is constant across periods."),
  steps:[L("把角距离从 40° 拖到 160°，观察短弧走时近似线性增长、长弧走时近似线性减小，几何因子先降后升，在 90° 最小约 1、在 160° 升至约 1.71。","Drag angular distance from 40° to 160°: short-arc time grows nearly linearly, long-arc time decreases nearly linearly, and the geometric factor first falls then rises — about 1 at 90° and about 1.71 at 160°."),L("固定角距离 150°、群速 4.0 km/s，读短弧约 69.5 分钟、长弧约 97.3 分钟；再把群速降到 3.5 km/s，短弧约 79.4 分钟、长弧约 111.2 分钟，两弧时差从约 27.8 分钟增到约 31.8 分钟。","Set Δ=150° and U=4.0 km/s: short-arc time reads about 69.5 min and long-arc time 97.3 min; lower U to 3.5 km/s, short-arc time becomes about 79.4 min and long-arc 111.2 min, so the lag grows from about 27.8 min to 31.8 min.")],
  notes:[],
  controls:[
    {id:"delta",label:L("角距离","Angular distance"),unit:"°",min:10,max:170,step:1,value:90},
    {id:"U",label:L("群速","Group velocity"),unit:"km/s",min:3.5,max:4.5,step:0.02,value:4.0},
    {id:"azim",label:L("视图转角","View rotation"),unit:"°",min:0,max:360,step:5,value:0}
  ],
  presets:[
    {label:L("近震 Δ=30°","Near source Δ=30°"),values:{delta:30,U:3.5,azim:45}},
    {label:L("近对跖 Δ=160°","Near antipode Δ=160°"),values:{delta:160,U:4.2,azim:270}}
  ],
  scene:L("球面大圆短弧与长弧路径及聚焦示意","Great-circle short and long arcs with focusing on the sphere"),
  plot:L("两弧走时随角距离的变化","Travel times on both arcs vs angular distance"),
  animate:true,
  compute({delta,U,azim}, t){
    const R = 6371;
    const deg = Math.PI/180;
    const dRad = delta*deg;
    const longArcRad = 2*Math.PI - dRad;
    const sinD = Math.abs(Math.sin(dRad));
    const geom = sinD > 1e-6 ? 1/Math.sqrt(sinD) : NaN;
    const relAmp = geom / 1.0; // 90° reference = 1
    const tShortSec = R*dRad/U;
    const tLongSec = R*longArcRad/U;
    const lagSec = tLongSec - tShortSec;
    const tShortMin = tShortSec/60;
    const tLongMin = tLongSec/60;
    const lagMin = lagSec/60;

    const metrics = [
      [L("几何因子","Geometric factor"), geom.toFixed(3), ""],
      [L("短弧走时","Short-arc time"), tShortMin.toFixed(1), L("分","min")],
      [L("两弧到时差","Two-arc lag"), lagMin.toFixed(1), L("分","min")]
    ];

    const insight = L(
      "Δ="+delta+"°、U="+U.toFixed(2)+" km/s 时，短弧 "+(tShortMin.toFixed(1))+" 分、长弧 "+(tLongMin.toFixed(1))+" 分到达，时差 "+(lagMin.toFixed(1))+" 分；几何因子 "+geom.toFixed(2)+"，振幅约为 90° 基准的 "+(relAmp*100).toFixed(0)+"%。",
      "At Δ="+delta+"° and U="+U.toFixed(2)+" km/s, the short arc arrives at "+(tShortMin.toFixed(1))+" min, the long arc at "+(tLongMin.toFixed(1))+" min, and the lag is "+(lagMin.toFixed(1))+" min; the geometric factor is "+geom.toFixed(2)+", giving about "+(relAmp*100).toFixed(0)+"% of the 90° reference amplitude."
    );

    const dArr = [], geomArr = [], tSArr = [], tLArr = [];
    for(let d = 10; d <= 170; d += 0.5){
      const r = d*deg;
      const gv = 1/Math.sqrt(Math.abs(Math.sin(r)));
      dArr.push(d);
      geomArr.push(gv);
      tSArr.push((R*r/U)/60);
      tLArr.push((R*(2*Math.PI - r)/U)/60);
    }
    const yMax = Math.max(geomArr[0], tLArr[0], tSArr[0], 60) + 5;
    const chart = {
      x:L("角距离 (°)","Angular distance (°)"),
      y:L("走时 (分)","Time (min)"),
      xlim:[10,170],
      ylim:[0, yMax],
      series:[
        {name:L("短弧走时","Short-arc time"),color:"#db602a",points:tSArr.map((v,i)=>[dArr[i],v]),dots:false,dash:true},
        {name:L("长弧走时","Long-arc time"),color:"#008678",points:tLArr.map((v,i)=>[dArr[i],v]),dots:false,dash:true}
      ],
      markers:[
        {x:delta, y:tShortMin, label:"Δ"},{x:delta, y:tLongMin, label:"Δ"}
      ]
    };

    function projectOnSphere(theta, az){
      // theta: angular distance from source, az: azimuth of station (deg)
      const th = theta - az*deg;
      const xUnit = Math.sin(th);
      const yUnit = -Math.cos(th);
      return [cx + rad*xUnit, cyBase + rad*yUnit*0.36 + tilt*rad*xUnit];
    }
    function buildArc(a,b,steps,az){
      const pts = [];
      for(let i = 0; i <= steps; i++){
        pts.push(projectOnSphere(a + (b-a)*i/steps, az));
      }
      return pts;
    }

    const cx = 161, cyBase = 143, rad = 108, tilt = -0.10;
    const srcPt = projectOnSphere(0,azim);
    const staPt = projectOnSphere(dRad,azim);
    const shortPts = buildArc(0,dRad,120,azim);
    const longPts = buildArc(2*Math.PI,dRad,120,azim);

    return {
      metrics,
      insight,
      chart,
      paint(g){
        // Background ellipse and axes
        g.circle(cx,cyBase,rad,"#edf4ff","#b8cbe6",2);
        g.path([[cx-rad,cyBase],[cx,cyBase+rad*0.36],[cx+rad,cyBase],[cx,cyBase-rad*0.36]],"#d8e2f2",1,true);
        g.path([[cx-rad,cyBase],[cx+rad,cyBase]],"#d8e2f2",1,false,true);
        g.path([[cx,cyBase-55],[cx,cyBase+55]],"#d8e2f2",1,false,true);

        // Short and long arcs
        g.path(shortPts,"#db602a",3);
        g.path(longPts,"#008678",2,"none",true);

        // Source and station
        g.circle(srcPt[0],srcPt[1],8,"#854bc7","#192f4b",2);
        g.text(Math.max(14,srcPt[0]-16),Math.max(16,srcPt[1]-16),L("震源","Src"),"#854bc7",16,"right");
        g.circle(staPt[0],staPt[1],7,"#008678","#192f4b",2);
        g.text(Math.min(586,staPt[0]+16),Math.max(16,staPt[1]-16),L("台站","Sta"),"#008678",16,"left");

        // Animated wavefronts
        const phase = ((t === undefined ? 0.25 : t) % 1 + 1) % 1;
        const elapsed=phase*tLongSec;
        const arc=elapsed*U/R;
        const pS=projectOnSphere(Math.min(dRad,arc),azim);
        const pL=projectOnSphere(-arc,azim);
        g.circle(...pS,5,"#db602a","#192f4b",1);
        g.circle(...pL,5,"#008678","#192f4b",1);
        g.text(455,42,L("几何因子","Geometric factor"),"#192f4b",17);
        const gx=v=>350+208*(v-10)/160,gy=v=>212-92*(v-1);
        g.line(350,66,350,222,"#9db0c9",1);
        g.line(350,222,558,222,"#9db0c9",1);
        g.path(dArr.map((v,i)=>[gx(v),gy(geomArr[i])]),"#2563eb",2.5);
        g.circle(gx(delta),gy(geom),5,"#db602a");
        for(let v of [10,90,170])g.text(gx(v),242,v+"°","#192f4b",15);
        g.text(456,283,"t = "+(elapsed/60).toFixed(1)+" min","#008678",16);
        // Readouts
        g.text(cx, 270, L("几何因子","Factor")+" "+geom.toFixed(2)+"   Δ="+delta+"°", "#192f4b", 17);
        g.text(cx, 298, L("短弧","Short")+" "+(tShortMin.toFixed(0))+" "+L("分","min")+"   "+L("长弧","Long")+" "+(tLongMin.toFixed(0))+" "+L("分","min"), "#008678", 16);
      }
    };
  },
  quiz:{
    q:L("Δ=150°、群速 4.0 km/s 时，短弧约 69.5 分到，长弧约 97.3 分到。若群速降为 3.5 km/s，短弧与长弧的走时分别约为多少？","At Δ=150° and U=4.0 km/s, the short arc arrives in about 69.5 min and the long arc in 97.3 min. If U drops to 3.5 km/s, what are the two travel times approximately?"),
    options:[L("短弧 79.4 分，长弧 111.2 分","Short arc 79.4 min, long arc 111.2 min"),L("短弧 60.9 分，长弧 85.3 分","Short arc 60.9 min, long arc 85.3 min"),L("短弧 69.5 分，长弧 97.3 分，与群速无关","Same 69.5 and 97.3 min, independent of group velocity")],
    correct:0,
    why:L("走时反比于群速：69.5×(4.0/3.5)≈79.4 分，97.3×(4.0/3.5)≈111.2 分。角距离 150° 不变，短弧仍先于长弧约 31.8 分到达。","Travel time is inversely proportional to group velocity: 69.5×(4.0/3.5)≈79.4 min and 97.3×(4.0/3.5)≈111.2 min. With Δ=150° unchanged, the short arc still beats the long arc by about 31.8 min.")
  }
}));

;
register("8.5", L => ({
  question:L("如何用两台地震图的相位差测频散相速度？","How do we measure dispersive phase speed from two-station phase differences?"),
  intro:L("两台相距数百至两千公里的地震台同时记录同一个面波震源。把两条窄带记录叠合，量出同相位的到达时差，就能得到该频率下的相速度，再随频率画成频散曲线。","Two stations hundreds to two thousand kilometres apart record the same surface-wave source. Overlaying the two narrowband records and measuring the arrival-time difference of the same phase gives the phase speed at that frequency, plotted as a dispersion curve."),
  formula:L("c(f) = d_eff / τ ,  d_eff = |d·cosθ| ,  τ = (Δφw + 2πn)/(2πf)","c(f) = d_eff / τ ,  d_eff = |d·cosθ| ,  τ = (Δφw + 2πn)/(2πf)"),
  derivation:L("面波沿台站连线传播：d 为台间距(km)，τ 为同相位到达时差(s)，相速度 c = d_eff/τ(km/s)。方位角 θ 是台站连线与震中方向的夹角，故 d_eff = |d·cosθ| 为沿传播方向的投影距离。频率 f(Hz)给真实相位 Δφ = 2πfτ，但互相关只能在 (−π, π] 内得到折叠相位 Δφw；整数周期 n 未知时出现周期模糊。窄带包络峰给群速度 c_g = d/τ_group，可辅助确定 n；用合成记录（真值 c = 3.8 km/s）在无模糊区内检验 τ = 25 s、f = 0.01 Hz(n=0) 与 0.03 Hz(n=1,Δφw=−0.5π) 两例，验证展开后 c 拾取正确。","A surface wave travels along the station line: d is the spacing (km), τ the same-phase delay (s), and c = d_eff/τ (km/s). The azimuth θ is the angle between the station line and the epicentre direction, so d_eff = |d·cosθ| is the projected distance along propagation. Frequency f (Hz) sets the true phase Δφ = 2πfτ, but correlation yields only a wrapped phase Δφw within (−π, π]; unknown integer cycle n creates ambiguity. The narrowband envelope peak gives group speed c_g = d/τ_group, helping to fix n. Synthetic records (true c = 3.8 km/s) in the unambiguous band test both τ = 25 s, f = 0.01 Hz (n=0) and 0.03 Hz (n=1, Δφw=−0.5π), verifying that c is recovered after unwrapping."),
  limits:L("假设单一基阶面波模式、平面波前、横向均匀无散射介质，忽略多路径、仪器响应差异与震源相位。台站连线与传播方向接近垂直(θ→90°)时 d_eff→0，时延不可测。折叠相位接近 ±π 时周期模糊使拾取发散，需群延迟或降频消解。长周期面波对深部更敏感，灵敏度分布在近地表至约 1/3 波长深度范围，并非单一取样深度。","Assumes a single fundamental surface-wave mode, planar wavefront, laterally uniform medium without scattering, ignoring multipath, instrument-response differences and source phase. When the station line is nearly perpendicular to propagation (θ→90°), d_eff→0 and the delay becomes unmeasurable. Wrapped phase near ±π makes cycle ambiguity diverge, requiring group delay or lower frequency. Long-period surface waves sense deeper structure, with sensitivity spread from near surface to about one-third of a wavelength—not one fixed sampling depth."),
  steps:[
    L("设 d = 95 km、方位角 0°、f = 0.01 Hz、n = 0：读出折叠相位 Δφw = +0.5π，展开时延 τ = 25.0 s，验证 c = d_eff/τ = 3.8 km/s。","Set d = 95 km, azimuth 0°, f = 0.01 Hz, n = 0: read wrapped phase Δφw = +0.5π, unwrapped delay τ = 25.0 s, and check c = d_eff/τ = 3.8 km/s."),
    L("把频率升到 0.03 Hz，保持 n = 1：Δφw = −0.5π，τ = (Δφw + 2πn)/(2πf) = 25.0 s，相速度仍为 3.8 km/s；若错取 n = 0，则 τ = −8.33 s < 0，物理不可反演。","Raise f to 0.03 Hz, keep n = 1: Δφw = −0.5π, τ = (Δφw + 2πn)/(2πf) = 25.0 s, phase speed still 3.8 km/s; wrongly taking n = 0 gives τ = −8.33 s < 0, physically inadmissible."),
    L("把方位角转到 60°，保持 f = 0.03 Hz：d_eff = 95·cos60° = 47.5 km，τ_true = 12.5 s，真实相位 Δφ = 0.75π rad，折叠相位 Δφw = 0.75π rad，n = 0，展开时 τ = 12.5 s，相速度 c = 3.8 km/s。","Turn azimuth to 60°, keep f = 0.03 Hz: d_eff = 95·cos60° = 47.5 km, τ_true = 12.5 s, true phase Δφ = 0.75π rad, folded phase Δφw = 0.75π rad, n = 0, unwrapped delay τ = 12.5 s, phase speed c = 3.8 km/s."),
  ],
  notes:[],
  controls:[
    {id:"d",label:L("台间距","Station spacing"),unit:"km",min:30,max:800,step:5,value:95},
    {id:"az",label:L("方位角","Azimuth"),unit:"°",min:0,max:90,step:5,value:0},
    {id:"f",label:L("频率","Frequency"),unit:"Hz",min:0.005,max:0.08,step:0.001,value:0.01},
    {id:"n",label:L("整数周期","Integer cycles"),unit:"",min:0,max:20,step:1,value:0}
  ],
  presets:[
    {label:L("低频无模糊 (n=0)","Low freq unambiguous (n=0)"),values:{d:95,az:0,f:0.01,n:0}},
    {label:L("高频需展开 (n=1)","High freq needs unwrap (n=1)"),values:{d:95,az:0,f:0.03,n:1}},
    {label:L("斜路径短投影 (60°)","Oblique short projection (60°)"),values:{d:95,az:60,f:0.03,n:0}}
  ],
  scene:L("两台波形与传播时延","Station waveforms and propagation delay"),
  plot:L("相位差随频率的折叠与展开曲线","Phase difference versus frequency: wrapped and unwrapped"),
  animate:false,
  compute({d,az,f,n}, t) {
    const cTrue = 3.8;
    const cosA = Math.cos(az * Math.PI / 180);
    const degenerate = Math.abs(cosA) < 1e-3;
    const dEff = degenerate ? 0 : Math.abs(d * cosA);
    const tauTrue = dEff / cTrue;
    const phaseTrue = 2 * Math.PI * f * tauTrue;
    const wrap = p => ((p + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    const phaseWrapped = wrap(phaseTrue);
    const nCorrect = Math.round((phaseTrue - phaseWrapped) / (2 * Math.PI));
    const nSelected = Number.isFinite(n) ? Math.max(0, Math.min(20, Math.round(n))) : 0;
    const tauPick = degenerate ? 0 : (phaseWrapped + 2 * Math.PI * nSelected) / (2 * Math.PI * f);
    const validPick = !degenerate && tauPick > 1e-9;
    const cPick = validPick ? dEff / tauPick : 0;
    const relErr = validPick ? Math.abs(cPick - cTrue) / cTrue * 100 : 0;

    const metrics = [
      [L("有效距离","Effective distance"), dEff.toFixed(1), "km"],
      [L("折叠相位","Wrapped phase"), phaseWrapped.toFixed(2), "rad"],
      [L("展开时延","Unwrapped delay"), validPick ? tauPick.toFixed(2) : "—", "s"]
    ];

    let insight;
    if (degenerate) {
      insight = L("台站连线几乎垂直于传播方向，d_eff→0，时延不可测；请减小方位角或另选台对。","The station line is nearly perpendicular to propagation, d_eff→0, so the delay is unmeasurable; reduce azimuth or use another pair.");
    } else if (!validPick) {
      insight = L("所选整数周期 n = "+nSelected+" 导致 τ = "+tauPick.toFixed(2)+" s ≤ 0，物理不可反演；请增大 n 或降低频率。","Chosen integer cycle n = "+nSelected+" gives τ = "+tauPick.toFixed(2)+" s ≤ 0, physically inadmissible; increase n or lower frequency.");
    } else if (nSelected === nCorrect) {
      insight = L("折叠相位 Δφw = "+phaseWrapped.toFixed(2)+" rad，整数周期 n = "+nSelected+" 正确，展开时延 τ = "+tauPick.toFixed(2)+" s，c = "+cPick.toFixed(2)+" km/s，相对误差 "+relErr.toFixed(1)+"%。","Folded phase Δφw = "+phaseWrapped.toFixed(2)+" rad, integer cycle n = "+nSelected+" is correct; unwrapped delay τ = "+tauPick.toFixed(2)+" s, c = "+cPick.toFixed(2)+" km/s, relative error "+relErr.toFixed(1)+"%.");
    } else {
      insight = L("所选 n = "+nSelected+"，但正确整数应为 "+nCorrect+"；展开时延偏差 "+(tauPick - tauTrue).toFixed(2)+" s，拾取 c = "+cPick.toFixed(2)+" km/s 偏离真值 "+relErr.toFixed(1)+"%。","Chosen n = "+nSelected+", but the correct integer is "+nCorrect+"; unwrapped delay offset "+(tauPick - tauTrue).toFixed(2)+" s, picked c = "+cPick.toFixed(2)+" km/s departs from truth by "+relErr.toFixed(1)+"%.");
    }

    const freqs = [];
    for (let k = 0; k <= 200; k++) freqs.push(0.005 + k * (0.08 - 0.005) / 200);
    const ptsWrapped = [], ptsUnwrapped = [];
    for (const fr of freqs) {
      const ph = 2 * Math.PI * fr * tauTrue;
      ptsUnwrapped.push([fr, ph]);
      ptsWrapped.push([fr, tauTrue > 0 ? wrap(ph) : 0]);
    }
    const series = [
      {name:L("真实相位","True phase"),points:ptsUnwrapped,color:"#008678",dash:true},
      {name:L("折叠相位","Wrapped phase"),points:ptsWrapped,color:"#2563eb"}
    ];
    const markers = [];
    if (tauTrue > 0) {
      markers.push({x:f, y:phaseWrapped, label:L("当前","current")});
    }

    return {
      metrics,
      insight,
      chart:{
        x:L("频率 (Hz)","Frequency (Hz)"),
        y:L("相位差 (rad)","Phase difference (rad)"),
        xlim:[0.005, 0.08],
        series,
        markers
      },
      paint(g) {
        const x0=40,x1=560, sig=0.55/f, pad=3*sig;
        const X=v=>x0+(v+pad)/(tauTrue+2*pad)*(x1-x0);
        const navy="#192f4b",teal="#008678",orange="#db602a";
        g.text(x0,25,"Δt = "+tauTrue.toFixed(2)+" s",navy,16,"left");
        g.text(x1,25,degenerate?L("垂直投影 · 不可测","No projection"):("n = "+nSelected+(nSelected===nCorrect?" ✓":" ≠ "+nCorrect)),nSelected===nCorrect?teal:orange,16,"right");
        for(let j=0;j<2;j++){
          const center=j*tauTrue, y=96+j*125, col=j?teal:"#2563eb";
          g.text(x0,y-35,j?"B":"A",col,17,"left");
          g.line(x0,y,x1,y,"#b8c9df",1);
          const wave=Array.from({length:601},(_,i)=>{
            const time=(tauTrue+2*pad)*i/600-pad, u=time-center;
            return [X(time),y-40*Math.exp(-.5*(u/sig)**2)*Math.cos(2*Math.PI*f*u)];
          });
          g.path(wave,col,2);
          g.line(X(center),y-44,X(center),160,orange,1.5,true);
          g.circle(X(center),y-40,4,orange);
        }
        if(X(tauTrue)-X(0)>12)g.arrow(X(0),160,X(tauTrue),160,orange,2);
        g.text(x0,285,(-pad).toFixed(1)+" s",navy,16,"left");
        g.text(x1,285,(tauTrue+pad).toFixed(1)+" s",navy,16,"right");
        g.text(300,285,L("时间 (s)","Time (s)"),navy,16);
      }
    };
  },
  quiz:{
    q:L("两台相距 95 km、方位角 0°，真值 c = 3.8 km/s，f = 0.03 Hz 时观测折叠相位为 −π/2。正确整数周期 n 和展开时延 τ 各是多少？","Two stations 95 km apart, azimuth 0°, true c = 3.8 km/s, show folded phase −π/2 at f = 0.03 Hz. What are the correct integer cycle n and unwrapped delay τ?"),
    options:[
      L("n = 0，τ = −8.33 s","n = 0, τ = −8.33 s"),
      L("n = 1，τ = 25.0 s","n = 1, τ = 25.0 s"),
      L("n = 2，τ = 58.3 s","n = 2, τ = 58.3 s")
    ],
    correct:1,
    why:L("真实时延 τ_true = d_eff/c = 95/3.8 = 25.0 s。f = 0.03 Hz 时真实相位 Δφ = 2π×0.03×25 = 1.5π rad。折叠相位 Δφw = −π/2 满足 Δφ = Δφw + 2πn，即 1.5π = −0.5π + 2π×1，故 n = 1。用 τ = (Δφw + 2πn)/(2πf) = (−π/2 + 2π×1)/(2π×0.03) = (1.5π)/(0.06π) = 25.0 s，相速度回到 3.8 km/s；若错取 n = 0，τ < 0，物理不可反演。","True delay τ_true = d_eff/c = 95/3.8 = 25.0 s. At f = 0.03 Hz, true phase Δφ = 2π×0.03×25 = 1.5π rad. The folded value −π/2 obeys Δφ = Δφw + 2πn, so 1.5π = −0.5π + 2π×1, hence n = 1. Then τ = (Δφw + 2πn)/(2πf) = (−π/2 + 2π×1)/(2π×0.03) = (1.5π)/(0.06π) = 25.0 s, and phase speed returns to 3.8 km/s; taking n = 0 gives τ < 0, which is physically inadmissible.")
  }
}));

;
register("8.6", L => ({
  question:L("相速度固定时，模型频率如何随角阶 ℓ 变化？","How does model frequency change with degree ℓ at fixed phase speed?"),
  intro:L("用均匀球体上的恒定相速度演示基阶球型振荡的频率趋势。这里只借用高角阶面波近似，ℓ=5–30 范围内的数值不能作为地球实测频率或 PREM 预测。","A constant phase speed on a uniform sphere illustrates the frequency trend of fundamental spheroidal modes. This high-degree surface-wave approximation gives teaching examples at ℓ = 5–30. These values are neither measured Earth frequencies nor PREM predictions."),
  formula:L("f = c√(ℓ(ℓ+1))/(2πR)，单位 Hz","f = c√(ℓ(ℓ+1))/(2πR), in Hz"),
  derivation:L("在均匀球体模型上，波数 k=√(ℓ(ℓ+1))/R。借用基阶 n=0 的高角阶近似，取 f=ck/(2π)。设 R=6371 km、β=4.0 km/s，瑞利相速度 c=0.92β=3.68 km/s，频率换算为 mHz。球对称时，每个 ℓ 有 2ℓ+1 个简并方位阶 m。将 β 替代 c 就得到图中的参考线。","On the uniform sphere, the wavenumber is k = √(ℓ(ℓ+1))/R. The high-degree approximation for the fundamental branch n = 0 gives f = ck/(2π). For R = 6371 km and β = 4.0 km/s we set the Rayleigh phase speed to c = 0.92β = 3.68 km/s and convert frequency to mHz. Spherical symmetry gives 2ℓ+1 degenerate azimuthal orders m for each ℓ. Substituting β for c gives the reference curve."),
  limits:L("真实地球的相速度随频率和取样深度变化。本标量模型忽略分层、自引力、旋转和衰减，不求解地球本征振动。低角阶偏差可能很大。没有引入实测或 PREM 频率表，因此图中 8% 的设定差值不能用作误差估计。动画按指定周期数播放，不代表实际经过时间。","Earth’s phase speeds vary with frequency and sampling depth. This scalar model omits layering, self-gravity, rotation and attenuation and does not solve for Earth’s normal modes. Low-degree errors may be large. The 8% gap follows from the chosen speeds. It cannot estimate errors relative to Earth because the lab uses no measured or PREM frequencies. Playback shows a chosen number of cycles, independent of physical time."),
  steps:[L("将 ℓ 从 5 调至 30，比较蓝色模型与剪切速度参考线。把两者之差除以参考值，解释为什么始终得到 8%。","Sweep ℓ from 5 to 30. Divide the gap between the blue model curve and the shear-speed reference by the reference value. Why does this always give 8%?"),
  L("取 |m|=ℓ。观察节线保持静止、腹点周期振动。将 ℓ 从 20 降至 5，确认经向节圆数降为原来的四分之一。","For |m| = ℓ, watch the stationary nodes and oscillating antinodes. Lower ℓ from 20 to 5 and check that the number of meridional nodal circles falls to one quarter of its previous value.")],
  notes:[],
  controls:[
    {id:"l",label:L("角阶 ℓ","Degree ℓ"),unit:"",min:5,max:30,step:1,value:12},
    {id:"ts",label:L("演示周期数","Playback cycles"),unit:"",min:0.2,max:2,step:0.1,value:1}
  ],
  presets:[
    {label:L("模型 ℓ = 10","Model ℓ = 10"),values:{l:10,ts:1}},
    {label:L("对照 ℓ = 25","Compare ℓ = 25"),values:{l:25,ts:1.5}}
  ],
  scene:L("球面节线示意","Nodal lines on the sphere"),
  plot:L("恒定相速模型与剪切速度参考","Constant-speed model and shear-speed reference"),
  animate:true,
  compute({l,ts}, t){
    const beta=4.0;    // km/s，均匀剪切波速参考
    const R=6371;      // km，地球半径
    const c=0.92*beta; // km/s，近似瑞利相速
    const phase=2*Math.PI*t*ts;

    // 基础波数：面波近似 k = √(ℓ(ℓ+1))/R
    const kBase=Math.sqrt(l*(l+1))/R;
    const freqMHz=c*kBase/(2*Math.PI)*1000;           // c 分支频率，单位 mHz
    const freqRefMHz=beta*kBase/(2*Math.PI)*1000;      // 剪切速度参考，单位 mHz
    const relDiff=Math.abs(freqMHz-freqRefMHz)/freqRefMHz*100;
    const dof=2*l+1;
    const nodalLines=l;

    // 频率—角阶曲线：固定 n=0 的基阶 0S_ℓ 与瑞利分支
    const pts=[],ptsRef=[];
    for(let li=5; li<=30; li++){
      const ki=Math.sqrt(li*(li+1))/R;
      pts.push([li, c*ki/(2*Math.PI)*1000]);
      ptsRef.push([li, beta*ki/(2*Math.PI)*1000]);
    }

    return {
      metrics:[
        [L("模型频率","Model frequency"),freqMHz.toFixed(2),"mHz"],
        [L("简并度 2ℓ+1","Degeneracy 2ℓ+1"),String(dof),""],
        [L("剪切速度参考","Shear reference"),freqRefMHz.toFixed(2),"mHz"]
      ],
      insight:L(`ℓ=${l}，|m|=ℓ 时有 ${nodalLines} 个经向节圆。恒定相速模型给出 ${freqMHz.toFixed(2)} mHz。相对 β 参考线低 ${relDiff.toFixed(1)}%，只反映设定的相速比，不能据此判断地球频率误差。`,`At ℓ = ${l}, the |m| = ℓ sketch has ${nodalLines} meridional nodal circles. The model gives ${freqMHz.toFixed(2)} mHz. The ${relDiff.toFixed(1)}% offset from the β reference follows from the assumed speed ratio and does not measure the error relative to Earth.`),
      chart:{
        x:L("角阶 ℓ","Degree ℓ"),y:L("模型频率 (mHz)","Model frequency (mHz)"),
        xlim:[5,30],
        series:[
          {name:L("恒定相速模型","Fixed-speed model"),points:pts,color:"#2563eb",dots:true},
          {name:L("β 参考","β reference"),points:ptsRef,color:"#db602a",dash:true}
        ],
        markers:[{x:l,y:freqMHz,label:L("模型","Model")}]
      },
      paint(g){
        // ---- 左：球面节线示意（极轴俯视 ℓ 个经向节圆）----
        const cx=140,cy=150,rad=104;
        g.circle(cx,cy,rad,"#edf4ff","#2563eb",2);
        g.line(cx-rad,cy,cx+rad,cy,"#c7d8ee",2,true);
        g.line(cx,cy-rad,cx,cy+rad,"#c7d8ee",2,true);
        // 经向节线：|m|=ℓ 时为 ℓ 条
        const N=l;
        for(let i=0;i<N;i++){
          const lon=(Math.PI*i)/N;
          const dx=rad*Math.cos(lon), dy=rad*Math.sin(lon);
          g.line(cx-dx,cy-dy,cx+dx,cy+dy,"#8fb3e8",2,false);
        }
        // 扰动点：沿赤道方向做驻波呼吸，显示时间相位影响
        const nSec=8*l;
        for(let i=0;i<=nSec;i++){
          const lon=(2*Math.PI*i)/nSec;
          const amp=0.12*rad*Math.sin(l*lon)*Math.sin(phase);
          const r=rad+amp;
          const x=cx+r*Math.cos(lon), y=cy+r*Math.sin(lon);
          if(x>14&&x<560&&y>16&&y<302) g.circle(x,y,3,"#854bc7","#ffffff",2);
        }
        g.text(cx,cy+rad+22,L("|m|=ℓ 实部示意 ℓ="+l,"|m|=ℓ real-part sketch ℓ="+l),"#192f4b",16);

        // ---- 右：频率条与相位读数 ----
        const rx=430,ry=150,r2=74;
        g.circle(rx,ry,r2,"#f0f5f9","#008678",2);
        g.line(rx-r2,ry,rx+r2,ry,"#008678",2,false);
        g.line(rx,ry-r2,rx,ry+r2,"#008678",2,false);
        for(let j=1;j<=l;j++){
          const lon=(Math.PI*j)/l;
          const dx=r2*Math.cos(lon), dy=r2*Math.sin(lon);
          g.line(rx-dx,ry-dy,rx+dx,ry+dy,"#8fb3e8",2,false);
        }
        g.text(rx,ry-r2-24,L("节线 ℓ="+l,"nodal lines ℓ="+l),"#008678",16);

        // ---- 底部：频率条与相位读数 ----
        const bx=300,bw=250,by=254,bh=18;
        g.rect(bx,by,bw,bh,"#f0f5f9","#2563eb",2);
        g.rect(bx,by,bw*Math.min(1,freqMHz/3),bh,"#db602a","none",2);
        g.text(bx+bw/2,by-18,L("模型 ","Model ")+freqMHz.toFixed(2)+" mHz","#192f4b",16);
        g.text(bx+bw/2,by+bh+18,L("相位 "+(t*ts).toFixed(2)+" 周","phase "+(t*ts).toFixed(2)+" cyc"),"#243754",16);
      }
    };
  },
  quiz:{
    q:L("在球对称模型里，角阶 ℓ=8 的振型有多少个简并的方位阶 m，频率为何随 ℓ 升高？","In a spherically symmetric model, how many degenerate azimuthal orders m does a degree ℓ=8 mode have, and why does frequency rise with ℓ?"),
    options:[
      L("16 个，因节线增多使波长变短","16, shorter wavelength from more nodal lines"),
      L("17 个，因 2ℓ+1 且本征波数随 ℓ 增大","17, since 2ℓ+1 and eigenwavenumber grows with ℓ"),
      L("9 个，因 ℓ 个方位","9, from ℓ azimuths"),
      L("1 个，因球对称消除了简并","1, spherical symmetry removes degeneracy")
    ],
    correct:1,
    why:L("球对称下一角阶对应 2ℓ+1 个方位阶，ℓ=8 得 17 个简并；ℓ 增大使面波本征波数 k=√(ℓ(ℓ+1))/R 增大、波长变短，频率 f=c·k/(2π) 随之升高。基阶球型模用瑞利相速近似。","Spherical symmetry gives 2ℓ+1 azimuthal orders, so ℓ=8 yields 17 degenerate; larger ℓ raises the surface-wave wavenumber k=√(ℓ(ℓ+1))/R, shortens wavelength and lifts f=c·k/(2π). The fundamental spheroidal approximation uses Rayleigh speed.")
  }
}));

;
register("8.7", L => ({
  question:L("如何用频散数据反演单层勒夫波参数？","How can we estimate layer properties from Love-wave dispersion?"),
  intro:L("把台站测得的勒夫波相位速度按周期排成一张表，就像给地层做体检。调层厚与两层横波速度，使模型曲线贴住带轻微扰动的观测点，读残差判断收敛。","List Love-wave phase speeds by period from stations, like a checkup of the crust. Tune layer thickness and the two shear speeds until the model curve hugs the slightly noisy observations, then read the residual to judge convergence."),
  formula:L("tan(2πhQ/T) = μ₂S/(μ₁Q)，Q=√(β₁⁻²−c⁻²)，S=√(c⁻²−β₂⁻²)","tan(2πhQ/T) = μ₂S/(μ₁Q), Q=√(β₁⁻²−c⁻²), S=√(c⁻²−β₂⁻²)"),
  derivation:L("设上层层厚 h（km）、横波速度 β₁、密度 ρ₁，下半空间 β₂、密度 ρ₂，刚度 μᵢ=ρᵢβᵢ²。给定周期 T（s），相位速度 c 介于 β₁ 与 β₂ 之间，令 Q=√(β₁⁻²−c⁻²)、S=√(c⁻²−β₂⁻²)，由边界连续条件得 tan(2πhQ/T)=μ₂S/(μ₁Q)。对任意 T>0，基阶在 β₁ 附近随 T 增大缓慢上升，无有限截止；T 很大时 c→β₂。反演即调 h、β₁、β₂，使预测 c 与观测点 RMS 残差最小。","Let the layer have thickness h (km), shear speed β₁, density ρ₁, over a halfspace with β₂, ρ₂ and rigidities μᵢ=ρᵢβᵢ². For period T (s), phase speed c lies between β₁ and β₂; with Q=√(β₁⁻²−c⁻²) and S=√(c⁻²−β₂⁻²), boundary continuity gives tan(2πhQ/T)=μ₂S/(μ₁Q). For any T>0 the fundamental starts near β₁ and rises slowly with no finite cutoff; as T grows, c→β₂. Inversion adjusts h, β₁, β₂ to minimize RMS residual between predicted c and observations."),
  limits:L("假定各向同性、水平单层覆盖半空间、无衰减，只取基阶勒夫波，忽略高阶振型。c→β₂ 时 S→0 方程退化；扫描须跳过 tan 极点邻域并固定取最低支，避免误判分支。反演存在 h 与 β₂−β₁ 的近似折衷，单靠相位速度不能唯一定参。","Assumes isotropy, one horizontal layer over a halfspace, no attenuation, fundamental Love mode only, no higher modes. As c→β₂, S→0 and the equation degenerates; scanning must skip tan-pole neighbourhoods and hold the lowest branch to avoid misassignment. Inversion trades h against β₂−β₁, so phase speed alone cannot fix parameters uniquely."),
  steps:[
    L("把 h 设 40 km、β₁ 设 3.5 km/s、β₂ 设 4.5 km/s，读取残差 RMS 是否低于 0.06 km/s，并比较 T=50 s 处模型与观测速度。","Set h = 40 km, β₁ = 3.5 km/s, β₂ = 4.5 km/s; read whether residual RMS is below 0.06 km/s and compare model and observed speeds at T=50 s."),
    L("保持 β₁、β₂ 不变，把 h 从 20 km 调到 50 km，观察曲线转折对应的周期沿横轴移动方向（h 越大转折越靠右，近 β₁ 平台越宽）。","Keep β₁, β₂ fixed and sweep h from 20 to 50 km; watch the bend period shift right as h increases, widening the near-β₁ plateau."),
    L("固定 h = 40 km，把 β₂ 从 4.2 增到 4.8 km/s，比较长周期残差，验证长周期端主要受 β₂ 控制而短周期几乎不变。","Fix h = 40 km and raise β₂ from 4.2 to 4.8 km/s; compare long-period residuals to confirm the long-period end is controlled mainly by β₂ while short periods stay nearly unchanged.")
  ],
  notes:[],
  controls:[
    {id:"h",label:L("层厚 h","Thickness h"),unit:"km",min:10,max:50,step:2,value:40},
    {id:"b1",label:L("上层速度 β₁","Upper β₁"),unit:"km/s",min:3.0,max:3.9,step:0.05,value:3.5},
    {id:"b2",label:L("下层速度 β₂","Lower β₂"),unit:"km/s",min:4.2,max:4.8,step:0.05,value:4.5}
  ],
  presets:[
    {label:L("参考 40/3.5/4.5","Reference 40/3.5/4.5"),values:{h:40,b1:3.5,b2:4.5}},
    {label:L("薄层 20/3.2/4.7","Thin 20/3.2/4.7"),values:{h:20,b1:3.2,b2:4.7}},
    {label:L("厚层 48/3.8/4.3","Thick 48/3.8/4.3"),values:{h:48,b1:3.8,b2:4.3}}
  ],
  scene:L("单层勒夫波分支追踪与分层示意","Single-layer Love branch and layer sketch"),
  plot:L("周期—相位速度拟合","Period–phase speed fit"),
  animate:false,
  compute({h, b1, b2}, t) {
    const TMIN = 1, TMAX = 100;
    const RHO1 = 2.7, RHO2 = 3.3;

    function solveC(T, hh, bb1, bb2) {
      const MU1 = RHO1 * bb1 * bb1;
      const MU2 = RHO2 * bb2 * bb2;
      const lo = bb1 + 1e-9, hi = bb2 - 1e-9;
      const b1inv2 = 1 / (bb1 * bb1);
      const b2inv2 = 1 / (bb2 * bb2);
      function F(c) {
        const cinv2 = 1 / (c * c);
        const Q = Math.sqrt(Math.max(b1inv2 - cinv2, 1e-14));
        const S = Math.sqrt(Math.max(cinv2 - b2inv2, 1e-14));
        return 2 * Math.PI * hh * Q / T - Math.atan2(MU2 * S, MU1 * Q);
      }
      const N = 600;
      let prevC = lo, prevF = F(lo), root = hi;
      for (let j = 1; j <= N; j++) {
        const x = lo + (hi - lo) * j / N;
        const curF = F(x);
        const bad = !isFinite(prevF) || !isFinite(curF);
        if (bad) { prevC = x; prevF = curF; continue; }
        if (prevF === 0) { root = prevC; break; }
        if (prevF * curF < 0) {
          let u = prevC, v = x, fu = prevF;
          for (let s = 0; s < 60; s++) {
            const m = 0.5 * (u + v), fm = F(m);
            if (!isFinite(fm)) { v = m; continue; }
            if (fu * fm <= 0) { v = m; } else { u = m; fu = fm; }
          }
          root = 0.5 * (u + v);
          break;
        }
        prevC = x; prevF = curF;
      }
      if (root >= hi - 1e-6) return hi;
      return Math.min(Math.max(root, lo), hi);
    }

    const obsT = [8, 14, 20, 28, 38, 50, 62, 76, 90];
    const offs = [0.02, -0.03, 0.01, -0.02, 0.03, -0.01, 0.02, -0.02, 0.01];
    const HT = 40, B1T = 3.5, B2T = 4.5;
    const obs = obsT.map((T, i) => ({ T: T, c: solveC(T, HT, B1T, B2T) + offs[i] }));

    const pred = obsT.map(T => solveC(T, h, b1, b2));
    let sse = 0;
    for (let i = 0; i < obsT.length; i++) {
      const d = obs[i].c - pred[i];
      sse += d * d;
    }
    const rms = Math.sqrt(sse / obsT.length);

    const modelSeries = [];
    for (let i = 0; i <= 100; i++) {
      const T = TMIN + (TMAX - TMIN) * i / 100;
      modelSeries.push([+T.toFixed(2), +solveC(T, h, b1, b2).toFixed(3)]);
    }
    const obsPoints = obs.map(o => [+o.T.toFixed(1), +o.c.toFixed(3)]);

    const longC = pred[pred.length - 1];
    const turnT = 2 * Math.PI * h * Math.sqrt(1/(b1*b1) - 1/(((b1+b2)/2)*((b1+b2)/2))) / Math.atan2(RHO2*b2*b2*Math.sqrt(Math.max(1/(((b1+b2)/2)*((b1+b2)/2)) - 1/(b2*b2), 1e-14)), RHO1*b1*b1*Math.sqrt(Math.max(1/(b1*b1) - 1/(((b1+b2)/2)*((b1+b2)/2)), 1e-14)));
    const turnTdisp = Math.min(Math.max(turnT, 1), 100);
    const peakIndex=pred.reduce((i,v,j)=>Math.abs(v-obs[j].c)>Math.abs(pred[i]-obs[i].c)?j:i,0);
    const hint=peakIndex<3?"β₁":peakIndex>5?"β₂":"h";
    const insight = rms < 0.06
      ? L("残差 RMS "+rms.toFixed(3)+" km/s 低于 0.06，模型与观测自洽；长周期端已接近 β₂，T=90 s 处速度 "+longC.toFixed(2)+" km/s。","RMS residual "+rms.toFixed(3)+" km/s is below 0.06, so the model matches the data; the long-period end approaches β₂ with speed "+longC.toFixed(2)+" km/s at T=90 s.")
      : L(`残差 RMS 为 ${rms.toFixed(3)} km/s。最大绝对残差在 T=${obsT[peakIndex]} s，预测减观测为 ${(pred[peakIndex]-obs[peakIndex].c).toFixed(3)} km/s。先试调 ${hint}，再比较其他周期。不同参数可能相互补偿。`,`RMS is ${rms.toFixed(3)} km/s. The largest absolute misfit is at T=${obsT[peakIndex]} s, with prediction minus observation ${(pred[peakIndex]-obs[peakIndex].c).toFixed(3)} km/s. Try ${hint} first and compare the other periods. Parameters can trade off.`);

    return {
      metrics: [
        [L("残差 RMS","Residual RMS"), rms.toFixed(3), "km/s"],
        [L("长周期速度","Long-T speed"), longC.toFixed(2), "km/s"],
        [L("转折周期","Bend period"), turnTdisp.toFixed(1), "s"]
      ],
      insight: insight,
      chart: {
        x: L("周期 T (s)","Period T (s)"),
        y: L("相位速度 c (km/s)","Phase speed c (km/s)"),
        xlim: [0, 100],
        ylim: [3.0, 4.9],
        series: [
          { name: L("模型曲线","Model"), points: modelSeries, color: "#2563eb" },
          { name: L("观测点","Observed"), points: obsPoints, color: "#db602a", dots: true }
        ]
      },
      paint(g) {
        const x0 = 62, x1 = 560, yTop = 58, yBot = 272;
        const TminS = 0, TmaxS = 100;
        const cmin = 3.0, cmax = 4.9;
        const px = T => x0 + (x1 - x0) * (T - TminS) / (TmaxS - TminS);
        const py = c => yBot - (yBot - yTop) * (c - cmin) / (cmax - cmin);

        g.rect(12, 14, 576, 292, "#f0f5f9");
        g.line(x0, yTop, x0, yBot, "#192f4b", 2);
        g.line(x0, yBot, x1, yBot, "#192f4b", 2);

        g.text(x0 - 8, py(b2), "β₂", "#db602a", 16, "right");
        g.text(x0 - 8, py(b1), "β₁", "#2563eb", 16, "right");
        g.line(x0, py(b2), x1, py(b2), "#db602a", 2, true);
        g.line(x0, py(b1), x1, py(b1), "#2563eb", 2, true);

        const pts = [];
        for (let i = 0; i <= 100; i++) {
          const T = TminS + (TmaxS - TminS) * i / 100;
          pts.push([px(T), py(solveC(T, h, b1, b2))]);
        }
        g.path(pts, "#2563eb", 2.5);

        for (let i = 0; i < obsT.length; i++) {
          const T = obsT[i];
          const c0 = solveC(T, 40, 3.5, 4.5);
          const co = c0 + offs[i];
          g.circle(px(T), py(co), 4, "#db602a", "#db602a", 1);
        }

        const lx = 424, ly = 210, lw = 140, lh = 36;
        g.rect(lx, ly, lw, lh, "#edf4ff", "#2563eb", 2);
        g.rect(lx, ly + lh, lw, lh, "#f0f5f9", "#db602a", 2);
        g.text(lx + lw / 2, ly + lh / 2, "h=" + h + " km", "#192f4b", 16, "center");
        g.text(lx + lw / 2, ly + lh + lh / 2, "β₂=" + b2.toFixed(2), "#db602a", 16, "center");
        g.text(x0 + 6, yTop + 14, L("短周期: c → β₁","Short period: c → β₁"), "#2563eb", 16, "left");
        g.text(x0 + 6, yTop + 34, L("长周期: c → β₂","Long period: c → β₂"), "#db602a", 16, "left");
      }
    };
  },
  quiz: {
    q: L("对同一单层勒夫模型，固定 c 使方程成立，层厚 h 从 30 km 增到 60 km，对应周期 T 如何变化？","For a fixed c solving the same Love equation, if thickness h rises from 30 to 60 km, what happens to the corresponding period T?"),
    options: [
      L("T 也增为两倍","T doubles as well"),
      L("T 减为一半","T halves"),
      L("T 基本不变","T stays nearly the same")
    ],
    correct: 0,
    why: L("方程只含 h/T，固定 c 与两层速度时 2πhQ/T 不变，故 T 与 h 成正比；h 从 30 增到 60 km 为 2 倍，对应周期 T 也增为 2 倍。","The equation contains only h/T; with c and both speeds fixed, 2πhQ/T is invariant, so T∝h. Doubling h from 30 to 60 km doubles the corresponding period T.")
  }
}));

