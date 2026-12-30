register("2.1", L => ({
  question:L("斜面上的面力矢量与主应力轴如何求？","How do traction and principal axes follow from a stress tensor?"),
  intro:L("把岩石微元想成一块砖：三个应力分量描述平面内的挤压与错动。拖动滑块设定应力张量，再用方位角选一个斜面，就能同时看到面力矢量 t 的大小方向、主应力轴，以及扣除静水压后的偏应力。","Think of a rock element as a brick: three stress components describe in-plane squeezing and shearing. Set the tensor with sliders, pick a plane by azimuth, and read off the traction vector t, the principal axes, and the deviatoric stress left after removing the mean pressure."),
  formula:L("t = σ·n;  det(σ − λI) = 0;  σ′ = σ − (tr σ/3)I","t = σ·n;  det(σ − λI) = 0;  σ′ = σ − (tr σ/3)I"),
  derivation:L("取二维平面应力张量 σ = [[τxx, τxy],[τxy, τyy]]，单位法向 n = (cosφ, sinφ) 由方位角 φ 给出，面力矢量 t = σ·n，单位 MPa。正应力为 n·t，剪应力模为 |t − (n·t)n|；将 n 反向 180° 时 t 整体反向。本页λ1≥λ2按代数值排序（书21页按绝对值排序）；主应力轴是使 t 平行于 n 的特征方向，由 det(σ − λI) = 0 得两个实特征值 λ1 ≥ λ2，主面上剪应力为零。偏应力按三维约定 σ′ = σ − (tr σ/3)I，其中平面应力下 tr σ = τxx+τyy（τzz=0），其迹为零、只反映形状改变。验证：τxx=−30、τyy=−40、τxy=−20 MPa 时特征方程 λ²+70λ+800=0，根为 (−70±√1700)/2 ≈ −14.38 与 −55.62 MPa，且任意 n 下 |t| ≤ 最大主应力模 55.62 MPa。","Take the 2D plane-stress tensor σ = [[τxx, τxy],[τxy, τyy]] and unit normal n = (cosφ, sinφ) at azimuth φ; the traction is t = σ·n in MPa. Normal stress is n·t and shear magnitude is |t − (n·t)n|; flipping n by 180° reverses t. Here λ1≥λ2 is ordered by algebraic value (book p. 21 uses absolute value); principal axes are eigen-directions with t ∥ n, given by det(σ − λI) = 0 yielding two real eigenvalues λ1 ≥ λ2, and shear vanishes on principal planes. Deviatoric stress follows the 3D convention σ′ = σ − (tr σ/3)I with tr σ = τxx+τyy under σzz = 0; it is traceless and reflects shape change only. Check: for τxx=−30, τyy=−40, τxy=−20 MPa, λ²+70λ+800=0 gives roots (−70±√1700)/2 ≈ −14.38 and −55.62 MPa, and |t| ≤ the largest principal stress magnitude 55.62 MPa for every n."),
  limits:L("假设应力张量对称（无体力偶矩）、材料连续、变形远小于破坏，并简化为平面应力（τzz=τxz=τyz=0）；拉应力取正、压应力取负，单位 MPa。注意：在 τzz=0 的平面应力约定下，若把 τxx 与 τyy 同时加上同一数值 a，平均应力 p=(σxx+σyy+0)/3 会增大 2a/3；三个偏应力对角分量分别变为 σxx′+a/3、σyy′+a/3、σzz′−2a/3，因此偏应力并不保持不变，只有面内主应力差不变。当两个特征值接近相等时主方向数值不稳，此时只能确定主轴所在平面。","Assumes a symmetric stress tensor (no body-couple moment), a continuous medium, strain far below failure, and plane stress (τzz=τxz=τyz=0); tension positive, compression negative, in MPa. Note: under plane stress with τzz=0, adding the same value a to both τxx and τyy increases the mean stress p=(σxx+σyy+0)/3 by 2a/3; the deviatoric diagonal components become σxx′+a/3, σyy′+a/3, σzz′−2a/3, so the deviatoric stress is not unchanged—only the in-plane principal stress difference remains the same. When the two eigenvalues nearly coincide, axis directions become ill-conditioned and only the plane of the axes is defined."),
  steps:[
    L("把 τxx 设为 −30、τyy 设为 −40、τxy 设为 −20 MPa，读出两个主应力约 −14.38 与 −55.62 MPa；再把方位角每次加 30°，确认面力矢量长度始终不超过 55.62 MPa。","Set τxx = −30, τyy = −40, τxy = −20 MPa and read the two principal stresses ≈ −14.38 and −55.62 MPa; then step azimuth by 30° and confirm the traction magnitude never exceeds 55.62 MPa."),
    L("把方位角改成相差 180° 的一对值，检查面力矢量确实反向、模相等；再转动方位角找到剪应力归零的主方向，用正应力数值与主应力之一对比验证。","Compare azimuths 180° apart and check the traction vector reverses with equal magnitude; then rotate azimuth to find the principal direction where shear vanishes, and verify the normal stress equals one of the principal stresses."),
    L("保持 τxy = 20 MPa 不变，把 τxx 与 τyy 同时加上 20 MPa，观察平均应力 p 增大约 13.33 MPa、三个偏应力对角分量由 (σxx′, σyy′, σzz′) 变为 (σxx′+6.67, σyy′+6.67, σzz′−13.33) MPa；但主应力差保持不变，面内等量增载会改变三维偏应力，但不改变面内主应力差。","Keep τxy = 20 MPa fixed and add 20 MPa to both τxx and τyy; observe that the mean stress p increases by about 13.33 MPa and the deviatoric diagonal components change from (σxx′, σyy′, σzz′) to (σxx′+6.67, σyy′+6.67, σzz′−13.33) MPa, while the principal stress difference remains unchanged—equal in-plane loading changes the 3D deviatoric stress but not the in-plane principal stress difference."),
    L("把 τxx 与 τyy 都设为 0，让 τxy 单独取 0、20、40 MPa，记录主应力差依次为 0、40、80 MPa；这验证面内主应力差等于 2|τxy|，最大剪应力恰为 |τxy|。","Set τxx = τyy = 0 and let τxy alone take 0, 20, 40 MPa; record principal stress differences of 0, 40, 80 MPa, confirming the in-plane principal difference equals 2|τxy| and the maximum shear equals |τxy|.")],
  notes:[
    L("把 τxx=−30、τyy=−40、τxy=−20 MPa 代入 t_i = Σσ_ij n_j，对法向 n=(cosφ, sinφ) 逐项相乘相加。例如 φ=0° 时 n=(1,0)，得 t=(−30,−20) MPa，模为 √(900+400)=√1300≈36.06 MPa，不超过 λ_max 模 55.62 MPa。法向必须为单位矢量，否则结果被放大。","Substituting τxx=−30, τyy=−40, τxy=−20 MPa into t_i = Σσ_ij n_j for n=(cosφ, sinφ) is a matrix-times-vector drill. At φ=0°, n=(1,0), giving t=(−30,−20) MPa with magnitude √(900+400)=√1300≈36.06 MPa, not exceeding the largest principal magnitude 55.62 MPa. The normal must be a unit vector, or the traction is scaled up."),
    L("二维时特征方程为 λ² − tr λ + det=0，其中 tr=τxx+τyy、det=τxxτyy−τxy²。以示例 −30、−40、−20 MPa 代入得 λ²+70λ+800=0，两根之和 −70、之积 800，根为 (−70±√(4900−3200))/2=(−70±√1700)/2≈−14.38 与 −55.62。对对称张量，tr²/4 − det = ((τxx−τyy)/2)² + τxy² ≥ 0，判别式非负，保证实根。","In 2D the characteristic equation is λ² − tr λ + det=0 with tr=τxx+τyy, det=τxxτyy−τxy². For −30, −40, −20 MPa it gives λ²+70λ+800=0, sum −70, product 800, roots (−70±√(4900−3200))/2=(−70±√1700)/2≈−14.38 and −55.62. For symmetric tensors det ≤ tr²/4 guarantees real roots."),
    L("偏应力定义为扣除平均应力后的部分：σ′=σ−pI，p=tr σ/3，其迹为零。物理上它只描述形状扭曲，球应力部分对应体积变化。本例 p=(−30−40)/3≈−23.33 MPa，偏应力对角分量为 σ_xx′= −6.67、σ_yy′=−16.67、σ_zz′=−p≈23.33，三者之和为零。若给 τxx 与 τyy 同时加 a，p 变为 p+2a/3，偏应力对角分量变为 (σ_xx′+a/3, σ_yy′+a/3, σ_zz′−2a/3)，只有面内主应力差不变。","Deviatoric stress removes the mean: σ′=σ−pI with p=tr σ/3, which has zero trace. It reflects shape distortion only while the isotropic part changes volume. Here p=(−30−40)/3≈−23.33 MPa; deviatoric diagonals are σ_xx′=−6.67, σ_yy′=−16.67, σ_zz′=−p≈23.33, summing to zero. Adding a to both τxx and τyy changes p to p+2a/3 and the deviatoric diagonals to (σ_xx′+a/3, σ_yy′+a/3, σ_zz′−2a/3); only the in-plane principal stress difference remains unchanged."),
    L("纯剪切状态 τxx=τyy=0 时，面内主应力为 ±|τxy|，主应力差等于 2|τxy|。例如 τxy=40 MPa 得 λ1=40、λ2=−40 MPa，差值 80 MPa，最大剪应力 (λ1−λ2)/2=40 MPa，出现在与主应力轴成 45° 的平面上。把 τxy 从 0 逐步增大，主应力差线性增大，直接反映剪切分量驱动形状扭曲。","In pure shear with τxx=τyy=0, the in-plane principal stresses are ±|τxy| and their difference is 2|τxy|. For τxy=40 MPa, λ1=40, λ2=−40 MPa, difference 80 MPa, and maximum shear (λ1−λ2)/2=40 MPa occurs on planes at 45° to the principal axes. Increasing τxy from zero thus linearly increases the principal difference, directly showing how shear drives distortion."),
    L("第三主应力在平面应力假设 τzz=τxz=τyz=0 下为 σ_zz=0，恒为零。因此本文描述的 λ1 ≥ λ2 是面内两个主应力，三维完整排序需把 0 也纳入。当 λ1 与 λ2 都小于 0 时第三主应力 0 反而最大，排序变为 0 ≥ λ1 ≥ λ2，这与许多岩石力学压缩状态一致。","The third principal stress under plane stress τzz=τxz=τyz=0 is σ_zz=0, always zero. Thus λ1 ≥ λ2 here are the two in-plane principal stresses; the full 3D ordering must include 0. When λ1 and λ2 are both negative, the third principal stress 0 is actually the largest, with ordering 0 ≥ λ1 ≥ λ2, consistent with compressive states common in rock mechanics.")],
  controls:[
    {id:"sxx",label:L("正应力 τxx","Normal τxx"),unit:"MPa",min:-80,max:40,step:5,value:-30},
    {id:"syy",label:L("正应力 τyy","Normal τyy"),unit:"MPa",min:-80,max:40,step:5,value:-40},
    {id:"sxy",label:L("剪应力 τxy","Shear τxy"),unit:"MPa",min:-60,max:60,step:5,value:-20},
    {id:"az",label:L("方位角","Azimuth"),unit:"°",min:0,max:360,step:5,value:30}
  ],
  presets:[
    {label:L("改编示例","Adapted example"),values:{sxx:-30,syy:-40,sxy:-20,az:30}},
    {label:L("纯剪切","Pure shear"),values:{sxx:0,syy:0,sxy:50,az:45}},
    {label:L("双轴等压","Biaxial equal compression"),values:{sxx:-50,syy:-50,sxy:0,az:0}}
  ],
  scene:L("斜面上的面力与主应力轴","Traction on an inclined plane and principal axes"),
  plot:L("方位角扫描：正应力、剪应力与偏应力","Azimuth sweep: normal, shear, and deviatoric stress"),
  animate:false,
  compute({sxx,syy,sxy,az}, t){
    const D = Math.PI / 180;
    const a = az * D;
    const nX = Math.cos(a), nY = Math.sin(a);
    const tX = sxx * nX + sxy * nY;
    const tY = sxy * nX + syy * nY;
    const tMag = Math.hypot(tX, tY);
    const sn = nX * tX + nY * tY;
    const sxv = tX - sn * nX, syv = tY - sn * nY;
    const sh = Math.hypot(sxv, syv);
    const trv = sxx + syy;
    const detv = sxx * syy - sxy * sxy;
    const disc = Math.max(0, trv * trv / 4 - detv);
    const r = Math.sqrt(disc);
    const l1 = trv / 2 + r, l2 = trv / 2 - r;
    const p = trv / 3;
    const dxx = sxx - p, dyy = syy - p, dxy = sxy, dzz = -p;
    const ang = 0.5 * Math.atan2(2 * sxy, sxx - syy);
    const n1 = [Math.cos(ang), Math.sin(ang)];
    const n2 = [-Math.sin(ang), Math.cos(ang)];
    const ptsN = [], ptsS = [], ptsD = [], ptsM = [];
    for (let i = 0; i <= 72; i++) {
      const f = i / 72 * 2 * Math.PI;
      const cf = Math.cos(f), sf = Math.sin(f);
      const tx = sxx * cf + sxy * sf, ty = sxy * cf + syy * sf;
      const nn = cf * tx + sf * ty;
      const ss = Math.sqrt(Math.max(0, tx * tx + ty * ty - nn * nn));
      ptsN.push([i * 5, nn]);
      ptsS.push([i * 5, ss]);
      ptsD.push([i * 5, nn - p]);
      ptsM.push([i * 5, Math.hypot(tx, ty)]);
    }
    const maxAbs = Math.max(Math.abs(l1), Math.abs(l2), 1e-9);
    const okBound = tMag <= maxAbs + 1e-6;
    const metrics = [
      [L("面力模 |t|","Traction |t|"), tMag.toFixed(2), "MPa"],
      [L("正应力 n·t","Normal n·t"), sn.toFixed(2), "MPa"],
      [L("剪应力模","Shear mag"), sh.toFixed(2), "MPa"]
    ];
    return {
      metrics,
      insight:L("主应力 " + l1.toFixed(2) + " / " + l2.toFixed(2) + " MPa，主轴偏角 " + (ang / D).toFixed(0) + "°，静水压 " + p.toFixed(2) + " MPa；|t| ≤ " + maxAbs.toFixed(2) + " MPa " + (okBound ? "恒满足。" : "被违反。"),
        "Principal stresses " + l1.toFixed(2) + " / " + l2.toFixed(2) + " MPa, major axis at " + (ang / D).toFixed(0) + "°, mean pressure " + p.toFixed(2) + " MPa; |t| ≤ " + maxAbs.toFixed(2) + " MPa " + (okBound ? "always holds." : "is violated.")),
      chart:{
        x:L("方位角 (°)","Azimuth (°)"),
        y:L("应力 (MPa)","Stress (MPa)"),
        series:[
          {name:L("正应力","Normal"),points:ptsN,color:"#2563eb"},
          {name:L("剪应力","Shear"),points:ptsS,color:"#db602a"},
          {name:L("偏正应力","Deviatoric normal"),points:ptsD,color:"#008678",dash:true},
          {name:L("面力模","Traction mag"),points:ptsM,color:"#854bc7",dash:true}
        ],
        markers:[{x:az,y:sn,label:"n·t"},{x:az,y:sh,label:"|τ|"}]
      },
      paint(g){
        const cx = 200, cy = 168, R = 96;
        g.rect(12,14,576,292,"#f0f5f9");
        // 坐标轴
        g.arrow(cx - R - 22, cy, cx + R + 22, cy, "#192f4b", 2);
        g.arrow(cx, cy + R + 22, cx, cy - R - 22, "#192f4b", 2);
        g.text(cx + R + 34, cy, "x", "#192f4b", 16, "left");
        g.text(cx, cy - R - 32, "y", "#192f4b", 16, "center");
        // 应力状态示意方形
        const pn = 70;
        g.path([[cx - pn, cy],[cx, cy - pn],[cx + pn, cy],[cx, cy + pn]], "#2563eb", 2, "none");
        // 主应力轴（长度按主应力模比例）
        const ax1 = Math.min(1, Math.abs(l1) / maxAbs);
        const ax2 = Math.min(1, Math.abs(l2) / maxAbs);
        const dir1 = [n1[0], -n1[1]], dir2 = [n2[0], -n2[1]];
        g.line(cx - dir1[0] * R * ax1, cy - dir1[1] * R * ax1, cx + dir1[0] * R * ax1, cy + dir1[1] * R * ax1, "#008678", 2, true);
        g.line(cx - dir2[0] * R * ax2, cy - dir2[1] * R * ax2, cx + dir2[0] * R * ax2, cy + dir2[1] * R * ax2, "#854bc7", 2, true);
        g.circle(cx + dir1[0] * R * ax1, cy + dir1[1] * R * ax1, 5, "#008678", "#008678");
        g.circle(cx + dir2[0] * R * ax2, cy + dir2[1] * R * ax2, 5, "#854bc7", "#854bc7");
        g.text(cx + dir1[0] * R * (ax1 + 0.18) + 6, cy + dir1[1] * R * (ax1 + 0.18) - 10, "σ1", "#008678", 17);
        g.text(cx + dir2[0] * R * (ax2 + 0.18) + 6, cy + dir2[1] * R * (ax2 + 0.18) - 10, "σ2", "#854bc7", 17);
        // 法向 n 与面力矢量 t
        const nx = cx + nX * R * 0.90, ny = cy - nY * R * 0.90;
        g.arrow(cx, cy, nx, ny, "#db602a", 2);
        g.text(nx + 14, ny - 12, "n", "#db602a", 17);
        const tscale = R / (maxAbs * 1.75);
        const tx = cx + tX * tscale, ty = cy - tY * tscale;
        g.arrow(cx, cy, tx, ty, "#2563eb", 2);
        g.text(tx + 14, ty + 16, "t", "#2563eb", 17);
        // 剪应力分量虚线
        const shx = cx + sxv * tscale, shy = cy - syv * tscale;
        g.line(tx, ty, shx, shy, "#db602a", 2, true);
        // 左侧文本信息
        g.text(343, 34, L("最大主应力","Max principal") + ": " + l1.toFixed(1) + " MPa", "#008678", 16, "left");
        g.text(343, 58, L("静水压 p","Mean p") + ": " + p.toFixed(1) + " MPa", "#192f4b", 16, "left");
        g.text(343, 82, L("|t| ≤ max(|σ₁|,|σ₂|)","|t| ≤ max(|σ₁|,|σ₂|)") + ": " + (okBound ? "OK" : "!"), "#2563eb", 16, "left");
        // 右侧偏应力单元
        g.text(586, 292, L("偏应力","Deviatoric"), "#854bc7", 16, "right");
        g.text(586, 266, "(" + dxx.toFixed(0) + ", " + dyy.toFixed(0) + ", " + dzz.toFixed(0) + ") MPa", "#854bc7", 16, "right");
        const bx = 496, by = 166;
        g.rect(bx, by, 56, 42, "#edf4ff", "#854bc7", 2);
        g.arrow(bx + 12, by + 14, bx + 12 + (dxx / 60) * 22, by + 14, "#854bc7", 2);
        g.arrow(bx + 44, by + 30, bx + 44 - (dyy / 60) * 22, by + 30, "#854bc7", 2);
        g.text(bx + 28, by + 62, L("偏应力单元","Deviatoric cell"), "#854bc7", 16);
      }
    };
  },
  quiz:{
    q:L("取二维应力张量 τxx=−30、τyy=−40、τxy=−20 MPa，其面内主应力与面内最大剪应力最接近下列哪一组？","For the 2D tensor τxx=−30, τyy=−40, τxy=−20 MPa, the in-plane principal stresses and maximum in-plane shear are closest to which set?"),
    options:[
      L("−14.38 与 −55.62 MPa，面内最大剪应力约 20.62 MPa","−14.38 and −55.62 MPa, maximum in-plane shear ≈ 20.62 MPa"),
      L("−22.36 与 −47.64 MPa，面内最大剪应力约 12.64 MPa","−22.36 and −47.64 MPa, maximum in-plane shear ≈ 12.64 MPa"),
      L("−14.38 与 −55.62 MPa，面内最大剪应力约 41.23 MPa","−14.38 and −55.62 MPa, maximum in-plane shear ≈ 41.23 MPa")
    ],
    correct:0,
    why:L("代入特征方程 λ² + 70λ + 800 = 0，判别式 Δ = 4900 − 3200 = 1700，λ = (−70 ± √1700)/2 ≈ −14.38 与 −55.62 MPa。主应力差为 41.23 MPa，面内最大剪应力为其一半 ≈ 20.62 MPa，出现在与主应力轴成 45° 的平面上。若计入第三主应力 0 MPa，三维最大剪应力为 (0−(−55.62))/2≈27.81 MPa。","Substituting into λ² + 70λ + 800 = 0 gives discriminant Δ = 4900 − 3200 = 1700, so λ = (−70 ± √1700)/2 ≈ −14.38 and −55.62 MPa. The principal difference is 41.23 MPa, so maximum in-plane shear is half that ≈ 20.62 MPa, attained on planes at 45° to the principal axes. Including the third principal stress of 0 MPa gives a 3-D maximum shear of (0−(−55.62))/2 ≈ 27.81 MPa.")
  }
}));

;
register("2.2", L => ({
  question: L("位移场如何变成应变张量？", "How do we calculate strain from a displacement field?"),
  intro: L("轻拉或轻扭橡皮条，内部小方块会变形；地震波通过岩石时也在做同样的事。这里用沿 x 传播的平面简谐波 u=A sin(kx−ωt) 演示 ε、体应变 θ 与旋转 Ω 的分工。", "Gently stretch or twist a rubber strip and the little squares inside deform; a seismic wave passing through rock does the same. Here a plane harmonic wave u=A sin(kx−ωt) travelling along x shows how ε, dilatation θ and rotation Ω divide the work."),
  formula: L("εij=(∂ui/∂xj+∂uj/∂xi)/2，γ=2εxy，θ=εxx+εyy，Ωz=(∂uy/∂x−∂ux/∂y)/2", "εij=(∂ui/∂xj+∂uj/∂xi)/2, γ=2εxy, θ=εxx+εyy, Ωz=(∂uy/∂x−∂ux/∂y)/2"),
  derivation: L("无穷小应变取位移梯度的对称部分，刚体平移和小转动都不产生应变。对 P 波（质点沿 x 振动）得 εxx=Ak cos(kx−ωt)、θ=εxx、Ωz=0；对 S 波（质点沿 y 振动）得 εxy=Ak cos(kx−ωt)/2、θ=0、Ωz=Ak cos(kx−ωt)/2。A 为位移振幅(m)，k 为波数(rad/m)，ω=2πf 为角频率(rad/s)，乘积 kA 无量纲即峰值应变，可在滑块中直接核对。", "The infinitesimal strain is the symmetric part of the displacement gradient; rigid translation and small rotation produce no strain. For a P wave (particles oscillate along x), εxx=Ak cos(kx−ωt), θ=εxx, Ωz=0; for an S wave (particles oscillate along y), εxy=Ak cos(kx−ωt)/2, θ=0, Ωz=Ak cos(kx−ωt)/2. Here A is displacement amplitude (m), k wavenumber (rad/m), ω=2πf angular frequency (rad/s); the product kA is dimensionless and is the peak strain, verifiable against the readouts."),
  limits: L("小应变理论要求 kA≪1，位移振幅远小于波长；超出需用有限应变。平面简谐波忽略衰减、P–S 耦合与三维效应，Ωz 仅指平面内小转角，与角频率 ω 是不同物理量。", "Infinitesimal theory requires kA≪1; amplitude must be far smaller than wavelength, otherwise finite strain applies. The plane harmonic wave neglects attenuation, P–S coupling and 3-D effects; Ωz means small in-plane rotation only, distinct from angular frequency ω."),
  steps: [
    L("用默认参数（A=1e−4 m、k=0.0628 rad/m、f=1 Hz、P 波）观察：读出 kA≈6.3e−6 与轴向应变峰值相同；网格被沿 x 方向拉压。", "Use the default settings (A=1e−4 m, k=0.0628 rad/m, f=1 Hz, P wave); read kA≈6.3e−6 equal to peak axial strain, and watch the grid stretch/compress along x."),
    L("切到剪切 S 波预设（wave=1），确认体应变为 0、εxy=Ak/2≠0 （kA 为工程剪应变峰值 γ），而张量剪应变峰值为 kA/2；旋转 Ωz 非零：旋转不计入应变。", "Switch to the shear S preset (wave=1); confirm dilatation is 0, εxy=Ak/2≠0 (kA is peak engineering shear γ), and tensor shear strain peak is kA/2; rotation Ωz is nonzero: rotation is not strain."),
    L("保持 A=1e−4 m 不变把 k 增到 0.628 rad/m，kA 增大十倍到 6.3e−5，网格剪切明显增强；再减小 A 可回到更弱的线性小应变区。", "At fixed A=1e−4 m raise k to 0.628 rad/m; kA grows tenfold to 6.3e−5 and the grid shears visibly; then lower A to return to the weaker linear small-strain regime.")
  ],
  notes: [
    L("应变典型量级悬殊：固体潮约 1e−8，远震长周期波通常小于 1e−6，近场强地面运动可达 1e−4，岩石破裂前局部约 1e−3。把读数 kA 与这些量级对比，可快速判断信号处于线性小应变区还是已进入有限变形甚至破坏阶段。", "Strains span huge ranges: solid Earth tides near 1e−8, teleseismic long-period waves usually below 1e−6, strong near-field motion up to 1e−4, and local pre-failure rock about 1e−3. Comparing the kA readout against these magnitudes quickly tells whether the signal is in the linear small-strain regime or has entered finite deformation."),
    L("例题波 u=A sin(kx−ωt) 的导数为 ∂ux/∂x=Ak cos(kx−ωt)。取 A=1e−4 m、λ=100 m 得 k=2π/100≈0.0628 rad/m，峰值轴向应变 kA≈6.3e−6；若再乘弹性模量 E≈7×10^10 Pa 量级的岩石刚度，换得应力约 4×10^5 Pa，仅为 0.4 MPa 量级，远低于岩石强度，故用线性弹性处理是自洽的。", "For u=A sin(kx−ωt), ∂ux/∂x=Ak cos(kx−ωt). With A=1e−4 m and λ=100 m, k=2π/100≈0.0628 rad/m, so peak axial strain is kA≈6.3e−6. Multiplying by a typical rock stiffness E≈7×10^10 Pa gives stress near 4×10^5 Pa, i.e. about 0.4 MPa — far below rock strength, so linear elasticity is self-consistent.")
  ],
  controls: [
    { id: "A", label: L("位移振幅", "Amplitude"), unit: "m", min: 0.00001, max: 0.0005, step: 0.00001, value: 0.0001 },
    { id: "k", label: L("波数", "Wavenumber"), unit: "rad/m", min: 0.00628, max: 0.628, step: 0.00628, value: 0.0628 },
    { id: "f", label: L("频率", "Frequency"), unit: "Hz", min: 0.1, max: 5, step: 0.1, value: 1 },
    { id: "wave", label: L("波型", "Wave type"), unit: "", min: 0, max: 1, step: 1, value: 0 }
  ],
  presets: [
    { label: L("教学P波", "Teaching P wave"), values: { A: 0.0002, k: 0.0314, f: 0.5, wave: 0 } },
    { label: L("剪切S波", "Shear S wave"), values: { A: 0.0001, k: 0.0628, f: 2, wave: 1 } }
  ],
  scene: L("变形网格与波前", "Deformed grid and wavefront"),
  plot: L("x=0 处应变随时间变化", "Strain versus time at x=0"),
  animate: true,
  compute({ A, k, f, wave }, t) {
    const isS = wave >= 0.5;
    const w = 2 * Math.PI * f;
    const eps = k * A;
    const thetaAmp = isS ? 0 : eps;
    const epsxyAmp = isS ? eps / 2 : 0;
    const omegaAmp = isS ? eps / 2 : 0;
    const T = 1.5 / f;
    const N = 150;
    const seriesPoints = [];
    for (let i = 0; i <= N; i++) {
      const tt = T * i / N;
      const c = Math.cos(w * tt);
      seriesPoints.push([tt, isS ? epsxyAmp * c : eps * c]);
    }
    const series = [{
      name: isS ? L("εxy 剪切", "εxy shear") : L("θ 体应变", "θ dilatation"),
      points: seriesPoints,
      dots: false
    }];
    const pkT = t / f;
    const pkX = ((pkT % T) + T) % T;
    const pkY = (isS ? epsxyAmp : eps) * Math.cos(w * pkX);
    return {
      metrics: [
        [isS ? L("工程剪应变峰值 γ", "Peak engineering shear γ") : L("轴向应变峰值", "Peak axial strain"), eps.toExponential(2), ""],
        [L("体应变θ峰值", "Peak θ"), thetaAmp.toExponential(2), ""],
        [L("旋转Ωz峰值", "Peak Ωz"), omegaAmp.toExponential(2), ""]
      ],
      insight: isS
        ? L("S 波体应变为 0，张量剪应变峰值 εxy=" + epsxyAmp.toExponential(2) + "，旋转 Ωz=" + omegaAmp.toExponential(2) + " rad，kA=" + eps.toExponential(2) + "；Ωz 与 εxy 数值同号且相等（小转角用无量纲近似）。", "S wave has zero dilatation; peak tensor shear strain εxy=" + epsxyAmp.toExponential(2) + " remains, with rotation Ωz=" + omegaAmp.toExponential(2) + " rad and kA=" + eps.toExponential(2) + "; Ωz equals εxy and shares its sign.")
        : L("P 波沿 x 拉压，轴向应变与体应变峰值同为 kA=" + eps.toExponential(2) + "，旋转 Ωz=0。", "A P wave stretches along x; axial and dilatational peaks both equal kA=" + eps.toExponential(2) + ", with zero rotation Ωz."),
      chart: {
        x: L("时间 (s)", "Time (s)"),
        y: L("无量纲应变", "Dimensionless strain"),
        xlim: [0, T],
        series: series,
        markers: [{ x: pkX, y: pkY, label: L("当前", "Now") }]
      },
      paint(g) {
        const ox = 56, oy = 174, ww = 498, hh = 188;
        const cols = 12, rows = 8;
        const ampPx = Math.min(16, Math.max(2, 8 * Math.sqrt(eps / 1e-5)));
        const phase = 2 * Math.PI * t;
        const Nw = 1.2;
        const topY = oy - hh / 2;
        const botY = oy + hh / 2;

        for (let j = 0; j <= rows; j++) {
          const line = [];
          for (let i = 0; i <= cols; i++) {
            const X = (i / cols) * ww;
            const Y = (j / rows - 0.5) * hh;
            const ph = 2 * Math.PI * (X / ww) * Nw - phase;
            const dux = isS ? 0 : ampPx * Math.sin(ph);
            const duy = isS ? -ampPx * Math.sin(ph) : 0;
            line.push([ox + X + dux, oy + Y + duy]);
          }
          g.path(line, j % 4 === 0 ? "#192f4b" : "#546a86", j % 4 === 0 ? 2 : 1.2, "none");
        }
        for (let i = 0; i <= cols; i++) {
          const line = [];
          for (let j = 0; j <= rows; j++) {
            const X = (i / cols) * ww;
            const Y = (j / rows - 0.5) * hh;
            const ph = 2 * Math.PI * (X / ww) * Nw - phase;
            const dux = isS ? 0 : ampPx * Math.sin(ph);
            const duy = isS ? -ampPx * Math.sin(ph) : 0;
            line.push([ox + X + dux, oy + Y + duy]);
          }
          g.path(line, i % 4 === 0 ? "#2563eb" : "#8db3e6", i % 4 === 0 ? 2 : 1.2, "none");
        }

        g.arrow(ox - 8, 36, ox + 74, 36, "#db602a", 3);
        g.text(ox + 82, 36, L("传播方向 x", "propagation x"), "#db602a", 16, "left");
        g.line(ox, topY - 8, ox + ww, topY - 8, "#edf4ff", 2, true);
        g.text(ox + ww, 20, L("A=" + A.toExponential(1) + " m, k=" + k.toFixed(3) + " rad/m", "A=" + A.toExponential(1) + " m, k=" + k.toFixed(3) + " rad/m"), "#243754", 16, "right");
        g.text(ox + ww, 42, isS ? L("S 波：θ=0, Ωz≠0", "S wave: θ=0, Ωz≠0") : L("P 波：θ≠0, Ωz=0", "P wave: θ≠0, Ωz=0"), "#008678", 16, "right");
        g.text(ox, 302, L("网格变形放大显示 · 1.2 个波长", "Magnified grid · 1.2 wavelengths"), "#546a86", 16, "left");
        g.text(ox + ww, 302, L("kA=" + eps.toExponential(2), "kA=" + eps.toExponential(2)), "#2563eb", 16, "right");
      }
    };
  },
  quiz: {
    q: L("对 ux=10⁻⁴ sin(2πx/100) m 的 P 波，峰值轴向应变约为多少？", "For ux=10⁻⁴ sin(2πx/100) m, what is the peak axial strain?"),
    options: [L("6.3×10⁻⁸", "6.3×10⁻⁸"), L("6.3×10⁻⁶", "6.3×10⁻⁶"), L("1.6×10⁻⁷", "1.6×10⁻⁷")],
    correct: 1,
    why: L("k=2π/100≈0.0628 rad/m，乘以 A=10⁻⁴ m 得峰值 kA≈6.28×10⁻⁶，无量纲；选项 6.3×10⁻⁸ 相当于少乘了 100 倍。", "k=2π/100≈0.0628 rad/m; times A=10⁻⁴ m gives peak kA≈6.28×10⁻⁶, dimensionless. The 6.3×10⁻⁸ choice is off by 100.")
  }
}));

;
register("2.3", L => ({
  question:L("应力如何线性响应应变？","How does stress respond linearly to strain?"),
  intro:L("把岩石当成弹簧：给定应变，应力按胡克定律线性放大。拖动拉梅参数看斜率变化，并同时读出正应力、剪应力与体积模量，检查单位换算。","Treat rock as a spring: given strain, stress scales linearly by Hooke's law. Drag the Lamé parameters to see slope changes, and read normal stress, shear stress and bulk modulus together to check unit conversion."),
  formula:L("τij = cijkl·ekl；各向同性 τ = λ·tr(e)·I + 2μ·e","τij = cijkl·ekl; isotropic τ = λ·tr(e)·I + 2μ·e"),
  derivation:L("线弹性小变形下，应变张量 e 通过四阶刚度张量 c 线性映射为应力张量 τ（单位 Pa）。一般形式 τij = cijkl ekl 中，i、j 是自由指标，只对重复下标 k、l 从 1 到 3 求和。各向同性时只有两个独立常数 λ、μ（拉梅参数），体积模量 K=λ+2μ/3 与剪切模量 μ 均须为正才能保证能量正定。本实验输入 λ、μ（GPa）与应变分量 exx、exy（无量纲，滑块以 1e-3 为刻度，范围 0.01 至 1（单位为 1e-3）），算出 τxx=(λ+2μ)exx、τyy=λ·exx、τxy=2μ·exy 与 K，并画出 τxx-exx 与 τyy-exx 两条直线：斜率为 λ+2μ 与 λ，两者之差 2μ 度量剪切刚度。","Under small-strain linear elasticity, the strain tensor e maps linearly to the stress tensor τ (Pa) via the fourth-order stiffness tensor c. In the general form τij = cijkl ekl, indices i and j are free, and summation is only over the repeated subscripts k and l from 1 to 3. For an isotropic solid only two independent constants λ and μ (Lamé parameters) survive, and both the bulk modulus K=λ+2μ/3 and shear modulus μ must be positive for positive-definite strain energy. Here λ and μ are entered in GPa and strains exx, exy are dimensionless (slider tick 1e-3, range 0.01e-3 to 1e-3); the code yields τxx=(λ+2μ)exx, τyy=λ·exx, τxy=2μ·exy and K, and plots the straight lines τxx-exx and τyy-exx whose slopes λ+2μ and λ differ by 2μ, the shear stiffness."),
  limits:L("仅适用于小应变（一般远小于 1，岩石常见 1e-3 量级）、均匀连续介质与等温线性弹性；忽略孔隙流体、黏滞松弛、各向异性与破裂。标为“低模量软岩”的预设只是把 λ、μ 调小的各向同性算例，并非各向异性材料。大应变、近破裂或含流体时线性关系失效。","Valid only for small strain (typically well below 1, of order 1e-3 for rocks), homogeneous continuous media and isothermal linear elasticity; ignores pore fluids, viscous relaxation, anisotropy and fracture. The \"low-modulus soft rock\" preset is merely an isotropic case with smaller λ and μ, not an anisotropic material. Linearity fails at large strain, near failure, or with fluids."),
  steps:[
    L("设 λ=30、μ=30 GPa，把 exx 从 0.1e-3 拖到 1e-3，验证 τxx=(λ+2μ)exx 在 exx=1e-3 时为 0.09 GPa=90 MPa，同时 K=λ+2μ/3=50 GPa 不变。","Set λ=30, μ=30 GPa, drag exx from 0.1e-3 to 1e-3 and verify τxx=(λ+2μ)exx equals 0.09 GPa=90 MPa at exx=1e-3, while K=λ+2μ/3=50 GPa stays constant."),
    L("固定 exy=1e-3 与 λ=30 GPa，把 μ 从 20 拖到 40 GPa：τxy=2μexy 由 0.04 GPa 变为 0.08 GPa，而 τxx 因斜率增加 40 GPa 也同步增大，说明 μ 同时控制剪切与纵向刚度。","Hold exy=1e-3 and λ=30 GPa, drag μ from 20 to 40 GPa: τxy=2μexy goes from 0.04 to 0.08 GPa and the τxx slope rises by 40 GPa, showing μ governs both shear and longitudinal stiffness.")
  ],
  notes:[
    L("拉梅参数 λ、μ 与体积模量 K=λ+2μ/3 均以 Pa 计量（1 GPa=10^9 Pa）；应变是无量纲量，常以微应变 10^-6 表示。取 exx=1e-3（0.1%）与 30 GPa 级模量得数十 MPa 应力，正处浅部岩石弹性范围，可用“GPa×无量纲=GPa，再乘 10^9 得 Pa”核对量级，注意 1 微应变=10^-6 不要与 1e-3 混用。","Lamé parameters λ, μ and bulk modulus K=λ+2μ/3 are all in Pa (1 GPa=10^9 Pa); strain is dimensionless, often quoted in microstrain 10^-6. Taking exx=1e-3 (0.1%) with ~30 GPa moduli gives tens of MPa, inside shallow-rock elasticity; check scale via \"GPa × dimensionless = GPa, then ×10^9 for Pa\", and do not confuse 1 microstrain = 10^-6 with 1e-3.")
  ],
  controls:[
    {id:"lam",label:L("拉梅 λ","Lamé λ"),unit:"GPa",min:10,max:60,step:1,value:30},
    {id:"mu",label:L("拉梅 μ","Lamé μ"),unit:"GPa",min:5,max:60,step:1,value:30},
    {id:"exx",label:L("正应变 exx","Normal strain exx"),unit:"1e-3",min:0.01,max:1,step:0.01,value:1},
    {id:"exy",label:L("剪应变 exy","Shear strain exy"),unit:"1e-3",min:0,max:1,step:0.01,value:0.5}
  ],
  presets:[
    {label:L("花岗岩","Granite"),values:{lam:30,mu:35,exx:0.3,exy:0.6}},
    {label:L("砂岩","Sandstone"),values:{lam:18,mu:12,exx:0.8,exy:0.9}}
  ],
  scene:L("应力张量分量示意图","Stress tensor component sketch"),
  plot:L("τxx 与 τyy 随 exx 的直线","τxx and τyy versus exx lines"),
  animate:false,
  compute({lam,mu,exx,exy},t){
    const e = exx * 1e-3;
    const es = exy * 1e-3;
    const tauXX = (lam + 2*mu) * e;
    const tauYY = lam * e;
    const tauXY = 2 * mu * es;
    const K = lam + 2*mu/3;
    const nPts = 81;
    const maxSlope = lam + 2*mu;
    const maxY = 0.18;
    const pts1 = [];
    const pts2 = [];
    for (let i = 0; i < nPts; i++) {
      const x = i / (nPts - 1);
      pts1.push([x, maxSlope * x * 1e-3]);
      pts2.push([x, lam * x * 1e-3]);
    }
    const metrics = [
      [L("τxx","τxx"),tauXX.toFixed(4),"GPa"],
      [L("τxy","τxy"),tauXY.toFixed(4),"GPa"],
      [L("体积模量 K","Bulk K"),K.toFixed(1),"GPa"]
    ];
    const insight = L(
      `exx=${exx.toFixed(2)}e-3 时 τxx=(λ+2μ)exx=${tauXX.toFixed(4)} GPa，τyy=λ·exx=${tauYY.toFixed(4)} GPa；exy=${exy.toFixed(2)}e-3 时 τxy=2μexy=${tauXY.toFixed(4)} GPa。从 μ=${mu} 起增大则剪切斜率 2μ 线性增大，K=${K.toFixed(1)} GPa 保持为正。`,
      `At exx=${exx.toFixed(2)}e-3, τxx=(λ+2μ)exx=${tauXX.toFixed(4)} GPa and τyy=λ·exx=${tauYY.toFixed(4)} GPa; at exy=${exy.toFixed(2)}e-3, τxy=2μexy=${tauXY.toFixed(4)} GPa. Increasing μ above ${mu} raises the shear slope 2μ linearly, while K=${K.toFixed(1)} GPa stays positive.`
    );
    const chart = {
      x:L("应变 exx (1e-3)","Strain exx (1e-3)"),
      y:L("应力 (GPa)","Stress (GPa)"),
      xlim:[0,1],
      ylim:[0,maxY],
      series:[
        {name:L("τxx=(λ+2μ)exx","τxx=(λ+2μ)exx"),points:pts1,color:"#2563eb"},
        {name:L("τyy=λ·exx","τyy=λ·exx"),points:pts2,color:"#db602a",dash:true}
      ],
      markers:[{x:exx,y:tauXX,label:"P"}]
    };
    const paint = (g) => {
      const W = 600, H = 320;
      g.rect(0,0,W,H,"#ffffff","none",0);
      
      const cx = 155, cy = 165, R = 52;
      g.rect(cx-R, cy-R, 2*R, 2*R, "#edf4ff", "#2563eb", 2);
      
      const arrowOff = 34;
      g.arrow(cx-R-2, cy, cx-R-arrowOff, cy, "#2563eb", 2);
      g.arrow(cx+R+2, cy, cx+R+arrowOff, cy, "#2563eb", 2);
      g.text(cx-R-arrowOff-8, cy-20, "σxx", "#2563eb", 16, "left");
      
      g.arrow(cx, cy-R-2, cx, cy-R-arrowOff, "#db602a", 2);
      g.arrow(cx, cy+R+2, cx, cy+R+arrowOff, "#db602a", 2);
      g.text(cx+6, cy-R-arrowOff-14, "σyy", "#db602a", 16, "left");
      
      if (tauXY > 0) {
        const s = 5 + 15*exy;
        g.arrow(cx-s,cy-R+8,cx+s,cy-R+8,"#854bc7",2);
        g.arrow(cx+s,cy+R-8,cx-s,cy+R-8,"#854bc7",2);
        g.arrow(cx-R+8,cy-s,cx-R+8,cy+s,"#854bc7",2);
        g.arrow(cx+R-8,cy+s,cx+R-8,cy-s,"#854bc7",2);
      }
      g.text(cx+R+10,cy-R-14,"τxy","#854bc7",16,"left");
      const corners = [[-R,R],[R,R],[R,-R],[-R,-R],[-R,R]];
      g.path(corners.map(([x,y])=>[cx+x+220*(e*x+es*y), cy-y-220*es*x]), "#008678", 2, "none", true);
      g.text(cx,cy+R+62,L("变形放大 220 倍","Deformation ×220"),"#008678",16);

      const bx = 360, by = 272, bw = 210, bh = 150;
      g.line(bx, by, bx, by-bh, "#192f4b", 2);
      g.line(bx, by, bx+bw, by, "#192f4b", 2);
      g.text(bx+bw/2, by-bh-44, L("应力分量 (GPa)","Stress (GPa)"), "#192f4b", 16, "center");
      
      const vals = [Math.abs(tauXX), Math.abs(tauYY), Math.abs(tauXY)];
      const maxV = Math.max(0.001, ...vals);
      const cols = ["#2563eb", "#db602a", "#854bc7"];
      const names = ["σxx", "σyy", "τxy"];
      const barW = 50;
      for (let i = 0; i < 3; i++) {
        const x = bx + 17 + i * 63;
        const hh = vals[i] / maxV * bh;
        g.rect(x, by-hh, barW, hh, cols[i], "none", 0);
        g.text(x+barW/2, by+18, names[i], cols[i], 16, "center");
        g.text(x+barW/2, by-hh-11, vals[i].toFixed(3), cols[i], 16, "center");
      }
      
      g.text(W/2, 18, L(`λ=${lam} GPa   μ=${mu} GPa   K=${K.toFixed(1)} GPa`,`λ=${lam} GPa   μ=${mu} GPa   K=${K.toFixed(1)} GPa`), "#192f4b", 16, "center");
    };
    return {metrics,insight,chart,paint};
  },
  quiz:{
    q:L("花岗岩预设取 λ=30、μ=35 GPa，体积模量 K 是多少？","For granite preset with λ=30, μ=35 GPa, what is the bulk modulus K?"),
    options:[
      L("30.0 GPa","30.0 GPa"),
      L("53.3 GPa","53.3 GPa"),
      L("65.0 GPa","65.0 GPa")
    ],
    correct:1,
    why:L("K=λ+2μ/3=30+2×35/3=30+23.33=53.33 GPa，约 53.3 GPa。注意 2μ/3 为 23.33，不是把 2μ 直接相加。","K=λ+2μ/3=30+2×35/3=30+23.33=53.33 GPa, about 53.3 GPa. Note that 2μ/3 is 23.33, not adding 2μ directly.")
  }
}));

;
register("2.4", L => ({
  question:L("如何由三个主应变反演模量并求断层面库仑应力？","How can we estimate elastic moduli from strain and compute Coulomb stress?"),
  intro:L("岩石的三个主应变由给定主应力经胡克定律产生，叠加可复现的确定性噪声后，用闭式最小二乘反演杨氏模量与泊松比，再把反演主应力投影到走向30°、倾角60°的断层面上求剪应力与库仑应力。改变噪声、应力比，观察反演误差和 CFS 的响应。","Treat three principal strains as observations generated by principal stresses via Hooke's law. Add reproducible deterministic noise, invert Young's modulus and Poisson’s ratio by closed-form least squares, then project the inverted principal stresses onto a fault striking 30° and dipping 60° to compute shear and Coulomb stress. Vary noise and stress ratio to see how inversion errors and CFS respond."),
  formula:L("εi=(σi−ν(σj+σk))/E　　CFS=τ−μf(σn−p)","εi=(σi−ν(σj+σk))/E　　CFS=τ−μf(σn−p)"),
  derivation:L("取压应力为正，σ1≥σ2≥σ3（MPa），E 为杨氏模量（GPa），ν 为泊松比。令 σ₁=(1000E)×10⁻³ MPa，σ₂=σ₁(1+R)/2，σ₃=Rσ₁。计算 εi=(σi−ν(σj+σk))/(1000E)，再加上固定方向 (1,−0.5,−1) 乘以峰值绝对应变和噪声百分比。反演把 εi 视为已知，对方程 εi=a σi−b(S−σi) 作最小二乘，其中 a=1/(1000E)、b=ν/(1000E)，S=σ1+σ2+σ3，解得 a、b 后恢复 E=1/(1000a)、ν=b/a。将含噪应变与估计模量代回三维胡克定律，求 σᵢ=2μεᵢ+λΣεⱼ。断层法向由走向30°、倾角60°得 n=(sinδ sinφ, −sinδ cosφ, cosδ)=(0.433,−0.75,0.5)。面力 t=σ·n，σn=t·n，τ=√(t·t−σn²)。压正约定下 CFS=τ−μf(σn−p)，孔隙压 p 降低有效法向压应力，使 CFS 增大。","Take compression positive, σ1≥σ2≥σ3 (MPa), E Young's modulus (GPa), ν Poisson’s ratio. Use σ₁=(1000E)×10⁻³ MPa, σ₂=σ₁(1+R)/2 and σ₃=Rσ₁. Compute εi=(σi−ν(σj+σk))/(1000E). Add (1,−0.5,−1) times the peak absolute strain times the noise fraction. Inversion treats εi as known and solves εi=a σi−b(S−σi) by least squares, where a=1/(1000E), b=ν/(1000E), S=σ1+σ2+σ3, then recovers E=1/(1000a), ν=b/a. Reconstruct σᵢ=2μεᵢ+λΣεⱼ from the noisy strains and estimated moduli. Fault normal from strike 30°, dip 60° is n=(sinδ sinφ, −sinδ cosφ, cosδ)=(0.433,−0.75,0.5); traction t=σ·n, σn=t·n, τ=√(t·t−σn²). With compression-positive convention CFS=τ−μf(σn−p), so pore pressure p reduces effective normal compression and increases CFS."),
  limits:L("假设各向同性、小应变、线弹性且主应变与主应力同轴；忽略温度、各向异性与塑性。σ2 由 R 线性插值给定，并非独立观测；反演仅用三个主应变观测 E 与 ν，因此高噪声或近静水应力（R→1）时两者难以分辨。CFS 采用压应力为正约定，p 以 −μf(σn−p) 形式降低有效法向压应力，故 p 增大使 CFS 增大。","Assumes isotropic small-strain linear elasticity with coaxial principal strain and stress; ignores temperature, anisotropy, plasticity. σ2 is interpolated from R, not independently observed; only E and ν are inverted from three principal strains, so both become ill-determined at high noise or near-hydrostatic stress (R→1). Compression-positive convention is used; pore pressure p enters as −μf(σn−p), reducing effective normal compression, so CFS increases with p."),
  steps:[
    L("把应变噪声设为0、E=30 GPa、ν=0.25、R=0.4，读数：反演 E=30.00 GPa、ν=0.250，误差均为0.0%，反演主应力与给定值完全一致。","Set noise to 0, E=30 GPa, ν=0.25, R=0.4; read inverted E=30.00 GPa, ν=0.250 with errors 0.0%, and inverted principal stresses match the given values exactly."),
    L("保持默认参数（μf=0.5、p=2 MPa），观察右图 CFS 随 μf 的直线：纵截距为 τ，斜率为 p−σn，为负值；将指标表中 p 减 σn 与斜率核对。","Keep default parameters (μf=0.5, p=2 MPa); observe the straight CFS line in the right plot: its intercept is τ and slope is p−σn, a negative value; check the slope against p minus σn in the metrics."),
    L("把噪声升到5%、R 降到0.1，记录反演误差；再切到 R=0.9 对比，理解近静水应力下主应变差变小、模量分辨力下降的原因。","Raise noise to 5% and lower R to 0.1, record inversion errors; then compare R=0.9 to see why resolution degrades near hydrostatic stress as principal strain differences shrink."),
  ],
  notes:[],
  controls:[
    {id:"E", label:L("杨氏模量","Young modulus"), unit:"GPa", min:10, max:80, step:2, value:30},
    {id:"nu", label:L("泊松比","Poisson’s ratio"), unit:"", min:0.05, max:0.45, step:0.05, value:0.25},
    {id:"R", label:L("应力比 σ3/σ1","Stress ratio σ3/σ1"), unit:"", min:0.1, max:0.9, step:0.05, value:0.4},
    {id:"noise", label:L("应变噪声","Strain noise"), unit:"%", min:0, max:5, step:0.5, value:0},
  ],
  presets:[
    {label:L("硬岩","Stiff rock"), values:{E:60, nu:0.20, R:0.3, noise:0}},
    {label:L("软岩","Soft rock"), values:{E:16, nu:0.40, R:0.6, noise:2.5}},
  ],
  scene:L("断层几何与主应力投影示意图","Fault geometry and principal stress projection"),
  plot:L("库仑应力 CFS 随摩擦系数 μf 的线性响应","Coulomb stress CFS versus friction μf"),
  animate:false,
  compute({E, nu, R, noise}, t) {
    const EmPa = E * 1000;
    const s1 = E * 1.0, s2 = E * 0.5 * (1 + R), s3 = E * R;
    const S = s1 + s2 + s3;

    function getStrain(s1, s2, s3, Eval, nv) {
      const Em = Eval * 1000;
      return [
        (s1 - nv * (s2 + s3)) / Em,
        (s2 - nv * (s1 + s3)) / Em,
        (s3 - nv * (s1 + s2)) / Em
      ];
    }

    const baseEps = getStrain(s1, s2, s3, E, nu);
    const nf = noise / 100;
    const scale = nf * Math.max(...baseEps.map(Math.abs));
    const eps = baseEps.map((e, i) => e + [1, -0.5, -1][i]*scale);

    const sigma = [s1, s2, s3];
    let ata00 = 0, ata01 = 0, ata11 = 0, aty0 = 0, aty1 = 0;
    for (let i = 0; i < 3; i++) {
      const si = sigma[i];
      const x0 = si;
      const x1 = -(S - si);
      const y = eps[i];
      ata00 += x0 * x0;
      ata01 += x0 * x1;
      ata11 += x1 * x1;
      aty0 += x0 * y;
      aty1 += x1 * y;
    }
    const det = ata00 * ata11 - ata01 * ata01;
    let Eest = EmPa;
    let nuEst = nu;
    if (Math.abs(det) > 1e-18) {
      const a = (aty0 * ata11 - aty1 * ata01) / det;
      const b = (ata00 * aty1 - ata01 * aty0) / det;
      if (a > 1e-12) {
        Eest = 1 / a;
        nuEst = b / a;
      }
    }

    const tr = eps.reduce((sum, e) => sum + e, 0);
    const invS = eps.map(e => Eest / (1+nuEst) * (e+nuEst*tr/(1-2*nuEst)));

    const phi = 30 * Math.PI / 180;
    const delta = 60 * Math.PI / 180;
    const nx = Math.sin(delta) * Math.sin(phi);
    const ny = -Math.sin(delta) * Math.cos(phi);
    const nz = Math.cos(delta);

    const tx = invS[0] * nx;
    const ty = invS[1] * ny;
    const tz = invS[2] * nz;
    const sn = tx * nx + ty * ny + tz * nz;
    const tSq = tx * tx + ty * ty + tz * tz;
    const tau = Math.sqrt(Math.max(0, tSq - sn * sn));

    const pPore = 2.0;
    const muf = 0.5;
    const cfs = tau - muf * (sn - pPore);

    const errE = Math.abs((Eest / 1000 - E) / E) * 100;
    const errNu = Math.abs((nuEst - nu) / Math.max(nu, 0.01)) * 100;

    const sweep = [];
    for (let k = 0; k <= 40; k++) {
      const mf = k * 0.02;
      sweep.push([mf, tau - mf * (sn - pPore)]);
    }

    function paint(g) {
      g.rect(20, 20, 560, 280, "#edf4ff");

      // Section in the plane of the traction and the fault normal.
      const ox = 378, oy = 205, scale = 135 / Math.hypot(tau,sn);
      const x = ox + scale*tau, y = oy - scale*sn;
      g.line(306,oy,544,oy,"#192f4b",3);
      g.arrow(ox,oy,ox,y,"#db602a",3);
      g.arrow(ox,oy,x,oy,"#008678",3);
      g.line(ox,y,x,y,"#52657c",1,true);
      g.line(x,y,x,oy,"#52657c",1,true);
      g.arrow(ox,oy,x,y,"#2563eb",2);
      g.text(ox-20,y+20,"σn","#db602a",16,"right");
      g.text(x+13,y-12,"t","#2563eb",16);
      g.text(x+14,oy+18,"τ","#008678",16);
      g.text(430,262,L("走向 30° · 倾角 60°","Strike 30° · dip 60°"),"#192f4b",16);
      g.text(430,285,L("沿断层法向与剪力剖切","Normal–shear section"),"#52657c",16);

      const bx = 44, by = 62;
      g.text(bx, by, L("反演主应力 (MPa)","Inverted principal stress (MPa)"), "#192f4b", 16, "left");
      const barMax = Math.max(Math.abs(invS[0]), Math.abs(invS[2]), 0.01);
      const cols = ["#2563eb", "#db602a", "#854bc7"];
      for (let i = 0; i < 3; i++) {
        const w = Math.max(6, 170 * (invS[i] / barMax));
        g.rect(bx, by + 18 + i * 22, w, 12, cols[i]);
        g.text(bx + w + 10, by + 25 + i * 22, invS[i].toFixed(1), cols[i], 16, "left");
      }
      g.text(bx, by + 135, "CFS=" + cfs.toFixed(2) + " MPa", "#008678", 16, "left");
    }

    return {
      metrics: [
        [L("反演 E","Inverted E"), (Eest / 1000).toFixed(2), "GPa"],
        [L("反演 ν","Inverted ν"), nuEst.toFixed(3), ""],
        [L("法向应力 σn","Normal stress σn"), sn.toFixed(2), "MPa"],
        [L("剪应力 τ","Shear τ"), tau.toFixed(2), "MPa"],
        [L("库仑应力 CFS","Coulomb stress CFS"), cfs.toFixed(2), "MPa"],
      ],
      insight: L(
        "μf=" + muf.toFixed(2) + "、p=" + pPore.toFixed(1) + " MPa 时 CFS=" + cfs.toFixed(2) + " MPa；CFS 对 μf 的斜率为 p−σn=" + (pPore - sn).toFixed(2) + " MPa。噪声 " + noise.toFixed(1) + "% 与 R=" + R.toFixed(2) + " 下反演 E 相对误差 " + errE.toFixed(2) + "%、ν 相对误差 " + errNu.toFixed(2) + "%。",
        "At μf=" + muf.toFixed(2) + " and p=" + pPore.toFixed(1) + " MPa, CFS=" + cfs.toFixed(2) + " MPa; the slope of CFS versus μf is p−σn=" + (pPore - sn).toFixed(2) + " MPa. With noise " + noise.toFixed(1) + "% and R=" + R.toFixed(2) + ", inverted E error " + errE.toFixed(2) + "%, ν error " + errNu.toFixed(2) + "%."
      ),
      chart: {
        x: L("摩擦系数 μf","Friction μf"),
        y: L("库仑应力 CFS (MPa)","Coulomb stress CFS (MPa)"),
        series: [{ name: L("CFS 扫描","CFS sweep"), points: sweep, color: "#2563eb", dots: false }],
        markers: [{ x: muf, y: cfs, label: "P" }],
        xlim: [0, 0.8],
        ylim: [tau - 0.8 * Math.abs(pPore - sn) - 0.5, tau + 0.5],
      },
      paint
    };
  },
  quiz: {
    q: L("给定 σn=20 MPa、τ=6 MPa、p=5 MPa，μf=0.6 时的 CFS 为多少？","With σn=20 MPa, τ=6 MPa, p=5 MPa, what is CFS for μf=0.6?"),
    options: [L("−3.0 MPa","−3.0 MPa"), L("3.0 MPa","3.0 MPa"), L("15.0 MPa","15.0 MPa")],
    correct: 0,
    why: L("CFS=τ−μf(σn−p)=6−0.6×(20−5)=6−9=−3.0 MPa。","CFS=τ−μf(σn−p)=6−0.6×(20−5)=6−9=−3.0 MPa.")
  }
}));

