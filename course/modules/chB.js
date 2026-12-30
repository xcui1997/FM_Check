register("B.1", L => ({
  question:L("如何验证梯度、散度与旋度？","How can we verify the gradient, divergence and curl numerically?"),
  intro:L("把地球内部看成连续介质，热流、应力与波速变化都依赖场的局部变化。用可缩放的高斯盒与水平环路，比较微分定义与积分定理，定量检查数值残差。","Treat Earth as a continuum: heat flow, stress and wave-speed variations rely on local field changes. Using a scalable Gaussian box and a horizontal loop, compare derivative definitions with integral theorems and check numerical residuals."),
  formula:L("∇φ=(∂xφ, ∂yφ, ∂zφ);  ∇·F=∂xFx+∂yFy+∂zFz;  (∇×F)z=∂xFy−∂yFx","∇φ=(∂xφ, ∂yφ, ∂zφ);  ∇·F=∂xFx+∂yFy+∂zFz;  (∇×F)z=∂xFy−∂yFx"),
  derivation:L("取标量场 φ=a(x²+y²)+bz²，矢量场 F=(cx+sy, dy+sx, ez)，所有坐标单位为米，系数 a、b、c、d、e、s 均为 m⁻¹。则 ∇φ=(2ax,2ay,2bz)，∇·F=c+d+e，旋度 z 分量为 ∂xFy−∂yFx=s−s=0。在探针 P 附近取半宽 h 的立方盒，用面中点数值积分计算通量并与体积分 (2h)³∇·F 比较；沿水平圆环计算环量并与旋度面积分比较。","Take the scalar field φ=a(x²+y²)+bz² and vector field F=(cx+sy, dy+sx, ez), with all coordinates in metres and coefficients a, b, c, d, e, s in m⁻¹. Then ∇φ=(2ax,2ay,2bz), ∇·F=c+d+e, and the curl z-component is ∂xFy−∂yFx=s−s=0. Around probe P take a cube of half-width h, integrate surface flux by face midpoints and compare with the volume integral (2h)³∇·F; along a horizontal circle compare circulation with the curl surface integral."),
  limits:L("假设场在探针邻域内 C¹ 光滑且盒体不接触边界。中心差分步长固定为 0.001 m，适用于当前场尺度；真实界面或不连续处微分算子失效。剪切项 s 可见地改变矢量方向但不产生旋度，是区分交叉项与旋转项的关键。","The field is assumed C¹ smooth near the probe and the box stays away from boundaries. The central-difference step is fixed at 0.001 m, suitable for the current field scale; at real discontinuities differential operators fail. The shear term s visibly changes vector directions but gives zero curl, distinguishing cross terms from rotational terms."),
  steps:[
    L("设 a=1、b=2，观察探针处 ∇φ 的三分量与解析值 (2ax, 2ay, 2bz)，记录相对误差。","Set a=1, b=2; observe the three components of ∇φ at the probe and compare with the analytic values (2ax, 2ay, 2bz), noting the relative error."),
    L("在 s=0 与 s=3 之间切换，比较方向场变化：∇·F 保持不变，旋度 z 分量仍为零，水平环流残差应保持数值零（剪切项 ∮s(y dx+x dy)=0 是恰当微分）。","Switch between s=0 and s=3: the vector directions change, but ∇·F remains constant and the curl z-component stays zero; the circulation residual should remain numerically zero since the shear term s(y dx+x dy) is an exact differential."),
    L("改变盒半宽 h 从 0.4 m 到 1.6 m，读取散度定理的相对残差；对线性场残差应保持舍入量级，用以验证数值实现的精确性。","Vary half-width h from 0.4 m to 1.6 m and read the relative residual of the divergence theorem; for the linear field the residual should stay at rounding level, verifying numerical exactness.")
  ],
  notes:[],
  controls:[
    {id:"a",label:L("系数 a","Coefficient a"),unit:"m⁻¹",min:0.5,max:4,step:0.1,value:1},
    {id:"b",label:L("系数 b","Coefficient b"),unit:"m⁻¹",min:0.5,max:4,step:0.1,value:2},
    {id:"s",label:L("剪切 s","Shear s"),unit:"m⁻¹",min:0,max:4,step:0.1,value:1},
    {id:"h",label:L("半宽 h","Half-width h"),unit:"m",min:0.4,max:1.6,step:0.1,value:0.8}
  ],
  presets:[
    {label:L("强梯度基准","Strong gradient baseline"),values:{a:2.5,b:3.5,s:0.5,h:1.0}},
    {label:L("强剪切无旋","Strong shear curl-free"),values:{a:0.8,b:1.2,s:3.8,h:0.5}}
  ],
  scene:L("高斯盒、梯度与矢量场示意","Gaussian box, gradient and field schematic"),
  plot:L("散度定理残差随 h 变化（线性场应保持舍入量级）","Divergence theorem residual vs h (rounding level expected for linear field)"),
  animate:true,
  compute({a,b,s,h},t){
    const px = 1.0 + 0.6 * Math.cos(2 * Math.PI * t);
    const py = 0.8 + 0.4 * Math.sin(2 * Math.PI * t);
    const pz = 1.1 + 0.25 * Math.sin(2 * Math.PI * t + 1.2);
    const cx = 1.5, cy = 0.8, cz = 0.6;
    const divA = cx + cy + cz;
    const Fx = (x,y,z) => cx * x + s * y;
    const Fy = (x,y,z) => cy * y + s * x;
    const Fz = (x,y,z) => cz * z;
    const phi = (x,y,z) => a * (x*x + y*y) + b * z*z;
    const eps = 0.001;
    const gx = 2*a*px, gy = 2*a*py, gz = 2*b*pz;
    const dgx = (phi(px+eps,py,pz) - phi(px-eps,py,pz)) / (2*eps);
    const dgy = (phi(px,py+eps,pz) - phi(px,py-eps,pz)) / (2*eps);
    const dgz = (phi(px,py,pz+eps) - phi(px,py,pz-eps)) / (2*eps);
    const gradMag = Math.hypot(gx,gy,gz);
    const errG = Math.max(Math.abs(dgx-gx), Math.abs(dgy-gy), Math.abs(dgz-gz)) / Math.max(1e-9, gradMag);
    const dFydx = (Fy(px+eps,py,pz) - Fy(px-eps,py,pz)) / (2*eps);
    const dFxdy = (Fx(px,py+eps,pz) - Fx(px,py-eps,pz)) / (2*eps);
    const curlZ = dFydx - dFxdy;
    const volInt = Math.pow(2*h,3) * divA;
    const N = 8;
    const Lh = 2*h / N;
    const dA = Lh * Lh;
    let flux = 0;
    for (let i = 0; i < N; i++) {
      const u = -h + (i + 0.5) * Lh;
      for (let j = 0; j < N; j++) {
        const v = -h + (j + 0.5) * Lh;
        flux += (Fx(px+h, py+u, pz+v) - Fx(px-h, py+u, pz+v)) * dA;
        flux += (Fy(px+u, py+h, pz+v) - Fy(px+u, py-h, pz+v)) * dA;
        flux += (Fz(px+u, py+v, pz+h) - Fz(px+u, py+v, pz-h)) * dA;
      }
    }
    const resDiv = Math.abs(flux - volInt) / Math.max(1e-9, Math.abs(volInt));
    const ptsRes = [];
    for (let k = 0; k <= 24; k++) {
      const hh = 0.4 + k * (1.2 / 24);
      const vI = Math.pow(2*hh,3) * divA;
      const NN = 6;
      const LL = 2*hh / NN;
      const dAA = LL * LL;
      let fL = 0;
      for (let i = 0; i < NN; i++) {
        const u = -hh + (i + 0.5) * LL;
        for (let j = 0; j < NN; j++) {
          const v = -hh + (j + 0.5) * LL;
          fL += (Fx(px+hh, py+u, pz+v) - Fx(px-hh, py+u, pz+v)) * dAA;
          fL += (Fy(px+u, py+hh, pz+v) - Fy(px+u, py-hh, pz+v)) * dAA;
          fL += (Fz(px+u, py+v, pz+hh) - Fz(px+u, py+v, pz-hh)) * dAA;
        }
      }
      ptsRes.push([hh, Math.abs(fL - vI) / Math.max(1e-9, Math.abs(vI))]);
    }
    const rL = Math.max(0.3, h * 0.5);
    const M = 64;
    let circ = 0;
    for (let k = 0; k < M; k++) {
      const a0 = 2 * Math.PI * k / M;
      const a1 = 2 * Math.PI * (k + 1) / M;
      const x0 = px + rL * Math.cos(a0);
      const y0 = py + rL * Math.sin(a0);
      const x1 = px + rL * Math.cos(a1);
      const y1 = py + rL * Math.sin(a1);
      circ += 0.5 * ((Fx(x0,y0,pz) + Fx(x1,y1,pz)) * (x1-x0) + (Fy(x0,y0,pz) + Fy(x1,y1,pz)) * (y1-y0));
    }
    const curlAnalytic = 0;
    const area = Math.PI * rL * rL;
    const refCirc = Math.abs(circ) + Math.abs(curlAnalytic) * area + Math.abs(Fx(px,py,pz)) * 2 * Math.PI * rL;
    const resCurl = Math.abs(circ - curlAnalytic * area) / Math.max(1e-12, refCirc);
    const ptLabel = `P(${px.toFixed(2)}, ${py.toFixed(2)}, ${pz.toFixed(2)})`;
    return {
      metrics:[
        [L("梯度模 |∇φ|","Gradient magnitude |∇φ|"), gradMag.toFixed(3), ""],
        [L("梯度相对误差","Gradient relative error"), (errG*100).toFixed(4), "%"],
        [L("旋度 z 分量","Curl z-component"), curlZ.toFixed(4), "m⁻¹"],
        [L("散度定理残差","Divergence residual"), (resDiv*100).toFixed(4), "%"],
        [L("环流残差(归一)","Circulation residual (normalized)"), (resCurl*100).toFixed(4), "%"]
      ],
      insight:L(`探针 ${ptLabel}，解析梯度模为 ${gradMag.toFixed(3)}（数值相对误差 ${(errG*100).toFixed(4)}%）。剪切 s=${s.toFixed(1)} m⁻¹ 时 ∇·F=${divA.toFixed(2)} m⁻¹，旋度 z 分量 ${curlZ.toFixed(4)} m⁻¹；h=${h.toFixed(1)} m 时散度定理残差 ${(resDiv*100).toFixed(4)}%，水平环流对解析旋度面积分的相对残差 ${(resCurl*100).toFixed(4)}%（剪切项贡献 ∮s(y dx+x dy)=0）。`,`At probe ${ptLabel}, the analytic gradient magnitude is ${gradMag.toFixed(3)} (numerical relative error ${(errG*100).toFixed(4)}%). With shear s=${s.toFixed(1)} m⁻¹, ∇·F=${divA.toFixed(2)} m⁻¹ and curl z-component ${curlZ.toFixed(4)} m⁻¹; at h=${h.toFixed(1)} m the divergence residual is ${(resDiv*100).toFixed(4)}%, and the circulation residual against the analytic curl surface integral is ${(resCurl*100).toFixed(4)}% (the shear term gives ∮s(y dx+x dy)=0).`),
      chart:{
        x:L("盒半宽 h (m)","Box half-width h (m)"),
        y:L("相对残差","Relative residual"),
        series:[
          {name:L("散度定理残差","Divergence residual"),points:ptsRes,color:"#db602a",dots:true}
        ],
        ylim:[0, Math.max(1e-10, Math.ceil(Math.max(...ptsRes.map(p=>p[1]))*10)/10)]
      },
      paint(g){
        const cx = 370, cy = 162;
        const scale = 38;
        const half = h;
        const proj = (x,y,z) => [cx + scale*(x-px-y+py)*0.85, cy - scale*((x-px+y-py)*0.5+(z-pz)*0.7)];
        const tip = proj(px, py, pz);
        const corners = [];
        for (const dx of [-half, half]) {
          for (const dy of [-half, half]) {
            for (const dz of [-half, half]) {
              corners.push(proj(px+dx, py+dy, pz+dz));
            }
          }
        }
        const idx = (i,j,k) => i*4 + j*2 + k;
        const edges = [
          [[0,0,0],[1,0,0]],[[0,1,0],[1,1,0]],[[0,0,1],[1,0,1]],[[0,1,1],[1,1,1]],
          [[0,0,0],[0,1,0]],[[1,0,0],[1,1,0]],[[0,0,1],[0,1,1]],[[1,0,1],[1,1,1]],
          [[0,0,0],[0,0,1]],[[1,0,0],[1,0,1]],[[0,1,0],[0,1,1]],[[1,1,0],[1,1,1]]
        ];
        g.rect(12, 14, 576, 292, "#f0f5f9", "none", 1);
        for (const ed of edges) {
          const A = corners[idx(ed[0][0], ed[0][1], ed[0][2])];
          const B = corners[idx(ed[1][0], ed[1][1], ed[1][2])];
          g.line(A[0], A[1], B[0], B[1], "#2563eb", 2, true);
        }
        g.circle(tip[0], tip[1], 5, "#db602a", "#db602a", 2);
        g.text(tip[0]+12, tip[1], "P", "#db602a", 16, "left");
        const gScale = 65 / scale / Math.max(gradMag, 0.5);
        const gp = proj(px + gx * gScale, py + gy * gScale, pz + gz * gScale);
        g.arrow(tip[0], tip[1], gp[0], gp[1], "#008678", 3);
        g.text(gp[0]+8, gp[1]-8, "∇φ", "#008678", 16, "left");
        const fPts = [
          [px + half*0.5, py, pz],
          [px, py + half*0.5, pz],
          [px - half*0.4, py - half*0.4, pz + half*0.35],
          [px, py, pz + half*0.55]
        ];
        for (const q of fPts) {
          const fx = Fx(q[0], q[1], q[2]);
          const fy = Fy(q[0], q[1], q[2]);
          const fz = Fz(q[0], q[1], q[2]);
          const fm = Math.hypot(fx, fy, fz) || 1;
          const A = proj(q[0], q[1], q[2]);
          const B = proj(q[0] + fx/fm*1.6, q[1] + fy/fm*1.6, q[2] + fz/fm*1.6);
          g.arrow(A[0], A[1], B[0], B[1], "#854bc7", 2);
        }
        const loopPts = [];
        const rLp = rL;
        for (let k = 0; k <= 40; k++) {
          const ang = 2 * Math.PI * k / 40;
          loopPts.push(proj(px + rLp * Math.cos(ang), py + rLp * Math.sin(ang), pz));
        }
        g.path(loopPts, "#db602a", 2);
        g.text(20, 32, L("虚线立方体：高斯盒","Dashed cube: Gaussian box"), "#192f4b", 16, "left");
        g.text(20, 54, L("绿箭头：梯度","Green arrow: gradient"), "#008678", 16, "left");
        g.text(20, 76, L("紫箭头：矢量场","Purple arrows: vector field"), "#854bc7", 16, "left");
        g.text(20, 98, L("橙环：环流路径","Orange loop: circulation path"), "#db602a", 16, "left");
      }
    };
  },
  quiz:{
    q:L("a=1、b=2 时，φ=x²+y²+2z² 在点 (1,1,1) 处的梯度模约是多少？","For a=1, b=2, what is the gradient magnitude of φ=x²+y²+2z² at (1,1,1)?"),
    options:[L("约 4.90","about 4.90"),L("约 5.66","about 5.66"),L("约 3.46","about 3.46")],
    correct:0,
    why:L("∇φ=(2x,2y,4z)=(2,2,4)，模为 √(4+4+16)=√24≈4.90。","∇φ=(2x,2y,4z)=(2,2,4), so the magnitude is √(4+4+16)=√24≈4.90.")
  }
}));

;
register("B.2", L => ({
  question:L("复相量怎样表示同频谐波叠加的振幅与相位？","How do phasors describe the sum of two waves at the same frequency?"),
  intro:L("把单频振动看成一根以角频率 ω 匀速旋转的指针，其水平投影就是余弦信号。地震记录上每个固定频率成分都可以这样描述，叠加两列同频波只需把复相量当作向量相加。下面调节振幅、角频率与相位差，观察复平面相量与实部波形如何同步变化。","Picture a single-frequency vibration as a pointer rotating at angular frequency ω; its horizontal projection is the cosine signal. Each fixed-frequency component on a seismogram can be described this way, and superposing two same-frequency waves is just vector addition. Adjust amplitude, angular frequency and phase difference and watch the phasor and real part change together."),
  formula:L("z = A·e^(i(ωt+φ)) = A·cos(ωt+φ) + i·A·sin(ωt+φ)","z = A·e^(i(ωt+φ)) = A·cos(ωt+φ) + i·A·sin(ωt+φ)"),
  derivation:L("由欧拉公式 e^(iθ)=cosθ+i·sinθ 得单列波 z=A·e^(i(ωt+φ))，其中 A 为振幅（m），ω 为角频率（rad/s），φ 为初相位（rad），正角按逆时针计。模 |z|=A，辐角 arg z=ωt+φ（模 2π），实部 A·cos(ωt+φ) 为可观测位移。两列同频波叠加时，合相量为 (A₁e^(iφ₁)+A₂e^(iφ₂))·e^(iωt)，其长度即叠加振幅 √(A₁²+A₂²+2A₁A₂·cos(φ₂−φ₁))，合相初相位为 atan2(A₁·sinφ₁+A₂·sinφ₂, A₁·cosφ₁+A₂·cosφ₂)。本节以第一波 φ₁=φ、第二波 φ₂=φ+Δφ 验证模与相位。","With Euler's identity e^(iθ)=cosθ+i·sinθ, a single wave is z=A·e^(i(ωt+φ)), where A is amplitude (m), ω angular frequency (rad/s), φ initial phase (rad), positive angles counterclockwise. The modulus |z|=A and argument arg z=ωt+φ (mod 2π), while the real part A·cos(ωt+φ) is the observable displacement. Adding two equal-frequency waves gives the sum phasor (A₁e^(iφ₁)+A₂e^(iφ₂))·e^(iωt), whose length is √(A₁²+A₂²+2A₁A₂·cos(φ₂−φ₁)) and whose initial phase is atan2(A₁·sinφ₁+A₂·sinφ₂, A₁·cosφ₁+A₂·cosφ₂). This section verifies these relations with φ₁=φ, φ₂=φ+Δφ."),
  limits:L("假设两列波频率严格相等、振幅不随时间变化、线性叠加且无噪声。相量是数学工具，只有实部对应可观测位移。z=0 时辐角未定义；atan2 自动处理象限并返回 (−π, π]，显示时折回更接近的等价角。两波频率不同或存在色散时，单一复振幅无法求和。","Assumes strictly equal frequency, time-independent amplitudes, linear superposition and no noise. The phasor is a mathematical tool: only its real part is observable displacement. The argument is undefined at the origin; atan2 handles quadrants and returns (−π, π], displayed modulo 2π. Unequal frequencies or dispersion prevent a single complex-amplitude sum."),
  steps:[
    L("令 A=3、ω=4 rad/s、φ=0，把相位差 Δφ 从 0 拖到 π。在 Δφ=π 处读叠加振幅，应约为 1.00 m（即 |3−2|），与公式 √(9+4+2·3·2·cos π)=√(13−12)=1 的偏差应小于 0.5%。","Set A=3, ω=4 rad/s, φ=0 and drag Δφ from 0 to π. At Δφ=π read the superposition amplitude; it should be about 1.00 m (that is |3−2|), matching √(9+4+2·3·2·cos π)=√(13−12)=1 to better than 0.5%."),
    L("保持 A=3、φ=0、Δφ=π，两波复振幅之和为 3−2=+1，指向正实轴 0°，而非负实轴。改用 Δφ=π/2 时合相量为 3+2i，其模约 3.61 m，合相初相位为 atan2(2,3)≈+33.7°；拖到 φ=0、Δφ=0 则合相初相位为 0°。动画中合相量箭头长度不随时间变化。","Keep A=3, φ=0, Δφ=π: the complex-amplitude sum is 3−2=+1, pointing along the positive real axis, not the negative one. With Δφ=π/2 instead, the sum is 3+2i, with modulus about 3.61 m and initial phase atan2(2,3)≈+33.7°; at φ=0, Δφ=0 the initial phase is 0°. The superposition arrow length in the animation is constant in time."),
    L("把 ω 从 4 rad/s 加倍到 8 rad/s，其他量不变：右图实部波形周期从约 1.57 s 减半到约 0.79 s；叠加振幅仍只依赖 A 与 Δφ，与 ω 无关。再增大 A，叠加振幅按 √(A²+4+4A·cosΔφ) 连续变化。","Double ω from 4 rad/s to 8 rad/s with other values unchanged: the real-part period in the right plot halves from about 1.57 s to about 0.79 s, while the superposition amplitude still depends only on A and Δφ, not ω. Then raise A and see the amplitude follow √(A²+4+4A·cosΔφ).")
  ],
  notes:[],
  controls:[
    {id:"A",label:L("第一波振幅","First amplitude"),unit:"m",min:0.5,max:6,step:0.1,value:3},
    {id:"w",label:L("角频率","Angular frequency"),unit:"rad/s",min:1,max:8,step:0.1,value:4},
    {id:"phi",label:L("初相位","Initial phase"),unit:"rad",min:-3.14,max:3.14,step:0.01,value:0},
    {id:"dphi",label:L("相位差","Phase difference"),unit:"rad",min:-3.14,max:3.14,step:0.01,value:1.57}
  ],
  presets:[
    {label:L("反相相消","Antiphase cancel"),values:{A:3,w:4,phi:0,dphi:3.14}},
    {label:L("正交叠加","Quadrature sum"),values:{A:3,w:4,phi:0,dphi:1.57}},
    {label:L("标准相量","Standard phasor"),values:{A:3,w:4,phi:0,dphi:0}}
  ],
  scene:L("复平面相量与实部投影","Phasor in complex plane with real projection"),
  plot:L("两波及其叠加的实部位移","Real displacement of two waves and their sum"),
  animate:true,
  compute({A,w,phi,dphi}, t) {
    const A2 = 2;
    const T = 2*Math.PI;
    const th = w*T*t;
    const phase = phi + th;
    const re1 = A*Math.cos(phase), im1 = A*Math.sin(phase);
    const phase2 = phase + dphi;
    const re2 = A2*Math.cos(phase2), im2 = A2*Math.sin(phase2);
    const sumRe = re1 + re2, sumIm = im1 + im2;
    const ampSum = Math.sqrt(A*A + A2*A2 + 2*A*A2*Math.cos(dphi));
    const arg0 = Math.atan2(A*Math.sin(phi) + A2*Math.sin(phi+dphi), A*Math.cos(phi) + A2*Math.cos(phi+dphi));
    const deg0 = ampSum > 1e-12 ? arg0*180/Math.PI : NaN;
    const period = 2*Math.PI/w;
    const metrics = [
      [L("第一波模 |z₁|","Modulus |z₁|"), A.toFixed(2), "m"],
      [L("叠加振幅 R","Sum amplitude R"), ampSum.toFixed(2), "m"],
      [L("合相初相位","Initial sum phase"), Number.isNaN(deg0) ? L("未定义","undefined") : deg0.toFixed(1), "°"]
    ];
    const pts1 = [], pts2 = [], ptsS = [];
    const N = 360;
    for (let k = 0; k <= N; k++) {
      const tk = T*k/N;
      const a1 = A*Math.cos(w*tk + phi);
      const a2 = A2*Math.cos(w*tk + phi + dphi);
      pts1.push([tk, a1]);
      pts2.push([tk, a2]);
      ptsS.push([tk, a1 + a2]);
    }
    const series = [
      {name:L("波1","Wave 1"),points:pts1,color:"#2563eb"},
      {name:L("波2","Wave 2"),points:pts2,color:"#db602a",dash:true},
      {name:L("叠加","Sum"),points:ptsS,color:"#008678"}
    ];
    const markers = [{x:T*t,y:sumRe,label:L("当前","Now")}];
    const ylimMin = Math.min(-A-A2, pts1[Math.floor(N/2)][1] - 0.5);
    const ylimMax = A + A2;
    const hi = A + A2, lo = Math.abs(A - A2);
    const insight = L(
      "Δφ=" + dphi.toFixed(2) + " rad 时叠加振幅 R=" + ampSum.toFixed(2) +
      " m，位于 [|A−A₂|=" + lo.toFixed(2) + ", A+A₂=" + hi.toFixed(2) + "] m 内。" +
      (Number.isNaN(deg0)
        ? "合相为零时初相位未定义。"
        : "合相初相位为 " + deg0.toFixed(1) + "°（atan2 四象限）。") +
      " 右图峰值按周期 " + period.toFixed(2) + " s 重复，与 ω 成反比。",
      "At Δφ=" + dphi.toFixed(2) + " rad the superposition amplitude R=" + ampSum.toFixed(2) +
      " m, within [|A−A₂|=" + lo.toFixed(2) + ", A+A₂=" + hi.toFixed(2) + "] m." +
      (Number.isNaN(deg0)
        ? " The initial phase is undefined for zero sum."
        : " The initial sum phase is " + deg0.toFixed(1) + "° (four-quadrant atan2).") +
      " The right-plot peaks repeat every " + period.toFixed(2) + " s, inversely proportional to ω."
    );
    return {
      metrics,
      insight,
      chart:{
        x:L("时间 (s)","Time (s)"),
        y:L("位移 (m)","Displacement (m)"),
        series,
        markers,
        xlim:[0, T],
        ylim:[ylimMin, ylimMax]
      },
      paint(g) {
        const cx = 300, cy = 142, Rmax = 104, sc = 13;
        const X0 = 24, X1 = 576, Y0 = 14, Y1 = 300;
        g.line(X0, cy, X1, cy, "#192f4b", 2);
        g.line(cx, Y0, cx, Y1, "#192f4b", 2);
        g.text(cx + 20, cy - 13, L("实轴 Re","Real Re"), "#192f4b", 16, "left");
        g.text(cx + 12, Y0 + 10, L("虚轴 Im","Imag Im"), "#192f4b", 16, "left");
        const x1 = cx + re1*sc, y1 = cy - im1*sc;
        const x2 = cx + re2*sc, y2 = cy - im2*sc;
        const xs = cx + sumRe*sc, ys = cy - sumIm*sc;
        g.arrow(cx, cy, x1, y1, "#2563eb", 3);
        g.arrow(cx, cy, x2, y2, "#db602a", 2.5);
        g.arrow(cx, cy, xs, ys, "#008678", 3.5);
        g.circle(x1, y1, 5, "#2563eb", "none");
        g.circle(x2, y2, 5, "#db602a", "none");
        g.circle(xs, ys, 5, "#008678", "none");
        g.line(cx, cy, x1, cy, "#2563eb", 2, true);
        g.circle(x1, cy, 4, "#2563eb");
        const arcR = 34;
        const aRaw = phase % (2*Math.PI);
        const aEnd = aRaw < 0 ? aRaw + 2*Math.PI : aRaw;
        const nArc = 20;
        const arcPts = [];
        for (let k = 0; k <= nArc; k++) {
          const aa = aEnd * k / nArc;
          arcPts.push([cx + arcR*Math.cos(aa), cy - arcR*Math.sin(aa)]);
        }
        g.path(arcPts, "#854bc7", 2.5);
        g.text(x1 + (x1 >= cx ? 24 : -24), y1 - 14, "z₁", "#2563eb", 16, (x1 >= cx ? "left" : "right"));
        g.text(x2 + (x2 >= cx ? 24 : -24), y2 - 14, "z₂", "#db602a", 16, (x2 >= cx ? "left" : "right"));
        g.text(xs + (xs >= cx ? 22 : -22), ys - 14, "Σ", "#008678", 16, (xs >= cx ? "left" : "right"));
        g.text(X0 + 8, Y0 + 22, "|z₁|=" + A.toFixed(1) + " m", "#2563eb", 16, "left");
        g.text(X0 + 8, Y0 + 46, "R=" + ampSum.toFixed(2) + " m", "#008678", 16, "left");
        g.text(X0 + 8, Y0 + 70, Number.isNaN(deg0)
          ? L("arg₀ 未定义","arg₀ undefined")
          : L("arg₀=" + deg0.toFixed(0) + "° (初相)","arg₀=" + deg0.toFixed(0) + "° (init)"), "#854bc7", 16, "left");
        const baseY = 270, sc2 = 12;
        g.line(X0, baseY + 10, X1, baseY + 10, "#192f4b", 2);
        g.text(X0 + 8, baseY - 10, L("实部投影 (m)","Real projection (m)"), "#192f4b", 16, "left");
        g.line(cx, baseY + 10, cx + re1*sc2, baseY + 10, "#2563eb", 4);
        g.circle(cx + re1*sc2, baseY + 10, 4, "#2563eb");
        g.line(cx, baseY + 24, cx + re2*sc2, baseY + 24, "#db602a", 4);
        g.circle(cx + re2*sc2, baseY + 24, 4, "#db602a");
        g.line(cx, baseY + 38, cx + sumRe*sc2, baseY + 38, "#008678", 4);
        g.circle(cx + sumRe*sc2, baseY + 38, 4, "#008678");
        g.line(xs, ys, xs, cy, "#008678", 2, true);
      }
    };
  },
  quiz:{
    q:L("两列同频波振幅分别为 5 m 与 2 m，相位差 90°，叠加振幅约为多少？","Two equal-frequency waves of amplitudes 5 m and 2 m differ by 90° in phase. About what is their superposition amplitude?"),
    options:[L("3.0 m","3.0 m"), L("5.4 m","5.4 m"), L("7.0 m","7.0 m")],
    correct:1,
    why:L("由 √(5²+2²+2·5·2·cos90°)=√(25+4+0)=√29≈5.39 m；正交时交叉项为零，故不等于 5+2=7 也不等于 5−2=3。","Using √(5²+2²+2·5·2·cos90°)=√(25+4+0)=√29≈5.39 m; the cross term vanishes at quadrature, so it is neither 5+2=7 nor 5−2=3.")
  }
}));

