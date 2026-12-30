register("6.1", L => ({
  question:L("平面P波的能量如何在动能与势能间分配？","How is energy divided between kinetic and elastic energy in a plane P wave?"),
  intro:L("敲一下桌子，波动沿桌面传开：能量一半是质点运动的动能，一半是形变储存的势能，二者同相起伏，瞬时总和随相位变化，但周期平均稳定。本节用可调频率、密度、波速和相位的平面P波，显示波动剖面和能量密度，并给出平均能流密度随频率平方增长。","Tap a table and a wave travels outward: half the energy is kinetic motion of particles, half is elastic potential energy of strain, oscillating in phase while their periodic average stays steady. Here a plane P-wave with tunable frequency, density, speed and phase shows the wave profile, energy densities, and the mean energy flux growing as frequency squared."),
  formula:L("eK = eP = ½ρ(ωA)²·cos²(kx−ωt) ; ⟨e⟩ = ½ρ(ωA)² ; ⟨I⟩ = v·⟨e⟩","eK = eP = ½ρ(ωA)²·cos²(kx−ωt) ; ⟨e⟩ = ½ρ(ωA)² ; ⟨I⟩ = v·⟨e⟩"),
  derivation:L("取位移 u(x,t)=A·sin(kx−ωt)，波沿x正向传播。质点速度 u̇=−Aω·cos(kx−ωt)，应变为 ∂u/∂x=A·k·cos(kx−ωt)。动能密度 ½ρu̇² 与势能密度 ½ρv²(∂u/∂x)² 均等于 ½ρ(ωA)²·cos²(kx−ωt)，同相起伏，周期平均各为 ¼ρ(ωA)²。总能密度平均为 ½ρ(ωA)²，能流密度 I=v·e，平均能流为 ½ρv(ωA)²。验证时可固定位置比较动能和势能时间序列，或改变频率观察平均能流随 f² 变化。","Take u(x,t)=A·sin(kx−ωt) travelling along +x. Particle velocity u̇=−Aω·cos(kx−ωt) and strain ∂u/∂x=A·k·cos(kx−ωt). Kinetic density ½ρu̇² and potential density ½ρv²(∂u/∂x)² are both ½ρ(ωA)²·cos²(kx−ωt), oscillating in phase, each averaging ¼ρ(ωA)² over a period. Total mean energy density is ½ρ(ωA)²; energy flux I=v·e gives mean flux ½ρv(ωA)². Verify by comparing kinetic and potential time series at a fixed position, or by changing frequency to see mean flux scale as f²."),
  limits:L("假设均匀理想弹性介质、小振幅平面正弦波、无衰减与频散；P波质点与传播方向平行。大振幅、粘弹性衰减、各向异性或界面反射时，⟨I⟩=½ρvω²A² 需修正。频率上限20 Hz在真实地壳中可能触及衰减频段，本模型作量级估算。","Assumes homogeneous ideal elastic medium, small-amplitude sinusoidal plane wave, no attenuation or dispersion; P-wave particle motion is parallel to propagation. Large amplitudes, viscoelastic attenuation, anisotropy or reflections need correction to ⟨I⟩=½ρvω²A². 20 Hz may approach attenuation bands in real crust; use as order-of-magnitude estimate."),
  steps:[
    L("设 A=1×10⁻⁶ m，ρ=2600 kg/m³，v=6 km/s，f=5 Hz：记录平均总能密度与平均能流密度，确认两者比值为波速 v。","With A=1×10⁻⁶ m, ρ=2600 kg/m³, v=6 km/s, f=5 Hz: record mean total energy density and mean flux density, confirm their ratio equals wave speed v."),
    L("暂停在起始帧，固定相位0°，密度2600 kg/m³，波速6 km/s，频率从1 Hz调到10 Hz：平均能流密度应放大约100倍，动能密度峰值同比例放大。","Pause at the initial frame with phase 0°, density 2600 kg/m³, speed 6 km/s, change frequency from 1 Hz to 10 Hz: mean flux grows ~100×, same as kinetic peak."),
    L("固定频率5 Hz，相位从0°移到180°，观察动能与势能曲线始终重合，总能密度按 cos² 起伏，周期平均保持为 ½ρ(ωA)²。","Fix f=5 Hz and sweep phase 0° to 180°: kinetic and potential curves stay identical, total density varies as cos², and the periodic average remains ½ρ(ωA)².")],
  notes:[],
  controls:[
    {id:"f",label:L("频率","Frequency"),unit:"Hz",min:0.5,max:20,step:0.5,value:5},
    {id:"rho",label:L("密度","Density"),unit:"kg/m³",min:2200,max:3300,step:50,value:2600},
    {id:"v",label:L("波速","Wave speed"),unit:"km/s",min:1.5,max:8,step:0.1,value:6},
    {id:"phi",label:L("相位","Phase"),unit:"°",min:0,max:360,step:15,value:90}
  ],
  presets:[
    {label:L("基岩勘探","Bedrock survey"),values:{f:10,rho:2800,v:5.2,phi:0}},
    {label:L("软土低频","Soft soil low-f"),values:{f:2,rho:2200,v:1.8,phi:180}}
  ],
  scene:L("正弦波剖面与能量密度","Sinusoidal wave profile and energy density"),
  plot:L("平均能流密度随频率变化","Mean energy flux density vs frequency"),
  animate:true,
  compute({f,rho,v,phi},t){
    const A=1e-6;
    const V=1000*v;
    const w=2*Math.PI*f;
    const phase=(phi+t*360)%360;
    const theta=phase*Math.PI/180;
    const vAmp=w*A;
    const Kmax=0.5*rho*vAmp*vAmp;
    const cos2=Math.cos(theta)*Math.cos(theta);
    const eK=Kmax*cos2;
    const eP=Kmax*cos2;
    const eTot=eK+eP;
    const Emean=0.5*rho*vAmp*vAmp;
    const Imean=0.5*rho*V*vAmp*vAmp;
    const lambda=V/f;
    const prof=[];
    const N=240;
    for(let i=0;i<=N;i++){
      const xi=(i/N-0.5)*2*Math.PI;
      const xm=xi/(2*Math.PI);
      const ua=Math.sin(xi-theta);
      const vel=-A*w*Math.cos(xi-theta);
      const strain=A*(2*Math.PI/lambda)*Math.cos(xi-theta);
      const ek=0.5*rho*vel*vel;
      const epp=0.5*rho*V*V*strain*strain;
      prof.push({xm,ua,ek,epp});
    }
    const freqMax=20;
    const nCurve=120;
    const s1=[],s2=[],s3=[];
    for(let i=0;i<=nCurve;i++){
      const ff=0.5+(freqMax-0.5)*i/nCurve;
      const ww=2*Math.PI*ff;
      const fluxCur=0.5*rho*V*Math.pow(ww*A,2);
      const fluxRef=0.5*2800*5200*Math.pow(ww*A,2);
      const fluxSoft=0.5*2000*1800*Math.pow(ww*A,2);
      s1.push([+ff.toFixed(6),+fluxCur.toPrecision(6)]);
      s2.push([+ff.toFixed(6),+fluxRef.toPrecision(6)]);
      s3.push([+ff.toFixed(6),+fluxSoft.toPrecision(6)]);
    }
    let maxFlux=0;
    for(let i=0;i<s1.length;i++){
      if(Number.isFinite(s1[i][1]) && s1[i][1]>maxFlux) maxFlux=s1[i][1];
      if(Number.isFinite(s2[i][1]) && s2[i][1]>maxFlux) maxFlux=s2[i][1];
      if(Number.isFinite(s3[i][1]) && s3[i][1]>maxFlux) maxFlux=s3[i][1];
    }
    if(!Number.isFinite(maxFlux)||maxFlux<=0) maxFlux=0.052;
    const yMaxFlux=maxFlux*1.08;
    return {
      metrics:[
        [L("瞬时动能密度","Instant kinetic"),eK.toExponential(2),"J/m³"],
        [L("瞬时势能密度","Instant potential"),eP.toExponential(2),"J/m³"],
        [L("平均能流密度","Mean energy flux"),Imean.toExponential(2),"W/m²"]
      ],
      insight:L("相位 "+phase.toFixed(0)+"°，f="+f.toFixed(1)+" Hz，ρ="+rho.toFixed(0)+" kg/m³，v="+v.toFixed(1)+" km/s：动能与势能瞬时值均为 "+eK.toExponential(2)+" J/m³，总能密度 "+eTot.toExponential(2)+" J/m³；周期平均总能密度 "+Emean.toExponential(2)+" J/m³，平均能流 "+Imean.toExponential(2)+" W/m²，正比于 f² 与 A²。","Phase "+phase.toFixed(0)+"°, f="+f.toFixed(1)+" Hz, ρ="+rho.toFixed(0)+" kg/m³, v="+v.toFixed(1)+" km/s: kinetic and potential both "+eK.toExponential(2)+" J/m³, total "+eTot.toExponential(2)+" J/m³; mean total energy density "+Emean.toExponential(2)+" J/m³, mean flux "+Imean.toExponential(2)+" W/m² ∝ f² and A²."),
      prof,
      lambda,
      theta,
      chart:{
        x:L("频率 (Hz)","Frequency (Hz)"),
        y:L("平均能流密度 (W/m²)","Mean energy flux (W/m²)"),
        series:[
          {name:L("当前 ρ,v","Current ρ,v"),points:s1,color:"#2563eb"},
          {name:L("基岩参考","Bedrock ref"),points:s2,color:"#db602a",dash:true},
          {name:L("软土参考","Soft soil ref"),points:s3,color:"#008678",dash:true}
        ],
        xlim:[0.5,freqMax],
        ylim:[0,+yMaxFlux.toPrecision(6)]
      },
      paint(g){
        const x0=28,x1=572,yDisp=87;
        let maxProfE=1e-30;
        for(let i=0;i<prof.length;i++){
          const ep=prof[i].ek+prof[i].epp;
          if(Number.isFinite(ep)&&ep>maxProfE) maxProfE=ep;
        }
        const scaleE=88/maxProfE;
        for(let i=0;i<prof.length;i++){
          prof[i].xe=x0+(prof[i].xm+0.5)*(x1-x0);
          prof[i].yeK=yDisp+142-prof[i].ek*scaleE;
          prof[i].yeP=yDisp+142-prof[i].epp*scaleE;
        }
        g.rect(0,36,600,260,"#fbfdff","none",0);
        g.line(x0,yDisp,x1,yDisp,"#c8d2e0",1.5,true);
        g.line(x0,yDisp+142,x1,yDisp+142,"#8794a8",1.5,true);
        const ptsU=[],ptsK=[],ptsP=[],ptsT=[];
        for(let i=0;i<prof.length;i++){
          const p=prof[i];
          ptsU.push([p.xe,yDisp-p.ua*38]);
          ptsK.push([p.xe,p.yeK]);
          ptsP.push([p.xe,p.yeP]);
          ptsT.push([p.xe,yDisp+142-(p.ek+p.epp)*scaleE]);
        }
        g.path(ptsU,"#2563eb",2.5);
        g.text(x0+2,27,L("位移 u/A","Displacement u/A"),"#2563eb",16,"left");
        g.path(ptsK,"#db602a",2.5);
        g.path(ptsP,"#008678",2.5,"none",true);
        g.path(ptsT,"#854bc7",2.5);
        const labY=251;
        g.text(x0+2,labY,L("eK 动能","eK kinetic"),"#db602a",16,"left");
        g.text(x0+130,labY,L("eP 势能","eP potential"),"#008678",16,"left");
        g.text(x0+260,labY,L("eTotal","eTotal"),"#854bc7",16,"left");
        g.text(x0+210,27,L("⟨e⟩="+Emean.toExponential(2)+" J/m³","⟨e⟩="+Emean.toExponential(2)+" J/m³"),"#243754",16,"left");
        const arrowY=278;
        g.arrow(x0,arrowY,x1,arrowY,"#854bc7",2.5);
        g.text(x0+2,304,L("能流 →   ⟨I⟩="+Imean.toExponential(2)+" W/m²","Flux →   ⟨I⟩="+Imean.toExponential(2)+" W/m²"),"#854bc7",16,"left");
        const cx=548,cy=26,rad=18;
        g.circle(cx,cy,rad,"#edf4ff","#2563eb",2);
        g.arrow(cx,cy,cx+rad*0.82,cy,"#2563eb",2);
        const kx=cx+Math.cos(theta)*rad*0.72;
        const ky=cy-Math.sin(theta)*rad*0.72;
        g.arrow(cx,cy,kx,ky,"#db602a",2.5);
        g.arrow(cx,cy,kx,ky,"#008678",2.5);
        g.text(cx-62,cy,phase.toFixed(0)+"°","#192f4b",16,"center");

      }
    };
  },
  quiz:{
    q:L("对 A=1×10⁻⁶ m、f=5 Hz、ρ=2600 kg/m³、v=6000 m/s 的平面P波，平均能流密度约为多少？","For A=1×10⁻⁶ m, f=5 Hz, ρ=2600 kg/m³, v=6000 m/s plane P-wave, what is the mean flux density?"),
    options:[
      L("约 7.70×10⁻³ W/m²","about 7.70×10⁻³ W/m²"),
      L("约 4.60×10⁻³ W/m²","about 4.60×10⁻³ W/m²"),
      L("约 0.770 W/m²","about 0.770 W/m²")
    ],
    correct:0,
    why:L("ω=2πf≈31.416 rad/s，速度振幅 ωA=3.1416×10⁻⁵ m/s。⟨I⟩=½ρv(ωA)²=½×2600×6000×(3.1416×10⁻⁵)²=7.70×10⁻³ W/m²。正比于 ω²A² 与 ρv。","ω=2πf≈31.416 rad/s, velocity amplitude ωA=3.1416×10⁻⁵ m/s. ⟨I⟩=½ρv(ωA)²=½×2600×6000×(3.1416×10⁻⁵)²=7.70×10⁻³ W/m², scaling as ω²A² and ρv.")
  }
}));

;
register("6.2", L => ({
  question: L("一维速度模型中几何扩散如何改变振幅？", "How does geometrical spreading change amplitude in a 1-D velocity model?"),
  intro: L("把地震波想成一束从震源出发的射线管，能量在无耗散介质中沿管守恒，管截面越大振幅越小。本节在均匀模型里追踪射线，测量管截面随斜距的膨胀规律，并读双对数振幅曲线。", "Picture a ray tube leaving the source: with no loss, energy flux is conserved along the tube, so a wider cross-section means smaller amplitude. Here we trace rays in a uniform model, measure how the tube section grows with slant range, and read the log-log amplitude curve."),
  formula: L("S/S₀ = (r/r₀)ⁿ，A/A₀ = (r₀/r)^(n/2)，n=2 三维，n=1 二维", "S/S₀ = (r/r₀)ⁿ, A/A₀ = (r₀/r)^(n/2), n=2 in 3-D, n=1 in 2-D"),
  derivation: L("定义 r 为震源到接收点的斜距，S(r) 为垂直射线的管截面，A 为振幅。无耗散时能量通量沿射线管守恒，即 A²S 保持常数。三维球面 S ∝ r² 给出 A ∝ 1/r，二维柱面 S ∝ r 给出 A ∝ 1/√r。实验以参考距离 r₀ 归一，用双对数斜率检验 −n/2。", "Let r be the slant range from source to receiver, S(r) the ray-tube cross-section normal to the ray, and A the amplitude. With no loss the energy flux is conserved along the tube, so A²S stays constant. In 3-D a spherical surface has S ∝ r² giving A ∝ 1/r; in 2-D a cylindrical surface has S ∝ r giving A ∝ 1/√r. The experiment normalizes at a reference range r₀ and checks the log-log slope −n/2."),
  limits: L("忽略耗散、频散、反射透射损失和自由表面效应，仅适用于高频几何射线管。焦散附近管截面趋于零，几何振幅发散，射线理论失效，需用绕射或高斯束修正。", "Neglects attenuation, dispersion, reflection/transmission losses and free-surface effects; valid only for high-frequency geometric ray tubes. Near caustics the tube cross-section tends to zero, so geometric amplitude diverges and ray theory fails, requiring diffraction or Gaussian-beam corrections."),
  steps: [L("选三维均匀模型，保持 r₀=10 km，扫描 r 从 10 到 120 km，观察双对数斜率是否接近 −1.00，振幅按 1/r 衰减。", "Pick the 3-D uniform model, keep r₀=10 km, scan r from 10 to 120 km, and check whether the log-log slope stays near −1.00 with amplitude decaying as 1/r."), L("切换到二维均匀模型，同样扫描 r，斜率从 −1 变为 −0.5，振幅衰减变慢，理解柱面与球面的能量分配差异。", "Switch to the 2-D uniform model and scan the same r; the slope changes from −1 to −0.5, so the amplitude decays more slowly, showing the difference between cylindrical and spherical energy spreading."), L("记录 r=20、40、80 km 时的 A/A₀，验证距离加倍时振幅分别变为 1/2（三维）和 1/√2（二维）。", "Record A/A₀ at r=20, 40, 80 km and verify that doubling the range scales amplitude to 1/2 (3-D) and 1/√2 (2-D).")],
  notes: [],
  controls: [
    { id: "r", label: L("斜距", "Slant range"), unit: "km", min: 10, max: 120, step: 1, value: 40 },
    { id: "r0", label: L("参考距离", "Reference range"), unit: "km", min: 5, max: 30, step: 1, value: 10 },
    { id: "dim", label: L("维数", "Dimension"), unit: "", min: 2, max: 3, step: 1, value: 3 }
  ],
  presets: [
    { label: L("三维均匀", "3-D uniform"), values: { r: 40, r0: 10, dim: 3 } },
    { label: L("二维均匀", "2-D uniform"), values: { r: 40, r0: 10, dim: 2 } },
    { label: L("近场三维", "Near-field 3-D"), values: { r: 20, r0: 10, dim: 3 } }
  ],
  scene: L("射线管截面随斜距膨胀", "Ray-tube cross-section growing with slant range"),
  plot: L("相对振幅随斜距的双对数衰减", "Log-log decay of relative amplitude with slant range"),
  animate: false,
  compute({ r, r0, dim }, t) {
    const n = dim === 3 ? 2 : 1;
    const S_ratio = Math.pow(r / r0, n);
    const A_rel = Math.pow(r0 / r, n / 2);
    const r_doubled = 2 * r;
    const A_doubled = Math.pow(r0 / r_doubled, n / 2);
    const ratio_doubled = A_doubled / A_rel;

    const series = [];
    const refPts = [];
    const xMin = 5, xMax = 200;
    for (let k = 0; k <= 80; k++) {
      const x = xMin * Math.pow(xMax / xMin, k / 80);
      refPts.push([x, Math.pow(r0 / x, n / 2)]);
    }
    series.push({ name: L(dim === 3 ? "三维 A∝1/r" : "二维 A∝1/√r", dim === 3 ? "3-D A∝1/r" : "2-D A∝1/√r"), points: refPts, color: "#db602a", dash: true });

    const tubePts = [];
    for (let k = 0; k <= 60; k++) {
      const x = 10 * Math.pow(120 / 10, k / 60);
      tubePts.push([x, Math.pow(r0 / x, n / 2)]);
    }
    series.push({ name: L("射线管采样振幅", "Ray-tube sampled amplitude"), points: tubePts, color: "#2563eb", dots: true });

    const markers = [{ x: r, y: A_rel, label: "P" }];
    const ylimMax = Math.max(3, Math.pow(r0 / xMin, n / 2) * 1.1);

    return {
      metrics: [
        [L("截面比 S/S₀", "Section ratio S/S₀"), S_ratio.toFixed(2), ""],
        [L("相对振幅 A/A₀", "Relative amplitude A/A₀"), A_rel.toFixed(4), ""],
        [L("距离加倍振幅比", "Amplitude ratio on doubling"), ratio_doubled.toFixed(4), ""]
      ],
      insight: L(
        `${dim === 3 ? "三维" : "二维"}均匀模型中 r/r₀ = ${(r / r0).toFixed(2)}，截面膨胀 S/S₀ = ${S_ratio.toFixed(2)}，相对振幅 A/A₀ = ${A_rel.toFixed(4)}。距离加倍到 ${r_doubled} km 时振幅变为原来的 ${ratio_doubled.toFixed(3)} 倍，双对数斜率 −${(n / 2).toFixed(1)}，与预测一致。`,
        `In the ${dim === 3 ? "3-D" : "2-D"} uniform model r/r₀ = ${(r / r0).toFixed(2)}, S/S₀ = ${S_ratio.toFixed(2)}, A/A₀ = ${A_rel.toFixed(4)}. Doubling the range to ${r_doubled} km scales amplitude to ${ratio_doubled.toFixed(3)} of its previous value, and the log-log slope is −${(n / 2).toFixed(1)}, matching the prediction.`
      ),
      chart: {
        x: L("斜距 r (km)", "Slant range r (km)"),
        y: L("相对振幅 A/A₀", "Relative amplitude A/A₀"),
        logX: true, logY: true,
        xlim: [5, 200], ylim: [0.01, ylimMax],
        series: series,
        markers: markers
      },
      paint(g) {
        g.rect(12, 14, 576, 292, "#f0f5f9");
        const cx=158, cy=158, scale=122/Math.max(r,r0), a=0.61;
        const navy="#192f4b", blue="#2563eb", purple="#854bc7", teal="#008678";
        const xy=(d,angle)=>[cx+d*scale*Math.cos(angle),cy+d*scale*Math.sin(angle)];
        g.circle(cx,cy,r0*scale,"none","#a0aec0",1);
        g.circle(cx,cy,r*scale,"none",blue,2);
        for(const sign of [-1,1])g.line(cx,cy,...xy(Math.max(r,r0),sign*a),teal,2);
        for(const [d,color] of [[r0,purple],[r,blue]]){
          const arc=Array.from({length:45},(_,k)=>xy(d,(k/22-1)*a));
          g.path(arc,color,5);
        }
        g.circle(cx,cy,4,"#db602a");
        g.text(cx-12,cy-16,L("源","Source"),navy,16,"right");
        g.text(342,44,"r₀ = "+r0+" km",purple,17,"left");
        g.text(342,76,"r = "+r+" km",blue,17,"left");
        g.text(342,112,"S/S₀ = "+S_ratio.toFixed(2),navy,17,"left");
        g.text(342,164,"A/A₀ = "+A_rel.toFixed(3),blue,18,"left");
        const max=Math.max(1,A_rel);
        g.rect(342,184,202,15,"#e1eaf8","#c7d4e6",1);
        g.rect(342,184,202*A_rel/max,15,blue);
        g.line(342+202/max,178,342+202/max,206,purple,2);
        g.text(342,228,L("紫线 · 参考振幅","Purple · reference"),purple,16,"left");
        g.text(342,273,L("双对数斜率 ","Log-log slope ")+"−"+(n/2).toFixed(1),teal,16,"left");
      }
    };
  },
  quiz: {
    q: L("三维均匀介质中斜距从 20 km 增到 80 km，忽略损耗与自由表面，振幅比 A(20)/A(80) 是多少？", "In a 3-D uniform medium the slant range increases from 20 km to 80 km; ignoring loss and free surface, what is A(20)/A(80)?"),
    options: [L("1/4", "1/4"), L("4", "4"), L("2", "2")],
    correct: 1,
    why: L("三维均匀模型中 A ∝ 1/r，所以 A(20)/A(80) = 80/20 = 4，近处振幅是远处的 4 倍。", "In 3-D uniform media A ∝ 1/r, so A(20)/A(80) = 80/20 = 4; the nearer station sees four times the amplitude.")
  }
}));

;
register("6.3", L => ({
  question:L("SH 波遇到速度突变界面时反射与透射各占多少？","How much SH-wave energy is reflected or transmitted at an interface?"),
  intro:L("两层岩石水平相接，一束 SH 平面波斜射到界面。调节上下层速度、密度比和入射角，读出反射与透射系数，并观察临界角之后的全反射。蓝色曲线是反射位移系数 R，橙色是透射位移系数 T，青色和紫色虚线分别是能量系数 E_R 与 E_T。","Two rock layers meet at a horizontal interface. Adjust the top and bottom speeds, the density ratio and the incidence angle to read the reflection and transmission coefficients, and watch total reflection start beyond the critical angle. The blue curve is the displacement reflection coefficient R, orange is transmission T, and teal and purple dashed curves are the energy coefficients E_R and E_T."),
  formula:L("R=(Z₁−Z₂)/(Z₁+Z₂)，T=1+R，Zᵢ=ρᵢβᵢcosθᵢ","R=(Z₁−Z₂)/(Z₁+Z₂), T=1+R, Zᵢ=ρᵢβᵢcosθᵢ"),
  derivation:L("取入射 SH 位移振幅为 1，界面两侧切向位移与切向应力连续，消去透射振幅即得法向形式 R=(ρ₁β₁−ρ₂β₂)/(ρ₁β₁+ρ₂β₂) 与 T=1+R，其中 Zᵢ=ρᵢβᵢcosθᵢ 为斜阻抗，ρ 为密度比，β 为速度（km/s），θ 从界面法线量起（度）。Snell 定律 sinθ₁/β₁=sinθ₂/β₂ 给出透射角，并得到 E_R=|R|²、E_T=(Z₂/Z₁)|T|²，临界前二者之和恒为 1。","Set the incident SH displacement amplitude to unity. Continuity of tangential displacement and of tangential stress across the interface yields the normal-incidence form R=(ρ₁β₁−ρ₂β₂)/(ρ₁β₁+ρ₂β₂) and T=1+R, with Zᵢ=ρᵢβᵢcosθᵢ the oblique impedance, ρ the density ratio, β the speed in km/s, and θ measured from the interface normal in degrees. Snell's law sinθ₁/β₁=sinθ₂/β₂ gives the transmitted angle, giving E_R=|R|² and E_T=(Z₂/Z₁)|T|², which sum to 1 before the critical angle."),
  limits:L("假设两层均匀各向同性弹性介质、界面平直、SH 纯水平偏振且无波型转换。入射角 0° 为法向、90° 为掠射。低阻抗入射到高阻抗时 R 为负，反射 SH 位移反相；声压系数符号相反，不可混用。临界角只在 β₂>β₁ 时存在。等波速时 R=(ρ₁−ρ₂)/(ρ₁+ρ₂)，与角度无关。波速不同时，掠射角 θ₁→90° 时 cosθ₁→0，Z₁→0，解析极限给出 R→−1、T→0（若 β₂>β₁ 则 β₂ 侧也必超临界，结果一致），数值上靠近该极限要留意 0/0 的数值稳定性，本程序在 89° 内取值。","Assumes two homogeneous isotropic elastic layers, a planar interface, pure SH polarization and no mode conversion. Incidence runs from 0° at the normal to 90° at grazing. For low impedance incident on high, R is negative and the reflected SH displacement reverses phase; acoustic pressure coefficients have the opposite sign and must not be mixed in. A critical angle exists only for β₂>β₁. With equal speeds R=(ρ₁−ρ₂)/(ρ₁+ρ₂) at all angles. For unequal speeds as θ₁→90°, cosθ₁→0 and Z₁→0, and the analytic limit is R→−1, T→0 (if β₂>β₁ the lower layer is then also supercritical, consistent with that limit); numerically near this limit watch for 0/0, so the control stops at 89°."),
  steps:[
    L("设 β₁=3.5 km/s、β₂=5.0 km/s、密度比 1.1，把入射角从 0° 拖到 60°。读出临界角约 44.4°，确认临界前 E_R+E_T=1，临界后 |R|=1、E_R=1、E_T=0，透射能量为零但界面衰减波仍存在。","Set β₁=3.5 km/s, β₂=5.0 km/s, density ratio 1.1, and drag the angle from 0° to 60°. Read the critical angle near 44.4°, confirm E_R+E_T=1 before it, then |R|=1 and E_R=1, E_T=0 after it, with zero transmitted energy but an interface evanescent wave."),
    L("改成 β₁=5.0、β₂=3.5 km/s 的软下伏情形，扫描全角度：不存在临界角；法向 R=(ρ₁β₁−ρ₂β₂)/(ρ₁β₁+ρ₂β₂) 为正，随角增大 R 过零转负并趋 −1（89° 时 Z₁→0 而 Z₂>0），|R| 非单调。再取垂直入射，验证 E_R+E_T−1 的绝对值小于 1e-6。","Switch to the soft-underneath case β₁=5.0, β₂=3.5 km/s and scan the full range: no critical angle exists; at normal incidence R=(ρ₁β₁−ρ₂β₂)/(ρ₁β₁+ρ₂β₂) is positive, and as angle grows R crosses zero, turns negative and tends to −1 at 89° (Z₁→0 while Z₂>0), so |R| is non-monotonic. At normal incidence verify that |E_R+E_T−1| is below 1e-6."),
    L("固定入射角 30°、β₁=2.8 km/s、密度比 1.0，只改变 β₂ 从 1.5 到 8 km/s，找出 R 由负转正的速度，即满足 ρ₁β₁cosθ₁=ρ₂β₂cosθ₂ 的时刻；并在垂直入射时用 R=(ρ₁β₁−ρ₂β₂)/(ρ₁β₁+ρ₂β₂) 复核。","Fix incidence at 30°, β₁=2.8 km/s and density ratio 1.0, vary β₂ from 1.5 to 8 km/s, and find where R crosses zero, i.e. when ρ₁β₁cosθ₁=ρ₂β₂cosθ₂; cross-check normal incidence against R=(ρ₁β₁−ρ₂β₂)/(ρ₁β₁+ρ₂β₂).")],
  notes:[
    L("把位移连续写成 uᵢ+u_R=u_T，把切向应力连续写成 Z₁(uᵢ−u_R)=Z₂u_T，两式联立消去 u_T 得 R=(Z₁−Z₂)/(Z₁+Z₂)。反射项前的负号来自其传播方向反向，正是它让低阻抗—高阻抗界面上的反射波反相。","Write displacement continuity as uᵢ+u_R=u_T and tangential stress continuity as Z₁(uᵢ−u_R)=Z₂u_T; eliminating u_T gives R=(Z₁−Z₂)/(Z₁+Z₂). The minus sign on the reflected term comes from its reversed propagation direction, and it is what reverses the phase at a low-to-high impedance interface."),
    L("取 β₁=2.7 km/s、β₂=4.2 km/s、ρ₂/ρ₁=1.25，垂直入射时 Z₁=2.7ρ₁、Z₂=1.25×4.2ρ₁=5.25ρ₁，故 R=(2.7−5.25)/(2.7+5.25)=−2.55/7.95≈−0.321，T≈0.679。能量 E_R≈0.103、E_T≈0.897，和为 1，反射振幅反相。","Take β₁=2.7 km/s, β₂=4.2 km/s, ρ₂/ρ₁=1.25; at normal incidence Z₁=2.7ρ₁ and Z₂=1.25×4.2ρ₁=5.25ρ₁, so R=(2.7−5.25)/(2.7+5.25)=−2.55/7.95≈−0.321 and T≈0.679. Energy E_R≈0.103, E_T≈0.897, summing to 1, with the reflected displacement reversed in phase."),
    L("垂直入射时 cosθ=1，阻抗退化为法向波阻抗 ρβ，系数只取决于两层波阻抗之比。当 ρ₂β₂ 远大于 ρ₁β₁ 时 R→−1、T→0，硬基底几乎把全部 SH 能量反射回来。","At normal incidence cosθ=1, the impedance reduces to the normal wave impedance ρβ and the coefficients depend only on the impedance ratio. When ρ₂β₂≫ρ₁β₁, R→−1 and T→0: a stiff basement nearly reflects all SH energy."),
    L("能量通量按阻抗折算：入射 Z₁、反射 Z₁|R|²、透射 Z₂|T|²，故 E_R=|R|²、E_T=(Z₂/Z₁)|T|²。斜入射时 T 在临界前可大于或小于 1，但其平方与阻抗比相乘后能量仍守恒，故 E_R+E_T 仍为 1。","Energy flux scales with impedance: incident Z₁, reflected Z₁|R|², transmitted Z₂|T|², so E_R=|R|² and E_T=(Z₂/Z₁)|T|². Obliquely T can be greater or less than 1 before the critical angle, but its square times impedance ratio leaves energy conserved, so E_R+E_T is still 1."),
    L("临界角满足 sinθ_c=β₁/β₂，只在下层更快时出现。θ₁<θ_c 时透射角随入射角增大；超过 θ_c 后透射波沿界面传播、垂直于界面衰减，cosθ₂ 变为纯虚数，|R|=1、能量全反射，R 的相位随角度连续变化。","The critical angle obeys sinθ_c=β₁/β₂ and exists only for a faster lower layer. For θ₁<θ_c the transmission angle increases with incidence; beyond θ_c the transmitted wave travels along the interface and decays normal to it, cosθ₂ turns purely imaginary, |R|=1 with all energy reflected, and the phase of R varies smoothly with angle.")],
  controls:[
    {id:"b1",label:L("上层速度","Top speed"),unit:"km/s",min:1.5,max:8,step:0.1,value:3.5},
    {id:"b2",label:L("下层速度","Bottom speed"),unit:"km/s",min:1.5,max:8,step:0.1,value:5.0},
    {id:"dr",label:L("密度比","Density ratio"),unit:"",min:0.5,max:2,step:0.05,value:1.1},
    {id:"ang",label:L("入射角","Incidence angle"),unit:"°",min:0,max:89,step:1,value:25}],
  presets:[
    {label:L("快速下伏层","Fast lower layer"),values:{b1:3.5,b2:5.0,dr:1.1,ang:25}},
    {label:L("低速下伏层","Slow lower layer"),values:{b1:5.0,b2:3.5,dr:1.4,ang:45}},
    {label:L("垂直入射","Normal incidence"),values:{b1:2.7,b2:4.2,dr:1.25,ang:0}}],
  scene:L("SH 界面反射与透射射线场","SH reflection and transmission ray field"),
  plot:L("SH 系数随入射角变化","SH coefficients versus incidence angle"),
  animate:false,
  compute({b1,b2,dr,ang}, t){
    const rho1=2.7, rho2=rho1*dr;
    const deg=Math.PI/180;
    const th1=ang*deg;
    const s1=Math.sin(th1), c1=Math.cos(th1);
    const canCrit=b2>b1;
    const crit=canCrit?Math.asin(b1/b2)/deg:null;

    function coeff(aRad){
      const sa=Math.sin(aRad), ca=Math.cos(aRad);
      const sb=sa*b2/b1;
      const z1=rho1*b1*ca;
      if(sb>1+1e-12){
        const z2i=rho2*b2*Math.sqrt(sb*sb-1);
        const den=z1*z1+z2i*z2i;
        const Rr=den>0?(z1*z1-z2i*z2i)/den:-1;
        const Ri=den>0?(-2*z1*z2i)/den:0;
        const Rmag=Math.sqrt(Rr*Rr+Ri*Ri);
        const Treal=1+Rr;
        const Timag=Ri;
        const Tmag=Math.sqrt(Treal*Treal+Timag*Timag);
        return {Rr,Ri,Rmag,Tmag,Treal,Timag,ER:1,ET:0,evan:true,th2:90};
      }
      const cb=Math.sqrt(Math.max(0,1-sb*sb));
      const z2=rho2*b2*cb;
      const R=(z1-z2)/(z1+z2);
      const T=1+R;
      const ER=R*R;
      const ET=(z2/z1)*T*T;
      return {Rr:R,Ri:0,Rmag:Math.abs(R),Tmag:T,Treal:T,Timag:0,ER,ET,evan:false,th2:Math.asin(Math.min(sb,1))/deg};
    }

    const cur=coeff(th1);
    const ER=cur.ER, ET=cur.ET;
    const th2deg=cur.evan?90:cur.th2;
    const ein=ER+ET;
    const Rn=(rho1*b1-rho2*b2)/(rho2*b2+rho1*b1);
    const Tn=2*rho1*b1/(rho1*b1+rho2*b2);

    const metrics=[
      [L("反射 |R|","Reflection |R|"), cur.Rmag.toFixed(3), ""],
      [L("透射 |T|","Transmission |T|"), cur.Tmag.toFixed(3), ""],
      [L("透射角","Transmitted angle"), cur.evan?L("—","—"):th2deg.toFixed(1), cur.evan?"":L("°","°")]
    ];

    const critTxt=canCrit
      ? L("临界角 "+crit.toFixed(1)+"°；","critical angle "+crit.toFixed(1)+"°; ")
      : L("下层不更快，无临界角；","lower layer no faster, no critical angle; ");

    const stateTxt=cur.evan
      ? L("当前已超临界，|R|=1，透射为界面衰减波，E_R=1、E_T=0。","now beyond critical, |R|=1, the transmitted wave is evanescent, E_R=1 and E_T=0. ")
      : L("能量闭合 E_R+E_T="+ein.toFixed(6)+"。","energy closes at E_R+E_T="+ein.toFixed(6)+". ");

    const nrmTxt=L("垂直入射极限 R="+Rn.toFixed(3)+"、T="+Tn.toFixed(3)+"。","normal-incidence limit R="+Rn.toFixed(3)+", T="+Tn.toFixed(3)+".");

    const insight=L("入射角 "+ang.toFixed(0)+"°："+(cur.evan?"|R|=1.000、透射为消逝波":("R="+cur.Rr.toFixed(3)+"、T="+cur.Tmag.toFixed(3)))+"，E_R="+ER.toFixed(3)+"、E_T="+ET.toFixed(3)+"；"+critTxt+stateTxt+nrmTxt,
                    "At "+ang.toFixed(0)+"°: "+(cur.evan?"|R|=1.000, evanescent transmission":("R="+cur.Rr.toFixed(3)+", T="+cur.Tmag.toFixed(3)))+", E_R="+ER.toFixed(3)+", E_T="+ET.toFixed(3)+"; "+critTxt+stateTxt+nrmTxt);

    const N=91;
    const ptsR=[], ptsT=[], ptsER=[], ptsET=[];
    let maxAbsT=0;
    for(let k=0;k<N;k++){
      const a=k*89/(N-1);
      const c=coeff(a*deg);
      const x=Math.round(a*10)/10;
      ptsR.push([x, Math.round(c.Rmag*1000)/1000]);
      ptsT.push([x, Math.round(c.Tmag*1000)/1000]);
      if(c.Tmag>maxAbsT) maxAbsT=c.Tmag;
      ptsER.push([x, Math.round(c.ER*1000)/1000]);
      ptsET.push([x, Math.round(c.ET*1000)/1000]);
    }

    const yTop=Math.max(2.05, maxAbsT*1.08);
    const yBot=-0.05;

    return {
      metrics:metrics,
      insight:insight,
      chart:{
        x:L("入射角 (°)","Incidence angle (°)"),
        y:L("系数","Coefficient"),
        xlim:[0,89],
        ylim:[yBot,yTop],
        series:[
          {name:L("|R| 反射","|R| reflect"),points:ptsR,color:"#2563eb"},
          {name:L("|T| 透射","|T| transmit"),points:ptsT,color:"#db602a"},
          {name:L("E_R","E_R"),points:ptsER,color:"#008678",dash:true},
          {name:L("E_T","E_T"),points:ptsET,color:"#854bc7",dash:true}
        ],
        markers:[{x:ang, y:Math.round(cur.Rmag*1000)/1000, label:"|R|"}]
      },
      paint(g){
        const x0=52, x1=568, yI=176;
        g.rect(x0,yI-88,x1-x0,88,"#edf4ff","none",0);
        g.rect(x0,yI,x1-x0,104,"#f0f5f9","none",0);
        g.line(x0,yI,x1,yI,"#192f4b",3,false);
        const xN=190;
        g.line(xN,yI-80,xN,yI+84,"#9aa8bd",2,true);

        g.text(x0+12,yI-72,L("上层 β₁="+b1.toFixed(1),"top β₁="+b1.toFixed(1)),"#2563eb",16,"left");
        g.text(x0+12,yI+92,L("下层 β₂="+b2.toFixed(1),"base β₂="+b2.toFixed(1)),"#db602a",16,"left");
        g.text(x1-10,yI-72,L("ρ₂/ρ₁="+dr.toFixed(2),"ρ₂/ρ₁="+dr.toFixed(2)),"#243754",16,"right");

        const Lr=Math.min(120, yI-36, 110);
        const inX=xN-Lr*Math.sin(th1);
        const inY=yI-Lr*Math.cos(th1);
        g.arrow(inX,inY,xN,yI,"#2563eb",3);
        g.text(38,yI-30,ang.toFixed(0)+"°","#2563eb",16,"left");

        const refX=xN+Lr*Math.sin(th1);
        const refY=yI-Lr*Math.cos(th1);
        g.arrow(xN,yI,refX,refY,"#854bc7",3);

        const phaseTxt=cur.evan ? "|R|=1  ·  φ="+(Math.atan2(cur.Ri,cur.Rr)/deg).toFixed(1)+"°"
          : "R="+cur.Rr.toFixed(3);
        g.text(x1-10,yI-42,phaseTxt,"#008678",16,"right");

        if(canCrit){
          const thC=crit*deg;
          const cX=xN-100*Math.sin(thC);
          const cY=yI-100*Math.cos(thC);
          g.line(xN,yI,cX,cY,"#854bc7",2,true);
          g.circle(cX,cY,3,"#854bc7","none",0);
          g.text(38,yI-12,L("θc="+crit.toFixed(0)+"°","θc="+crit.toFixed(0)+"°"),"#854bc7",16,"left");
        }

        if(cur.evan){
          for(let m=0;m<4;m++){
            const rx=xN+28+m*68;
            g.line(rx,yI+28,rx+24,yI+28,"#008678",2,false);
            g.circle(rx,yI+28,3,"#008678","none",0);
          }
          g.text(xN+28,yI+52,L("界面衰减波 |T|="+cur.Tmag.toFixed(2),"interface evanescent |T|="+cur.Tmag.toFixed(2)),"#008678",16,"left");
        } else {
          const th2=th2deg*deg;
          const L2=120;
          const trX=xN+L2*Math.sin(th2);
          const trY=yI+L2*Math.cos(th2);
          g.arrow(xN,yI,trX,trY,"#008678",3);
          g.text(Math.min(trX+8,x1-70),Math.min(trY+16,yI+92),L("θ₂="+th2deg.toFixed(0)+"°","θ₂="+th2deg.toFixed(0)+"°"),"#008678",16,"left");
        }

        g.circle(xN,yI,5,"#192f4b","#ffffff",2);

        const barX=330, barW=228, barY=30;
        g.text(barX,barY-16,L("E_R(青)+E_T(紫)=1","E_R(teal)+E_T(purple)=1"),"#243754",16,"left");
        g.line(barX,barY,barX+barW,barY,"#cbd5e1",8,false);
        const frac=Math.max(0,Math.min(1,ER));
        g.line(barX,barY,barX+barW*frac,barY,"#008678",8,false);
        if(frac<1){
          g.line(barX+barW*frac,barY,barX+barW,barY,"#854bc7",8,false);
        }
      }
    };
  },
  quiz:{
    q:L("两层 β₁=2.7 km/s、β₂=4.0 km/s、ρ₂/ρ₁=1.2。一束 SH 波垂直入射到界面，反射位移振幅系数的符号与粗略数值是多少？","Layers β₁=2.7 km/s, β₂=4.0 km/s, ρ₂/ρ₁=1.2. An SH wave hits the interface at normal incidence. What is the sign and rough value of the reflected displacement coefficient?"),
    options:[
      L("约为 +0.28，反射波同相","about +0.28, reflected wave in phase"),
      L("约为 −0.28，反射波反相","about −0.28, reflected wave reversed"),
      L("约为 +0.72，反射波同相","about +0.72, reflected wave in phase")],
    correct:1,
    why:L("垂直入射时 Z₁=ρ₁β₁=2.7ρ₁、Z₂=ρ₂β₂=1.2×4.0ρ₁=4.8ρ₁，故 R=(2.7−4.8)/(2.7+4.8)=−2.1/7.5≈−0.28。负号表示由低阻抗进入高阻抗，反射 SH 位移反相；T=1+R≈0.72。","At normal incidence Z₁=ρ₁β₁=2.7ρ₁ and Z₂=ρ₂β₂=1.2×4.0ρ₁=4.8ρ₁, so R=(2.7−4.8)/(2.7+4.8)=−2.1/7.5≈−0.28. The negative sign means entering a higher impedance, so the reflected SH displacement reverses phase; T=1+R≈0.72.")
  }
}));

;
register("6.4", L => ({
  question: L("回折点如何改变脉冲相位？", "How does a turning point shift pulse phase?"),
  intro: L("把一维速度随深度线性增大的介质想成上缓下陡的斜坡：入射角越接近垂直，回折点越深、到达回折点所需时间越长。我们追踪回折深度与射线路径，再把回折脉冲、它的希尔伯特变换和解析包络并排比较，看清窄带时约 90° 相移恰是正弦化，并非固定时延。", "Picture a medium whose speed grows linearly with depth like a rising ramp: the closer to vertical, the deeper the turning point and the longer it takes to reach it. We track the turning depth and ray path, then compare a turning pulse with its Hilbert transform and analytic envelope to see that a narrowband ≈90° shift acts as a sine version, not a fixed delay."),
  formula: L("z_t = (v₀/a)(1/sin i₀ − 1),  H[f](t)=PV(1/π)∫f(τ)/(t−τ)dτ", "z_t = (v₀/a)(1/sin i₀ − 1),  H[f](t)=PV(1/π)∫f(τ)/(t−τ)dτ"),
  derivation: L("梯度介质中水平慢度 p = sin i₀/v₀ 沿射线守恒，射线在 sin i = 1 即 v(z_t)=1/p 处水平回折，因此 z_t=(v₀/a)(1/sin i₀ − 1)；i₀ 越小、越接近垂直，回折越深，i₀ 趋 90° 时回折点贴近地表。垂直慢度 q=(1/v²−p²)^(1/2) 在回折点归零。希尔伯特变换在频域乘 −i·sgn(ω)，对正频率减 π/2、负频率加 π/2，幅度谱不变。单个简单焦散再叠加 ±π/2，符号由过焦方向决定；本节用一组等间隔多音的叠加精确展示相位关系，频率间隔固定为 0.4 Hz。", "In the gradient medium horizontal slowness p = sin i₀/v₀ is conserved; the ray turns where sin i = 1, i.e. v(z_t)=1/p, yielding z_t=(v₀/a)(1/sin i₀ − 1). Smaller i₀ (closer to vertical) turns deeper, while i₀→90° turns shallow. Vertical slowness q=(1/v²−p²)^(1/2) vanishes there. The Hilbert transform multiplies the spectrum by −i·sgn(ω): −π/2 for positive frequencies, +π/2 for negative, leaving amplitudes unchanged. A simple caustic adds ±π/2 whose sign follows the crossing direction; here a multi-tone sum with real cosine and imaginary sine shows the phase relation precisely."),
  limits: L("假设 v(z) 只随深度线性增大、介质无吸收、界面连续水平层状，射线为高频近似；i₀ 接近 90° 时回折深度趋近 0，射线贴近地表，精度下降。本节仅给简单焦散的相位符号示意，真实焦散为 Airy 型频散。希尔伯特变换对全部正频率恒乘 −i、相移均为 −90°（负频率为 +90°），各频率相同相移使波形正弦化，不会整脉冲共同平移。", "Assumes v(z) grows linearly with depth only, lossless medium, continuous horizontal layers, high-frequency ray theory. As i₀→90° the turning depth approaches zero, so the ray hugs the surface and accuracy degrades. Only the phase sign of a simple caustic is sketched; real caustics show Airy dispersion. The Hilbert phase is −90° for positive frequencies and +90° for negative, so the waveform becomes its sine version rather than a uniformly delayed pulse."),
  steps: [
    L("固定 v₀ = 3 km/s、a = 0.4 /s，把入射角 i₀ 从 15° 调到 80°，记录回折深度 z_t，核对 z_t=(v₀/a)(1/sin i₀ − 1)。例如 i₀=45° 时约 3.11 km，i₀=80° 时约 0.12 km。", "Fix v₀ = 3 km/s and a = 0.4 /s, sweep i₀ from 15° to 80° and record z_t, checking z_t=(v₀/a)(1/sin i₀ − 1). At 45° it is about 3.11 km; at 80° about 0.12 km."),
    L("固定 i₀ = 45°，调 v₀ 从 2 km/s 到 5 km/s、a 从 0.1 /s 到 0.8 /s，观察回折深度与比值 v₀/a 成正比、与角度依赖分开。", "Fix i₀ = 45°, vary v₀ from 2 km/s to 5 km/s and a from 0.1 /s to 0.8 /s. Observe that turning depth is proportional to v₀/a, separately from the angle dependence.")
  ],
  notes: [],
  controls: [
    { id: "v0", label: L("地表速度", "Surface speed"), unit: "km/s", min: 2, max: 5, step: 0.1, value: 3 },
    { id: "a", label: L("速度梯度", "Speed gradient"), unit: "/s", min: 0.1, max: 0.8, step: 0.05, value: 0.4 },
    { id: "i0", label: L("入射角", "Incidence angle"), unit: "°", min: 15, max: 80, step: 1, value: 45 },
    { id: "f0", label: L("脉冲主频", "Pulse frequency"), unit: "Hz", min: 1, max: 8, step: 0.5, value: 4 }
  ],
  presets: [
    { label: L("深回折", "Deep turn"), values: { v0: 3, a: 0.4, i0: 30, f0: 4 } },
    { label: L("浅回折", "Shallow turn"), values: { v0: 3, a: 0.4, i0: 70, f0: 6 } }
  ],
  scene: L("回折射线路径与相位旋转", "Turning ray path and phase rotation"),
  plot: L("实部、希尔伯特与包络", "Real, Hilbert and envelope"),
  animate: true,
  compute({ v0, a, i0, f0 }, t) {
    const iRad = i0 * Math.PI / 180;
    const sinI = Math.sin(iRad);
    const zt = Math.max(0.001, (v0 / a) * (1 / sinI - 1));
    const p = sinI / v0;
    const s0 = p * v0;
    const q0 = Math.sqrt(Math.max(1 - s0 * s0, 1e-12));
    const N = 120;
    const xs = new Array(N + 1);
    const zs = new Array(N + 1);
    let xHalf = 0;
    for (let k = 0; k <= N; k++) {
      const z = zt * k / N;
      const s = p * (v0 + a * z);
      const q = Math.sqrt(Math.max(1 - s * s, 1e-12));
      const x = (1 / (p * a)) * (q0 - q);
      xs[k] = x;
      zs[k] = z;
      if (k === N) xHalf = x;
    }

    const T0 = 1.0;
    const samples = 301;
    const dt = T0 / (samples - 1);
    const w = 2 * Math.PI * f0;
    const fracBand = 0.8 / f0;
    const halfTone = Math.max(1, Math.round(fracBand / 0.4));
    let nTones = 0;
    for (let m = -halfTone; m <= halfTone; m++) {
      const wm = w + 2 * Math.PI * m * 0.4;
      if (wm > 0) nTones++;
    }
    const re = new Float64Array(samples);
    const im = new Float64Array(samples);
    const env = new Float64Array(samples);
    let envMax = -1;
    let pk = 0;
    for (let k = 0; k < samples; k++) {
      const tt = k * dt;
      let cVal = 0;
      let sVal = 0;
      for (let m = -halfTone; m <= halfTone; m++) {
        const wm = w + 2 * Math.PI * m * 0.4;
        if (wm <= 0) continue;
        const amp = 1 / nTones;
        cVal += amp * Math.cos(wm * (tt - 0.5));
        sVal += amp * Math.sin(wm * (tt - 0.5));
      }
      re[k] = cVal;
      im[k] = sVal;
      const g = Math.hypot(cVal, sVal);
      env[k] = g;
      if (g > envMax) {
        envMax = g;
        pk = k;
      }
    }

    const phaseDiff = 90.0;
    const peakTime = pk * dt;
    const metrics = [
      [L("回折深度", "Turning depth"), zt.toFixed(2), "km"],
      [L("正频相移", "Positive-frequency shift"), "−" + phaseDiff.toFixed(1), "°"],
      [L("包络峰时", "Envelope peak"), peakTime.toFixed(2), "s"]
    ];

    const insight = L("回折深 " + zt.toFixed(2) + " km；希尔伯特变换对正频率固定 −90°，余弦分量变为正弦分量、相位差 " + phaseDiff.toFixed(1) + "°，包络峰在 " + peakTime.toFixed(2) + " s，不因回折而平移。", "Turns at " + zt.toFixed(2) + " km; the Hilbert transform applies a fixed −90° to positive frequencies, converting each cosine into its sine, giving a " + phaseDiff.toFixed(1) + "° phase difference with envelope peak at " + peakTime.toFixed(2) + " s, unaffected by turning.");

    const rePts = [];
    const imPts = [];
    const envPts = [];
    const stride = Math.max(1, Math.floor(samples / 180));
    for (let k = 0; k < samples; k += stride) {
      rePts.push([k * dt, re[k]]);
      imPts.push([k * dt, im[k]]);
      envPts.push([k * dt, env[k]]);
    }
    const chart = {
      x: L("时间 (s)", "Time (s)"),
      y: L("幅度", "Amplitude"),
      series: [
        { name: L("实部", "Real"), points: rePts, color: "#2563eb" },
        { name: L("希尔伯特", "Hilbert"), points: imPts, color: "#db602a", dash: true },
        { name: L("包络", "Envelope"), points: envPts, color: "#008678" }
      ],
      markers: [{ x: peakTime, y: envMax, label: "E" }],
      xlim: [0, T0],
      ylim: [-1.1, 1.1]
    };

    function paint(g) {
      g.rect(12, 14, 576, 292, "#f0f5f9", "#dbe6f2", 1);
      const xL = 60;
      const xR = 320;
      const yT = 52;
      const yB = 272;
      const zShow = zt;
      const zScale = (yB - yT) / zShow;
      g.line(xL, yT, xL, yB, "#192f4b", 2);
      g.line(xL, yB, xR, yB, "#192f4b", 2);
      g.text(210, 27, L("深度 (km) · 逐图缩放", "Depth (km) · auto-scaled"), "#192f4b", 16);
      for(let i=0;i<=2;i++){
        const y=yT+(yB-yT)*i/2;
        g.line(xL-6,y,xL,y,"#192f4b",1.5);
        g.text(xL-8,y,(zt*i/2).toFixed(zt<2?2:1),"#425775",14,"right");
      }

      const xCenter = (xL + xR) / 2 - 4;
      const xHalfSpan = 108;
      const ptsDir = [];
      const ptsRef = [];
      for (let k = 0; k <= N; k++) {
        const xNorm = xHalf > 0 ? xs[k] / xHalf : 0;
        const y = yT + zs[k] * zScale;
        const x = xCenter + (xNorm - 1) * xHalfSpan;
        ptsDir.push([x, y]);
        ptsRef.push([xCenter + (1 - xNorm) * xHalfSpan, y]);
      }
      g.path(ptsDir, "#2563eb", 3, "none");
      g.path(ptsRef, "#2563eb", 2, "none");

      const yturn = yT + zShow * zScale;
      g.circle(xCenter, yturn, 6, "#db602a", "#192f4b", 2);
      g.text(xCenter, yturn + 20, L("回折 " + zt.toFixed(1) + " km", "Turn " + zt.toFixed(1) + " km"), "#db602a", 16, "center");
      g.circle(xCenter - xHalfSpan, yT, 5, "#854bc7", "#192f4b", 2);
      g.text(xCenter - xHalfSpan, yT - 20, L("源", "Source"), "#854bc7", 16, "center");

      const ph = t % 1;
      const trip = 2 * ph;
      const u = trip <= 1 ? trip : 2 - trip;
      const idx = Math.min(N, Math.max(0, Math.round(u * N)));
      const point = (trip<=1?ptsDir:ptsRef)[idx];
      g.circle(...point, 5, "#192f4b", "#f0f5f9", 2);

      const cx = 470;
      const cy = 110;
      g.rect(cx - 70, 34, 148, 160, "#edf4ff", "#dbe6f2", 1);
      g.text(cx + 4, 26, L("相位旋转", "Phase rotation"), "#192f4b", 16, "center");
      g.line(cx, cy, cx + 52, cy, "#192f4b", 2);
      g.line(cx, cy, cx, cy - 56, "#192f4b", 2);
      const r = 40;
      g.circle(cx, cy, r, "none", "#dbe6f2", 2);
      const ang = -Math.PI / 2 + 2 * Math.PI * ph;
      const rx = cx + r * Math.cos(ang);
      const ry = cy - r * Math.sin(ang);
      g.line(cx, cy, rx, ry, "#008678", 2);
      g.circle(rx, ry, 5, "#db602a", "#192f4b", 2);
      g.text(cx + 40, cy + 20, L("实部", "Re"), "#2563eb", 16, "center");
      g.text(cx - 28, cy - 78, L("虚部", "Im"), "#db602a", 16, "center");
      g.text(cx + 22, cy - 56, L("−90°", "−90°"), "#db602a", 16, "left");

      g.text(cx + 4, 214, L("包络", "Envelope"), "#008678", 16, "center");
      const ex0 = cx - 60;
      const ex1 = cx + 68;
      const ey = 246;
      const eA = 20;
      g.line(ex0, ey, ex1, ey, "#192f4b", 2);
      const envLine = [];
      
      for (let k = 0; k <= 40; k++) {
        const uu = k / 40;
        const xx = ex0 + uu * (ex1 - ex0);
        const gv = env[Math.round(uu*(samples-1))];
        envLine.push([xx, ey - gv * eA]);
      }
      g.path(envLine, "#008678", 2, "none");
    }

    return { metrics, insight, chart, paint };
  },
  quiz: {
    q: L("将本节的多音叠加推广到高斯包络余弦脉冲，做希尔伯特变换。若主频加倍、带宽结构按比例扩展，窄带近似下瞬时相位差和包络峰时如何变化？若是宽带信号，相移是指各频率固定相移还是整脉冲固定时延？", "Extend the multi-tone example by applying the Hilbert transform to a Gaussian-envelope cosine pulse. If the center frequency doubles and the bandwidth scales proportionally, what happens to the instantaneous phase difference and envelope peak time in the narrowband approximation? For a broadband signal, is the shift a fixed per-frequency phase or a fixed delay of the whole pulse?"),
    options: [
      L("窄带近似下相位差仍约为 90°、峰时基本不变；宽带是各频率固定相移而非整脉冲时延", "In the narrowband approximation the phase stays ≈90° and peak time is roughly unchanged; broadband gives a fixed per-frequency phase, not a fixed pulse delay"),
      L("窄带下相位差变为 45°、峰时提前；宽带下变成固定时延", "Narrowband phase becomes 45° and peak advances; broadband becomes a fixed delay"),
      L("相位差与频率和带宽均无关，永远为 90° 且等同固定时延", "Phase is always 90° and equals a fixed delay regardless of frequency or bandwidth")
    ],
    correct: 0,
    why: L("希尔伯特变换对正频率乘以 −i，固定减 π/2，窄带脉冲可近似看作载波频率处的相移，因此瞬时相位差约为 90°，包络峰时基本不随主频变化。但各正频率成分获得同一个 −π/2 相移，意味着波形变成其正弦版本（而非各频率线性相位 −ωτ 所对应的整体平移时延）——这正是相移与固定时延的本质差别。", "The Hilbert transform multiplies positive frequencies by −i (fixed −π/2). In the narrowband approximation the instantaneous phase difference is about 90° and the envelope peak barely moves with center frequency. But each frequency component receives the same phase shift, so the waveform becomes its sine version, not a uniformly delayed copy—precisely the difference between phase shift and fixed delay.")
  }
}));

;
register("6.5", L => ({
  question:L("软层厚度与频率如何决定共振？","How do layer thickness and frequency set resonance?"),
  intro:L("把地下想成一层薄板，地震波进入后在层内来回反射。这里用单层矩阵计算地表位移随频率的变化，看软层在哪些频率被放大，并验证四分之一波长规律。","Think of the shallow crust as a single sheet; seismic waves bounce inside it. A one-layer matrix gives surface displacement versus frequency, showing where the soft layer amplifies and confirming the quarter-wavelength rule."),
  formula:L("η=√(β⁻²−p²)，φ=ωηh，f₀=β/(4h)，单层位移 |cosφ|⁻¹","η=√(β⁻²−p²), φ=ωηh, f₀=β/(4h), single-layer |cosφ|⁻¹"),
  derivation:L("对 SH 波取水平慢度 p=sinθ/β，垂直慢度 η=√(β⁻²−p²)；每层垂直相位 φ=ωηh。由切向位移连续与基底位移为 1、自由面应力为零的边界条件，齐次层地表位移为 u_surf=1/cos(ωηh)，其响应峰值出现在 cosφ=0。改变 h、β、p 与频率 f，观察谱峰并与 f₀=β/(4h) 比较。","For SH waves take horizontal slowness p=sinθ/β and vertical slowness η=√(β⁻²−p²); the vertical phase is φ=ωηh. With displacement continuous, base displacement 1, and zero stress at the free surface, the homogeneous layer gives u_surf=1/cos(ωηh), peaking where cosφ=0. Vary h, β, p and f and compare peaks with f₀=β/(4h)."),
  limits:L("假设水平单层、各向同性、无衰减弹性介质，仅 SH 偏振；自由面切应力为零，基底给定位移。共振处稳态理论振幅发散，显示上限 100 倍（40 dB）。斜入射要求 p<1/β，否则层内无垂直传播波，模型失效。","Assumes one horizontal, isotropic, lossless elastic layer and SH polarization only; shear stress is zero at the free surface and displacement is prescribed at the base. Resonant steady-state gain diverges and is displayed up to 100× (40 dB). Oblique incidence requires p<1/β; otherwise no vertically propagating wave exists and the model fails."),
  steps:[
    L("设 h=60 m、β=300 m/s、p=0，扫频找首个峰值，与 f₀=300/(4×60)=1.25 Hz 对照，峰位应在 1.2–1.3 Hz。","Set h=60 m, β=300 m/s, p=0, sweep to the first peak and compare with f₀=300/(4×60)=1.25 Hz; it should fall in 1.2–1.3 Hz."),
    L("保持 h=60 m、β=300 m/s，把 p 从 0 增至 1.5 ms/m，所有峰向高频移动；当 p≥1/β（此处约 3.33 ms/m，超出滑块范围）后层内无传播。","Keep h=60 m, β=300 m/s, raise p from 0 to 1.5 ms/m: all peaks shift higher; once p≥1/β (about 3.33 ms/m here, beyond the slider range) there is no vertical propagation.")
  ],
  notes:[],
  controls:[
    {id:"h",label:L("层厚 h","Thickness h"),unit:"m",min:10,max:200,step:5,value:60},
    {id:"vs",label:L("剪切波速 β","Shear velocity β"),unit:"m/s",min:150,max:600,step:10,value:300},
    {id:"p",label:L("水平慢度 p","Horizontal slowness p"),unit:"ms/m",min:0,max:1.5,step:0.05,value:0},
    {id:"f",label:L("频率 f","Frequency f"),unit:"Hz",min:0.05,max:100,step:0.05,value:1.25}
  ],
  presets:[
    {label:L("薄层高频共振","Thin high-frequency resonance"),values:{h:30,vs:240,p:0,f:2.0}},
    {label:L("厚层低频共振","Thick low-frequency resonance"),values:{h:120,vs:480,p:0.4,f:1.0}}
  ],
  scene:L("单层介质中 SH 波反射与驻波示意","SH reflection and standing wave in a single layer"),
  plot:L("地表位移放大谱随频率变化","Surface displacement amplification vs frequency"),
  animate:true,
  compute({h,vs,p,f}, t){
    const pi=Math.PI;
    const slow=p/1000;
    const slowMax=1/vs;
    const propagating = slow < slowMax - 1e-12;
    const eta2 = 1/(vs*vs) - slow*slow;
    const eta = propagating ? Math.sqrt(Math.max(0,eta2)) : 0;
    const f0vert = vs/(4*h);
    const fbase = (propagating && eta > 1e-12) ? 1/(4*eta*h) : f0vert;
    const cap=100;

    function resp(ff){
      if(!propagating) return {amp:0};
      const phi=2*pi*ff*eta*h;
      const denom=Math.abs(Math.cos(phi));
      const amp=denom>1e-12?Math.min(1/denom,cap):cap;
      return {amp:amp};
    }

    const cur=resp(f);
    const amp=cur.amp;
    const fmax=Math.max(8, Math.min(100, 6*fbase));
    const pts=[];
    const npts=600;
    for(let i=0;i<=npts;i++){
      const ff=fmax*i/npts;
      const r=resp(ff);
      const dB=20*Math.log10(Math.max(r.amp,1e-6));
      pts.push([+ff.toFixed(3), +Math.max(-60,Math.min(60,dB)).toFixed(2)]);
    }

    for(let k=1;k*fbase<=fmax;k+=2)pts.push([k*fbase,40]);
    pts.sort((a,b)=>a[0]-b[0]);
    const markerX=fbase;
    const markerAmp=resp(fbase).amp;
    const markerY=Math.max(-55, Math.min(55, 20*Math.log10(Math.max(markerAmp,1e-6))));

    return {
      metrics:[
        [L("垂直基频 f₀","Vertical f₀"),f0vert.toFixed(3),"Hz"],
        [L("斜入射基频","Oblique f₀"),(propagating?fbase:f0vert).toFixed(3),"Hz"],
        [L("当前放大","Amplification"),(amp===cap?"≥":"")+amp.toFixed(1),"×"]
      ],
      insight:!propagating
        ?L("p≥1/β，波无法垂直传播，层内无共振，本层模型失效。","p≥1/β: no vertical propagation, no layer resonance; this model breaks down.")
        :L("f="+f.toFixed(2)+" Hz 时地表放大显示值为 "+amp.toFixed(1)+" 倍（上限 100 倍）；斜入射基频 "+fbase.toFixed(2)+" Hz"+(p>0?"，高于垂直入射的 "+f0vert.toFixed(2)+" Hz":"，等于垂直入射基频")+"。","At f="+f.toFixed(2)+" Hz the displayed surface gain is "+amp.toFixed(1)+"× (capped at 100×); oblique fundamental "+fbase.toFixed(2)+" Hz"+(p>0?", above the vertical "+f0vert.toFixed(2)+" Hz":" (equal to vertical fundamental)")+"."),
      chart:{
        x:L("频率 (Hz)","Frequency (Hz)"),
        y:L("地表放大 (dB)","Surface amplification (dB)"),
        series:[{name:L("单层放大","Single-layer amplification"),points:pts,color:"#2563eb",dots:false}],
        xlim:[0,Math.ceil(fmax*100)/100],
        ylim:[-1,43],
        markers:[{x:+markerX.toFixed(2),y:+markerY.toFixed(2),label:L("首峰","First peak")}]
      },
      paint(g){
        const top=62, bot=236, x0=48, x1=540;
        const layerW=x1-x0;
        const lh=bot-top;

        g.rect(x0,top-14,layerW,bot-top+24,"#edf4ff","#c7d7f2",1);
        g.rect(x0,top,layerW,lh,"#f0f5f9","#9fb8d8",1);

        g.line(x0,top,x1,top,"#2563eb",3);
        g.line(x0,bot,x1,bot,"#192f4b",4);
        g.text(x0+5,top-24,L("自由面 τ=0","Free surface τ=0"),"#2563eb",16,"left");
        g.text(x1-5,bot+24,L("基底 u=1","Base u=1"),"#192f4b",16,"right");
        const phase=2*pi*f*eta*h, center=290, st=Math.sin(2*pi*t);
        const sign=Math.cos(phase)<0?-1:1;
        g.line(center,top,center,bot,"#a1b2c9",2,true);
        if(phase<pi*30){
          const trace=Array.from({length:481},(_,k)=>[center+163*sign*Math.cos(phase*k/480)*st,top+lh*k/480]);
          g.path(trace,"#008678",3);
          g.circle(...trace[0],5,"#2563eb");
          g.circle(...trace[480],5,"#db602a");
        }else{
          g.text(center,148,L("节点过密，请降低频率","Nodes too dense · lower the frequency"),"#192f4b",17);
        }
        g.text(x1-5,top-24,L("归一化 SH 位移","Normalized SH displacement"),"#008678",16,"right");
        g.text(x0+5,bot+24,"β="+vs+" m/s   h="+h+" m","#192f4b",15,"left");
        g.text(x0+5,bot+56,"η="+(eta*1000).toFixed(3)+" ms/m    p="+p.toFixed(2)+" ms/m","#192f4b",15,"left");
        g.text(x1-5,bot+56,"f="+f.toFixed(2)+" Hz","#db602a",16,"right");
      }
    };
  },
  quiz:{
    q:L("单层软层厚 80 m、β=320 m/s，垂直入射 SH 波，最低共振频率约为多少？","At what frequency does an 80 m layer with β = 320 m/s first resonate under vertically incident SH waves?"),
    options:[L("0.5 Hz","0.5 Hz"),L("1.0 Hz","1.0 Hz"),L("2.0 Hz","2.0 Hz")],
    correct:1,
    why:L("f₀=β/(4h)=320/(4×80)=1.0 Hz，对应四分之一波长条件。","f₀=β/(4h)=320/(4×80)=1.0 Hz, the quarter-wavelength condition.")
  }
}));

;
register("6.6", L => ({
  question:L("脉冲沿射线传播为什么会衰减并展宽？","Why do pulses attenuate and broaden along a ray?"),
  intro:L("把地震脉冲想成一束手电光：走得越远、介质 Q 越低、频率越高，亮度掉得越快。本实验沿均匀射线用 t*=t/Q 计算振幅谱比 exp(−π f t*)、能量比（其平方）与脉冲包络展宽，先读谱线随频率的下降斜率，再看 t* 和展宽。","Think of a seismic pulse as a torch beam: farther travel, lower Q and higher frequency all dim it. Here we use t*=t/Q along a uniform ray to compute the amplitude ratio exp(−π f t*), the energy ratio (its square) and pulse broadening; read the spectral slope first, then t* and broadening."),
  formula:L("A(f)/A₀(f)=exp(−π f t*)，t*=t/Q=L/(vQ)；能量比取平方","A(f)/A₀(f)=exp(−π f t*), t*=t/Q=L/(vQ); energy ratio is its square"),
  derivation:L("均匀介质中走时 t=L/v（L 为路径长度，km；v 为参考速度，km/s），t* 定义为 ∫dt/Q 的路径积分，均匀时即 t/Q（单位 s）。频率 f 的振幅按 exp(−π f t*) 衰减，能量按平方衰减，所以高频先消失、带限脉冲变宽。本模型离散化正频谱，在每个频率 f 处乘衰减因子 exp(−π f t*) 后用余弦合成脉冲，只示范振幅滤波，不模拟因果频散。验证可用 Q=50、L=400 km、v=6 km/s 得 t*=1.33 s。","In a uniform medium travel time is t=L/v (L path length in km, v in km/s); t* is the path integral ∫dt/Q, equal to t/Q here with unit s. Amplitude at frequency f decays as exp(−π f t*), energy as its square, so high frequencies vanish first and the band-limited pulse broadens. This model samples the positive spectrum, multiplies each frequency by exp(−π f t*) and cosine-synthesizes the pulse; it demonstrates amplitude filtering only, not causal dispersion. Check Q=50, L=400 km, v=6 km/s gives t*=1.33 s."),
  limits:L("假设均匀介质、几何扩散已单独扣除且与 Q 无关、有限频带内采用等效恒 Q（可由多种弛豫机制叠加形成）、小应变线性衰减；弛豫模型的恒定 Q 只在吸收带内近似成立，Q<10、大振幅非线性或宽频带跨越吸收带边界时本式失效。","Assumes a uniform medium, geometrical spreading removed separately and independent of Q, effective constant Q within a finite band (potentially from several relaxation mechanisms), small-strain linear attenuation; constant-Q relaxational behaviour holds only inside the absorption band, and the formula fails for Q<10, large-amplitude nonlinearity, or broad bands crossing the band edges."),
  steps:[
    L("设 L=400 km、v=6 km/s、Q=50，读 t*=1.33 s，并在图上核对 f₀ 处振幅比是否等于 exp(−π f₀ t*)。","Set L=400 km, v=6 km/s, Q=50, read t*=1.33 s, and check that the ratio at f₀ equals exp(−π f₀ t*)."),
    L("把 Q 从 500 降到 20，观察谱线随频率变陡、f₀ 处振幅比下降，并把能量比当作振幅比的平方再核实一次。","Lower Q from 500 to 20, watch the spectral curve steepen and the ratio at f₀ fall; verify the energy ratio as the square of the amplitude ratio."),
    L("改变中心频率 f₀（0.5–20 Hz）与路径长度 L（50–800 km），观察 t* 越大时 f₀ 处振幅比越小、包络展宽越明显。","Vary the centre frequency f₀ (0.5–20 Hz) and path length L (50–800 km); larger t* gives a smaller ratio at f₀ and a visibly broader envelope.")
  ],
  notes:[
    L("教材算例：Q=100、L=50 km、v=6 km/s 得 t*=0.0833 s；1 Hz 振幅比 exp(−π·1·0.0833)=0.769665≈77%，10 Hz 为 exp(−π·10·0.0833)=0.072949≈7.29%；本版书印刷页 164–165 的 10 Hz 值 0.0073（0.73%）与式(6.83)不符，实验按公式计算，可切换频率验证。","Textbook example: Q=100, L=50 km, v=6 km/s gives t*=0.0833 s; amplitude ratio at 1 Hz is exp(−π·1·0.0833)=0.769665≈77%, at 10 Hz exp(−π·10·0.0833)=0.072949≈7.29%; the printed 10 Hz value 0.0073 (0.73%) on pages 164–165 of this edition conflicts with eq. (6.83), the experiment follows the formula; switch frequency to verify."),
    L("t* 与速度频散：恒定 Q 的振幅衰减 exp(−π f t*) 只描述振幅谱滤波，真实因果频散需由 Kramers–Kronig 关系从 Q(f) 导出。本实验的高斯权重余弦合成是纯振幅示范，不承担频散建模。","t* and dispersion: constant-Q amplitude loss exp(−π f t*) filters the amplitude spectrum only; true causal dispersion follows from Q(f) through Kramers–Kronig. The Gaussian-weighted cosine synthesis here is a pure amplitude demonstration, not dispersion modelling."),
    L("吸收带模型：Q 在频带 [f₁,f₂] 内近似恒定，带外迅速变化。对数振幅比随频率的斜率在带内恒为 −πt*，频散强度随 ln(f₂/f₁) 增大，因此不能把恒定 Q 外推到任意宽的频带。","Absorption band model: Q is roughly constant inside [f₁,f₂] and changes sharply outside. The log-amplitude slope with respect to frequency, −πt*, is constant within the band and dispersion grows with ln(f₂/f₁), so constant Q cannot be extrapolated over arbitrarily wide bands."),
    L("标准线性固体：弹簧—阻尼器元件给出 Q⁻¹=Δ·ωτ/(1+ω²τ²)，峰值在 ωτ=1；弱弛豫时速度随 ln ω 在 ωτ≈1 附近变化最快，两端趋于平台，相对速度差约 Δ/2。τ 控制峰位频率，Δ 控制峰高与频散幅度。","Standard linear solid: spring–dashpot elements give Q⁻¹=Δ·ωτ/(1+ω²τ²), peaking at ωτ=1; for weak relaxation, speed changes most rapidly with ln ω near ωτ=1 and tends to plateaus with a fractional difference of about Δ/2. τ sets the peak frequency, Δ the peak height and dispersion size."),
    L("地球内部衰减：上地幔 Q_S 约 100–200，岩石圈 Q 可达数千，液态外核不能传播体 S 波，不能直接比较 Q_S。由于 t*=∫dt/Q，低 Q 层即使在路径中占比不大也会显著增加 t*。","Earth's attenuation: upper-mantle Q_S is about 100–200, lithospheric Q up to thousands, and the liquid outer core has no propagating body S waves for comparison. Because t*=∫dt/Q, a low-Q layer strongly raises t* even if it occupies a small part of the path."),
    L("Q 的观测：用同一震源在不同距离台站的谱比斜率 −πt* 反演 Q，需先扣除几何扩散与震源谱；斜率与 Q 成反比，震源谱估计偏小会使 Q 被低估。","Observing Q: invert Q from the spectral-ratio slope −πt* at several stations, after removing geometrical spreading and the source spectrum; slope is inversely proportional to Q, so a source-spectrum underestimate biases Q low."),
    L("非线性衰减：大应变下出现振幅依赖衰减与高次谐波，Q 不再为常数；线性假设在强震近场失效，需要非线性能量耗散模型。","Non-linear attenuation: at large strain, amplitude-dependent attenuation and harmonics appear and Q is not constant; the linear assumption fails in strong near-field shaking and requires nonlinear energy-dissipation models."),
    L("衰减研究与全球政治：冷战核试验监测协议推动了全球台网建设与源参数、衰减模型的共享研究，使数据驱动的 Q 模型成为地震学公共基础设施。","Attenuation and global politics: Cold-War nuclear-test monitoring agreements drove global networks and shared work on source parameters and attenuation models, making data-driven Q models shared seismology infrastructure.")
  ],
  controls:[
    {id:"L", label:L("路径长度","Path length"), unit:"km", min:50, max:800, step:10, value:400},
    {id:"v", label:L("参考速度","Reference speed"), unit:"km/s", min:3, max:8, step:0.1, value:6},
    {id:"Q", label:L("品质因子","Quality factor"), unit:"", min:20, max:500, step:5, value:50},
    {id:"f0", label:L("中心频率","Centre frequency"), unit:"Hz", min:0.5, max:20, step:0.5, value:5}
  ],
  presets:[
    {label:L("教材算例","Book example"), values:{L:50, v:6, Q:100, f0:10}},
    {label:L("长路径 Q=50","Long path Q=50"), values:{L:400, v:6, Q:50, f0:5}},
    {label:L("低衰减 Q=150","Low loss Q=150"), values:{L:300, v:4.5, Q:150, f0:3}},
    {label:L("强衰减短程 Q=20","Strong loss short range Q=20"), values:{L:100, v:6, Q:20, f0:10}}
  ],
  scene:L("脉冲展宽与谱比示意","Pulse broadening and spectral ratio schematic"),
  plot:L("振幅谱比 exp(−π f t*)","Amplitude ratio exp(−π f t*)"),
  animate:true,
  compute({L: dlen, v: dspd, Q: dq, f0: df0}, t){
    const dur = dlen / dspd;
    const tstar = dur / dq;
    const fmax = Math.max(2 * df0, 10);
    const n = 101;
    const ampRatio = f => Math.exp(-Math.PI * f * tstar);
    const refPts = [];
    const attPts = [];
    for (let i = 0; i < n; i++) {
      const f = fmax * i / (n - 1);
      refPts.push([f, 1.0]);
      attPts.push([f, ampRatio(f)]);
    }
    const series = [
      {name:L("原始谱","Source"), points: refPts, color: "#2563eb", dash: true},
      {name:L("衰减后","Attenuated"), points: attPts, color: "#db602a"}
    ];
    const fMark = Math.min(df0, fmax * 0.95);
    const ratioMid = ampRatio(fMark);
    const energyMid = ratioMid * ratioMid;
    const markers = [{x: fMark, y: ratioMid, label: "f₀"}];
    const nS = 121;
    const tMin = -3 / df0;
    const tMax = 3 / df0;
    const sigSrc = [];
    const sigRec = [];
    const freqs = [];
    const weights = [];
    const Nf = 144;
    const fGridMax = 3 * df0;
    for (let j = 0; j < Nf; j++) {
      // Quadratic grid resolves the low-frequency tail under strong attenuation.
      const u = (j + 0.5) / Nf;
      const f = u*u * fGridMax;
      freqs.push(f);
      const w = Math.exp(-0.5 * ((f - df0) / (0.4 * df0)) * ((f - df0) / (0.4 * df0)));
      weights.push(w*2*u);
    }
    let wSum = 0;
    for (let j = 0; j < Nf; j++) {
      wSum += weights[j];
    }
    let recMaxAbs = 1e-12;
    let srcMaxAbs = 1e-12;
    for (let i = 0; i < nS; i++) {
      const s = tMin + (tMax - tMin) * i / (nS - 1);
      let src = 0;
      let rec = 0;
      for (let j = 0; j < Nf; j++) {
        const f = freqs[j];
        const w = weights[j];
        const phase = 2 * Math.PI * f * s;
        src += w * Math.cos(phase);
        rec += w * ampRatio(f) * Math.cos(phase);
      }
      src /= wSum;
      rec /= wSum;
      sigSrc.push(src);
      sigRec.push(rec);
      srcMaxAbs = Math.max(srcMaxAbs, Math.abs(src));
      recMaxAbs = Math.max(recMaxAbs, Math.abs(rec));
    }
    const scan = 0.5 + 0.5 * Math.sin(2 * Math.PI * t);
    const ratioSci = ratioMid < 0.001 ? ratioMid.toExponential(2) : ratioMid.toFixed(3);
    const energySci = energyMid < 0.001 ? energyMid.toExponential(2) : energyMid.toFixed(3);
    return {
      metrics: [
        [L("t*","t*"), tstar.toFixed(2), "s"],
        [L("走时","Travel time"), dur.toFixed(1), "s"],
        [L("f₀ 振幅比","Ratio at f₀"), ratioSci, ""]
      ],
      insight: L(
        "Q=" + dq + "、走时 " + dur.toFixed(1) + " s 时 t*=" + tstar.toFixed(2) + " s，" + fMark.toFixed(1) + " Hz 振幅剩 " + ratioSci + "、能量剩 " + energySci + "。",
        "With Q=" + dq + " and travel time " + dur.toFixed(1) + " s, t*=" + tstar.toFixed(2) + " s; at " + fMark.toFixed(1) + " Hz amplitude keeps " + ratioSci + " and energy " + energySci + "."
      ),
      chart: {
        x: L("频率 (Hz)","Frequency (Hz)"),
        y: L("振幅谱比","Amplitude ratio"),
        series,
        markers,
        xlim: [0, fmax],
        ylim: [0, 1.05]
      },
      paint(g){
        const x0 = 44, y0 = 118, W = 512, H = 88;
        g.line(x0, y0 + H, x0 + W, y0 + H, "#192f4b", 2);
        g.line(x0, y0, x0, y0 + H, "#192f4b", 2);
        g.text(x0 + W / 2, y0 + H + 22, L("时间 (s)，范围 " + tMin.toFixed(2) + "~" + tMax.toFixed(2) + " s","Time (s), span " + tMin.toFixed(2) + "~" + tMax.toFixed(2) + " s"), "#243754", 16, "center");
        g.text(x0 + 2, y0 - 10, L("振幅（归一化）","Amplitude (normalized)"), "#243754", 16, "left");
        const midY = y0 + H / 2;
        const X = i => x0 + W * i / (nS - 1);
        const srcScale = srcMaxAbs>0 ? 1/srcMaxAbs : 1;
        const recScale = 1/recMaxAbs;
        const gain=recScale/srcScale;
        const label=gain>=1000?gain.toExponential(2):gain.toFixed(2);
        g.text(300,30,L("源脉冲与接收脉冲 · 峰值各自归一","Source and received pulses · unit peaks"),"#192f4b",17);
        g.text(x0,68,L("蓝虚线 · 源脉冲","Dashed · source"),"#2563eb",16,"left");
        g.text(x0+W,68,L("接收波放大 ×","Received ×")+label,"#db602a",16,"right");
        const ptsSrc = [];
        const ptsRec = [];
        for (let i = 0; i < nS; i++) {
          ptsSrc.push([X(i), midY - 38 * sigSrc[i] * srcScale]);
          ptsRec.push([X(i), midY - 38 * sigRec[i] * recScale]);
        }
        g.path(ptsSrc, "#2563eb", 2, "none", true);
        g.path(ptsRec, "#db602a", 2);
        const cur = Math.round((nS - 1) * scan);
        g.line(X(cur), y0 + 4, X(cur), y0 + H - 4, "#008678", 2, true);

        g.rect(44, 240, 516, 58, "#f0f5f9");
        g.text(305, 256, L("振幅谱比 exp(−π f t*)","Ratio exp(−π f t*)"), "#192f4b", 16);
        const bx = 90, by = 292, bw = 456, bh = 50;
        g.line(bx, by, bx + bw, by, "#192f4b", 2);
        g.line(bx, by, bx, by - bh, "#192f4b", 2);
        const fx = f => bx + bw * f / fmax;
        const fy = r => by - bh * r;
        const curve = [];
        for (let i = 0; i <= 80; i++) {
          const f = fmax * i / 80;
          curve.push([fx(f), fy(ampRatio(f))]);
        }
        g.path(curve, "#854bc7", 2);
        g.circle(fx(fMark), fy(ratioMid), 4, "#db602a", "none", 1);
        g.text(fx(fMark), by + 12, "f₀", "#db602a", 16, "center");
        g.text(bx + bw - 6, by - bh + 10, L("频率 (Hz)","Frequency (Hz)"), "#243754", 16, "right");
      }
    };
  },
  quiz:{
    q: L("Q=100、L=600 km、v=6 km/s、f=2 Hz 的振幅比最接近？","What is the amplitude ratio for Q = 100, L = 600 km, v = 6 km/s and f = 2 Hz?"),
    options: [
      L("约 0.0019","≈0.0019"),
      L("约 0.53","≈0.53"),
      L("约 0.89","≈0.89")
    ],
    correct: 0,
    why: L("走时 t=600/6=100 s，t*=100/100=1 s，比值 exp(−π·2·1)=exp(−2π)≈0.0019；能量比再平方更小。","Travel time t=600/6=100 s, t*=100/100=1 s, ratio exp(−π·2·1)=exp(−2π)≈0.0019; energy ratio is its square.")
  }
}));

;
register("6.7", L => ({
  question:L("阻抗差和 Q 如何分别影响 SH 波的反射与衰减？","How do impedance contrast and Q affect SH reflection and attenuation?"),
  intro:L("给定速度、密度和 Q，正演 SH 波在界面上的反射和沿途的衰减。比较不同参数组合能否产生相同的垂直入射反射系数。由合成振幅比回算 Q 只用于验证公式，单个反射系数无法唯一确定速度和密度。","Set the velocities, densities and Q to model SH reflection and attenuation. Compare different pairs of velocity and density that give the same normal-incidence reflection coefficient. Recovering Q from the synthetic amplitude ratio checks the formula. One reflection coefficient cannot uniquely determine both velocity and density."),
  formula:L("R_SH(θ) = (ρ₁v₁cosθ₁ − ρ₂v₂cosθ₂)/(ρ₁v₁cosθ₁ + ρ₂v₂cosθ₂), sinθ₁/v₁ = sinθ₂/v₂, A/A₀ = exp(−πfT/Q), T = T₀/cosθ₁","R_SH(θ) = (ρ₁v₁cosθ₁ − ρ₂v₂cosθ₂)/(ρ₁v₁cosθ₁ + ρ₂v₂cosθ₂), sinθ₁/v₁ = sinθ₂/v₂, A/A₀ = exp(−πfT/Q), T = T₀/cosθ₁"),
  derivation:L("SH波在界面两侧切向位移与剪应力连续，配合斯奈尔定律 sinθ₁/v₁=sinθ₂/v₂ 得振幅反射系数R_SH(θ)，其模平方即反射能量份额；当 v₂>v₁、入射角超过临界角 θc=arcsin(v₁/v₂) 时发生全反射，|R|=1。层内垂直往返路径 T₀=0.40 s，振幅按 exp(−πfT₀/Q) 衰减，功率按 exp(−2πfT₀/Q) 衰减；功率衰减指数是振幅衰减指数的两倍。垂直入射时 R₀=(ρ₁v₁−ρ₂v₂)/(ρ₁v₁+ρ₂v₂)，通过改变上下层速度密度并读取带符号的 R₀ 可反解波阻抗比，再用衰减包络反推Q。","For SH waves tangential displacement and shear stress are continuous; with Snell's law sinθ₁/v₁=sinθ₂/v₂ this gives the amplitude reflection coefficient R_SH(θ), whose squared modulus is reflected energy fraction. When v₂>v₁ and incidence exceeds the critical angle θc=arcsin(v₁/v₂), total reflection occurs with |R|=1. The vertical two-way path is T₀=0.40 s; amplitude decays as exp(−πfT₀/Q), power as exp(−2πfT₀/Q). From one spectral ratio the amplitude exponent is half the power exponent. At normal incidence R₀=(ρ₁v₁−ρ₂v₂)/(ρ₁v₁+ρ₂v₂); changing speeds and densities while reading signed R₀ lets you invert the impedance ratio, then the attenuated pulse inverts Q."),
  limits:L("仅考虑SH波、单界面、各向同性弹性、无多次波与几何扩散；临界前|R|可以降到零再增大，不能忽略密度只靠速度差判断。Q假设与频率无关，天然地震记录需先做扩散补偿与带宽限制。","SH waves, one interface, isotropic elasticity, no multiples or spreading. Below the critical angle |R| can go to zero then grow, so density cannot be ignored even when speed contrast is small. Q is frequency-independent; field data need spreading correction and bandwidth analysis first."),
  steps:[
    L("先把上层速度设为2.6、下层5.2、上层密度2.0、Q=30：读垂直反射系数R₀=−0.459（|R₀|≈0.459），临界角30.0°。再把上层速度升到4.5但保持密度2.0，R₀=−0.219，|R₀|降到0.219但不为零；只有把上层密度也调至3.0、上层速度4.68时才可达R₀=0。","Set top speed to 2.6, bottom to 5.2, top density to 2.0, Q=30; read normal R₀=−0.459 (|R₀|≈0.459) and critical angle 30.0°. Raise top speed to 4.5 while holding density at 2.0: R₀=−0.219, so |R₀| drops to 0.219 but not zero. Only by also raising top density to 3.0 and top speed to 4.68 do you reach R₀=0."),
    L("保持界面参数不变，读垂直入射10 Hz振幅比并按 T₀=0.40 s 反算 Q=−π·10·0.40/ln(A/A₀)（无量纲）。例如 Q=100 时振幅比约0.882；若实测振幅比=0.70，则 Q≈35.2。注意这里是垂直入射、T₀=0.40 s，斜入射的路径时间更长，不参与本频谱计算。","Keep the interface fixed, read the vertical-incidence 10 Hz amplitude ratio and invert Q = −π·10·0.40/ln(A/A₀) (dimensionless). For Q=100 the ratio should be ≈0.882; if a measured amplitude ratio is 0.70, then Q ≈ 35.2. This uses only the vertical path T₀=0.40 s; oblique paths are longer and not used in this spectrum."),
    L("把上层密度固定为2.4、下层密度2.7，从v₁=3.0、v₂=4.5开始逐步改变二者：当 R₀ 在正值与负值之间连续变化时，找到使 |R₀| 最小的速度组合，并与阻抗相等条件 ρ₁v₁=ρ₂v₂ 对比。这说明反射振幅只由阻抗匹配决定，不是由单一速度差决定。","Fix top density at 2.4 and bottom density at 2.7. Starting from v₁=3.0, v₂=4.5, vary both speeds step by step: locate the velocity combination that minimizes |R₀| as R₀ crosses between positive and negative, and compare with the impedance-match condition ρ₁v₁=ρ₂v₂. This shows that reflection amplitude is controlled by impedance matching, not by speed contrast alone.")
  ],
  notes:[],
  controls:[
    {id:"v1",label:L("上层速度","Top speed"),unit:"km/s",min:2,max:5.5,step:0.02,value:3.0},
    {id:"v2",label:L("下层速度","Bottom speed"),unit:"km/s",min:3,max:8,step:0.02,value:4.5},
    {id:"r1",label:L("上层密度","Top density"),unit:"g/cm³",min:1.6,max:3.2,step:0.02,value:2.4},
    {id:"Q",label:L("品质因子","Q factor"),unit:"",min:10,max:300,step:5,value:100}
  ],
  presets:[
    {label:L("弱阻抗差","Weak contrast"),values:{v1:3.0,v2:4.04,r1:2.4,Q:200}},
    {label:L("强衰减正演","Strong attenuation"),values:{v1:2.6,v2:5.2,r1:2.0,Q:30}},
    {label:L("近零反射","Near-zero R₀"),values:{v1:4.68,v2:5.2,r1:3.0,Q:100}}
  ],
  scene:L("SH界面反射与衰减脉冲示意","SH reflection at interface and attenuated pulse"),
  plot:L("反射系数随入射角变化曲线","Angular reflection coefficient"),
  animate:false,
  compute({v1, v2, r1, Q}, t) {
    const r2 = 2.7, T0 = 0.40, f0 = 10, deg = Math.PI / 180;
    function rsh(aDeg) {
      const a = aDeg * deg;
      const s = Math.sin(a) * v2 / v1;
      if (s >= 1) return 1;
      const c1 = Math.cos(a), c2 = Math.sqrt(Math.max(0, 1 - s * s));
      return (r1 * v1 * c1 - r2 * v2 * c2) / (r1 * v1 * c1 + r2 * v2 * c2);
    }
    const angleList = [0, 15, 30, 45, 60, 70, 80];
    const Rlist = angleList.map(rsh);
    const R0 = Rlist[0];
    const att = Math.exp(-Math.PI * f0 * T0 / Q);
    const attP = att * att;
    const crit = v1 < v2 ? Math.asin(v1 / v2) / deg : 90;
    const angCurve = [];
    for (let a = 0; a <= 80; a += 1) angCurve.push([a, Math.abs(rsh(a))]);
    const qInv = -Math.PI * f0 * T0 / Math.log(att);
    const metrics = [
      [L("垂直反射系数","Normal R"), R0.toFixed(3), ""],
      [L("临界角","Critical angle"), (v1 < v2 ? crit.toFixed(1) + "°" : L("无","none")), ""],
      [L("10 Hz振幅比","10 Hz amp. ratio"), att.toFixed(3), ""]
    ];
    const insight = L(
      "v₁=" + v1.toFixed(2) + " km/s, v₂=" + v2.toFixed(2) + " km/s, ρ₁=" + r1.toFixed(2) + " g/cm³, ρ₂=2.70 g/cm³；垂直R₀=" + R0.toFixed(3) + "。临界角" + (v1 < v2 ? crit.toFixed(1) + "°，超过后|R|=1全反射" : "不存在") + "。10 Hz振幅比" + att.toFixed(3) + "，由合成值回算 Q=" + qInv.toFixed(1) + "；功率比为其平方" + attP.toFixed(3) + "。",
      "v₁=" + v1.toFixed(2) + " km/s, v₂=" + v2.toFixed(2) + " km/s, ρ₁=" + r1.toFixed(2) + " g/cm³, ρ₂=2.70 g/cm³; normal R₀=" + R0.toFixed(3) + ". Critical angle " + (v1 < v2 ? crit.toFixed(1) + "°, beyond which |R|=1" : "none") + ". The 10 Hz amplitude ratio is " + att.toFixed(3) + ". Substituting the synthetic ratio gives Q=" + qInv.toFixed(1) + ". Squaring the ratio gives a power ratio of " + attP.toFixed(3) + "."
    );
    const paint = g => {
      g.rect(12, 14, 280, 292, "#edf4ff");
      g.text(152, 34, L("SH界面反射与临界角","SH interface and critical angle"), "#192f4b", 16);
      const x0 = 28, x1 = 282, yI = 132;
      g.line(x0, yI, x1, yI, "#192f4b", 3);
      g.text(52, 56, L("上层 v₁","top v₁"), "#2563eb", 16);
      g.text(52, yI + 26, L("下层 v₂","base v₂"), "#008678", 16);
      const gx=148, a=Math.min(30,crit*0.7)*deg;
      const b=Math.asin(v2/v1*Math.sin(a));
      g.line(gx,60,gx,yI+70,"#a0aec0",1,true);
      g.arrow(gx-76*Math.sin(a),yI-76*Math.cos(a),gx,yI,"#2563eb",2);
      g.arrow(gx,yI,gx+76*Math.sin(a),yI-76*Math.cos(a),"#db602a",2);
      g.arrow(gx,yI,gx+72*Math.sin(b),yI+72*Math.cos(b),"#008678",2);
      g.text(245,67,"R","#db602a",16);
      g.text(245,188,"T","#008678",16);
      g.text(148,282,v1<v2?"θc = "+crit.toFixed(1)+"°":L("无临界角","No critical angle"),"#854bc7",16);
      g.text(148, 224, L("R₀=","R₀=") + R0.toFixed(3), "#192f4b", 17);
      g.text(148, 252, L("|R(70°)|=","|R(70°)|=") + Math.abs(Rlist[5]).toFixed(3), "#192f4b", 17);
      g.rect(308, 14, 280, 292, "#f0f5f9");
      g.text(448, 34, L("垂直路径衰减脉冲","Vertical-path attenuated pulse"), "#192f4b", 16);
      const ax0 = 320, ax1 = 576, ay = 150;
      g.line(ax0, ay, ax1, ay, "#192f4b", 2);
      const ptsBig = [], ptsCur = [];
      for (let i = 0; i <= 100; i++) {
        const u = i / 100;
        const cx = ax0 + u * (ax1 - ax0);
        ptsBig.push([cx, ay - 56 * Math.exp(-Math.PI*f0*T0*u/500) * Math.cos(2*Math.PI*f0*T0*u)]);
        ptsCur.push([cx, ay - 56 * Math.exp(-Math.PI * f0 * T0 * u / Q) * Math.cos(2*Math.PI*f0*T0*u)]);
      }
      g.path(ptsBig, "#008678", 2, "none", true);
      g.path(ptsCur, "#db602a", 2);
      g.text(ax0 + 36, ay - 68, "Q=500", "#008678", 16);
      
      g.text(448, ay + 78, "Q=" + Q, "#db602a", 17);
      g.text(448, 258, L("A/A₀=exp(−πfT₀/Q)","A/A₀=exp(−πfT₀/Q)"), "#854bc7", 16);
      g.text(448, 286, L("10 Hz 比值 ","10 Hz ratio ") + att.toFixed(3), "#192f4b", 16);
    };
    return {
      metrics,
      insight,
      chart: {
        x: L("入射角 (°)", "Incidence angle (°)"), y: L("|R_SH|", "|R_SH|"),
        xlim: [0, 80], ylim: [0, 1.05],
        series: [{ name: L("反射系数幅值", "|R_SH|"), points: angCurve, dots: true }],
        markers: [{ x: 70, y: Math.abs(Rlist[5]), label: "70°" }]
      },
      paint
    };
  },
  quiz: {
    q: L("设垂直路径 T₀=0.40 s，10 Hz 实测振幅比为0.50，则由振幅衰减反解Q约为多少？","With vertical path T₀=0.40 s and a measured 10 Hz amplitude ratio of 0.50, what Q does the amplitude decay imply?"),
    options: [L("18.1","18.1"), L("36.2","36.2"), L("25.7","25.7")],
    correct: 0,
    why: L("Q=−πfT₀/ln(0.5)=−π·10·0.40/(−0.693)≈18.1。若误用功率指数则会得到双倍值36.2，因此必须分清振幅与功率。","Q = −πfT₀/ln(0.5) = −π·10·0.40/(−0.693) ≈ 18.1. Using the power exponent gives double, 36.2, so amplitude and power must not be confused.")
  }
}));

