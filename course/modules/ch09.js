register("9.1", L => ({
  question: L("远场位移如何由矩率与格林函数决定？", "How do moment rate and Green’s functions determine far-field displacement?"),
  intro: L("地震突然错动岩层，远处台站收到介质过滤后的位移。本节用远场双力偶近似，把矩率 Ṁ(t)、震源距 r 和台站方位联系起来，观察波到达时间、极性与振幅如何由震源和路径共同决定。", "When a fault slips, a distant station records ground motion shaped by the source and the path. Vary the moment rate, distance and azimuth in this far-field double-couple model. Which changes affect arrival time, polarity or amplitude?"),
  formula: L("u(t) = R(θ)/(4πρβ³r) · Ṁ(t−r/β)", "u(t) = R(θ)/(4πρβ³r) · Ṁ(t−r/β)"),
  derivation: L("单力格林函数是脉冲响应；矩张量 M 与其源坐标空间导数缩并后再与震源时间函数褶积给出位移，远场时该响应正比于矩率 Ṁ(t−r/β)。这里用 R(θ)=cos2θ 描述垂直走滑断层的 SH 远场辐射花样，θ 为水平出射方位角（以断层走向为 0°），本实验取密度 ρ=3300 kg/m³，β 为剪切波速，r 为震源距，t₀=r/β 为走时。台站记录为因果矩率脉冲经几何扩散与辐射花样加权后的延迟波形，节面在 θ=45°、135° 处，极性在两侧相反。", "The single-force Green’s function is an impulse response; contracting the moment tensor M with source-coordinate spatial derivatives and convolving with the source time function gives displacement, which in the far field is proportional to moment rate Ṁ(t−r/β). Here R(θ)=cos2θ describes the SH far-field radiation pattern for a vertical strike-slip fault, with θ the horizontal take-off azimuth (fault strike is 0°), this exercise uses density ρ=3300 kg/m³, β shear speed, r source distance, and t₀=r/β travel time. The station records a delayed causal moment-rate pulse shaped by geometric spreading and the radiation pattern; nodal planes lie at θ=45° and 135°, and polarity reverses across them."),
  limits: L("仅适用于远场、各向同性均匀介质、垂直走滑双力偶源的水平出射 SH 波。忽略近场项、自由表面放大、衰减和复杂破裂细节。r 远大于波长和震源尺度时才有效，节面附近必须按数值舍入处理。", "Valid only in the far field, for horizontally propagating SH waves from a vertical strike-slip double-couple source in a homogeneous isotropic medium. Ignores near-field terms, free-surface amplification, attenuation and rupture complexity. Requires r much larger than wavelength and source size; near nodal planes numerical rounding must be handled."),
  steps: [
    L("设峰值矩率 10¹⁸ N·m/s（滑块 100）、r=100 km、β=3.5 km/s、方位 22.5°，读出位移峰值约多少 μm，并确认到达时 t₀≈28.6 s。", "Set peak moment rate 10¹⁸ N·m/s (slider 100), r=100 km, β=3.5 km/s, azimuth 22.5°; read peak displacement in μm and confirm arrival t₀≈28.6 s."),
    L("方位从 22.5° 改为 112.5°（两者相差 90°），|R| 仍约为 0.707 但极性翻转；r 加倍到 200 km 峰值约减半；β 降到 3.0 km/s 时走时按比例增大。", "Change azimuth from 22.5° to 112.5° (a 90° shift): |R| stays about 0.707 but polarity flips; doubling r to 200 km halves the peak; lowering β to 3.0 km/s increases arrival proportionally.")
  ],
  notes: [],
  controls: [
    {id:"Mdot", label:L("峰值矩率", "Peak moment rate"), unit:"×10¹⁶ N·m/s", min:1, max:10000, step:1, value:100},
    {id:"r", label:L("震源距", "Distance"), unit:"km", min:50, max:500, step:5, value:100},
    {id:"az", label:L("台站方位", "Azimuth"), unit:"°", min:0, max:360, step:2.5, value:22.5},
    {id:"beta", label:L("剪切波速", "Shear speed"), unit:"km/s", min:2, max:5, step:0.1, value:3.5}
  ],
  presets: [
    {label:L("基准震源", "Baseline event"), values:{Mdot:100, r:100, az:22.5, beta:3.5}},
    {label:L("远距反转", "Reversed polarity"), values:{Mdot:100, r:200, az:112.5, beta:3.5}},
    {label:L("节面置零", "Nodal direction"), values:{Mdot:100, r:100, az:45, beta:3.5}},
    {label:L("软介质慢行", "Slow medium"), values:{Mdot:500, r:150, az:22.5, beta:3.0}}
  ],
  scene: L("双力偶辐射花样与远场波前", "Double-couple radiation pattern and far-field wavefront"),
  plot: L("远场位移子波与辐射花样", "Far-field displacement wavelet and radiation pattern"),
  animate: true,
  compute({Mdot, r, az, beta}, t) {
    const rho = 3300;
    const Md = Mdot * 1e16;
    const rr = r * 1000;
    const b = beta * 1000;
    const azr = az * Math.PI / 180;
    const Rraw = Math.cos(2 * azr);
    const R = Math.abs(Rraw) < 1e-12 ? 0 : Rraw;
    const t0 = rr / b;
    const tauS = 2.0;
    const N = 160;
    const pts = [];
    const tStart = Math.max(0, t0 - 1.2 * tauS);
    const tEnd = t0 + 3.2 * tauS;
    for (let i = 0; i <= N; i++) {
      const tt = tStart + (i / N) * (tEnd - tStart);
      const delay = tt - t0;
      let wavelet = 0;
      if (delay >= 0 && delay <= 2 * tauS) {
        wavelet = Math.pow(Math.sin(Math.PI * delay / (2 * tauS)), 2);
      }
      const val = (Md / (4 * Math.PI * rho * b * b * b * rr)) * R * wavelet;
      pts.push([tt, val * 1e6]);
    }
    const peakMic = (Math.abs(R) * Md / (4 * Math.PI * rho * b * b * b * rr)) * 1e6;
    const sign = R > 0 ? L("正", "+") : (R < 0 ? L("负", "−") : L("零", "0"));
    const radPts = [];
    for (let i = 0; i <= 120; i++) {
      const a = (i / 120) * 2 * Math.PI;
      radPts.push([a * 180 / Math.PI, Math.cos(2 * a)]);
    }
    const markerY = Math.sign(R) * peakMic;
    return {
      metrics: [
        [L("位移峰值", "Peak displacement"), peakMic.toFixed(2), L("μm", "μm")],
        [L("到达时 t₀", "Arrival t₀"), t0.toFixed(2), "s"],
        [L("辐射因子 R", "Radiation R"), R.toFixed(3), ""]
      ],
      insight: L("方位 " + az + "° 时 R=cos2θ=" + R.toFixed(3) + "（" + sign + "），位移峰值 " + peakMic.toFixed(2) + " μm，走时 " + t0.toFixed(2) + " s；矩率×10 峰值×10，r 加倍峰值减半而走时加倍，节面（45°、135°）处 R=0。", "At azimuth " + az + "°, R=cos2θ=" + R.toFixed(3) + " (" + sign + "), peak displacement " + peakMic.toFixed(2) + " μm, travel time " + t0.toFixed(2) + " s; 10× moment rate gives 10× peak, doubling r halves amplitude and doubles travel time, and at nodal planes (45°, 135°) R=0."),
      chart: {
        x: L("时间 (s)", "Time (s)"),
        y: L("位移 (μm)", "Displacement (μm)"),
        series: [{name: L("远场位移", "Far-field u"), points: pts, dots: false}],
        markers: [{x: t0 + tauS, y: markerY, label: L("峰值", "Peak")}]
      },
      paint(g) {
        const cx = 165, cy = 160, rad0 = 108;
        g.rect(12, 14, 576, 292, "#f0f5f9", "#c7d6e8", 1);
        g.circle(cx, cy, rad0, "#edf4ff", "#2563eb", 2);
        for (let k = 0; k < 4; k++) {
          const path = [];
          for (let i = 0; i <= 60; i++) {
            const a = (k / 2 - 0.25 + i / 120) * Math.PI;
            const radius = rad0 * 0.92 * Math.abs(Math.cos(2 * a));
            path.push([cx + radius * Math.cos(a), cy - radius * Math.sin(a)]);
          }
          g.path(path, k % 2 ? "#854bc7" : "#2563eb", 2, k % 2 ? "#eadffc" : "#c9defe");
        }
        const a = azr;
        const fx = cx + rad0 * 0.92 * Math.cos(a);
        const fy = cy - rad0 * 0.92 * Math.sin(a);
        g.line(cx, cy, fx, fy, "#db602a", 2, true);
        g.circle(fx, fy, 7, "#db602a", "none", 2);
        const labX = Math.min(430, Math.max(70, fx + (Math.cos(a) >= 0 ? 16 : -16)));
        const labY = Math.min(292, Math.max(32, fy - 14));
        g.text(labX, labY, L("台站", "Station"), "#db602a", 16, Math.cos(a) >= 0 ? "left" : "right");
        const frac = ((t % 1) + 1) % 1;
        const ring = rad0 * (0.28 + 0.62 * frac);
        g.circle(cx, cy, ring, "none", "#008678", 2);
        g.arrow(cx - rad0 * 0.18, cy, cx + rad0 * 0.18, cy, "#008678", 2);
        g.arrow(cx, cy - rad0 * 0.18, cx, cy + rad0 * 0.18, "#008678", 2);
        g.text(cx, 288, L("双力偶", "Double couple"), "#192f4b", 16, "center");
        g.text(24, 30, L("方位 " + az + "°", "Az " + az + "°"), "#192f4b", 16, "left");
        g.text(576, 30, L("t₀=" + t0.toFixed(1) + " s", "t₀=" + t0.toFixed(1) + " s"), "#192f4b", 16, "right");
        const bx = 330, by = 70, bw = 236, bh = 190;
        g.rect(bx, by, bw, bh, "#ffffff", "#c7d6e8", 1);
        g.text(bx + bw / 2, by + 18, L("辐射花样 R=cos2θ", "Pattern R=cos2θ"), "#192f4b", 16, "center");
        const mapX = v => bx + 24 + (v / 360) * (bw - 48);
        const mapY = v => by + bh / 2 - v * (bh / 2 - 34);
        g.line(mapX(0), mapY(0), mapX(360), mapY(0), "#c7d6e8", 2, false);
        for (let i = 1; i < radPts.length; i++) {
          g.line(mapX(radPts[i-1][0]), mapY(radPts[i-1][1]), mapX(radPts[i][0]), mapY(radPts[i][1]), "#2563eb", 2, false);
        }
        const mx = mapX(az), my = mapY(R);
        g.circle(mx, my, 6, "#db602a", "none", 2);
        g.text(mapX(0), by + bh - 14, "0°", "#192f4b", 16, "left");
        g.text(mapX(360), by + bh - 14, "360°", "#192f4b", 16, "right");
      }
    };
  },
  quiz: {
    q: L("S 波走时为 28.6 s，矩率为总宽 2τs=4 s 的 sin² 脉冲。波到后 2 s 测得位移峰值 5.62 mm。给定 R=1、ρ=3300 kg/m³、β=3.5 km/s、r=100 km，峰值矩率最接近多少？", "The S-wave travel time is 28.6 s. A sin² moment-rate pulse of total width 2τs=4 s produces a peak displacement of 5.62 mm two seconds after arrival. Given R=1, ρ=3300 kg/m³, β=3.5 km/s and r=100 km, what is the peak moment rate?"),
    options: [L("约 10¹⁸ N·m/s", "About 10¹⁸ N·m/s"), L("约 10¹⁷ N·m/s", "About 10¹⁷ N·m/s"), L("约 10¹⁹ N·m/s", "About 10¹⁹ N·m/s")],
    correct: 0,
    why: L("由 u=R·Ṁ₀/(4πρβ³r) 反解得 Ṁ₀=u·4πρβ³r/R=5.62×10⁻³×4π×3300×(3.5×10³)³×1.0×10⁵≈1.0×10¹⁸ N·m/s，与 10¹⁸ 相符。", "From u=R·Ṁ₀/(4πρβ³r), Ṁ₀=u·4πρβ³r/R=5.62×10⁻³×4π×3300×(3.5×10³)³×1.0×10⁵≈1.0×10¹⁸ N·m/s.")
  }
}));

;
register("9.2", L => ({
  question:L("断层角度如何决定矩张量与震源类型？","How do fault angles change a double-couple moment tensor?"),
  intro:L("把地震看作地下岩块沿断层面的突然错动：走向、倾角与滑动角决定错动方向，滑移量与破裂面积决定错动大小。本节用震源机制“沙滩球”和矩张量本征分解，读出纯双力偶（走滑、正断、逆断）与非双力偶（CLVD、ISO）的比例。","Strike, dip and rake determine the orientation of a shear dislocation. Slip, rigidity and rupture area set its seismic moment. Compare the tensor components, focal mechanism and eigenvalues as you change the fault orientation. A pure shear source remains a double couple."),
  formula:L("M = M₀(s⊗n + n⊗s)，M₀ = μ A D；ε = |λ₂|/max|λ|","M = M₀(s⊗n + n⊗s), M₀ = μ A D; ε = |λ₂|/max|λ|"),
  derivation:L("取断层面单位法向 n（指向上盘一侧为正）与单位滑动矢量 s，二者正交（s·n=0），则剪切位错点源的对称矩张量是 M = M₀(s⊗n + n⊗s)，其中 M₀=μAD，μ 为剪切模量（取 30 GPa），D 为平均滑移（m），A 为破裂面积（固定 100 km²）。对 M 做解析对角化：本征值为 (-1, 0, 1)×M₀，本征矢量 eP=(n-s)/√2（P 轴，压缩轴）、eT=(n+s)/√2（T 轴，张性轴）、eN=n×s（零轴），迹恒为零（剪切位错无体积变化）。偏离双力偶的程度用 ε=|λ₂|/max|λ| 度量，纯剪切位错恒有 ε=0。实验扫描走向 φ、倾角 δ、滑动角 λ 与滑移 D，实时显示沙滩球与 P/T 轴，验证 ε 与 A、D、μ 无关（尺度不变），且纯剪切无论角度如何都保持 DC=100%。","Take unit fault normal n (pointing toward the hanging wall) and unit slip s, orthogonal (s·n=0). The symmetric moment tensor of a shear dislocation point source is M = M₀(s⊗n + n⊗s), with M₀=μAD, μ the shear modulus (30 GPa), D mean slip (m) and A rupture area (fixed at 100 km²). Diagonalize M analytically: eigenvalues (-1, 0, 1)×M₀, eigenvectors eP=(n-s)/√2 (compression axis), eT=(n+s)/√2 (tension axis), eN=n×s (null axis); the trace vanishes (no volume change for shear slip). The deviation from double-couple is ε=|λ₂|/max|λ|, identically zero for pure shear dislocation. Sliders sweep strike φ, dip δ, rake λ and slip D, showing the beach ball and P/T axes, verifying ε is independent of A, D and μ (scale invariance) and that pure shear stays DC=100% for all angles."),
  limits:L("点源近似要求破裂尺度远小于观测波长与震源距；忽略有限破裂、断层弯曲与非均匀滑移，故实际反演可能偏离纯双力偶。稀疏或含噪台阵下 ISO 与 CLVD 常互换抵消，分量百分比含反演不确定性；此处仅做几何与分解演示，不引入仪器响应与噪声。ε 在坐标旋转下不变，但分量百分比依赖所采用的分解约定。","The point-source approximation needs rupture size much smaller than wavelength and source distance; finite rupture, fault curvature and heterogeneous slip are neglected, so real inversions may depart from a pure double-couple. Sparse or noisy networks let ISO and CLVD trade off, and fractions carry inversion uncertainty; this is a geometry-and-decomposition demo without instrument response or noise. ε is rotation-invariant, but the percentage split depends on the adopted decomposition convention."),
  steps:[
    L("保持 δ=90°、λ=0°，把走向 φ 从 0° 拖到 90°：沙滩球与 P/T 轴整体旋转，而 DC 仍为 100%、CLVD 与 ISO 均为 0%。","Hold δ=90°, λ=0° and drag strike φ from 0° to 90°: the beach ball and P/T axes rotate as a whole, while DC stays 100% and CLVD and ISO stay 0%."),
    L("固定 φ=30°、δ=45°，把滑动角 λ 从 -180° 扫到 180°：λ=0° 为走滑、λ=+90° 为逆断(T 轴近竖直)、λ=-90° 为正断(P 轴近竖直)、λ=±180° 为同走向另一滑动方向；全程 DC 均为 100%。","Fix φ=30°, δ=45° and sweep rake λ from -180° to 180°: λ=0° strike-slip, λ=+90° thrust (near-vertical T), λ=-90° normal (near-vertical P), λ=±180° reversed slip along strike; DC remains 100% throughout."),
    L("把滑移 D 由 1 m 调至 10 m：M₀ 按 μAD 线性放大 10 倍，但 DC/CLVD/ISO 百分比与 ε 不变，验证分解的尺度不变性。","Raise slip D from 1 m to 10 m: M₀ scales linearly by μAD (×10) while DC/CLVD/ISO percentages and ε stay unchanged, confirming scale invariance of the decomposition.")
  ],
  notes:[
    L("非双力偶震源分解把矩张量分为无迹的剪切部分与体积部分：剪切位错恒有零迹、λ₂=0，ε 理想为零；若反演出现显著 CLVD 且 ISO=0，可能源于复杂破裂或反演误差，单一张裂通常还伴随体积变化；若 ISO 显著（爆炸或岩浆运移），需额外怀疑非构造源。以 NEIC 拉张/压缩轴判据为例，逆断时 T 轴近竖直、正断时 P 轴近竖直，可用本节滑块逐一核对。","Non-double-couple decomposition splits the moment tensor into a traceless shear part and a volumetric part: shear dislocation always has zero trace and λ₂=0, so ε ideally vanishes; significant CLVD with zero ISO can reflect complex rupture or inversion errors. A single opening crack usually has a volumetric component; significant ISO (explosion or magma motion) suggests a non-tectonic source. Using NEIC P/T-axis criteria, a thrust has a near-vertical T axis and a normal fault a near-vertical P axis, checkable with the sliders here.")
  ],
  controls:[
    {id:"phi", label:L("走向","Strike"), unit:"°", min:0, max:360, step:5, value:30},
    {id:"dip", label:L("倾角","Dip"), unit:"°", min:0, max:90, step:5, value:45},
    {id:"rake", label:L("滑动角","Rake"), unit:"°", min:-180, max:180, step:5, value:0},
    {id:"D", label:L("平均滑移","Slip"), unit:"m", min:0.1, max:10, step:0.1, value:1.0}
  ],
  presets:[
    {label:L("纯走滑","Pure strike-slip"), values:{phi:30, dip:90, rake:0, D:1.0}},
    {label:L("纯逆断","Pure thrust"), values:{phi:30, dip:45, rake:90, D:2.0}}
  ],
  scene:L("沙滩球与 P/T 轴示意","Beach ball and P/T axes"),
  plot:L("矩张量对角元随滑动角变化","Diagonal tensor entries versus rake"),
  animate:false,
  compute({phi, dip, rake, D}, t) {
    const mu = 30; // GPa
    const area = 100 * 1e6; // m² = 100 km²
    const M0 = mu * 1e9 * area * D; // N·m
    const toRad = Math.PI / 180;
    const p = phi * toRad;
    const d = dip * toRad;
    const r = rake * toRad;

    // ENU coordinates: x=east, y=north, z=up
    const u = [Math.sin(p), Math.cos(p), 0];      // strike direction (horizontal)
    const h = [Math.cos(p), -Math.sin(p), 0];     // horizontal perpendicular to strike
    const n = [
      Math.sin(d) * h[0],
      Math.sin(d) * h[1],
      Math.cos(d)
    ];                                           // fault normal, points toward hanging wall
    const cosd = Math.cos(d), sind = Math.sin(d);
    const s = [
      Math.cos(r) * u[0] + Math.sin(r) * (-cosd * h[0]),
      Math.cos(r) * u[1] + Math.sin(r) * (-cosd * h[1]),
      Math.sin(r) * sind
    ];                                           // slip vector, orthogonal to n

    // Numerical safeguard: enforce n·s = 0
    const dotns = n[0]*s[0] + n[1]*s[1] + n[2]*s[2];
    if (Math.abs(dotns) > 1e-10) {
      const nl2 = n[0]*n[0] + n[1]*n[1] + n[2]*n[2];
      for (let i = 0; i < 3; i++) s[i] -= dotns * n[i] / nl2;
    }
    const sl = Math.hypot(s[0], s[1], s[2]) || 1;
    for (let i = 0; i < 3; i++) s[i] /= sl;

    // Analytical eigenvectors of M = s⊗n + n⊗s (unit magnitude)
    const eT = [
      (n[0] + s[0]) / Math.SQRT2,
      (n[1] + s[1]) / Math.SQRT2,
      (n[2] + s[2]) / Math.SQRT2
    ];
    const eP = [
      (n[0] - s[0]) / Math.SQRT2,
      (n[1] - s[1]) / Math.SQRT2,
      (n[2] - s[2]) / Math.SQRT2
    ];
    const eN = [
      n[1]*s[2] - n[2]*s[1],
      n[2]*s[0] - n[0]*s[2],
      n[0]*s[1] - n[1]*s[0]
    ];
    const nl = Math.hypot(eT[0], eT[1], eT[2]) || 1;
    for (let i = 0; i < 3; i++) eT[i] /= nl;
    const pl = Math.hypot(eP[0], eP[1], eP[2]) || 1;
    for (let i = 0; i < 3; i++) eP[i] /= pl;
    const nn = Math.hypot(eN[0], eN[1], eN[2]) || 1;
    for (let i = 0; i < 3; i++) eN[i] /= nn;

    // Project M/M₀ onto its analytic unit eigenvectors.
    const dot = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0);
    const eigenvalues = [eP, eN, eT].map(v => 2 * dot(n, v) * dot(s, v));
    const mean = eigenvalues.reduce((a,b) => a+b,0)/3;
    const scale = Math.max(...eigenvalues.map(x => Math.abs(x - mean)));
    const epsShow = Math.abs(eigenvalues[1] - mean) / scale;
    const pctISO = 100 * Math.abs(mean) / (scale + Math.abs(mean));
    const pctCLVD = (100 - pctISO) * 2 * epsShow;
    const pctDC = 100 - pctISO - pctCLVD;
    const upDip = [-cosd*h[0], -cosd*h[1], sind];
    const components = ["EE","NN","UU"].map((name,i) => ({
      name: "M" + name, color: ["#2563eb", "#db602a", "#854bc7"][i],
      points: Array.from({length:181}, (_,k) => {
        const angle = 2*k - 180, a = angle * toRad;
        return [angle, 2*n[i]*(Math.cos(a)*u[i]+Math.sin(a)*upDip[i])*M0/1e18];
      })
    }));
    const mtval = (M0 / 1e18).toFixed(2);

    return {
      metrics: [
        [L("地震矩 M₀","Moment M₀"), mtval, "×10¹⁸ N·m"],
        [L("双力偶占比","DC %"), pctDC.toFixed(1), "%"],
        [L("ε","ε"), (epsShow*100).toFixed(2), "%"]
      ],
      insight:L(
        "DC=" + pctDC.toFixed(1) + "%、CLVD=" + pctCLVD.toFixed(1) + "%、ISO=" + pctISO.toFixed(1) + "%，纯剪切位错恒有 ε=0，M₀=" + mtval + "×10¹⁸ N·m（μA D）。",
        "DC=" + pctDC.toFixed(1) + "%, CLVD=" + pctCLVD.toFixed(1) + "%, ISO=" + pctISO.toFixed(1) + "%; pure shear always has ε=0, M₀=" + mtval + "×10¹⁸ N·m (μA D)."
      ),
      chart: {
        x:L("滑动角 λ (°)","Rake λ (°)"),
        y:"M (10¹⁸ N·m)",
        series:components,
        xlim:[-180,180],
        markers:[{x:rake,y:2*n[0]*s[0]*M0/1e18,label:"MEE"}]
      },
      paint(g) {
        const cx = 205, cy = 160, R = 108;
        g.rect(12, 14, 576, 292, "#f0f5f9", "#cbd5e1", 1);
        g.circle(cx, cy, R, "#edf4ff", "#2563eb", 2);
        // Inverse lower-hemisphere equal-area projection. Tint compressional quadrants.
        for (let j = -R+1; j < R; j += 2) {
          let begin = null;
          for (let i = -R; i <= R; i++) {
            const r2 = (i*i+j*j)/(R*R), k = Math.sqrt(2-r2)/R;
            const v = [i*k, -j*k, r2-1];
            const positive = r2 < 1 && dot(n,v)*dot(s,v) > 0;
            if (positive && begin === null) begin = i;
            if (!positive && begin !== null) {
              g.rect(cx+begin,cy+j-1,i-begin,2.35,"#ffd4b5");
              begin = null;
            }
          }
        }
        g.circle(cx, cy, 3, "#192f4b", "#192f4b", 1);

        const proj = (v) => {
          let x = v[0], y = v[1], z = v[2];
          const len = Math.hypot(x, y, z) || 1;
          x /= len; y /= len; z /= len;
          if (z > 0) { x = -x; y = -y; z = -z; }
          const rr = R * Math.sqrt(1 + z);
          const rad = Math.min(rr, R);
          const hxy = Math.hypot(x, y) || 1;
          return [cx + (x / hxy) * rad, cy - (y / hxy) * rad];
        };

        const drawPlane = (nv, color) => {
          let nn = [nv[0], nv[1], nv[2]];
          const nl = Math.hypot(nn[0], nn[1], nn[2]) || 1;
          nn = [nn[0]/nl, nn[1]/nl, nn[2]/nl];
          let ref = [0, 0, 1];
          if (Math.hypot(nn[0], nn[1]) < 1e-10) { g.circle(cx, cy, R, "none", color, 2); return; }
          const cross = (a,b) => [
            a[1]*b[2] - a[2]*b[1],
            a[2]*b[0] - a[0]*b[2],
            a[0]*b[1] - a[1]*b[0]
          ];
          let e1 = cross(nn, ref);
          let l1 = Math.hypot(e1[0], e1[1], e1[2]) || 1;
          e1 = [e1[0]/l1, e1[1]/l1, e1[2]/l1];
          const e2 = cross(nn, e1);
          const pts = [];
          const nSteps = 181;
          for (let k = 0; k <= nSteps; k++) {
            const ar = Math.PI * k / nSteps; // 0 to π, lower hemisphere only
            const v = [
              e1[0]*Math.cos(ar) + e2[0]*Math.sin(ar),
              e1[1]*Math.cos(ar) + e2[1]*Math.sin(ar),
              e1[2]*Math.cos(ar) + e2[2]*Math.sin(ar)
            ];
            pts.push(proj(v));
          }
          g.path(pts, color, 2, "none", false);
        };

        drawPlane(n, "#2563eb");
        drawPlane(s, "#854bc7");

        const pP = proj(eP);
        const pT = proj(eT);
        g.circle(pP[0], pP[1], 7, "#db602a", "#db602a", 2);
        g.circle(pT[0], pT[1], 7, "#008678", "#008678", 2);
        g.text(pP[0], pP[1] - 14, "P", "#db602a", 16, "center");
        g.text(pT[0], pT[1] - 14, "T", "#008678", 16, "center");

        g.text(cx, cy - R - 10, "N", "#192f4b", 16, "center");
        g.text(cx + R + 12, cy, "E", "#192f4b", 16, "center");

        const x0 = 348;
        g.text(x0, 40, L("走向 φ","Strike φ"), "#192f4b", 16, "left");
        g.text(x0 + 148, 40, phi.toFixed(0) + "°", "#192f4b", 16, "right");
        g.text(x0, 66, L("倾角 δ","Dip δ"), "#192f4b", 16, "left");
        g.text(x0 + 148, 66, dip.toFixed(0) + "°", "#192f4b", 16, "right");
        g.text(x0, 92, L("滑动 λ","Rake λ"), "#192f4b", 16, "left");
        g.text(x0 + 148, 92, rake.toFixed(0) + "°", "#192f4b", 16, "right");
        g.text(x0, 118, L("滑移 D","Slip D"), "#192f4b", 16, "left");
        g.text(x0 + 148, 118, D.toFixed(1) + " m", "#192f4b", 16, "right");

        const barX = x0;
        const barW = 140;
        const bars = [
          {lab:"DC", val:pctDC, col:"#2563eb"},
          {lab:"CLVD", val:pctCLVD, col:"#db602a"},
          {lab:"ISO", val:pctISO, col:"#854bc7"}
        ];
        bars.forEach((b, i) => {
          const y = 155 + i * 36;
          g.text(barX, y, b.lab, b.col, 16, "left");
          g.text(barX + barW + 30, y, b.val.toFixed(1) + "%", "#192f4b", 16, "right");
          g.rect(barX, y + 8, barW, 10, "#e2e8f0");
          g.rect(barX, y + 8, barW * Math.max(0, Math.min(100, b.val)) / 100, 10, b.col);
        });
        g.text(barX, 270, L("ε = ","ε = ") + (epsShow*100).toFixed(2) + "%", "#854bc7", 16, "left");

        g.line(x0, 290, x0 + 18, 290, "#2563eb", 2);
        g.text(x0 + 24, 290, L("断层面","Fault plane"), "#2563eb", 14, "left");
        g.line(x0 + 100, 290, x0 + 118, 290, "#854bc7", 2);
        g.text(x0 + 124, 290, L("辅助面","Auxiliary plane"), "#854bc7", 14, "left");
      }
    };
  },
  quiz:{
    q:L("设矩张量本征值为 (3.0, 0.0, -3.0)×10¹⁶ N·m，则 ε 与震源类型为？","Eigenvalues (3.0, 0.0, -3.0)×10¹⁶ N·m: ε and source type?"),
    options:[
      L("ε=0%，纯双力偶","ε=0%, pure double-couple"),
      L("ε=33%，主要为 CLVD","ε=33%, mostly CLVD"),
      L("ε=50%，体积型","ε=50%, volumetric")
    ],
    correct:0,
    why:L("中间本征值为零，ε=|λ₂|/max|λ|=0，且迹为零，属纯双力偶机制。","The middle eigenvalue is zero, so ε=|λ₂|/max|λ|=0 and the trace vanishes: pure double-couple.")
  }
}));

;
register("9.3", L => ({
  question:L("节面与P波极性如何在球上对应？","How do nodal planes divide the focal sphere into regions of opposite P polarity?"),
  intro:L("震源机制球把地下断层的滑动方向投影到下半球，用颜色区分P波初动的压缩与膨胀。拖动走向、倾角、滑动角三个滑块，观察两条节面弧线如何旋转，并对照远场辐射振幅随射线角的变化。","A beach ball projects a fault's slip direction onto the lower hemisphere, coloring P-wave first motions into compression and dilatation. Drag the strike, dip and rake sliders to see the two nodal arcs rotate, and compare them with the far-field amplitude versus ray angle."),
  formula:L("R_P(r̂) ∝ (s·r̂)(n·r̂)，n 为断层法向，s 为滑动矢量","R_P(r̂) ∝ (s·r̂)(n·r̂), n fault normal, s slip vector"),
  derivation:L("双力偶震源的远场P波振幅正比于 r̂ᵀM r̂，其中 r̂ 是射线方向单位矢量，M 是矩张量（单位 N·m）。取 M = M₀(s nᵀ + n sᵀ) 后可得 R_P ∝ (s·r̂)(n·r̂)，因此振幅在 s·r̂=0 或 n·r̂=0 上为零，这两组方向分别是两个节面。在 n–s 平面内把射线写作 r̂=cosθ·n+sinθ·s，则 R_P ∝ (1/2)sin2θ，归一化后 P 波辐射花样为 sin2θ；S 波零辐射方向与 P 波不同，不能混用。本实验用下半球等面积投影画出两条节面曲线，并沿 n–s 平面内的射线角 θ 画出归一化振幅，验证节面上振幅接近零且 n⊥s。蓝线以断层为参考，橙线固定向下 45°，自北顺时针扫描台站方位角。","The far-field P amplitude of a double couple scales as r̂ᵀM r̂, where r̂ is the ray unit vector and M the moment tensor (N·m). Setting M = M₀(s nᵀ + n sᵀ) gives R_P ∝ (s·r̂)(n·r̂), so amplitude vanishes where s·r̂=0 or n·r̂=0, the two nodal planes. Writing r̂=cosθ·n+sinθ·s in the n–s plane gives R_P ∝ (1/2)sin2θ, normalized to sin2θ; the S-wave zero directions differ from P and must not be mixed. This experiment draws the nodal curves in lower-hemisphere equal-area projection and plots normalized amplitude along the ray angle θ in the n–s plane, checking near-zero amplitude on the nodal planes and n⊥s. Blue uses the fault frame. Orange varies azimuth clockwise from north at 45° below horizontal."),
  limits:L("假定远场、点源、各向同性均匀介质且P波为主，忽略近场项与自由表面效应。坐标约定：ENU，Z 轴向上，走向自北顺时针量取；下半球投影取 z≤0（向下射线）。倾角接近 0° 或 90° 时投影弧线退化，判读精度下降。","Assumes far field, point source, isotropic homogeneous medium and P-wave dominance, neglecting near-field terms and free-surface effects. Coordinate convention: ENU with Z up, strike measured clockwise from north; lower-hemisphere projection takes z≤0 (downward rays). Near dip 0° or 90° the projected arcs degenerate and reading precision drops."),
  steps:[
    L("保持走向 30°、倾角 60°，把滑动角设为 0°，读取 s 与 n 的夹角，应等于 90°（误差小于 0.5°）。","Keep strike 30° and dip 60°, set rake 0°, read the angle between s and n: it should equal 90° within 0.5°."),
    L("把滑动角换成 90°，观察两条节面在球上始终正交、投影仍为两条弧（走向滑动型与倾滑型只是取向不同），并核对节面上归一化振幅小于 1e-3。","Switch rake to 90° and watch the two nodal planes stay orthogonal on the sphere and project as two arcs (strike-slip vs dip-slip only rotates them); verify the normalized amplitude on the nodal planes stays under 1e-3."),
    L("缓慢扫描倾角 5–85°，记录节面与参考轴交点的位置变化，说明等面积投影下倾角如何控制弧线开口。","Sweep dip 5–85° slowly and record where the nodal curves cross the reference axes, describing how dip controls arc opening in equal-area projection.")
  ],
  notes:[
    L("双力偶始终有两个节面，法向分别为 s 与 n，二者严格正交（全角度夹角 90°）；等面积投影下它们投影为两条弧线，rake 只改变其取向，不会合并为单弧。P 波沿 n 方向辐射为零而 S 波不为零，故 P、S 的零辐射方向不同，不可混用。","A double couple always has two nodal planes with normals s and n, exactly orthogonal (90° at all angles); in equal-area projection they appear as two arcs whose orientation rotates with rake, never merging into one. P radiation vanishes along n while S does not, so the P and S zero directions differ and must not be mixed.")
  ],
  controls:[
    {id:"strike",label:L("走向","Strike"),unit:"°",min:0,max:175,step:5,value:30},
    {id:"dip",label:L("倾角","Dip"),unit:"°",min:5,max:85,step:5,value:60},
    {id:"rake",label:L("滑动角","Rake"),unit:"°",min:-90,max:90,step:5,value:0}
  ],
  presets:[
    {label:L("走向滑动","Strike-slip"),values:{strike:45,dip:85,rake:0}},
    {label:L("逆断层","Reverse fault"),values:{strike:0,dip:45,rake:90}}
  ],
  scene:L("下半球等面积投影机制球","Lower-hemisphere equal-area beach ball"),
  plot:L("P波远场振幅随射线角","P far-field amplitude vs ray angle"),
  animate:false,
  compute({strike:dS,dip:dD,rake:dR}, t){
    const rad=Math.PI/180;
    const φs=dS*rad, δ=dD*rad, λ=dR*rad;
    // 走向自北顺时针，与 limits 一致：ENU 坐标，Z 轴向上。
    // 走向单位矢量 u：水平沿走向
    const u=[Math.sin(φs), Math.cos(φs), 0];
    // 倾向单位矢量 h：水平沿倾向，即走向顺时针旋转90°；Z向下分量由倾角给出
    const h=[Math.cos(φs), -Math.sin(φs), 0];
    // 断层法向 n：由倾向和倾角定义，先于滑动矢量构造
    const n=[Math.sin(δ)*h[0], Math.sin(δ)*h[1], Math.cos(δ)];
    // 滑动矢量 s = cosλ·u + sinλ·(cosδ·h − sinδ·k)，k=[0,0,1] 垂直向下
    const dipDir=[-Math.cos(δ)*h[0], -Math.cos(δ)*h[1], Math.sin(δ)];
    const s2=[
      Math.cos(λ)*u[0] + Math.sin(λ)*dipDir[0],
      Math.cos(λ)*u[1] + Math.sin(λ)*dipDir[1],
      Math.cos(λ)*u[2] + Math.sin(λ)*dipDir[2]
    ];
    const norm=v=>Math.hypot(v[0],v[1],v[2]);
    const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
    const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
    const nN=norm(n);
    const sN=norm(s2);
    const nu=[n[0]/nN,n[1]/nN,n[2]/nN];
    const sv=[s2[0]/sN,s2[1]/sN,s2[2]/sN];
    const nsDot=Math.abs(dot(nu,sv));
    const RP=(r)=>dot(sv,r)*dot(nu,r);
    const axes=[nu,sv];
    const angleDeg=Math.acos(Math.min(1,Math.abs(dot(nu,sv))))/rad;

    const project=(r)=>{
      let v=r;
      if(v[2]>0) v=[-v[0],-v[1],-v[2]];
      const dep=Math.acos(Math.max(-1,Math.min(1,-v[2])));
      const rh=Math.sqrt(2)*Math.sin(dep/2);
      const az=Math.atan2(v[1],v[0]);
      return [rh*Math.cos(az), rh*Math.sin(az)];
    };
    const nodalPlane=(axis)=>{
      const ref=Math.abs(axis[2])<0.9?[0,0,1]:[1,0,0];
      const e1=cross(axis,ref); const e1n=norm(e1);
      const uu=[e1[0]/e1n,e1[1]/e1n,e1[2]/e1n];
      const vv=cross(axis,uu);
      const pts=[];
      for(let i=0;i<=72;i++){
        const a=2*Math.PI*i/72;
        let r=[Math.cos(a)*uu[0]+Math.sin(a)*vv[0],
               Math.cos(a)*uu[1]+Math.sin(a)*vv[1],
               Math.cos(a)*uu[2]+Math.sin(a)*vv[2]];
        if(r[2]>0) r=[-r[0],-r[1],-r[2]];
        pts.push(project(r));
      }
      return pts;
    };
    const planeA=nodalPlane(nu);
    const planeB=nodalPlane(sv);

    // 射线角剖面：r = cosθ·n + sinθ·s
    const rayList=[],geographic=[];
    for(let i=0;i<=120;i++){
      const θ=Math.PI*i/120;
      const r=[Math.cos(θ)*nu[0]+Math.sin(θ)*sv[0],
               Math.cos(θ)*nu[1]+Math.sin(θ)*sv[1],
               Math.cos(θ)*nu[2]+Math.sin(θ)*sv[2]];
      rayList.push([θ/rad, RP(r)]);
      const ray=[Math.sin(θ)*Math.SQRT1_2,Math.cos(θ)*Math.SQRT1_2,-Math.SQRT1_2];
      geographic.push([θ/rad,2*RP(ray)]);
    }
    const maxAbs=Math.max(...rayList.map(p=>Math.abs(p[1])),1e-6);
    let resid=0;
    for(const ax of axes){
      const ref=Math.abs(ax[2])<0.9?[0,0,1]:[1,0,0];
      const e1=cross(ax,ref); const e1n=norm(e1);
      const uu=[e1[0]/e1n,e1[1]/e1n,e1[2]/e1n];
      const vv=cross(ax,uu);
      for(let i=0;i<8;i++){
        const a=2*Math.PI*i/8;
        const r=[Math.cos(a)*uu[0]+Math.sin(a)*vv[0],
                 Math.cos(a)*uu[1]+Math.sin(a)*vv[1],
                 Math.cos(a)*uu[2]+Math.sin(a)*vv[2]];
        resid=Math.max(resid, Math.abs(RP(r))/maxAbs);
      }
    }

    const metrics=[
      [L("s 与 n 夹角","Angle s–n"),angleDeg.toFixed(2),"°"],
      [L("节面残余","Nodal residual"),resid.toExponential(1),""],
      [L("n·s 绝对值","|n·s|"),nsDot.toExponential(2),""]
    ];
    const insight=L("在 (走向,倾角,滑动角)=("+dS+"°,"+dD+"°,"+dR+"°) 下，s 与 n 夹角 "+angleDeg.toFixed(2)+"°、n·s="+nsDot.toExponential(2)+"、节面残余振幅 "+resid.toExponential(1)+"，与 n⊥s 的双力偶理论一致。","At (strike,dip,rake)=("+dS+"°,"+dD+"°,"+dR+"°) the s–n angle is "+angleDeg.toFixed(2)+"° with n·s="+nsDot.toExponential(2)+" and nodal residual "+resid.toExponential(1)+", consistent with the n⊥s double-couple theory.");

    const paint=(g)=>{
      const cx=130, cy=167, R=105;
      g.circle(cx,cy,R,"#edf4ff","#192f4b",2);
      g.circle(cx,cy,R*Math.SQRT1_2,"none","#c3d3e8",1.5,true);
      // 极性采样
      const rings=[0.42,0.72,0.95];
      for(const rr of rings){
        const count=Math.max(8,Math.round(2*Math.PI*rr*R/28));
        for(let i=0;i<count;i++){
          const az=2*Math.PI*i/count+0.15;
          const sinHalf=Math.min(1,rr/Math.SQRT2);
          const dep=2*Math.asin(sinHalf);
          const z=-Math.cos(dep);
          const hx=Math.cos(az), hy=Math.sin(az);
          const sx=Math.sin(dep);
          const rdir=[hx*sx, hy*sx, z];
          const amp=RP(rdir);
          const col=amp>0?"#db602a":"#2563eb";
          const sz=Math.min(4, 2.2+Math.abs(amp)/maxAbs*2.2);
          g.circle(cx+rr*R*Math.cos(az), cy-rr*R*Math.sin(az), sz, col,"none");
        }
      }
      // 节面曲线分段，避免赤道翻转处连接错误
      const drawPlaneSegments=(pts,col)=>{
        const proj=pts.map(p=>[cx+p[0]*R, cy-p[1]*R]);
        for(let i=0;i<proj.length-1;i++){
          const dx=proj[i+1][0]-proj[i][0];
          const dy=proj[i+1][1]-proj[i][1];
          if(Math.hypot(dx,dy)<R*0.45){
            g.line(proj[i][0],proj[i][1],proj[i+1][0],proj[i+1][1],col,3);
          }
        }
      };
      drawPlaneSegments(planeA,"#192f4b");
      drawPlaneSegments(planeB,"#854bc7");
      // 方位标注
      g.text(cx, cy-R-14,"N","#192f4b",16,"center");
      g.text(cx, cy+R+16,"S","#192f4b",16,"center");
      g.text(cx+R+14, cy+5,"E","#192f4b",16,"center");
      g.text(cx-R-14, cy+5,"W","#192f4b",16,"center");
      // 法向标记
      const markAxis=(v,col,label)=>{
        let vv=v;
        if(vv[2]>0) vv=[-vv[0],-vv[1],-vv[2]];
        const pp=project(vv);
        const x=cx+pp[0]*R, y=cy-pp[1]*R;
        if(x>12 && x<588 && y>14 && y<306){
          g.circle(x,y,5,col,"none");
          g.text(x,y-13,label,col,16,"center");
        }
      };
      markAxis(nu,"#192f4b","n");
      markAxis(sv,"#854bc7","s");
      // 右侧图例
      g.text(280,52,L("参数 (°)","Params (°)"),"#192f4b",16,"left");
      g.text(280,74,dS+" / "+dD+" / "+dR,"#192f4b",16,"left");
      g.text(280,104,L("n–s 夹角","n–s angle"),"#008678",16,"left");
      g.text(280,126,angleDeg.toFixed(1)+"°","#008678",16,"left");
      g.text(430,52,L("极性","Polarity"),"#192f4b",16,"left");
      g.circle(440,76,5,"#db602a","none");
      g.text(454,76,L("压缩","Compr."),"#db602a",16,"left");
      g.circle(440,104,5,"#2563eb","none");
      g.text(454,104,L("膨胀","Dilat."),"#2563eb",16,"left");
    };

    return {
      metrics,
      insight,
      chart:{
        x:L("θ 或台站方位角 (°)","θ or azimuth (°)"),
        y:L("归一化振幅","Normalized amplitude"),
        xlim:[0,180],ylim:[-1.05,1.05],
        series:[{name:L("n–s 面","n–s plane"),points:rayList.map(p=>[p[0],p[1]/maxAbs]),color:"#2563eb",dots:false},
          {name:L("下倾 45°","45° down"),points:geographic,color:"#db602a"}],
        markers:[]
      },
      paint
    };
  },
  quiz:{
    q:L("纯走滑断层（滑动角 0°）的走向 30°、倾角 60° 时，两节面法向夹角应为多少？","For a pure strike-slip fault (rake 0°) with strike 30° and dip 60°, what should be the angle between the two nodal-plane normals?"),
    options:[L("约 30°","About 30°"),L("约 90°","About 90°"),L("约 60°","About 60°")],
    correct:1,
    why:L("双力偶的滑动矢量 s 与断层法向 n 互相垂直且等长，两个节面分别以 s 与 n 为法向，故夹角严格为 90°，与走向和倾角无关，这正是本节 9.3.1 绘图核对的核心判据。","For a double couple, slip s and fault normal n are orthogonal and of equal length; the two nodal planes take s and n as normals, so their angle is exactly 90° regardless of strike and dip. This is the core check in 9.3.1 plotting.")
  }
}));

;
register("9.4", L => {
  const c = 3.5;
  const vrMin = 1.75, vrMax = 3.15;

  function clampVr(v) {
    return Math.min(Math.max(v, vrMin), vrMax);
  }

  function computeCore({vr, phi, L}) {
    const v = clampVr(vr);
    const phiR = phi * Math.PI / 180;
    const cosP = Math.cos(phiR);
    const dir = 1 - (v / c) * cosP;
    const T = (L / v) * dir;
    const fc = 0.5 * v / L;

    const logFmin = Math.log10(fc / 50);
    const logFmax = Math.log10(Math.min(fc * 100, 100));
    const nf = 640;
    const chartPts = [];
    const brunePts = [];

    for (let i = 0; i <= nf; i++) {
      const lf = logFmin + (logFmax - logFmin) * i / nf;
      const f = Math.pow(10, lf);
      const u = Math.PI * f * T;
      let sinc;
      if (Math.abs(u) < 1e-6) {
        sinc = 1;
      } else {
        sinc = Math.abs(Math.sin(u) / u);
      }
      const brune = 1 / (1 + (f / fc) * (f / fc));
      const amp = sinc * brune;
      chartPts.push([f, amp]);
      brunePts.push([f, brune]);
    }

    // The first lobe is monotonic. Find the half-amplitude frequency of
    // the product, distinct from the fixed corner of the reference filter.
    let low=0, high=1/T;
    for (let j=0;j<48;j++) {
      const f=(low+high)/2, z=Math.PI*f*T;
      if(Math.sin(z)/z/(1+(f/fc)**2) > .5) low=f;
      else high=f;
    }
    const fHalf=(low+high)/2;
    for (let k = 1; k / T <= 10 ** logFmax; k++) chartPts.push([k/T,0]);
    chartPts.push([fHalf,0.5]);
    chartPts.sort((a,b) => a[0]-b[0]);
    const fcMarker = { x:fHalf, y:0.5, label:"f½" };
    const T180 = (L / v) * (1 + (v / c));
    const T0 = (L / v) * (1 - (v / c));
    const ratio = T180 / Math.max(T, 1e-9);
    const theoryRatio = (1 + v / c) / (1 - v / c);
    const T90 = L / v;

    return {
      v, phiR, cosP, dir, T, fc, fHalf,
      chartPts, brunePts, fcMarker,
      T180, T0, ratio, theoryRatio, T90
    };
  }

  return {
    question: L("远场脉冲宽度如何随破裂方向改变？", "How does far-field pulse width change with rupture direction?"),

    intro: L(
      "断层从一端以有限速度撕开，不同方位台站记录的波列长度不同。沿破裂方向到达被压缩，反向被拉长。调节破裂速度、方位角和断层长度，观察视持时与震源谱的联动。",
      "A fault tears from one end at finite speed; stations at different azimuths record different pulse lengths. Forward arrivals compress, backward arrivals stretch. Vary rupture speed, azimuth and fault length to watch duration and source spectrum move together."
    ),

    formula: L(
      "T = (L/vr)·(1 − (vr/c)·cosφ),  f₀ = 0.5·vr/L,  |U(f)| = |sinc(πfT)| / (1 + (f/f₀)²)",
      "T = (L/vr)·(1 − (vr/c)·cosφ),  f₀ = 0.5·vr/L,  |U(f)| = |sinc(πfT)| / (1 + (f/f₀)²)"
    ),

    derivation: L(
      "单侧破裂由首尾到时之差给出视持时 T。以矩形时窗的 |sin(πfT)/(πfT)| 乘参考 Brune 谱。参考拐角 f₀ 在给定 L 和 vr 后固定，但乘积谱半幅频率 f½ 满足 |U(f½)|=0.5，随方位改变。前向持时短，第一零点 1/T 和半幅频率都较高。",
      "The difference between arrivals from the two ends of a unilateral rupture gives T. Multiply the rectangular-window factor |sin(πfT)/(πfT)| by a reference Brune spectrum. For given L and vr its corner f₀ is fixed. The product spectrum first falls to 0.5 at f½, which varies with azimuth. Forward records have shorter T, a higher first zero 1/T and a higher half-amplitude frequency."
    ),
    limits: L(
      "假设远场、均匀介质、线源及恒定次剪切破裂速度。乘积谱仅作教学演示，其高频包络按 f⁻³ 衰减。f½ 是本模型的半幅指标，不能直接代替观测谱拟合的拐角频率。",
      "The far-field line source ruptures at constant subshear speed in a uniform medium. This illustrative product has a high-frequency envelope proportional to f⁻³. Its half-amplitude frequency is a model diagnostic. Estimating an observed corner frequency requires a spectral fit."
    ),

    steps: [
      L(
        "固定 c=3.5 km/s、L=20 km、vr=2.45 km/s（=0.7c）。把 φ 从 0° 拉到 180°，读 T，核对 T(180°)/T(0°) 与 (1+vr/c)/(1−vr/c)≈5.67 的偏差在 3% 内。",
        "With c=3.5 km/s, L=20 km, vr=2.45 km/s (=0.7c), sweep φ from 0° to 180°, read T, and check T(180°)/T(0°) against (1+vr/c)/(1−vr/c)≈5.67 within 3%."
      ),
      L(
        "将 vr 从 1.75 增至 3.15 km/s。读参考频率 f₀ 和乘积谱的半幅频率 f½，比较两者的变化。",
        "Increase vr from 1.75 to 3.15 km/s. Compare the reference corner f₀ with the half-amplitude frequency f½ of the product."
      ),
      L(
        "固定 vr 和 L，比较前向与反向预设。参考 f₀ 相同，但 1/T 与 f½ 都随方位变化。φ=90° 时 T=L/vr。",
        "Compare the forward and backward presets at the same vr and L. Reference f₀ is unchanged while 1/T and f½ both shift with azimuth. At 90°, T=L/vr."
      )
    ],
    notes: [
      L(
        "当 vr=0.9c，前向和反向的视持时分别为 0.1 L/vr 和 1.9 L/vr，相差 19 倍。图中 f½ 标在乘积谱的首次半幅处。",
        "At vr=0.9c, forward and backward durations are 0.1 L/vr and 1.9 L/vr. Their ratio is 19. The f½ marker lies at the first half-amplitude crossing of the product spectrum."
      ),
      L(
        "经验格林函数法用小震记录近似传播路径、台站与场地效应，从大震记录中反卷积出大震震源函数，以剥离路径影响。EGF 要求小震与大震位置、机制和射线路径相近；若谱比偏离预期，拐角频率估计偏差，需多台平均校正。",
        "The empirical Green's function method uses small-event records to approximate path, station and site effects; deconvolving them from the mainshock isolates the source function. EGF requires similar location, mechanism and ray path; if spectral ratios deviate, corner-frequency estimates bias and multi-station averaging is needed."
      ),
      L(
        "φ=90° 时 cosφ=0，方向因子为 1，T=L/vr 与破裂速度成反比。vr→0 使 T→∞ 无物理意义，故控件下限取 1.75 km/s。L 加倍时 f₀ 减半、谱整体左移；φ=180° 时 T 最大，sinc 零点最低。",
        "At φ=90°, cosφ=0, the directivity factor is 1 and T=L/vr inversely scales with rupture speed. As vr→0, T→∞ is unphysical, so the control floor is 1.75 km/s. Doubling L halves f₀ and shifts the spectrum left; at φ=180° T is largest and the sinc zero is lowest."
      )
    ],

    controls: [
      { id:"vr", label:L("破裂速度", "Rupture speed"), unit:"km/s", min:1.75, max:3.15, step:0.05, value:2.45 },
      { id:"phi", label:L("方位角", "Azimuth"), unit:"°", min:0, max:180, step:5, value:30 },
      { id:"L", label:L("断层长度", "Fault length"), unit:"km", min:1, max:50, step:1, value:20 }
    ],

    presets: [
      { label:L("朝前 0.7c", "Forward 0.7c"), values:{vr:2.45, phi:0, L:20} },
      { label:L("反向 0.7c", "Backward 0.7c"), values:{vr:2.45, phi:180, L:20} }
    ],

    scene: L("破裂方向与台站几何示意", "Rupture geometry and station"),
    plot: L("远场位移谱（对数频率，线性谱幅）", "Displacement spectrum (log frequency, linear amplitude)"),
    animate: true,

    compute({vr, phi, L: Lkm}, t) {
      const core = computeCore({vr, phi, L: Lkm});
      const phase = (t === undefined ? 0.25 : t) % 1;
      const { v, phiR, T, fc, chartPts, brunePts, fcMarker, T180, T0, ratio, theoryRatio, T90 } = core;
      const len = Lkm;

      return {
        metrics: [
          [L("视持时 T", "Apparent T"), T.toFixed(3), "s"],
          [L("参考拐角 f₀", "Reference f₀"), fc.toFixed(4), "Hz"],
          [L("半幅频率 f½", "Half-amplitude f½"), core.fHalf.toFixed(4), "Hz"],
          [L("T(180°)/T(φ)", "T(180°)/T(φ)"), ratio.toFixed(2), "×"]
        ],

        insight: L(
          "视持时 "+T.toFixed(3)+" s，第一零点 "+(1/T).toFixed(4)+" Hz，乘积半幅频率 "+core.fHalf.toFixed(4)+" Hz。反向与前向的持时比为 "+theoryRatio.toFixed(2)+"。",
          "For T = "+T.toFixed(3)+" s the first zero is "+(1/T).toFixed(4)+" Hz. The product falls to half amplitude at "+core.fHalf.toFixed(4)+" Hz. The backward-to-forward duration ratio is "+theoryRatio.toFixed(2)+"."
        ),

        chart: {
          x: L("频率 (Hz)", "Frequency (Hz)"),
          y: L("归一化谱幅", "Normalized amplitude"),
          logX: true,
          ylim: [0, 1.15],
          series: [
            { name:L("位移谱", "Displacement"), points: chartPts, color:"#2563eb" },
            { name:L("Brune f⁻²", "Brune f⁻²"), points: brunePts, color:"#db602a", dash:true }
          ],
          markers: [fcMarker]
        },

        paint(g) {
          const cx = 295, cy = 155;
          const x0 = 95, x1 = 495;
          const faultY = cy + 62;

          g.rect(0, 0, 600, 320, "#ffffff");

          // 断层
          g.line(x0, faultY, x1, faultY, "#192f4b", 3);
          g.text(cx, faultY + 22, L("断层", "Fault"), "#192f4b", 16);

          // 破裂传播动画
          const frontX = x0 + (x1 - x0) * phase;
          g.circle(x0, faultY, 6, "#db602a", "#ffffff", 2);
          g.circle(frontX, faultY, 5, "#008678", "#ffffff", 2);
          g.text(frontX, faultY - 14, L("破裂前缘", "Front"), "#008678", 15);

          // 破裂方向箭头
          const arrowLen = 70 + (v - vrMin) / (vrMax - vrMin) * 125;
          g.arrow(x0, faultY + 34, x0 + arrowLen, faultY + 34, "#db602a", 3);
          g.text(x0 + arrowLen / 2, faultY + 55, L("破裂方向", "Rupture"), "#db602a", 15);

          // 台站
          const sr = 112, originY = faultY - 46;
          g.line(cx,originY,cx+sr,originY,"#98acc5",1,true);
          const sx = cx + Math.cos(phiR) * sr;
          const sy = originY - Math.sin(phiR) * sr;
          g.line(cx, originY, sx, sy, "#854bc7", 2, true);
          g.circle(sx, sy, 8, "#854bc7", "#ffffff", 2);
          g.text(sx + 16, sy - 12, L("台站", "Station"), "#854bc7", 15);

          // 角度弧
          const arcR = 32;
          const segs = 18;
          const arcPts = [];
          for (let i = 0; i <= segs; i++) {
            const a = phiR * i / segs;
            arcPts.push([cx + Math.cos(a) * arcR, originY - Math.sin(a) * arcR]);
          }
          g.path(arcPts, "#854bc7", 2);

          const lblX = 453;
          const lblY = 184;
          g.text(lblX, lblY, "φ=" + phi.toFixed(0) + "°", "#854bc7", 15, "center");

          // 视持时条
          const barW = 140 * T / T180;
          g.rect(176, 23, 140, 10, "#e0ecfc");
          g.rect(176, 23, barW, 10, "#2563eb");
          g.text(377, 28, "T=" + T.toFixed(1) + " s", "#2563eb", 15);

          // 左上参数
          g.text(30, 30, "L=" + len.toFixed(0) + " km", "#192f4b", 15, "left");
          g.text(30, 55, "vr=" + v.toFixed(2) + " km/s", "#db602a", 15, "left");
          g.text(30, 80, "c=" + c.toFixed(1) + " km/s", "#008678", 15, "left");

          // 右上 T(180°)
          g.rect(500, 14, 78, 46, "#f0f5f9", "#192f4b", 1);
          g.text(539, 30, "T(180°)", "#192f4b", 14, "center");
          g.text(539, 52, T180.toFixed(1) + " s", "#db602a", 15, "center");

          // 右下 T(0°)
          g.rect(500, 70, 78, 46, "#f0f5f9", "#192f4b", 1);
          g.text(539, 86, "T(0°)", "#192f4b", 14, "center");
          g.text(539, 108, T0.toFixed(1) + " s", "#008678", 15, "center");
        }
      };
    },

    quiz: {
      q: L(
        "单向破裂 L=20 km，vr=2.8 km/s，c=3.5 km/s。φ=0° 与 180° 的视持时比 T(180°)/T(0°) 约为多少？",
        "Unilateral rupture L=20 km, vr=2.8 km/s, c=3.5 km/s. What is the apparent duration ratio T(180°)/T(0°)?"
      ),
      options: [
        L("约 1.0", "about 1.0"),
        L("约 4.0", "about 4.0"),
        L("约 9.0", "about 9.0")
      ],
      correct: 2,
      why: L(
        "方向因子之比 (1+vr/c)/(1−vr/c)=(1+0.8)/(1−0.8)=1.8/0.2=9。故反向视持时约为朝前的 9 倍，sinc 第一零点降至约 1/9。",
        "Ratio of directivity factors (1+vr/c)/(1−vr/c)=(1+0.8)/(1−0.8)=1.8/0.2=9. Backward duration is ≈9× forward, and the sinc first zero drops to ≈1/9."
      )
    }
  };
});

;
register("9.5", L => ({
  question:L("大小不同的地震为何能具有相同的应力降？","How can earthquakes of different sizes have the same stress drop?"),
  intro:L("地震矩 M₀、破裂半径 a 与平均滑移 D 相互约束。用圆盘裂纹模型把三者与应力降 Δσ 联系，就能在双对数图上读出震级标度。改变 a 与 D 观察 Δσ 是否保持不变。","For a circular fault, seismic moment M₀ depends on radius a and mean slip D. Change a and D to find pairs of earthquakes with the same stress drop Δσ, then compare their corner frequencies."),
  formula:L("Δσ = 7M₀/(16a³)，M₀ = μDA，A = πa²","Δσ = 7M₀/(16a³), M₀ = μDA, A = πa²"),
  derivation:L("对于受均匀剪应力降 Δσ 驱动的圆形断层，静态弹性解的几何因子为 7/16，于是 Δσ = 7M₀/(16a³)。此处 M₀ 是地震矩（N·m），a 为破裂半径（m），μ 为刚性（Pa），D 为平均滑移（m）。当 a 放大十倍并将 D 放大十倍（D∝a）时 M₀ 放大一千倍，Δσ 不变，这就是自相似标度。拐角频率取 f_c = 0.37β/a，β 为剪切波速（m/s），用来显示尺度越大频率越低。","For a circular fault driven by uniform shear stress drop Δσ, the static elastic factor is 7/16: Δσ = 7M₀/(16a³). M₀ is moment (N·m), a radius (m), μ rigidity (Pa), D mean slip (m). Scaling a up ten-fold with D up ten-fold (D∝a) raises M₀ a thousand-fold while Δσ is unchanged — self-similarity. Corner frequency f_c = 0.37β/a, with shear speed β (m/s), shows larger events are lower-frequency."),
  limits:L("假设静力、均匀应力降、圆盘破裂面与各向同性弹性介质。真实破裂非圆形，动态效应与方向性会使 Δσ 估计偏差数十个百分点。仅当 D/a 远小于 1 时圆盘模型可用；滑移逼近岩石强度极限或断层几何受限时自相似失效。f_c 的系数依震源模型与波型，本实验只作比例示意，不作为真实常数。","Assumes static, uniform stress drop on a circular fault in an isotropic medium. Real ruptures are irregular; dynamic and directivity effects shift Δσ by tens of percent. Valid for D/a ≪ 1; self-similarity fails when slip reaches strength limits or geometry is bounded. The f_c coefficient depends on source model and wave type — it is illustrative, not a real constant."),
  steps:[
    L("取 μ=30 GPa、a=10 km、D=1 m，读出 Δσ≈4.12 MPa、M₀≈9.42×10¹⁸ N·m、f_c≈0.13 Hz；再把 a 调到 100 km、D 调到 10 m，Δσ 不变而 M₀ 放大约 10³ 倍。","Set μ=30 GPa, a=10 km, D=1 m: Δσ≈4.12 MPa, M₀≈9.42×10¹⁸ N·m, f_c≈0.13 Hz; then a=100 km, D=10 m keeps Δσ while M₀ grows ~10³-fold."),
    L("固定 a=10 km 并令 μ=3×10¹⁰ Pa，验证 Δσ 随 μ 与 D 等比线性变化；再单改 D 看 M₀ 与 Δσ 同步增大。","Fix a=10 km, μ=3×10¹⁰ Pa and confirm Δσ scales linearly with μ and D; then change D alone to see M₀ and Δσ grow together.")
  ],
  notes:[
    L("自相似标度指破裂几何不随震级改变：a 放大 k 倍则 D 需放大 k 倍，使 M₀∝a³ 且 Δσ 恒定。算例：a=10 km、μ=30 GPa、D=1 m 得 Δσ≈4.12 MPa；a=100 km、D=10 m 时 Δσ 不变而 M₀ 增 10³ 倍。若滑移增长过快（D/a 不再小），Δσ 会随之上升，自相似失效。","Self-similar scaling means geometry does not change with magnitude: a scaled by k needs D scaled by k to keep M₀∝a³ and Δσ constant. Example: a=10 km, μ=30 GPa, D=1 m gives Δσ≈4.12 MPa; a=100 km, D=10 m keeps Δσ while M₀ rises 10³. If slip grows too fast (D/a no longer small), Δσ rises and self-similarity breaks.")
  ],
  controls:[
    {id:"mu",label:L("刚性","Rigidity"),unit:"GPa",min:10,max:60,step:1,value:30},
    {id:"a",label:L("破裂半径","Rupture radius"),unit:"km",min:1,max:100,step:1,value:10},
    {id:"D",label:L("平均滑移","Mean slip"),unit:"m",min:0.1,max:100,step:0.1,value:1},
    {id:"beta",label:L("剪切波速","Shear speed"),unit:"km/s",min:2,max:5,step:0.1,value:3.5}
  ],
  presets:[
    {label:L("小地震","Small event"),values:{mu:30,a:5,D:0.5,beta:3.5}},
    {label:L("大地震","Large event"),values:{mu:30,a:100,D:10,beta:3.5}}
  ],
  scene:L("圆盘破裂与波前示意","Circular rupture and wavefronts"),
  plot:L("Δσ–M₀ 双对数图","Δσ–M₀ log–log plot"),
  animate:true,
  compute(state, t){
    const mu = state.mu;
    const a = state.a;
    const D = state.D;
    const beta = state.beta;

    const muPa = mu * 1e9;
    const aM = a * 1000;
    const betaMs = beta * 1000;

    const A = Math.PI * aM * aM;
    const M0 = muPa * D * A;
    const ds = 7 * M0 / (16 * Math.pow(aM, 3));
    const fc = 0.37 * betaMs / aM;
    const dsMPa = ds / 1e6;

    const logMmin = 15;
    const logMmax = 24;
    const logSmin = -2;
    const logSmax = 4;
    const logM0 = Math.log10(M0);
    const logS = Math.log10(Math.max(dsMPa, 1e-12));

    function clampVal(v, lo, hi) {
      return Math.min(hi, Math.max(lo, v));
    }

    // Five reference lines for different fixed rupture radii
    const radiiKm = [1, 3, 10, 30, 100];
    const colors = ["#db602a", "#008678", "#2563eb", "#854bc7", "#192f4b"];
    const series = [];
    radiiKm.forEach((radius, i) => {
      const ak = 1000 * radius;
      const pts = [];
      for (let n = 0; n <= 60; n++) {
        const lgM = logMmin + (logMmax - logMmin) * (n / 60);
        const M = Math.pow(10, lgM);
        const sVal = 7 * M / (16 * Math.pow(ak, 3)) / 1e6;
        const lgSVal = Math.log10(Math.max(sVal, 1e-12));
        if (lgSVal >= logSmin - 0.01 && lgSVal <= logSmax + 0.01) {
          pts.push([lgM, lgSVal]);
        }
      }
      series.push({
        name: "a=" + (ak/1000).toFixed(ak < 10000 ? 1 : 0) + " km",
        points: pts,
        color: colors[i % colors.length],
        dash: i !== 2,
        dots: false
      });
    });

    const selfSim = (() => {
      const a2 = aM * 10;
      const D2 = D * 10;
      const M02 = muPa * D2 * Math.PI * a2 * a2;
      const s2 = 7 * M02 / (16 * Math.pow(a2, 3));
      return Math.abs(ds - s2) / ds < 0.001;
    })();

    const slipRatio = D / aM;
    const slipCheck = slipRatio < 0.001;
    const markM = logM0;
    const markS = logS;

    return {
      metrics: [
        [L("应力降","Stress drop"), dsMPa.toFixed(dsMPa < 0.1 ? 4 : 3), "MPa"],
        [L("地震矩","Moment"), M0.toExponential(3), "N·m"],
        [L("拐角频率","Corner freq"), fc.toFixed(fc < 1 ? 4 : 3), "Hz"]
      ],
      insight: L(
        "a=" + a + " km、D=" + D + " m 时 Δσ≈" + dsMPa.toFixed(dsMPa < 0.1 ? 4 : 3) + " MPa，M₀≈" + M0.toExponential(3) + " N·m，f_c≈" + fc.toFixed(fc < 1 ? 4 : 3) + " Hz。检验 a×10 且 D×10 后 Δσ 是否不变：" + (selfSim ? "是，支撑自相似" : "近似不变") + "；当前 D/a=" + slipRatio.toExponential(2) + (slipCheck ? "，圆盘模型可用" : "，圆盘近似可能失效") + "。",
        "At a=" + a + " km, D=" + D + " m: Δσ≈" + dsMPa.toFixed(dsMPa < 0.1 ? 4 : 3) + " MPa, M₀≈" + M0.toExponential(3) + " N·m, f_c≈" + fc.toFixed(fc < 1 ? 4 : 3) + " Hz. Scaling a×10 and D×10 keeps Δσ constant? " + (selfSim ? "Yes — supports self-similarity" : "Near-constant") + "; D/a=" + slipRatio.toExponential(2) + (slipCheck ? ", disc model usable" : ", disc approximation may fail") + "."
      ),
      chart: {
        x: L("log₁₀ M₀ (N·m)","log₁₀ M₀ (N·m)"),
        y: L("log₁₀ Δσ (MPa)","log₁₀ Δσ (MPa)"),
        xlim: [logMmin, logMmax],
        ylim: [logSmin, logSmax],
        series: series,
        markers: [{x: markM, y: markS, label: L("当前","Now")}]
      },
      paint(g) {
        const cx = 185, cy = 160;
        const maxR = 102;
        const minLogA = 3;
        const maxLogA = 5;
        const logAM = Math.log10(aM);
        const rFrac = clampVal((logAM - minLogA) / (maxLogA - minLogA), 0, 1);
        const radIs = 24 + (maxR - 24) * rFrac;

        g.rect(12, 14, 576, 292, "#f7fbff", "#cbd9ef", 1);
        g.circle(cx, cy, radIs, "#edf4ff", "#2563eb", 2);
        g.circle(cx, cy, radIs * 0.55, "#f0f5f9", "#008678", 2);

        const slipFrac = clampVal(D / 50, 0, 1);
        const arrowLen = 8 + radIs * 0.62 * slipFrac;

        for (let i = 0; i < 3; i++) {
          const y0 = cy + (i - 1) * radIs * 0.45;
          g.arrow(cx - arrowLen, y0, cx + arrowLen, y0, "#db602a", 2);
        }

        const phase = ((t % 1) + 1) % 1;
        for (let w = 0; w < 3; w++) {
          const frac = (phase + w / 3) % 1;
          const wr = radIs + frac * (141-radIs);
          if (wr < 142) {
            g.circle(cx, cy, wr, "transparent", "#854bc7", 2);
          }
        }

        g.text(440, 104, "a=" + a + " km", "#192f4b", 17);
        g.text(440, 134, "Δσ=" + dsMPa.toFixed(dsMPa < 0.1 ? 3 : 2) + " MPa", "#2563eb", 17);
        g.text(440, 164, "D/a=" + slipRatio.toExponential(2), "#008678", 17);
        g.text(440, 44, "D=" + D.toFixed(1) + " m", "#db602a", 16, "center");
        g.text(440, 74, "f_c≈" + fc.toFixed(fc < 1 ? 3 : 2) + " Hz", "#854bc7", 16, "center");
        g.text(440, 220, L("橙色箭头表示滑移","Orange arrows show slip"), "#db602a", 16);
        g.text(440, 250, L("紫色圆表示波前","Purple rings show fronts"), "#854bc7", 15);
      }
    };
  },
  quiz: {
    q: L("圆盘模型下，a=10 km、M₀=3.77×10¹⁶ N·m 的 Δσ 约为？","For a circular fault with a = 10 km and M₀ = 3.77×10¹⁶ N·m, what is Δσ?"),
    options: [
      L("0.0165 MPa","0.0165 MPa"),
      L("0.165 MPa","0.165 MPa"),
      L("16.5 MPa","16.5 MPa")
    ],
    correct: 0,
    why: L("Δσ=7×3.77×10¹⁶/(16×(10⁴)³)=2.639×10¹⁷/(1.6×10¹³)=1.649×10⁴ Pa≈0.0165 MPa。若 a=1 km 则升至 16.5 MPa，半径立方反比使同一 M₀ 在不同尺度下应力降相差巨大。","Δσ=7×3.77×10¹⁶/(16×(10⁴)³)=2.639×10¹⁷/(1.6×10¹³)=1.649×10⁴ Pa≈0.0165 MPa. For a=1 km it rises to 16.5 MPa; radius cubed makes the same M₀ yield vastly different stress drops.")
  }
}));

;
register("9.6", L => ({
  question: L("地震辐射能如何分配与估算？", "How much energy is radiated as seismic waves?"),
  intro: L("地震释放的弹性应变能一部分以地震波辐射，另一部分耗散于破裂过程。用滑块设定应力降 Δσ、辐射效率 ηR 与震源矩 M0，观察能量闭合关系及 E_R/M0 的比值变化。",
    "Elastic strain energy released by an earthquake partly radiates as seismic waves, while the rest is dissipated in rupture. Set stress drop Δσ, radiation efficiency ηR and moment M0 to observe energy closure and the ratio E_R/M0."),
  formula: "E_R = η_R · Δσ·M0/(2μ),  μ = 3×10¹⁰ Pa",
  derivation: L("断层释放的可用应变能约为 Δσ·M0/(2μ)，其中 Δσ 为平均应力降，M0 为地震矩。定义 ηR = E_R/(Δσ·M0/(2μ))，则辐射能与剩余破裂能之和为可用能，即 Δσ·M0/(2μ) = E_R + E_G。Orowan 特例中破裂能 E_G=0、动力摩擦应力等于终应力，ηR=1。视应力为 μE_R/M0，单位为 Pa，是乘以 μ 而非除以 μ。E_R/M0 本身是无量纲比值。",
    "Available strain energy released by a fault is about Δσ·M0/(2μ), where Δσ is mean stress drop and M0 is seismic moment. Define ηR = E_R/(Δσ·M0/(2μ)), so available energy splits into radiated plus rupture energy: Δσ·M0/(2μ) = E_R + E_G. In the Orowan special case E_G=0 and dynamic friction equals final stress, giving ηR=1. Apparent stress is μE_R/M0 in Pa — multiplied by μ, not divided by μ. The ratio E_R/M0 itself is dimensionless."),
  limits: L("假设均匀应力降、准静态能量平衡，忽略残余摩擦热。真实观测还需对速度平方积分作几何扩散、辐射图案和介质衰减校正。视应力 μE_R/M0 是应力降的间接估计而非天然下限，Orowan 特例并非普适。",
    "Assumes uniform stress drop and quasi-static energy balance, neglecting residual frictional heat. Real observations require corrections to the velocity-squared integral for geometric spreading, radiation pattern and attenuation. Apparent stress μE_R/M0 is an indirect estimate of stress drop, not a natural lower bound; the Orowan special case is not universal."),
  steps: [
    L("默认 Δσ=3 MPa、ηR=0.05、M0=10¹⁷ N·m：读出 E_R/M0≈2.5×10⁻⁶（无量纲），验证 E_R+E_G 等于可用能。",
      "With Δσ=3 MPa, ηR=0.05, M0=10¹⁷ N·m: read E_R/M0≈2.5×10⁻⁶ (dimensionless) and verify E_R+E_G equals available energy."),
    L("把 M0 从 10¹⁵ 拖到 10²⁰ N·m，其他不动：验证 E_R–M0 双对数斜率恒为 1，E_R 放大 10⁵ 倍，而 E_R/M0 不变。",
      "Drag M0 from 10¹⁵ to 10²⁰ N·m: verify log-log E_R–M0 slope stays 1, E_R grows by 10⁵, but E_R/M0 is unchanged."),
    L("对照 ηR=0.01 与 0.5，Δσ=0.1 与 20 MPa：记录 E_R 变化倍数为 ηR 与 Δσ 比例之积，且 E_R+E_G 始终闭合。",
      "Compare ηR=0.01 vs 0.5 and Δσ=0.1 vs 20 MPa: record E_R change as product of ηR and Δσ ratios, with E_R+E_G always closed.")
  ],
  notes: [
    L("Orowan 能量关系：断层两侧弹性体贮能密度 τ²/(2μ)，应力降 Δσ 释放的能量为 Δσ·M0/(2μ)。辐射能 E_R 与速度平方积分成正比，且需几何、辐射和衰减校正。视应力 μE_R/M0 的单位是 Pa，不是天然下限；Orowan 特例 Δσ=2μE_R/M0 只在 E_G=0 时成立。",
      "Orowan energy relation: elastic energy density τ²/(2μ) on either side of the fault, with stress drop Δσ releasing Δσ·M0/(2μ). Radiated energy E_R is proportional to the velocity-squared integral, corrected for geometry, radiation pattern and attenuation. Apparent stress μE_R/M0 is in Pa and is not a natural lower bound; the Orowan case Δσ=2μE_R/M0 holds only if E_G=0.")
  ],
  controls: [
    { id: "ds", label: L("应力降", "Stress drop"), unit: "MPa", min: 0.1, max: 20, step: 0.1, value: 3 },
    { id: "eta", label: L("辐射效率", "Radiation efficiency"), unit: "", min: 0.01, max: 0.99, step: 0.01, value: 0.05 },
    { id: "m0", label: L("log10 M0", "log10 M0"), unit: "", min: 15, max: 20, step: 0.1, value: 17 }
  ],
  presets: [
    { label: L("典型板内地震", "Typical intraplate"), values: { ds: 3, eta: 0.05, m0: 17 } },
    { label: L("Orowan 极限", "Orowan limit"), values: { ds: 20, eta: 0.99, m0: 19 } },
    { label: L("大矩低效率", "Large M0, low ηR"), values: { ds: 0.5, eta: 0.01, m0: 20 } }
  ],
  scene: L("断层破裂能量分配与辐射", "Fault rupture energy partitioning and radiation"),
  plot: L("辐射能 ER 与震源矩 M0 关系", "Radiated energy ER versus moment M0"),
  animate: true,
  compute({ ds, eta, m0 }, t) {
    const mu = 3e10;
    const M0 = Math.pow(10, m0);
    const Eavail = ds * 1e6 * M0 / (2 * mu);
    const ER = Eavail * eta;
    const EG = Eavail - ER;
    const ERperM0 = ER / M0;
    const appStress = mu * ERperM0;
    const closure = (ER + EG) / Eavail;
    const fmtJ = x => {
      if (x <= 0) return "0.00e0";
      const e = Math.floor(Math.log10(x) + 1e-9);
      const m = x / Math.pow(10, e);
      return m.toFixed(2) + "e" + e;
    };
    const points = [];
    for (let i = 0; i <= 80; i++) {
      const lm = 15 + 5 * i / 80;
      const M = Math.pow(10, lm);
      const E = ds * 1e6 * M / (2 * mu) * eta;
      points.push([lm, Math.log10(E)]);
    }
    return {
      metrics: [
        [L("可用能 ΔW", "Available ΔW"), fmtJ(Eavail), "J"],
        [L("辐射能 ER", "Radiated ER"), fmtJ(ER), "J"],
        [L("ER/M0", "ER/M0"), ERperM0.toExponential(2), ""]
      ],
      insight: L("Δσ=" + ds.toFixed(1) + " MPa、ηR=" + eta.toFixed(2) + " 时，E_R/M0=" +
        ERperM0.toExponential(2) + "（无量纲），视应力 μE_R/M0=" +
        (appStress / 1e6).toFixed(4) + " MPa；E_R+E_G 闭合误差 " +
        Math.abs(closure - 1).toExponential(1) + "。",
        "At Δσ=" + ds.toFixed(1) + " MPa, ηR=" + eta.toFixed(2) +
        ", E_R/M0=" + ERperM0.toExponential(2) + " (dimensionless), apparent stress μE_R/M0=" +
        (appStress / 1e6).toFixed(4) + " MPa; E_R+E_G closure error " +
        Math.abs(closure - 1).toExponential(1) + "."),
      chart: {
        x: L("log10 M0 (N·m)", "log10 M0 (N·m)"),
        y: L("log10 ER (J)", "log10 ER (J)"),
        series: [{ name: L("ER–M0", "ER–M0"), points, color: "#2563eb", dots: false }],
        markers: [{ x: m0, y: Math.log10(ER), label: L("当前", "Current") }],
        xlim: [15, 20],
        ylim: [6, 17]
      },
      paint(g) {
        const cx = 460, cy = 130, R = 82;
        const a0 = 0, a1 = eta * Math.PI * 2;
        const pts = [[cx, cy]];
        const n = 60;
        for (let i = 0; i <= n; i++) {
          const a = a0 + (a1 - a0) * i / n;
          pts.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
        }
        g.path(pts, "#ffffff", 2, "#2563eb");
        const pts2 = [[cx, cy]];
        for (let i = 0; i <= n; i++) {
          const a = a1 + (Math.PI * 2 - a1) * i / n;
          pts2.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]);
        }
        g.path(pts2, "#ffffff", 2, "#008678");
        g.circle(cx, cy, 39, "#ffffff");
        g.text(cx, cy, (100*eta).toFixed(0) + "%", "#192f4b", 17, "center");
        g.rect(cx - 92, cy + 96, 12, 12, "#2563eb");
        g.text(cx - 74, cy + 102, L("辐射 ER", "Radiated ER"), "#192f4b", 16, "left");
        g.rect(cx + 6, cy + 96, 12, 12, "#008678");
        g.text(cx + 24, cy + 102, L("破裂能 EG", "Rupture EG"), "#192f4b", 16, "left");
        g.text(cx, 24, L("辐射效率 ηR","Radiation efficiency ηR"), "#854bc7", 17, "center");

        const fx = 80, fy = 100, fw = 240, fh = 62;
        g.rect(fx, fy, fw, fh, "#edf4ff", "#2563eb", 3);
        g.text(fx + fw / 2, fy - 18, L("断层面 A", "Fault area A"), "#192f4b", 17, "center");
        const slip = 8 + 14 * (ds / 20);
        g.arrow(fx - 5, fy + fh * 0.35, fx - 5 - slip, fy + fh * 0.35, "#db602a", 3);
        g.arrow(fx + fw + 5, fy + fh * 0.35, fx + fw + 5 + slip, fy + fh * 0.35, "#db602a", 3);
        g.text(fx - 30, fy + fh * 0.35 - 12, "D", "#db602a", 17, "center");
        g.text(fx + fw / 2, fy + fh + 34, L("M0 = 10^" + m0.toFixed(1) + " N·m", "M0 = 10^" + m0.toFixed(1) + " N·m"), "#854bc7", 17, "center");

        const barX = 80, barY = 252, barW = 260, barH = 16;
        g.rect(barX, barY, barW, barH, "#edf4ff", "#2563eb", 2);
        const frac = (ds - 0.1) / (20 - 0.1);
        g.rect(barX, barY, barW * frac, barH, "#2563eb", "none");
        g.text(barX, barY - 12, L("Δσ = " + ds.toFixed(1) + " MPa", "Δσ = " + ds.toFixed(1) + " MPa"), "#192f4b", 16, "left");


        for (let k = 0; k < 3; k++) {
          const phase = ((t + k / 3) % 1);
          const rad = 20 + phase * 42;
          const arc = [];
          const nn = 36;
          for (let i = 0; i <= nn; i++) {
            const a = Math.PI * 2 * i / nn;
            arc.push([fx + fw/2 + rad * Math.cos(a), fy + fh/2 + rad * Math.sin(a) * 0.45]);
          }
          g.path(arc, "#db602a", 2, "none", true);
        }
        g.text(cx, cy + 145, L("ER/M0 = " + ERperM0.toExponential(2) + " 无量纲", "ER/M0 = " + ERperM0.toExponential(2) + ""), "#192f4b", 16, "center");
      }
    };
  },
  quiz: {
    q: L("取 Δσ=5 MPa、μ=3×10¹⁰ Pa、ηR=0.04，E_R/M0 是多少（无量纲）？", "With Δσ=5 MPa, μ=3×10¹⁰ Pa and ηR=0.04, what is E_R/M0 (dimensionless)?"),
    options: [
      L("3.3×10⁻⁶", "3.3×10⁻⁶"),
      L("3.3×10⁻⁵", "3.3×10⁻⁵"),
      L("3.3×10⁻⁴", "3.3×10⁻⁴")
    ],
    correct: 0,
    why: L("E_R/M0 = Δσ·ηR/(2μ) = (5×10⁶ × 0.04)/(6×10¹⁰) = 2×10⁵/(6×10¹⁰) ≈ 3.3×10⁻⁶（无量纲），选项0正确。视应力为 μE_R/M0 = 3×10¹⁰ × 3.3×10⁻⁶ ≈ 0.10 MPa。", "E_R/M0 = Δσ·ηR/(2μ) = (5×10⁶ × 0.04)/(6×10¹⁰) = 2×10⁵/(6×10¹⁰) ≈ 3.3×10⁻⁶ (dimensionless), option 0 correct. Apparent stress is μE_R/M0 = 3×10¹⁰ × 3.3×10⁻⁶ ≈ 0.10 MPa.")
  }
}));

;
register("9.7", L => ({
  question:L("震级、b 值与烈度如何定量联系？","What do moment magnitude, the b-value and local intensity tell us?"),
	intro:L("本实验设定同一地震用矩震级 Mw，不同城市因距离不同得到不同烈度。用矩震级把地震矩换算为震级，用大量地震的累计频度曲线反演 b 值，再沿距离读出未标定的衰减指数。读图时先看量级，再看拟合残差与误差。","An earthquake has a single moment magnitude Mw, but its effects vary from place to place. Convert moment to magnitude, estimate the b-value from cumulative event counts and explore how a simplified intensity index decreases with distance."),
  formula:L("Mw = (2/3)(log10 M0 − 9.1)，M0 单位 N·m；log10 N(≥M) = a − bM；I = 3.5 + 1.5Mw − 3.5log10(r/10)","Mw = (2/3)(log10 M0 − 9.1), M0 in N·m; log10 N(≥M) = a − bM; I = 3.5 + 1.5Mw − 3.5log10(r/10)"),
  derivation:L("地震矩 M0 = μDA 由剪切模量 μ、平均位错 D 与破裂面积 A 给出，按 Mw = (2/3)(log10M0 − 9.1) 换算为矩震级；Gutenberg–Richter 关系 log10 N(≥M) = a − bM 中 b 越大，大震相对越少；教学指数 I 随 Mw 升高、随震中距 r 增大而衰减。I 无量纲，未经标定，可高于 12，不能直接换成烈度等级。本实验用确定性样本目录产生累计计数，对合成点做最小二乘拟合检查 bFit 是否接近真值 b。","Seismic moment M0 = μDA (shear modulus μ, slip D, rupture area A) maps to Mw = (2/3)(log10M0 − 9.1). In log10 N(≥M) = a − bM, larger b means relatively fewer large events; intensity rises with Mw and decays with distance r. A deterministic catalog produces cumulative counts, and least-squares fitting checks bFit against true b."),
	limits:L("浅源断层的统计平均模型；b 值受完备震级与样本数影响，Mc 以下小震缺失会截掉低端点，理想 G-R 斜率本身不随 Mc 变化，但样本减少会增大统计波动；教学指数忽略场地放大与方向性，矩震级与 M_L 等旧震级不可混用。","Statistical average for shallow frictional events; b depends on completeness Mc and sample size—truncating below Mc removes low-end points but an ideal G-R slope stays unchanged, though smaller samples increase scatter; I is an uncalibrated dimensionless teaching index that can exceed 12. It omits site effects and directivity and cannot be interpreted as an intensity class. Do not conflate Mw and ML."),
  steps:[
		L("本实验使用无噪声理论累计曲线，拟合 b 等于输入值、σ≈0；固定 N 提高 Mc 只会平移曲线，减小 N 不会增加随机波动。","This experiment uses a noiseless theoretical cumulative curve: fitted b equals the input value, σ≈0; raising Mc only shifts the curve, and reducing N adds no random scatter."),
		L("固定 b=1，增大 Mc 会使曲线向右平移，减小 N 会使曲线向下平移；两者均不改变理论斜率。","At b=1, raising Mc shifts the curve right and lowering N shifts it down. Neither changes the theoretical slope."),
    L("设 Mw=6.0、r=30 km 读教学指数 I=3.5+1.5×6−3.5log10(3)≈10.8；再设 Mw=7.0、r=100 km，得 I=14.0−3.5log10(10)=10.5，比较两者差。","At Mw=6.0, r=30 km read I≈10.8; then Mw=7.0, r=100 km gives I=14.0−3.5log10(10)=10.5; compare the difference.")
  ],
  notes:[
		L("b 值接近 1.0 表示累计地震数每个震级档衰减约 10 倍；b=1.5 则衰减更快，大震占比更低。目录在完备震级 Mc 以下漏记小震，抬高 Mc 只是删去低端点，并不系统性改变理想 G-R 的斜率，观测到的 b 差异多来自样本波动、目录偏离线性或两类事件混合，需结合误差 σ 判断。","A b near 1.0 means cumulative counts fall about tenfold per magnitude unit; b=1.5 decays faster. Missed small events below Mc mean raising Mc deletes low-end points without changing an ideal G-R slope; observed b differences come from scatter, departure from linearity or mixed populations—judge with σ."),
		L("烈度是场地性质，不是地震事件性质：同一地震的 Mw 固定，烈度随地点而异；本教学指数非实测烈度等级，Mw7 时 I(100km)=10.50，I(200km)=9.45。","Intensity is a site property, not an event property: for a given Mw, intensity varies by location; this teaching index is not an observed intensity scale, and for Mw7, I(100 km)=10.50 and I(200 km)=9.45."),
  ],
  controls:[
    {id:"b",label:L("真实 b 值","True b value"),unit:"",min:0.6,max:1.5,step:0.05,value:1.0},
    {id:"mc",label:L("完备震级","Completeness Mc"),unit:"",min:2.0,max:4.0,step:0.1,value:2.0},
    {id:"N",label:L("样本数","Sample size"),unit:"",min:100,max:10000,step:100,value:2000},
    {id:"mw",label:L("矩震级","Moment magnitude"),unit:"",min:4.0,max:7.5,step:0.1,value:6.0}
  ],
  presets:[
    {label:L("标准反演","Standard inversion"),values:{b:1.0,mc:2.0,N:2000,mw:6.0}},
    {label:L("高 b 小样本","High b, small sample"),values:{b:1.5,mc:2.5,N:300,mw:7.0}},
    {label:L("低 b 大样本","Low b, large sample"),values:{b:0.7,mc:3.5,N:8000,mw:5.0}}
  ],
  scene:L("累计震级频度与烈度衰减示意图","Cumulative magnitude frequency and intensity decay"),
  plot:L("合成累计频度 log10 N 与拟合 b 直线","Synthetic log10 N and fitted b line"),
  animate:true,
  compute({b,mc,N,mw}, t){
    const A = Math.log10(N) + b * mc;
    const maxEst = mc + Math.max(1.6 * b, 2.0);
    const nSyn = Math.min(120, Math.max(24, Math.round(N / 120)));
    const rawPts = [];
    // 确定性分位样本：N_i = N * 10^(-b*(M-mc))，仅保留 N_i >= 1
    for (let i = 0; i < nSyn; i++) {
      const M = mc + (i + 0.5) / nSyn * (maxEst - mc);
      const N_i = N * Math.pow(10, -b * (M - mc));
      if (N_i >= 1) {
        rawPts.push([M, Math.log10(N_i)]);
      }
    }
    // 累计 N(≥M) 必随 M 非增，此处 N_i 严格递减，无需额外单调修正
    let sx = 0, sy = 0, sxx = 0, sxy = 0, n = rawPts.length;
    for (const p of rawPts) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; }
    const denom = n * sxx - sx * sx;
    const slope = denom !== 0 ? (n * sxy - sx * sy) / denom : -b;
    const intercept = n > 0 ? (sy - slope * sx) / n : A;
    const bFit = -slope;
    let rss = 0;
    for (const p of rawPts) { const pr = intercept + slope * p[0]; rss += (p[1] - pr) * (p[1] - pr); }
    const sigma = n > 2 ? Math.sqrt(rss / (n - 2)) : 0.01;
    const sigmaB = sigma / Math.sqrt(Math.max(sxx - sx * sx / n, 1e-9));
    const I0_10 = 3.5 + 1.5 * mw;
    const I30 = I0_10 - 3.5 * Math.log10(3);
    const moment = Math.pow(10, 1.5 * mw + 9.1);
    const dev = bFit - b;
    const theoryPts = [], fitPts = [];
    const minM = mc;
    const maxM = maxEst;
    for (let i = 0; i <= 40; i++) {
      const M = minM + (i / 40) * (maxM - minM);
      const yTh = A - b * M;
      const yFit = intercept + slope * M;
      if (yTh >= 0) theoryPts.push([M, yTh]);
      if (yFit >= 0) fitPts.push([M, yFit]);
    }
    const yTop = Math.max(A - b * mc + 0.6, 2.5);
    return {
      metrics:[
        [L("拟合 b","Fitted b"), bFit.toFixed(3), ""],
        [L("b 偏差","b offset"), dev.toFixed(3), ""],
        [L("30 km 指数 I","Index I at 30 km"), I30.toFixed(2), ""]
      ],
      insight:L("拟合 b = "+bFit.toFixed(3)+"（真值 "+b.toFixed(2)+"），偏差 "+dev.toFixed(3)+"，σ = "+sigmaB.toFixed(3)+"；I(30 km) = "+I30.toFixed(2)+"，M0 = "+moment.toExponential(2)+" N·m。","Fitted b = "+bFit.toFixed(3)+" (true "+b.toFixed(2)+"), offset "+dev.toFixed(3)+", σ = "+sigmaB.toFixed(3)+"; I(30 km) = "+I30.toFixed(2)+", M0 = "+moment.toExponential(2)+" N·m."),
      chart:{
        x:L("震级 M","Magnitude M"),
        y:L("log10 N(≥M)","log10 N(≥M)"),
        xlim:[1.8, 6.6],
        ylim:[0, yTop],
        series:[
          {name:L("合成累计","Synthetic"),points:rawPts,color:"#db602a",dots:true},
          {name:L("理论","Theory"),points:theoryPts,color:"#2563eb",dash:true},
          {name:L("拟合","Fit"),points:fitPts,color:"#008678"}
        ],
        markers:[{x:mc, y:Math.max(A - b * mc, 0), label:"Mc"}]
      },
      paint(g){
        g.rect(20, 20, 560, 280, "#edf4ff", "none");
        // 左侧 G-R 面板
        const Lx = 70, Rx = 305, Ty = 66, By = 258;
        g.text(180, 38, L("累计频度 G-R","Cumulative G-R"), "#192f4b", 17);
        g.arrow(Lx, By, Lx, Ty, "#192f4b", 2);
        g.arrow(Lx, By, Rx, By, "#192f4b", 2);
        g.text(Lx - 6, Ty - 12, L("log N","log N"), "#192f4b", 16, "left");
        g.text(Rx - 2, By + 20, "M", "#192f4b", 16, "right");
        const minM2 = mc - 0.1, maxM2 = maxEst + 0.4;
        const mx = m => Lx + (m - minM2) / (maxM2 - minM2) * (Rx - Lx - 8);
        const my = y => By - (Math.max(y, 0) / yTop) * (By - Ty - 8);
        const linePts = [], fitPts2 = [];
        for (let i = 0; i <= 40; i++) {
          const m = minM2 + (i / 40) * (maxM2 - minM2);
          const yTh = A - b * m;
          const yFit = intercept + slope * m;
          if (yTh >= 0) linePts.push([mx(m), my(yTh)]);
          if (yFit >= 0) fitPts2.push([mx(m), my(yFit)]);
        }
        g.path(linePts, "#2563eb", 2.4, "none");
        for (const p of rawPts) g.circle(mx(p[0]), my(p[1]), 2.2, "#db602a", "none");
        g.path(fitPts2, "#008678", 2.0);
        const mcX = mx(mc);
        g.line(mcX, Ty, mcX, By, "#008678", 2, true);
        g.text(mcX + 6, Ty + 14, "Mc", "#008678", 16, "left");
        g.text(180, 278, L("拟合 b = ","Fitted b = ")+bFit.toFixed(2), "#008678", 16);
        // 右侧烈度面板
        const Lx2 = 365, Rx2 = 578, Ty2 = 66, By2 = 258;
        g.text(472, 38, L("指数衰减","Index decay"), "#192f4b", 17);
        g.arrow(Lx2, By2, Lx2, Ty2, "#192f4b", 2);
        g.arrow(Lx2, By2, Rx2, By2, "#192f4b", 2);
        g.text(Lx2 - 6, Ty2 - 12, "I", "#192f4b", 16, "left");
        g.text(Rx2 - 2, By2 + 20, "r (km)", "#192f4b", 16, "right");
        const minR = 5, maxR = 200, minI = 3, maxI = Math.max(12, I0_10 - 3.5 * Math.log10(minR / 10) + 0.6);
        const rx = r => Lx2 + (Math.log10(r) - Math.log10(minR)) / (Math.log10(maxR) - Math.log10(minR)) * (Rx2 - Lx2 - 8);
        const ry = I => By2 - (Math.max(Math.min(I, maxI), minI) - minI) / (maxI - minI) * (By2 - Ty2 - 8);
        const ipts = [];
        for (let r = minR; r <= maxR; r += 5) {;
          const Ival = I0_10 - 3.5 * Math.log10(r / 10);
          if (Ival >= minI && Ival <= maxI) ipts.push([rx(r), ry(Ival)]);
        }
        g.path(ipts, "#854bc7", 2.4);
        const r30x = rx(30), I30y = ry(I30);
        g.line(r30x, Ty2, r30x, By2, "#db602a", 2, true);
        g.circle(r30x, I30y, 4.5, "#db602a", "none");
        g.text(r30x + 8, I30y - 14, "I="+I30.toFixed(1), "#db602a", 16, "left");
        const rm = minR + (maxR - minR) * (0.1 + 0.8 * t);
        const mt = I0_10 - 3.5 * Math.log10(rm / 10);
        const mtY = ry(mt);
        const cy = Math.max(Ty2, Math.min(By2, mtY));
        g.circle(rx(rm), cy, 4, "#2563eb", "none");
        g.text(rx(rm) + 10, cy + 18, "r="+rm.toFixed(0), "#2563eb", 16);
      }
    };
  },
  quiz:{
    q:L("同一震级下，把震中距从 10 km 增到 100 km，按 I = 3.5 + 1.5Mw − 3.5log10(r/10)，烈度变化最接近？","At fixed magnitude, moving from 10 km to 100 km, by I = 3.5 + 1.5Mw − 3.5log10(r/10), intensity changes by about?"),
    options:[
      L("降低约 3.5 度","Drops about 3.5"),
      L("升高约 1.5 度","Rises about 1.5"),
      L("不变，因震级相同","Unchanged, since magnitude is fixed")
    ],
    correct:0,
    why:L("log10(100/10)=1，衰减项多乘 3.5，烈度因此下降约 3.5 度；震级不变意味着地震只释放一次能量，而烈度是随地点而变。","log10(100/10)=1, so the decay term adds 3.5 and intensity drops by ≈3.5; a fixed magnitude is one event, but intensity is a site property.")
  }
}));

;
register("9.8", L => ({
  question: L("有限断层子源如何叠加成远场波形？", "How do contributions from a finite fault combine in the far field?"),
  intro: L("把断层切成许多小块，每块按破裂到达先后滑动，各子源到台站的距离近似相同。改变网格密度、破裂速度比与上升时间，观察合成波形如何随子源求和变化，理解双侧破裂的延迟叠加与网格分辨率。", "Divide a fault into many small patches; each slips at its own onset time, and all patches have nearly the same station distance. Vary grid density, rupture-speed ratio and rise time to see how the summed waveform changes and to understand bilateral rupture delays and grid resolution."),
  formula: L("M₀ = μ L W D̄，  u(t) ∝ Σ Dᵢ ṡ(t−τᵢ)，τᵢ = |xᵢ|/vr", "M₀ = μ L W D̄ ,  u(t) ∝ Σ Dᵢ ṡ(t−τᵢ), τᵢ = |xᵢ|/vr"),
  derivation: L("断层长 Lf、宽 W=12 km 划成 N×N 个子源，每块面积 A = Lf·W/N²，滑移 Dᵢ，刚度 μ=30 GPa，总矩为各子源 μADᵢ 之和，与网格数无关。子源 i 的起始延迟 τᵢ=|xᵢ|/vr，xᵢ 为其沿走向到断层中心的距离（双向破裂起点居中，台站垂直走向且远场时各子源距离 r 近似相等）。远场位移正比于各子源滑移率脉冲叠加 ΣDᵢṡ(t−τᵢ)，公共因子 1/r 抵消，经单位峰值归一后得到位移波形，用于检验网格加密后形状是否稳定。", "A fault of length Lf and width W=12 km is split into N×N patches, each with area Lf·W/N², slip Dᵢ and μ=30 GPa; total moment sums μADᵢ and is independent of N. Onset delay τᵢ=|xᵢ|/vr, where xᵢ is along-strike distance from the fault center (bilateral rupture from the center; a far-field station perpendicular to strike sees nearly equal r). Far-field displacement is proportional to ΣDᵢṡ(t−τᵢ); the common factor 1/r cancels, and the unit-peak normalized displacement waveform tests shape convergence with N."),
  limits: L("假设均质弹性介质、台站远大于断层尺度（远场点源）、矩形断层、滑移率脉冲为三角形。垂直走向观测时，偶数 N 的网格以子源中心计时，理论支撑宽度为 (1−2/N)·Lf/(2vr)+tr。网格加密时该宽度趋近 Lf/(2vr)+tr。含近场项、震源时间函数细节、场地效应与散射时需更完整建模。子源到台站的真实距离差异未计入；反演中台站方位与距离覆盖不足会模糊破裂方向与滑移分布，正则化强度过小放大噪声、过大压平细节，二者共同决定可分辨最小子源尺度。各子源均匀滑移1 m，忽略辐射花样差别。实测持时指归一化振幅首次到末次超过峰值5%的时间差，通常短于理论支撑宽度。", "Assumes homogeneous elastic medium, stations far beyond fault size, rectangular fault, triangular slip-rate pulse. Observing perpendicular to strike with finite rise time, the theoretical support for even N using patch centers is (1−2/N)·Lf/(2vr)+tr. This tends to Lf/(2vr)+tr as N→∞. Near-field terms, detailed source time function, site effects and scattering require fuller modeling. True station-distance differences among patches are neglected; in inversion, limited azimuthal/distance coverage of stations blurs rupture direction and slip distribution, and regularization that is too weak amplifies noise while too strong smooths detail, jointly setting the resolvable minimum patch scale. Each patch slips 1 m. Radiation-pattern differences are ignored. Measured duration spans the first and last samples above 5% of the peak, so it is usually shorter than the theoretical support."),
  steps: [
    L("设 Lf=20 km、vr/β=0.80、N=16、tr=1 s，记录总矩与波形持续时间，并与 Lf/(2vr)+tr=20/(2×0.8×3.5)+1≈4.57 s 比较。", "Set Lf=20 km, vr/β=0.80, N=16, tr=1 s; note total moment and waveform duration and compare with Lf/(2vr)+tr = 20/(2×0.8×3.5)+1 ≈ 4.57 s."),
    L("把 N 由 8 增到 32、64，观察波形峰值时刻与形状是否趋于稳定；再把 vr/β 由 0.60 调到 0.90，确认波形变窄。", "Increase N from 8 to 32 and 64 to see whether peak time and shape stabilize; then vary vr/β from 0.60 to 0.90 and confirm the pulse narrows."),
    L("恢复 Lf=20 km、vr/β=0.80、N=16。将 tr 从 0.2 s 增至 5 s，比较离散支撑宽度和 5% 阈值持时。tr=5 s 时前者是 3.125+5=8.125 s，后者约 7.02 s。观察波形两端哪些部分低于阈值。", "Restore Lf=20 km, vr/β=0.80 and N=16. Raise tr from 0.2 s to 5 s and compare discrete support with the 5% duration. At tr=5 s the support is 3.125+5=8.125 s and the measured duration is about 7.02 s. Identify the parts of the waveform below threshold at each end.")
  ],
  notes: [],
  controls: [
    {id:"Lf", label:L("断层长度", "Fault length"), unit:"km", min:5, max:40, step:1, value:20},
    {id:"N", label:L("网格子源数", "Grid N"), unit:"", min:4, max:64, step:4, value:16},
    {id:"vfrac", label:L("破裂速度比 vr/β", "Rupture ratio vr/β"), unit:"", min:0.6, max:0.9, step:0.05, value:0.8},
    {id:"tr", label:L("上升时间", "Rise time"), unit:"s", min:0.1, max:5, step:0.1, value:1}
  ],
  presets: [
    {label:L("均匀粗网格", "Coarse uniform"), values:{Lf:20, N:8, vfrac:0.8, tr:1}},
    {label:L("慢破裂长子源", "Slow long fault"), values:{Lf:30, N:32, vfrac:0.65, tr:2}}
  ],
  scene: L("子源延迟与波形示意", "Sub-source delay and waveform"),
  plot: L("合成远场位移波形", "Synthetic far-field displacement"),
  animate: false,
  compute({Lf, N, vfrac, tr}, t) {
    const beta = 3.5;
    const vr = vfrac * beta;
    const mu = 3.0e10;
    const W = 12;
    const D = 1.0;

    const maxRuptureTravel = Lf / 2;
    const predDur = maxRuptureTravel / vr;
    const Tmax = Math.min(60, Math.max(8, predDur + tr * 2 + 3));
    const dt = Tmax / 600;
    const nT = 601;
    const wave = new Array(nT).fill(0);

    const sub = [];
    const totalPatches = N * N;
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++) {
        const xs = ((i + 0.5) / N - 0.5) * Lf;
        const ys = ((j + 0.5) / N - 0.5) * W;
        const tau = Math.abs(xs) / vr;
        sub.push({xs, ys, tau});
      }
    }

    const wgt = D / totalPatches;

    for (const s of sub) {
      const i0 = Math.max(0, Math.floor(s.tau / dt));
      const i1 = Math.min(nT - 1, Math.ceil((s.tau + tr) / dt));
      for (let k = i0; k <= i1; k++) {
        const tl = k * dt - s.tau;
        if (tl < 0 || tl > tr) continue;
        const half = tr / 2;
        const shape = (tl <= half) ? (tl / (half * half)) : ((tr - tl) / (half * half));
        wave[k] += wgt * shape;
      }
    }

    let peak = 0;
    for (let k = 0; k < nT; k++) {
      const a = Math.abs(wave[k]);
      if (a > peak) peak = a;
    }
    if (peak > 0) for (let k = 0; k < nT; k++) wave[k] /= peak;

    let tFirst = 0, tLast = 0;
    for (let k = 0; k < nT; k++) {
      if (Math.abs(wave[k]) > 0.05) { tFirst = k * dt; break; }
    }
    for (let k = nT - 1; k >= 0; k--) {
      if (Math.abs(wave[k]) > 0.05) { tLast = k * dt; break; }
    }
    const duration = tLast - tFirst;

    const momentVal = mu * (Lf * W * 1e6) * D;

    const metrics = [
      [L("总矩 M₀", "Total M₀"), momentVal.toExponential(2), "N·m"],
      [L("5% 阈值持时", "5% duration"), duration.toFixed(2), "s"],
      [L("Lf/(2vr)", "Lf/(2vr)"), predDur.toFixed(2), "s"],
      [L("最大子源延迟", "Max sub-source delay"), ((N - 1) / N * predDur).toFixed(2), "s"]
    ];

    const stride = 1;
    const pts = [];
    for (let k = 0; k < nT; k += stride) {
      pts.push([parseFloat((k * dt).toFixed(3)), parseFloat(wave[k].toFixed(4))]);
    }

    const discreteSupport = (1 - 2 / N) * predDur + tr;
    const insight = L(
      "Lf=" + Lf + " km、vr=" + vr.toFixed(2) + " km/s 给出 Lf/(2vr)=" + predDur.toFixed(2) + " s；N=" + N + " 时实测波形持续 " + duration.toFixed(2) + " s，离散网格理论支撑宽度为 (1−2/N)·" + predDur.toFixed(2) + "+" + tr.toFixed(1) + "=" + discreteSupport.toFixed(2) + " s，N→∞ 趋近 " + (predDur + tr).toFixed(2) + " s。vr/β=" + vfrac.toFixed(2) + " 越大，脉冲越窄。",
      "Lf=" + Lf + " km and vr=" + vr.toFixed(2) + " km/s give Lf/(2vr)=" + predDur.toFixed(2) + " s; with N=" + N + " the measured duration is " + duration.toFixed(2) + " s, discrete-grid theoretical support is (1−2/N)·" + predDur.toFixed(2) + "+" + tr.toFixed(1) + "=" + discreteSupport.toFixed(2) + " s, approaching " + (predDur + tr).toFixed(2) + " s as N→∞. Larger vr/β=" + vfrac.toFixed(2) + " narrows the pulse."
    );

    function paint(g) {
      const heatX = 24, heatY = 60, heatW = 224, heatH = 208;
      g.rect(heatX, heatY, heatW, heatH, "#edf4ff", "#192f4b", 2);
      g.text(heatX + heatW / 2, 22, L("子源起始延迟热图", "Sub-source onset delay"), "#192f4b", 16, "center");
      const cellW = heatW / N, cellH = heatH / N;
      const maxTau = Math.max(1e-3, (Lf / 2) / vr);
      for (const s of sub) {
        const col = Math.min(N - 1, Math.max(0, Math.floor((s.xs + Lf / 2) / Lf * N)));
        const row = Math.min(N - 1, Math.max(0, Math.floor((s.ys + W / 2) / W * N)));
        const f = Math.min(1, Math.max(0, s.tau / maxTau));
        const rcol = Math.round(37 + (219 - 37) * f);
        const gcol = Math.round(99 + (96 - 99) * f);
        const bcol = Math.round(235 + (42 - 235) * f);
        g.rect(heatX + col * cellW, heatY + (N - 1 - row) * cellH, Math.max(0.7, cellW - 0.4), Math.max(0.7, cellH - 0.4), "rgb(" + rcol + "," + gcol + "," + bcol + ")");
      }
      g.text(heatX + 6, heatY + heatH + 22, L("走向跨度 " + Lf.toFixed(1) + " km", "Span " + Lf.toFixed(1) + " km"), "#192f4b", 16, "left");
      g.text(heatX + heatW - 6, heatY + heatH + 45, L("宽 W=12 km", "Width W=12 km"), "#192f4b", 16, "right");

      const schX = 298, schY = 64, schW = 282, schH = 200;
      g.rect(schX, schY, schW, schH, "#f0f5f9", "#192f4b", 2);
      g.text(schX + schW / 2, 22, L("延迟 τ 随 |x| 变化", "Delay τ vs |x|"), "#192f4b", 16, "center");
      g.arrow(schX + 30, schY + schH - 34, schX + schW - 20, schY + schH - 34, "#192f4b", 2);
      g.arrow(schX + 30, schY + schH - 34, schX + 30, schY + 28, "#192f4b", 2);
      g.text(schX + schW - 16, schY + schH - 16, "|x| (km)", "#192f4b", 16, "right");
      g.text(schX + 40, schY + 34, "τ (s)", "#192f4b", 16, "left");
      const xMax = Lf / 2;
      const yMax = maxTau;
      let prevX = null, prevY = null;
      const uniqueDelays = [];
      const seenSet = {};
      for (const s of sub) {
        const key = Math.round(s.xs * 1000) / 1000;
        if (!seenSet[key]) {
          seenSet[key] = true;
          uniqueDelays.push(s);
        }
      }
      uniqueDelays.sort((a, b) => Math.abs(a.xs) - Math.abs(b.xs));
      for (const s of uniqueDelays) {
        const ax = Math.abs(s.xs);
        const px = schX + 36 + (ax / xMax) * (schW - 62);
        const py = schY + schH - 36 - (s.tau / yMax) * (schH - 70);
        if (prevX !== null) g.line(prevX, prevY, px, py, "#2563eb", 2);
        prevX = px;
        prevY = py;
      }
      g.circle(schX + 36, schY + schH - 36, 4, "#db602a", "none", 1);
      g.text(schX + 46, schY + schH - 18, "0", "#192f4b", 16, "left");
      g.text(schX + schW / 2, schY + schH + 24, "vr/β=" + vfrac.toFixed(2) + ", tr=" + tr.toFixed(1) + " s", "#192f4b", 16, "center");
    }

    return {
      metrics,
      insight,
      chart: {
        x: L("时间 (s)", "Time (s)"),
        y: L("归一化远场位移", "Normalized far-field displacement"),
        xlim: [0, Tmax],
        series: [
          {name: L("合成波形", "Synthetic"), points: pts, color: "#2563eb", dots: false},
          {name: L("5% 阈值", "5% threshold"), points: [[0,0.05],[Tmax,0.05]], color: "#db602a", dash:true}
        ],
        markers:[{x:tFirst,y:0.05,label:"t₁"},{x:tLast,y:0.05,label:"t₂"}]
      },
      paint
    };
  },
  quiz: {
    q: L("某断层长 20 km，β=3.5 km/s，从中心双向破裂 vr=0.8β，上升时间 1 s，垂直走向远场观测。按连续断层模型，不设振幅阈值，理论总持时约为多少秒？", "A 20 km fault ruptures bilaterally from its center at 0.8β with β=3.5 km/s and 1 s rise time, observed perpendicular to strike in the far field. For a continuous fault with no amplitude threshold, what is the theoretical total duration?"),
    options: [
      L("约 4.6 s", "About 4.6 s"),
      L("约 7.1 s", "About 7.1 s"),
      L("约 8.1 s", "About 8.1 s")
    ],
    correct: 0,
    why: L("双向破裂每侧传播 Lf/2=10 km，延迟范围 Lf/(2vr)=10/(0.8×3.5)=3.57 s；叠加 tr=1 s 后约为 4.6 s。7.1 s 是单向 Lf/vr 且未加 tr；8.1 s 是单向加 tr。", "Bilateral rupture spans Lf/2=10 km, giving delay range Lf/(2vr)=10/(0.8×3.5)=3.57 s; adding tr=1 s yields about 4.6 s. 7.1 s is unilateral Lf/vr without tr; 8.1 s is unilateral plus tr.")
  }
}));

;
register("9.9", L => ({
  question:L("断层摩擦热如何影响地表热流？","How does fault heating affect surface heat flow?"),
  intro:L("调节断层平均摩擦剪应力和长期滑速，再用深度 H 与观测带宽度 W 把断面发热功率换算为地表带平均热流增量。用地表增量与给定的背景热流比较。","Vary long-term shear stress and slip rate. Use fault depth H and surface averaging width W to convert fault heating into a mean surface heat-flow anomaly. Compare that surface anomaly with the background."),
  formula:L("q = τ·v，v[m/s] = v₀[mm/a]×10⁻³/(365.25×86400)","q = τ·v, v[m/s] = v₀[mm/yr]×10⁻³/(365.25×86400)"),
  derivation:L("设 τ 为断层长期平均摩擦剪应力，单位 Pa；v 为长期平均滑移速率，单位 m/s。每年毫米级滑速须换算为 v = v₀×10⁻³/(365.25×86400) m/s。单位断面积上的摩擦热功率密度为 q = τ·v，单位 W/m²。将断层近似为自地表延至深度 H、沿走向无限长的竖直热源，取恒温地表、均匀半空间与稳态二维传导。距断层 x 处的热流增量为 q_f∫₀ᴴ z/[π(x²+z²)] dz = q_f ln(1+H²/x²)/(2π)。中心处有可积奇点，对宽 W 的对称带取平均，令 u=2H/W，得 q_s=q_f[ln(1+u²)+2u arctan(1/u)]/(2π)。地表实测热流还受三维传导、孔隙水对流和背景构造热的共同影响，因此只可与参考背景热流作量级比较，不能直接等同。","Let τ be the long-term mean frictional shear stress on the fault, in Pa, and v the long-term average slip rate, in m/s. A rate of a few millimetres per year becomes v = v₀×10⁻³/(365.25×86400) m/s. The frictional heat-power density on a unit fault area is q = τ·v, in W/m². Model a vertical heat source extending infinitely along strike from the surface to depth H in a homogeneous half-space with a fixed surface temperature. Under steady 2-D conduction the excess flux at distance x is q_f∫₀ᴴ z/[π(x²+z²)] dz = q_f ln(1+H²/x²)/(2π). Averaging the integrable singularity across a centered strip of width W yields q_s=q_f[ln(1+u²)+2u arctan(1/u)]/(2π), u=2H/W. Surface heat flow is further affected by 3-D conduction, pore-water advection and the background tectonic budget, so the prediction is only an order-of-magnitude comparison, not the observed surface heat flow itself."),
  limits:L("假设：单一长走滑断层、长期稳态滑动、纯摩擦产热，忽略孔隙流体压降低有效正应力、热对流、破裂冷却、沉积背景变化与浅层热水循环；τ 为整个孕震深度平均的摩擦剪应力，不含单次地震应力降的扣除。适用：断层长度几至上百千米、滑速在每年 0.1–100 mm 的长期尺度；失效：单次大震瞬态热脉冲、高滑速蠕滑段及地热区强流体循环。比较地表热流时须显式减去背景值并用同一空间尺度平均，不能把断面功率直接当作观测异常。","Assumptions: a single long strike-slip fault, steady long-term slip, purely frictional heating, ignoring pore-pressure reduction of effective normal stress, heat advection, fracture cooling, sedimentary background variation and shallow hydrothermal circulation. τ is the average frictional shear stress over the seismogenic depth, without subtracting any single-quake stress drop. Valid for faults from a few to hundreds of km and slip rates from 0.1 to 100 mm per year; invalid for single-quake transient pulses, fast creep segments or geothermal areas with strong fluid flow. Comparison with surface heat flow requires explicit background removal and averaging over the same spatial scale; fault-plane power cannot be taken directly as the observed anomaly."),
  steps:[
    L("设 τ = 30 MPa、滑速 35 mm/年，验证断面热功率密度为 33.3 mW/m²；将 τ 降至 10 MPa，再看热功率降至约 11 mW/m²，说明低剪应力是天然解释之一。","Set τ = 30 MPa and slip rate 35 mm/yr to verify q ≈ 33.3 mW/m²; lower τ to 10 MPa and see q ≈ 11 mW/m², showing that low shear stress is one natural explanation."),
    L("固定 τ = 30 MPa，把滑速从 1 mm/年 升到 100 mm/年，q 应线性地由约 0.95 mW/m² 升到 95 mW/m²，证明滑速对热预算的控制。","Fix τ = 30 MPa and raise slip rate from 1 to 100 mm/yr; q should rise linearly from about 0.95 to 95 mW/m², proving the rate control on the heat budget."),
    L("令滑速为 35 mm/年，H=12 km、W=2 km，把 τ 从 5 MPa 提高到 50 MPa。读取绿色地表带增量 q_s 首次超过 40 mW/m² 时的 τ，再增大 W 比较。背景值仅作量级参照。","Set the slip rate to 35 mm/yr, H=12 km and W=2 km. Increase τ from 5 to 50 MPa. Read the first τ at which the green surface excess q_s exceeds 40 mW/m². Widen the zone and repeat. The background only provides a scale for comparison.")
  ],
  notes:[],
  controls:[
    {id:"tau",label:L("平均摩擦剪应力","Mean friction shear"),unit:"MPa",min:5,max:50,step:1,value:30},
    {id:"v",label:L("滑移速率","Slip rate"),unit:"mm/yr",min:1,max:100,step:1,value:35},
    {id:"h",label:L("断层下倾宽度","Downdip width"),unit:"km",min:1,max:30,step:0.5,value:12},
    {id:"w",label:L("地表带宽度","Surface zone width"),unit:"km",min:0.5,max:50,step:0.5,value:2}
  ],
  presets:[
    {label:L("圣安德烈亚斯","San Andreas"),values:{tau:30,v:35,h:12,w:2}},
    {label:L("弱断层","Weak fault"),values:{tau:10,v:20,h:10,w:3}},
    {label:L("快速板块","Fast plate"),values:{tau:40,v:80,h:15,w:5}}
  ],
  scene:L("断层带产热与缓慢滑移机制","Fault-zone heating and slow-slip mechanism"),
  plot:L("地表增量 q_s、断面发热 q_f 与地表背景","Surface excess q_s, fault heating q_f and surface background"),
  animate:false,
  compute({tau,v,h,w}, t){
    const vMps = v * 1e-3 / (365.25 * 86400);
    const tauPa = tau * 1e6;
    const qf = tauPa * vMps;
    const qfMw = qf * 1e3;
    const Hkm = Math.max(h, 1);
    const Wkm = Math.max(w, 0.5);
    const u = 2 * Hkm / Wkm;
    const spread = (Math.log1p(u*u) + 2*u*Math.atan(1/u))/(2*Math.PI);
    const qsMw = qfMw * spread;
    const muRatio = tau / 50;
    const vCmYr = v * 0.1;
    const heatingPerKmMw = qfMw * 1e3;
    const annualDisp = v;
    const seriesHeat = [];
    const n = 45;
    for(let i = 0; i <= n; i++){
      const tauVal = 5 + i * (45 / n);
      const qValMw = (tauVal * 1e6 * vMps) * 1e3;
      seriesHeat.push([tauVal, qValMw]);
    }
    const seriesZone = [];
    for(let i = 0; i <= n; i++){
      const tauVal = 5 + i * (45 / n);
      const qValMw = (tauVal * 1e6 * vMps) * 1e3 * spread;
      seriesZone.push([tauVal, qValMw]);
    }
    const maxY = Math.max(170, 1.1 * qsMw * 50 / tau);
    return {
      metrics:[
        [L("断面热功率 q","Fault-plane heat power"), qfMw.toFixed(2), "mW/m²"],
        [L("地表热流增量 q_s","Surface excess q_s"), qsMw.toFixed(2), "mW/m²"],
        [L("剪应力比值","Stress ratio"), muRatio.toFixed(3), "τ / 50 MPa"]
      ],
      insight:L(
        "断面发热 q_f = "+qfMw.toFixed(2)+" mW/m²。对 "+Wkm+" km 宽的地表带取平均，增量 q_s = "+qsMw.toFixed(2)+" mW/m²，约为地表背景 40 mW/m² 的 "+(qsMw/40).toFixed(2)+" 倍。",
        "Fault heating q_f = "+qfMw.toFixed(2)+" mW/m². The mean surface excess across "+Wkm+" km is "+qsMw.toFixed(2)+" mW/m², about "+(qsMw/40).toFixed(2)+" times the 40 mW/m² surface background."
      ),
      chart:{
        x:L("剪应力 τ (MPa)","Shear stress τ (MPa)"),
        y:L("热功率密度 (mW/m²)","Heat-power density (mW/m²)"),
        series:[
          {name:L("断面 q_f","Fault-plane q_f"),points:seriesHeat,color:"#2563eb"},
          {name:L("带内 q_s","Zone q_s"),points:seriesZone,color:"#008678",dash:true},
          {name:L("参考背景","Reference background"),points:[[5,40],[50,40]],color:"#db602a",dash:true}
        ],
        markers:[{x:tau,y:qsMw,label:L("当前 q_s","Current q_s")}],
        xlim:[0,52],ylim:[0,maxY]
      },
      paint(g){
        g.rect(0,0,600,320,"#f0f5f9");
        g.rect(40,60,520,110,"#edf4ff","#2563eb",2);
        g.line(40,115,560,115,"#008678",3,true);
        const heatColor = qsMw >= 40 ? "#db602a" : "#008678";
        const arrowN = 4;
        for(let i=0;i<arrowN;i++){
          const x = 70 + i * 46;
          g.arrow(x,138,x,80,heatColor,2);
        }
        for(let i=0;i<arrowN;i++){
          const x = 70 + i * 46;
          g.circle(x,138,5,"#db602a","#db602a",1);
        }
        g.arrow(265,175,293,175,"#854bc7",2);
        g.text(300,92,L(qsMw >= 40 ? "地表增量 ≥ 40" : "地表增量 < 40", qsMw >= 40 ? "Surface excess ≥ 40" : "Surface excess < 40"),heatColor,16,"left");
        g.text(300,133,L("q_f = τ·v","q_f = τ·v"),"#192f4b",18,"left");
        g.circle(250,175,16,"#db602a","#854bc7",2);
        g.text(250,175,"τ","#ffffff",16,"center");
        const dx = 10 + v * 1.3;
        g.arrow(298,175,298 + dx,175,"#db602a",3);
        g.text(310 + dx,161,L("断层滑移 v","slip v"),"#db602a",16,"left");
        g.text(52,220,L("断面 q_f = " + qfMw.toFixed(1) + " mW/m²","Fault-plane q_f = " + qfMw.toFixed(1) + " mW/m²"),"#008678",16,"left");
        g.text(52,245,L("带内 q_s≈" + qsMw.toFixed(1) + " mW/m²（量级示意）","Zone q_s≈" + qsMw.toFixed(1) + " mW/m² (order of magnitude)"),"#854bc7",16,"left");
        g.text(52,270,L("参考背景 40 mW/m²","Reference background 40 mW/m²"),"#db602a",16,"left");
        g.text(540,48,L("H=" + Hkm + " km, W=" + Wkm + " km","H=" + Hkm + " km, W=" + Wkm + " km"),"#192f4b",16,"right");

      }
    };
  },
  quiz:{
    q:L("若 τ = 30 MPa、长期滑速 35 mm/年，单位断面积的摩擦热功率密度约为？","For τ = 30 MPa and a long-term slip rate of 35 mm/yr, the frictional heat-power density per unit fault area is about?"),
    options:[
      L("33 mW/m²","33 mW/m²"),
      L("0.33 W/m²","0.33 W/m²"),
      L("3.3 W/m²","3.3 W/m²")
    ],
    correct:0,
    why:L("v = 35×10⁻³/(365.25×86400) ≈ 1.11×10⁻⁹ m/s；q = τv = 30×10⁶ Pa × 1.11×10⁻⁹ m/s ≈ 0.033 W/m² = 33 mW/m²。","v = 35×10⁻³/(365.25×86400) ≈ 1.11×10⁻⁹ m/s; q = τv = 30×10⁶ Pa × 1.11×10⁻⁹ m/s ≈ 0.033 W/m² = 33 mW/m².")
  }
}));

;
register("9.10", L => ({
  question:L("双力偶震源如何由矩张量算到波形？","How does a double-couple moment tensor shape seismic waveforms?"),
  intro:L("取一个已知纯双力偶矩张量，把标量地震矩、应力降、S 波辐射花样和破裂方向性一次算清。调四个参数复现参考算例，再改破裂方向对比脉冲压缩与展宽。","Take a known pure double couple moment tensor and compute its scalar moment, stress drop, S-wave radiation pattern and rupture directivity in one pass. Tune four parameters to reproduce the reference case, then change the rupture direction to compare pulse compression and broadening."),
  formula:L("M0=(M1−M3)/2,  Δσ=7M0/(16a³),  D=|1−(vr/β)cosθ|⁻¹,  E_R=η_R·Δσ·M0/(2μ)","M0=(M1−M3)/2,  Δσ=7M0/(16a³),  D=|1−(vr/β)cosθ|⁻¹,  E_R=η_R·Δσ·M0/(2μ)"),
  derivation:L("主值 M1≥M2≥M3 取自矩张量，M0 是平均标量矩；纯双力偶令 M2=0。等效圆破裂半径 a 与平均应力降 Δσ 按 Eshelby 静态圆盘模型相连，Δσ=7M0/(16a³)。垂直走滑断层沿走向破裂、水平出射 SH 波时，远场振幅正比于辐射系数 R=cos2θ 与方向性因子 D=|1−(vr/β)cosθ|⁻¹，θ 为台站相对破裂方向的方位角。总辐射能 E_R=η_R·Δσ·M0/(2μ) 是对各方向贡献的平均，不随 θ 改变；圆盘模型仅用于静态应力降，方向性使用单侧沿走向线源。所有量先换算为 SI 再显示为 MPa、10¹³ J、cm。","Take principal values M1≥M2≥M3; M0 is the average scalar moment, and a pure double couple sets M2=0. The equivalent circular rupture radius a and mean stress drop Δσ follow the Eshelby static circular model, Δσ=7M0/(16a³). For a vertical strike-slip fault rupturing along strike and emitting horizontal SH waves, the far-field amplitude is proportional to the radiation coefficient R=cos2θ and the directivity factor D=|1−(vr/β)cosθ|⁻¹, where θ is the station azimuth from the rupture direction. Total radiated energy E_R=η_R·Δσ·M0/(2μ) averages over all directions, independent of θ; The disk model is used only for static stress drop; directivity uses a unilateral line source along strike. All quantities are computed in SI and displayed as MPa, 10¹³ J, and cm."),
  limits:L("假设纯双力偶、均匀全空间、μ=30 GPa、β=3.5 km/s、等效静态圆盘、沿走向匀速单侧线源；忽略自由表面、衰减与有限频率效应。vr/β 必须小于 1，否则近破裂方向 D 发散。能量公式适用于地震效率 η_R≤1，不用于估计热流上限。","Assumes pure double couple, uniform whole space, μ=30 GPa, β=3.5 km/s, equivalent static disk and constant-speed unilateral line rupture along strike; free surface, attenuation and finite-frequency effects are ignored. vr/β must stay below 1, otherwise D diverges near the rupture direction. The energy formula applies for seismic efficiency η_R≤1 and is not used to estimate any heat flow bound."),
  steps:[
    L("令 M0=4.0×10¹⁷ N·m、a=2.0 km、μ=30 GPa，核对应力降 21.88 MPa、圆盘平均滑移 16Δσa/(7πμ)≈106.1 cm、矩震级 5.67。","Set M0=4.0×10¹⁷ N·m, a=2.0 km, μ=30 GPa; verify stress drop 21.88 MPa, disk mean slip 16Δσa/(7πμ)≈106.1 cm, moment magnitude 5.67."),
    L("令 vr/β=0.6、θ=60°、η_R=0.5，得 D=1.43、E_R=7.292×10¹³ J；改 vr/β=0.8、θ=0°（破裂前方）再算，D=5.0、E_R 不变，比较脉冲宽度与辐射系数 R。","Set vr/β=0.6, θ=60°, η_R=0.5; get D=1.43, E_R=7.29×10¹³ J. Change to vr/β=0.8, θ=0° (ahead of rupture), D=5.0, E_R unchanged; compare pulse widths and radiation coefficient R.")
  ],
  notes:[],
  controls:[
    {id:"M0",label:L("标量地震矩","Scalar moment"),unit:"10^17 N·m",min:1,max:10,step:0.5,value:4},
    {id:"a",label:L("等效破裂半径","Equivalent radius"),unit:"km",min:0.5,max:4,step:0.1,value:2},
    {id:"vr",label:L("破裂速度比","Rupture speed ratio"),unit:"vr/β",min:0.1,max:0.9,step:0.05,value:0.6},
    {id:"th",label:L("台站方位角","Station azimuth"),unit:"°",min:0,max:180,step:5,value:60}
  ],
  presets:[
    {label:L("参考算例","Reference case"),values:{M0:4,a:2,vr:0.6,th:60}},
    {label:L("反向破裂","Opposite rupture"),values:{M0:8,a:1.5,vr:0.35,th:120}},
    {label:L("前方压缩","Forward compression"),values:{M0:3.5,a:2.5,vr:0.8,th:0}}
  ],
  scene:L("双力偶节面与台站方向性几何","Double couple nodal planes and station directivity geometry"),
  plot:L("远场 S 波方向性脉冲波形","Far-field S directivity pulse waveform"),
  animate:false,
  compute({M0,a,vr,th}, t) {
    const cM0 = Math.min(10, Math.max(1, Number(M0) || 4));
    const ca = Math.min(4, Math.max(0.5, Number(a) || 2));
    const cvr = Math.min(0.9, Math.max(0.1, Number(vr) || 0.6));
    const thNum = Number(th);
    const cth = Math.min(180, Math.max(0, Number.isFinite(thNum) ? thNum : 60));
    const Mr = cM0 * 1e17;
    const ar = ca * 1e3;
    const mu = 30e9;
    const eta = 0.5;
    const dur = 0.10;
    const area = Math.PI * ar * ar;
    const dsigma = 7 * Mr / (16 * Math.pow(ar, 3));
    const sigmaMPa = dsigma / 1e6;
    const theta = cth * Math.PI / 180;
    const cosTheta = Math.cos(theta);
    const denom = 1 - cvr * cosTheta;
    const D = 1 / Math.abs(denom);
    const ER = eta * dsigma * Mr / (2 * mu);
    const ER13 = ER / 1e13;
    const Mw = (2 / 3) * (Math.log10(Mr) - 9.1);
    const slip = (16 * dsigma * ar) / (7 * Math.PI * mu) * 100;
    const R = Math.cos(2 * theta);
    const Rabs = Math.abs(R);
    const t0 = 0.55;
    const tau = 0.16;
    const wHalf = tau / D;
    const n = 161;
    const pts = [];
    const Rsign = Math.abs(R) < 1e-12 ? 0 : R;
    let maxRaw = 1e-12;
    let minRaw = 0;
    for (let i = 0; i < n; i++) {
      const x = i / (n - 1);
      const y = Math.exp(-Math.pow((x - t0) / wHalf, 2));
      const val = y * Rsign * D;
      pts.push([x, val]);
      if (val > maxRaw) maxRaw = val;
      if (val < minRaw) minRaw = val;
    }
    const rawAmp = Math.max(maxRaw, Math.abs(minRaw), 1e-12);
    const normPts = pts;
    const peakY = Rsign * D; const ylim = [Math.min(-0.1, peakY * 1.15), Math.max(0.1, peakY * 1.15)];
    
    return {
      metrics:[
        [L("应力降","Stress drop"),sigmaMPa.toFixed(2),"MPa"],
        [L("辐射能","Radiated energy"),ER13.toFixed(3),"10¹³ J"],
        [L("方向性因子","Directivity"),D.toFixed(2),"D"]
      ],
      insight:L("该方向 D="+D.toFixed(2)+"，脉冲相对半宽 "+wHalf.toFixed(3)+"（反比于 D），平均滑移 "+slip.toFixed(1)+" cm，应力降 "+sigmaMPa.toFixed(2)+" MPa，矩震级 "+Mw.toFixed(2)+"；总辐射能 "+ER13.toFixed(3)+"（10¹³ J），与 θ 无关，S 波辐射系数 R="+R.toFixed(2)+"。","Directivity D="+D.toFixed(2)+" at this azimuth, relative pulse half-width "+wHalf.toFixed(3)+" (inverse of D), mean slip "+slip.toFixed(1)+" cm, stress drop "+sigmaMPa.toFixed(2)+" MPa, moment magnitude "+Mw.toFixed(2)+"; total radiated energy "+ER13.toFixed(3)+" (10¹³ J), independent of θ, and S radiation coefficient R="+R.toFixed(2)+"."),
      chart:{
        x:L("归一化时间","Normalized time"),
        y:L("相对幅度","Relative amplitude"),
        xlim:[0,1],
        ylim:ylim,
        series:[{name:L("归一化 S 脉冲","Normalized S pulse"),points:normPts}],
        markers:[{x:t0,y:peakY,label:L("峰","Peak")}]
      },
      paint(g){
        const W = 600, H = 320;
        const cx = 145, cy = 148, R0 = 112;
        g.line(cx - R0, cy, cx + R0, cy, "#2563eb", 2, true);
        g.line(cx, cy - R0, cx, cy + R0, "#db602a", 2, true);
        g.circle(cx, cy, 6, "#192f4b");
        g.text(cx - 46, cy + 25, L("震源","Source"), "#192f4b", 16, "center");
        const ang0 = 0;
        const dirx = cx + R0 * 0.60 * Math.cos(ang0);
        const diry = cy + R0 * 0.60 * Math.sin(ang0);
        g.arrow(cx, cy, dirx, diry, "#008678", 3);
        g.text(dirx - 6, diry + 21, "vr", "#008678", 16, "left");
        const thetaRad = cth * Math.PI / 180;
        const stationAngle = ang0 - thetaRad;
        const sx = cx + R0 * 0.95 * Math.cos(stationAngle);
        const sy = cy + R0 * 0.95 * Math.sin(stationAngle);
        g.line(cx, cy, sx, sy, "#854bc7", 2, false);
        g.circle(sx, sy, 7, "#854bc7");
        const labelX = sx + (sx > cx ? 10 : -16);
        const labelY = sy - 12;
        const align = sx > cx ? "left" : "right";
        g.text(labelX, labelY, L("台站","Sta"), "#854bc7", 16, align);
        const px = 425, py = 145, Rp = 95;
        g.circle(px, py, Rp, "#edf4ff", "#2563eb", 2);
        const lobes = 72;
        const poly = [];
        for (let k = 0; k <= lobes; k++) {
          const ang = k / lobes * 2 * Math.PI;
          const dd = 1 / Math.abs(1 - cvr * Math.cos(ang));
          const rr = Rp * dd / (1 / (1 - cvr));
          poly.push([px + rr * Math.cos(ang), py + rr * Math.sin(ang)]);
        }
        g.path(poly, "#db602a", 2, "none", false);
        const stationR = Rp * D * (1 - cvr);
        const radialX = px + stationR*Math.cos(theta), radialY = py - stationR*Math.sin(theta);
        g.line(px,py,radialX,radialY,"#854bc7",2,true);
        g.circle(radialX,radialY,5,"#854bc7","#fff",1);
        g.text(px, py + Rp + 24, L("外圆 Dmax="+(1/(1-cvr)).toFixed(2),"Outer circle Dmax="+(1/(1-cvr)).toFixed(2)), "#192f4b", 13, "center");
        const bx = 165, by = 282, bw = 350;
        const stressMax = Math.max(30, 10 ** Math.ceil(Math.log10(sigmaMPa / 3)) * 3);
        const frac = sigmaMPa / stressMax;
        g.rect(bx, by, bw, 10, "#f0f5f9", "#192f4b", 1);
        g.rect(bx, by, bw * frac, 10, "#2563eb");
        g.text(bx, by - 16, "Δσ 0–"+stressMax+" MPa", "#192f4b", 16, "left");
        g.text(bx + bw + 10, by + 4, sigmaMPa.toFixed(1), "#192f4b", 14, "left");
      }
    };
  },
  quiz:{
    q:L("若某震源纯双力偶且 vr/β=0.8，θ=0° 与 θ=180° 两方向的脉冲宽度比为多少？","For a pure double couple with vr/β=0.8, what is the pulse width ratio between θ=0° and θ=180°?"),
    options:[L("约 0.11","about 0.11"),L("0.8","0.8"),L("1.8","1.8")],
    correct:0,
    why:L("D=|1−0.8cosθ|⁻¹，θ=0° 得 D=5，θ=180° 得 D≈0.556，宽度反比于 D，比约 0.556/5≈0.111，说明破裂前方脉冲被压缩、后方被拉宽。","D=|1−0.8cosθ|⁻¹ gives D=5 at θ=0° and D≈0.556 at θ=180°; pulse width is inverse to D, so the ratio ≈0.556/5≈0.111; rupture forward compresses the pulse while backward broadens it.")
  }
}));

