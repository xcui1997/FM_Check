register("3.1", L => ({
  question:L("一维行波如何检验？","How do we test a 1-D traveling wave?"),
  intro:L("拉紧的长弦被拨起一个脉冲后，扰动不会原地停留，而会分成左右两列以波速传播。本节把弦离散成等距格点，用时间步进模拟波的传播，与精确达朗贝尔解对比，观察数值误差如何随库朗数变化。","Imagine plucking a stretched string. The bump does not stay put: it splits into two pulses racing in opposite directions. We discretize the string on equally spaced grid points, march the wave forward in time, and compare with the exact d'Alembert solution to see how numerical error depends on the Courant number."),
  formula:"u_tt = c²u_xx,  u = f(x−ct) + g(x+ct),  C = c·dt/dx",
  derivation:L("均匀一维波动方程 u_tt = c²u_xx 描述小振幅横向位移 u(x,t)，c 为波速。达朗贝尔解 u=f(x−ct)+g(x+ct) 中 f 向右、g 向左传播；初速度为零的初始位移等分为两半幅反向前进的脉冲。数值上用中心差分离散得 u_i^(n+1)=2u_i^n−u_i^(n−1)+C²(u_(i+1)^n−2u_i^n+u_(i−1)^n)，第一步取 u_i^1=u_i^0+0.5C²(u_(i+1)^0−2u_i^0+u_(i−1)^0) 以保持零初速。C=c·dt/dx 为库朗数。本实验由 L² 误差随步数 n 的曲线检验 C≤1 的稳定判据。","The uniform 1-D wave equation u_tt = c²u_xx governs small transverse displacement u(x,t) with speed c. In d'Alembert's solution u=f(x−ct)+g(x+ct), f travels right and g left; a release-from-rest bump splits into two half-amplitude pulses. Centered differences give u_i^(n+1)=2u_i^n−u_i^(n−1)+C²(u_(i+1)^n−2u_i^n+u_(i−1)^n), with the first step u_i^1=u_i^0+0.5C²(u_(i+1)^0−2u_i^0+u_(i−1)^0) preserving zero initial velocity. C=c·dt/dx is the Courant number. L² error versus step n tests the stability condition C≤1."),
  limits:L("线性小振幅、无阻尼、均匀介质假设；数值边界位移固定为 0，计算域被加长，精确解按无限域给出，观测时间须满足 c·dt·nSteps 小于脉冲中心到最近边界的距离。C>1 时显式格式不稳定，误差指数放大，数十步内发散。网格需分辨脉冲宽度 w（建议 w/dx≥4），否则产生数值频散。","Linear, small-amplitude, undamped, homogeneous medium; numerical endpoints are held at zero displacement, so the domain is extended and observation time must end before pulses reach the boundary. For C>1 the explicit scheme is unstable and errors grow exponentially within tens of steps. The grid must resolve the pulse width w (prefer w/dx≥4), else numerical dispersion appears."),
  steps:[
    L("设 dx=10 m、dt=0.005 s、c=2000 m/s、w=60 m。C=1 时，每一步恰好传播一个网格。对照两条波形，检查数值解是否与解析解重合。对数图中小于 10⁻¹⁴ 的误差按 10⁻¹⁴ 显示。","Set dx=10 m, dt=0.005 s, c=2000 m/s and w=60 m. At C=1 each step advances by one cell. Compare the numerical and exact pulses. The log plot floors errors below 10⁻¹⁴ at 10⁻¹⁴."),
    L("把 dt 调至 0.0025 s，C=0.5。比较误差随步数的演化。再把 dt 调至 0.008 s，观察越过稳定界限后的误差增长。","Set dt=0.0025 s so C=0.5. Compare the evolution of the error, then try dt=0.008 s to see how the error grows past the stability limit.")
  ],
  notes:[],
  controls:[
    {id:"dx",label:L("格点距","Grid spacing"),unit:"m",min:5,max:20,step:1,value:10},
    {id:"dt",label:L("时间步","Time step"),unit:"s",min:0.002,max:0.01,step:0.0005,value:0.005},
    {id:"c",label:L("波速","Wave speed"),unit:"m/s",min:1000,max:3000,step:100,value:2000},
    {id:"w",label:L("脉冲宽度","Pulse width"),unit:"m",min:30,max:120,step:10,value:60}
  ],
  presets:[
    {label:L("稳定 C=0.5","Stable C=0.5"),values:{dx:10,dt:0.0025,c:2000,w:60}},
    {label:L("临界 C=1","Critical C=1"),values:{dx:10,dt:0.005,c:2000,w:60}},
    {label:L("不稳定 C=1.6","Unstable C=1.6"),values:{dx:10,dt:0.008,c:2000,w:60}}
  ],
  scene:L("弦上脉冲分裂与传播","Pulse splitting and propagation on a string"),
  plot:L("L² 误差随步数演化","L² error vs step n"),
  animate:true,
  compute({dx,dt,c,w}, t){
    const C = c*dt/dx;
    const cfl2 = C*C;
    const nSteps = 50;
    const domain = Math.max(600, 9*w + 2*c*dt*nSteps + 4*dx);
    const NxRaw = Math.round(domain/dx) + 1;
    const Nx = Math.max(81, NxRaw + (NxRaw % 2 === 0 ? 1 : 0));
    const x0 = Math.floor(Nx/2)*dx;
    const pulse = z => Math.exp(-2*z*z);
    const u0 = [];
    for(let i=0;i<Nx;i++){ u0.push(pulse((i*dx - x0)/w)); }
    const exact = (x,tc)=>0.5*pulse((x-(x0-c*tc))/w)+0.5*pulse((x-(x0+c*tc))/w);
    const l2err = (arr,tc)=>{
      let s=0;
      for(let i=0;i<Nx;i++){ const d=arr[i]-exact(i*dx,tc); s+=d*d; }
      return Math.sqrt(s/Nx);
    };
    const errs=[], steps=[];
    let diverged=false, lastErr, lastStepVal=0;
    errs.push(l2err(u0,0)); steps.push(0);
    lastErr = errs[0];
    let um = u0.slice(), u = u0.slice();
    for(let i=1;i<Nx-1;i++){ u[i] = u0[i] + 0.5*cfl2*(u0[i+1]-2*u0[i]+u0[i-1]); }
    u[0]=0; u[Nx-1]=0;
    let tcur=dt;
    let e=l2err(u,tcur);
    if(!isFinite(e) || e>1e6){ diverged=true; e=1e6; }
    errs.push(e); steps.push(1); lastErr=e; lastStepVal=1;
    const up = new Array(Nx);
    for(let n=2;n<=nSteps;n++){
      if(diverged) break;
      for(let i=1;i<Nx-1;i++){ up[i]=2*u[i]-um[i]+cfl2*(u[i+1]-2*u[i]+u[i-1]); }
      up[0]=0; up[Nx-1]=0;
      um=u.slice(); u=up.slice();
      tcur=n*dt;
      e=l2err(u,tcur);
      if(!isFinite(e) || e>1e6){ diverged=true; e=1e6; }
      errs.push(e); steps.push(n); lastErr=e; lastStepVal=n;
    }
    const frameSteps=[0,5,10,15,20,25,30,35,40,45,50].filter(fs=>fs<=lastStepVal);
    const snap={0:u0.slice()};
    let um2=u0.slice(), uu=u0.slice();
    for(let i=1;i<Nx-1;i++){ uu[i]=u0[i]+0.5*cfl2*(u0[i+1]-2*u0[i]+u0[i-1]); }
    uu[0]=0; uu[Nx-1]=0;
    if(frameSteps.includes(1)) snap[1]=uu.slice();
    const up2 = new Array(Nx);
    const maxSnapStep = frameSteps[frameSteps.length-1];
    for(let n=2;n<=maxSnapStep;n++){
      for(let i=1;i<Nx-1;i++){ up2[i]=2*uu[i]-um2[i]+cfl2*(uu[i+1]-2*uu[i]+uu[i-1]); }
      up2[0]=0; up2[Nx-1]=0;
      um2=uu.slice(); uu=up2.slice();
      if(frameSteps.includes(n)) snap[n]=uu.slice();
    }
    const Cstr=String(+C.toFixed(5));
    const stable=C<=1;
    const status=stable?L("稳定","stable"):L("不稳定","unstable");
    const finalErrStr = diverged ? L("发散","diverged") : lastErr.toExponential(2);
    const metrics=[
      [L("库朗数 C","Courant C"),Cstr,""],
      [L("最终 L² 误差","Final L² error"),finalErrStr,""],
      [L("状态","Status"),status,""]
    ];
    const insight = stable
      ? L(`C=${Cstr}≤1，第 ${lastStepVal} 步的 L² 误差为 ${lastErr.toExponential(2)}，两列半幅脉冲稳定反向传播。`,`With C=${Cstr}≤1, the L² error at step ${lastStepVal} is ${lastErr.toExponential(2)} and the two half-amplitude pulses travel apart stably.`)
      : (diverged
          ? L(`C=${Cstr}>1，误差在第 ${lastStepVal} 步超过阈值并呈发散趋势；只有 C≤1 才能稳定推进。`,`C=${Cstr}>1; the error exceeded the threshold by step ${lastStepVal} and diverges. Only C≤1 propagates stably.`)
          : L(`C=${Cstr}>1，虽尚未在观测步数内发散，但已处于不稳定区间，误差将随步数指数增长。`,`C=${Cstr}>1 remains in the unstable regime even if not yet blown up; the error will grow exponentially with more steps.`));
    const chartSeries = [{name:L("误差","Error"),points:steps.map((s,i)=>[s,Math.max(errs[i],1e-14)]),color:"#2563eb",dots:true}];
    const chart={
      x:L("步数 n","Step n"),
      y:L("L² 误差","L² error"),
      logY:true,
      ylim:[1e-15,Math.max(1e-10,2*Math.max(...errs))],
      series:chartSeries
    };
    function paint(g){
      const W=600,H=320;
      const padL=44,padT=30,padW=W-padL-20,padH=190;
      g.rect(padL,padT,padW,padH,"#f0f5f9","#c9d8e8",1);
      const baseY=padT+padH*0.5;
      g.line(padL,baseY,padL+padW,baseY,"#192f4b",2);
      const phase=Math.min(0.999,Math.max(0,t));
      const idx=Math.min(frameSteps.length-1,Math.floor(phase*frameSteps.length));
      const nShow=frameSteps[idx];
      const arr=snap[nShow]||u0;
      const tShow=nShow*dt;
      const ampScale = padH*0.19;  // Fixed scale. Clip unstable samples at ±2.5.
      const stride=Math.max(1,Math.floor(Nx/180));
      const pts=[], ptsEx=[];
      for(let i=0;i<Nx;i+=stride){
        const x=padL+(i/(Nx-1))*padW;
        let v=arr[i]; if(!isFinite(v)) v=0;
        v=Math.max(-2.5,Math.min(2.5,v));
        pts.push([x, baseY-v*ampScale]);
        ptsEx.push([x, baseY-exact(i*dx,tShow)*ampScale]);
      }
      if(ptsEx.length>1) g.path(ptsEx,"#db602a",2);
      if(pts.length>1) g.path(pts,"#2563eb",2.5);
      g.text(padL+6,padT+14,L("数值解","numeric"),"#2563eb",16,"left");
      g.text(padL+6,padT+36,L("精确解","exact"),"#db602a",16,"left");
      g.text(padL+padW-6,padT+14,L(`n=${nShow}`,`n=${nShow}`),"#192f4b",16,"right");
      const barX=padL+padW-118, barY=padT+padH+8;
      g.rect(barX,barY,110,16,"#edf4ff","#2563eb",2);
      g.rect(barX,barY,Math.min(110,(Math.min(C,2)/2)*110),16,stable?"#008678":"#db602a");
      g.text(barX-6,barY+8,L(`C=${Cstr}`,`C=${Cstr}`),stable?"#008678":"#db602a",16,"right");
      const ay=barY+34;
      g.arrow(padL+padW*0.16,ay,padL+padW*0.30,ay,"#db602a",2);
      g.text(padL+padW*0.06,ay,L("右行 f","right f"),"#db602a",16,"left");
      g.arrow(padL+padW*0.84,ay,padL+padW*0.70,ay,"#2563eb",2);
      g.text(padL+padW*0.92,ay,L("左行 g","left g"),"#2563eb",16,"right");
    }
    return {metrics, insight, chart, paint};
  },
  quiz:{
    q:L("一维显式波动方程格式中，为什么 C=c·dt/dx 必须不大于 1 才稳定？","In the explicit 1-D wave scheme, why must C=c·dt/dx be at most 1 for stability?"),
    options:[
      L("因为 dt 必须大于 dx/c","Because dt must exceed dx/c"),
      L("因为数值信息每步最多传播一个格点，C>1 时误差被指数放大","Because numerical information propagates at most one grid cell per step; for C>1 errors grow exponentially"),
      L("因为波速 c 与稳定性无关","Because wave speed c is irrelevant to stability")
    ],
    correct:1,
    why:L("von Neumann 稳定性分析给出放大因子 |G|≤1 当且仅当 C≤1；直观上 C=c·dt/dx>1 意味着每步扰动跨越超过一个格点，格式无法正确传递信息，误差以 |G|>1 指数增长，通常在数十步内发散。","von Neumann analysis gives |G|≤1 only when C≤1. Intuitively C>1 means a perturbation crosses more than one cell per step, so the scheme cannot convey information correctly and errors grow as |G|>1, diverging within tens of steps.")
  }
}));

;
register("3.2", L => ({
  question:L("一维弹性杆动量方程如何用差分验证？","How can finite differences test the 1-D momentum equation?"),
  intro:L("把均匀弹性杆想成一列用弹簧相连的小质量块，相邻块传力。用牛顿第二定律写出每块运动方程，再以中心差分与解析解比较，检查残差如何随网格加密减小。","Think of a uniform elastic rod as a row of small masses linked by springs that pass force to neighbours. Write Newton's second law for each block and compare central differences with the exact solution to check how the residual shrinks under refinement."),
  formula:L("ρ ∂²u/∂t² = ∂σ/∂x，σ = E ∂u/∂x，c = √(E/ρ)","ρ ∂²u/∂t² = ∂σ/∂x, σ = E ∂u/∂x, c = √(E/ρ)"),
  derivation:L("设杆沿 x 方向，位移 u(x,t) 指向 +x，密度 ρ 单位 kg/m³，弹性模量 E 单位 Pa，应力 σ 单位 Pa，体力 f 单位 N/m³（MPa/km=1000 N/m³）。取长 Δx 的单元，两端受力差 σ(x+Δx)−σ(x)=ρ Δx ∂²u/∂t²，除以 Δx 得 ρü=∂σ/∂x+f；代入 σ=E u_x 得 ρü=E u_xx。离散时间用二阶中心差分（零初速首步 u₁=u₀+½C²Δ²u₀），空间也用中心差分，残差按 Δx² 减小。","Let the rod lie along x with displacement u(x,t) in +x, density ρ in kg/m³, modulus E in Pa, stress σ in Pa and body force f in N/m³. For a segment of length Δx the force difference σ(x+Δx)−σ(x) equals ρΔx ∂²u/∂t², so dividing gives ρü=∂σ/∂x+f; with σ=E u_x this becomes ρü=E u_xx. Use second-order central differences in time (first step u₁=u₀+½C²Δ²u₀ for zero initial velocity) and space; the residual falls as Δx²."),
  limits:L("一维小变形线弹性，忽略横向变形、阻尼与体力；ρ、E 均匀。显式格式稳定判据 CFL：c·dt/Δx ≤ 1，超过则发散。应力在空间上均匀（梯度为零）时加速度为零，即使 σ 很大。","1-D small-strain linear elasticity, neglecting lateral deformation, damping and body force; ρ and E uniform. Explicit scheme stability requires CFL: c·dt/Δx ≤ 1; exceeding it diverges. Spatially uniform stress (zero gradient) gives zero acceleration even when σ is large."),
  steps:[
    L("取 ρ=2700 kg/m³、E=70 GPa、Δx=50 m、dt=8 ms，记下 CFL、波速与 RMS 残差；改用细网格预设（ρ=2000 kg/m³、E=40 GPa、Δx=20 m、dt=2 ms），确认残差显著下降，并核对 c=√(E/ρ) 随材料改变而改变、网格加密不改变 c。","With ρ=2700 kg/m³, E=70 GPa, Δx=50 m, dt=8 ms, record CFL, wave speed and RMS residual; then switch to the fine-grid preset (ρ=2000 kg/m³, E=40 GPa, Δx=20 m, dt=2 ms), confirm the residual drops clearly, and check that c=√(E/ρ) changes with the material while grid refinement alone does not change c."),
    L("固定 Δx=50 m，把 dt 从 8 ms 逐步增大到 40 ms，找出 CFL 超过 1 的那个 dt（理论限 Δx/c），观察不稳定提示，图中只保留最初的步数。","Fix Δx=50 m and raise dt from 8 ms to 40 ms; find the dt where CFL exceeds 1 (limit Δx/c) and check the instability warning for the first steps.")
  ],
  notes:[],
  controls:[
    {id:"rho",label:L("密度","Density"),unit:"kg/m³",min:1500,max:4000,step:100,value:2700},
    {id:"E",label:L("弹性模量","Elastic modulus"),unit:"GPa",min:20,max:120,step:5,value:70},
    {id:"dx",label:L("网格间距","Grid spacing"),unit:"m",min:10,max:60,step:5,value:50},
    {id:"dt",label:L("时间步长","Time step"),unit:"ms",min:1,max:40,step:0.5,value:8}
  ],
  presets:[
    {label:L("细网格 短步长","Fine grid, short step"),values:{rho:2000,E:40,dx:20,dt:2}},
    {label:L("粗网格 长步长","Coarse grid, long step"),values:{rho:3500,E:110,dx:50,dt:8}}
  ],
  scene:L("杆上各节点的位移","Displacement at nodes of a 1-D rod"),
  plot:L("网格收敛试验 · CFL=0.8，终时 480 m/c","Convergence · CFL=0.8, end time 480 m/c"),
  animate:false,
  compute({rho,E,dx,dt}){
    const Epa = E*1e9;
    const c = Math.sqrt(Epa/rho);
    const dtS = dt*1e-3;
    const lambda = 200;
    const Lphys = 200;
    const N = Math.max(4, Math.round(Lphys/dx));
    const Llen = N*dx;
    const k = 2*Math.PI/lambda;
    const A = 0.01;
    const omega = k*c;
    const cfl = c*dtS/dx;
    const C2 = (c*dtS/dx)*(c*dtS/dx);
    const tTarget = 0.02;
    const maxSteps = Math.min(4000, Math.ceil(tTarget/dtS));
    let u = new Array(N+1).fill(0);
    let uPrev = new Array(N+1).fill(0);
    for(let i=0;i<=N;i++){
      const x = i*dx;
      uPrev[i] = A*Math.sin(k*x);
    }
    if(maxSteps >= 1){
      u[0] = A*Math.sin(0)*Math.cos(omega*dtS);
      u[N] = A*Math.sin(k*Llen)*Math.cos(omega*dtS);
      for(let i=1;i<N;i++){
        const lap = (uPrev[i+1]-2*uPrev[i]+uPrev[i-1])/(dx*dx);
        u[i] = uPrev[i] + 0.5*C2*dx*dx*lap;
      }
    }
    let unstable = cfl > 1;
    let maxV = 0;
    let doneSteps = 0;
    if(maxSteps >= 1) doneSteps = 1;
    for(let s=2;s<=maxSteps;s++){
      const uNew = new Array(N+1).fill(0);
      for(let i=1;i<N;i++){
        const lap = (u[i+1]-2*u[i]+u[i-1])/(dx*dx);
        uNew[i] = 2*u[i] - uPrev[i] + C2*dx*dx*lap;
      }
      uNew[0] = A*Math.sin(0)*Math.cos(omega*s*dtS);
      uNew[N] = A*Math.sin(k*Llen)*Math.cos(omega*s*dtS);
      for(let i=1;i<N;i++){
        const vv = (uNew[i]-uPrev[i])/(2*dtS);
        const av = Math.abs(vv);
        if(av > maxV) maxV = av;
        if(!isFinite(vv) || av > 1e6 || cfl > 1){
          unstable = true;
          break;
        }
      }
      uPrev = u;
      u = uNew;
      doneSteps = s;
      if(unstable) break;
    }
    const timeNow = doneSteps*dtS;
    let res2 = 0;
    let cnt = 0;
    for(let i=1;i<N;i++){
      const x = i*dx;
      const uExact = A*Math.sin(k*x)*Math.cos(omega*timeNow);
      const diff = u[i]-uExact;
      res2 += diff*diff;
      cnt++;
    }
    const residual = unstable ? NaN : Math.sqrt(res2/Math.max(cnt,1));
    const resStr = isFinite(residual) ? residual.toExponential(2) : L("不适用","N/A");
    const metrics = [
      [L("波速","Wave speed"), c.toFixed(0), "m/s"],
      [L("CFL 数","CFL number"), cfl.toFixed(2), ""],
      [L("RMS 残差","RMS residual"), resStr, "m"]
    ];
    const insight = unstable
      ? L("dt 超过稳定限 Δx/c="+(dx/c*1000).toFixed(1)+" ms，超出稳定范围，停止推进，不报告残差。","dt exceeds the stability limit Δx/c="+(dx/c*1000).toFixed(1)+" ms; the update is stopped and no residual is reported.")
      : L("CFL="+cfl.toFixed(2)+" 稳定；中心差分 RMS 残差随网格加密按 Δx² 减小。","CFL="+cfl.toFixed(2)+" stable; central-difference RMS residual decreases as Δx² under refinement.");

    const dxList = [10, 15, 20, 30, 40, 50, 60];
    const seriesRes = [];
    for(let m=0; m<dxList.length; m++){
      const d = dxList[m];
      const dtStable = 0.8*d/c;
      const stepsForD = 600 / d; // Common time 480/c at CFL 0.8;
      const Nc = Math.max(4, Math.round(lambda*Math.max(1,Math.round(6)) /d));
      let uPrevC = new Array(Nc+1).fill(0);
      let uC = new Array(Nc+1).fill(0);
      for(let i=0;i<=Nc;i++){
        const x = i*d;
        uPrevC[i] = A*Math.sin(k*x);
      }
      const C2c = (c*dtStable/d)*(c*dtStable/d);
      if(stepsForD >= 1){
        uC[0] = A*Math.sin(0)*Math.cos(omega*dtStable);
        uC[Nc] = A*Math.sin(k*Nc*d)*Math.cos(omega*dtStable);
        for(let i=1;i<Nc;i++){
          const lap = (uPrevC[i+1]-2*uPrevC[i]+uPrevC[i-1])/(d*d);
          uC[i] = uPrevC[i] + 0.5*C2c*d*d*lap;
        }
      }
      let bad = false;
      for(let s=2;s<=stepsForD;s++){
        const uNewC = new Array(Nc+1).fill(0);
        for(let i=1;i<Nc;i++){
          const lap = (uC[i+1]-2*uC[i]+uC[i-1])/(d*d);
          uNewC[i] = 2*uC[i] - uPrevC[i] + C2c*d*d*lap;
          if(!isFinite(uNewC[i]) || Math.abs(uNewC[i])>1e3){
            bad = true;
            break;
          }
        }
        if(bad) break;
        uNewC[0] = A*Math.sin(0)*Math.cos(omega*s*dtStable);
        uNewC[Nc] = A*Math.sin(k*Nc*d)*Math.cos(omega*s*dtStable);
        uPrevC = uC;
        uC = uNewC;
      }
      if(bad) continue;
      const tAt = stepsForD*dtStable;
      let r = 0;
      let num = 0;
      for(let i=1;i<Nc;i++){
        const x = i*d;
        const uExact = A*Math.sin(k*x)*Math.cos(omega*tAt);
        const diff = uC[i]-uExact;
        r += diff*diff;
        num++;
      }
      if(num>0){
        seriesRes.push([d, Math.sqrt(r/num)]);
      }
    }
    let baseR = 1e-6;
    if(seriesRes.length>0){
      const first = seriesRes[0];
      if(first[0] > 0 && first[1] > 0){
        baseR = first[1]/(first[0]*first[0]);
      }
    }
    const refPoints = dxList.map(d => [d, baseR*d*d]);
    const minY = Math.max(1e-14, Math.min(...seriesRes.concat(refPoints).map(p=>p[1])) / 2);
    const ymax = Math.max(minY*100, ...seriesRes.concat(refPoints).map(p=>1.25*p[1]));
    const chart = {
      x:L("网格间距 Δx (m)","Grid spacing Δx (m)"),
      y:L("RMS 残差 (m)","RMS residual (m)"),
      series:[
        { name:L("离散残差","Discrete residual"), points: seriesRes, dots:true },
        { name:L("Δx² 参考","Δx² reference"), points: refPoints, dash:true }
      ],
      logX:true,
      logY:true,
      xlim:[10,60],
      ylim:[minY, ymax]
    };
    return {
      metrics,
      insight,
      chart,
      paint(g){
        const x0=50, y0=158, w=506, amp=103;
        g.rect(x0-12, y0-amp-14, w+24, 2*amp+46, "#edf4ff","none",1);
        g.line(x0,y0,x0+w,y0,"#192f4b",2);
        g.line(x0,y0-amp,x0,y0+amp,"#192f4b",2);
        const scaleX = w/Llen;
        const scaleU = amp / Math.max(A, ...u.map(Math.abs));
        for(let i=0;i<N;i++){
          const xa = x0 + i*dx*scaleX;
          const xb = x0 + (i+1)*dx*scaleX;
          const ua = isFinite(u[i]) ? u[i] : 0;
          const ubVal = isFinite(u[i+1]) ? u[i+1] : 0;
          g.line(xa, y0-ua*scaleU, xb, y0-ubVal*scaleU, unstable?"#db602a":"#008678", 2);
        }
        for(let i=0;i<=N;i++){
          const x = x0 + i*dx*scaleX;
          const uu = isFinite(u[i]) ? u[i] : 0;
          const y = y0 - uu*scaleU;
          g.circle(x, y, 4, unstable ? "#db602a" : "#2563eb", "#ffffff", 1);
        }
        g.text(x0+w-6, y0+amp+24, L("x (m)","x (m)"), "#243754", 14, "right");
        g.text(x0+w/2, y0-amp-6, L("u (m)","u (m)"), "#243754", 16);
        const label = unstable ? L("不稳定","Unstable") : L("稳定","Stable");
        g.text(x0+w-6, y0-amp+8, label, unstable?"#db602a":"#008678", 16, "right");
        g.text(x0+6, y0-amp+8, "t="+timeNow.toFixed(3)+" s", "#243754", 16, "left");
      }
    };
  },
  quiz:{
    q:L("均质杆中某点应力 σ 在空间上均匀，ρ=2700 kg/m³，σ=1 MPa，该点加速度为多少？","At a point in a uniform rod the stress σ is spatially uniform, ρ=2700 kg/m³, σ=1 MPa; what is the acceleration?"),
    options:[
      L("约 370 m/s²","about 370 m/s²"),
      L("0 m/s²","0 m/s²"),
      L("约 1×10⁶ m/s²","about 1×10⁶ m/s²")
    ],
    correct:1,
    why:L("动量方程 ρü=∂σ/∂x，空间均匀应力梯度为零，故加速度为零；σ 本身不产生加速度。","From ρü=∂σ/∂x, a spatially uniform stress has zero gradient, so acceleration is zero; σ itself produces no acceleration.")
  }
}));

;
register("3.3", L => ({
  question:L("位移场怎样分解为 P 波与 S 波势？","How can we separate P and S waves in a displacement field?"),
  intro:L("敲击桌面时，压缩疏密波沿一个方向传，横向剪切沿另一方向晃动。用平面势函数合成位移，拖动振幅、波长和传播角，看散度只认 P、旋度只认 S。","Tap a table: compression runs one way, transverse shear another. Plane potentials combine into displacement; drag amplitude, wavelength and angle to see divergence select P and curl select S."),
  formula:L("u = ∇φ + ∇×ψ， φ_tt = α²∇²φ， ψ_tt = β²∇²ψ","u = ∇φ + ∇×ψ,  φ_tt = α²∇²φ,  ψ_tt = β²∇²ψ"),
  derivation:L("均匀各向同性弹性体中，位移 u 可分解为标量势 φ 的梯度加矢量势 ψ 的旋度。代入运动方程用 λ、μ、ρ 定义 α=√((λ+2μ)/ρ)、β=√(μ/ρ)，两势各自满足波动方程。记 k=2π/λ_w，ω_P=αk、ω_S=βk，取平面波 φ=A·sin(k·x−ω_P t)、ψ_z=B·sin(k·x−ω_S t)。对 x,y 求偏导得 u_x=∂φ/∂x+∂ψ_z/∂y、u_y=∂φ/∂y−∂ψ_z/∂x；二维 ∇×ψ=(∂ψ_z/∂y,−∂ψ_z/∂x) 在 xy 平面内且垂直传播方向，是 SV 型。实验验证 P 位移无旋、S 位移无散，且相速度各异。","In homogeneous isotropic elastic media, displacement u splits into gradient of scalar potential φ plus curl of vector potential ψ. Substitution into the equation of motion with α=√((λ+2μ)/ρ), β=√(μ/ρ) yields two independent wave equations. With k=2π/λ_w, ω_P=αk, ω_S=βk, use plane waves φ=A·sin(k·x−ω_P t), ψ_z=B·sin(k·x−ω_S t). Differentiation gives u_x=∂φ/∂x+∂ψ_z/∂y, u_y=∂φ/∂y−∂ψ_z/∂x; in 2-D ∇×ψ=(∂ψ_z/∂y,−∂ψ_z/∂x) lies in-plane and transverse to propagation—SV type. The experiment confirms P displacement curl-free and S displacement divergence-free."),
  limits:L("均匀各向同性的小变形近似。二维仅取 ψ_z。势振幅单位为 m²，位移峰值按 k 缩放，单位为 m。散度和旋度峰值按 k² 缩放，均为无量纲。演示时窗长为一个 P 波周期，S 波仅前进 17/30 个波长。右图各曲线独立归一化，左图箭头按当前最大位移缩放。","Small strains in a homogeneous, isotropic medium with only ψ_z in 2-D. The time window spans one P period, during which S advances 17/30 of a wavelength. Potential amplitudes are in m². Displacements in m scale with k, while dimensionless divergence and curl scale with k². Curves are normalized separately and arrows scaled to the current displacement amplitudes."),
  steps:[
    L("设 A=2、B=0、波长 3 km、θ=0°：散度在一个波长内达到最大幅值，旋度保持零线，确认 P 位移无旋。","Set A=2, B=0, wavelength 3 km, θ=0°: divergence reaches full amplitude over one wavelength while curl stays zero, confirming P displacement is curl-free."),
    L("固定 A=0、B=1，把 θ 从 0° 拖到 90°：橙色 S 箭头始终垂直于传播方向；P 位移旋度、S 位移散度始终为零。沿传播方向剖面形状不变，说明正交性仅由传播方向决定。","Set A=0, B=1 and drag θ from 0° to 90°: S displacement arrows stay perpendicular to propagation; curl of P and divergence of S stay zero. Profiles along propagation keep shape—orthogonality depends only on propagation direction."),
    L("读上方数值：P 相速度 3.00 km/s、S 相速度 1.70 km/s，比值恒 1.76，与 A、B、波长、θ 无关。A=B=0 时两曲线同时退化为零线。","Read metrics: P phase speed 3.00 km/s, S phase speed 1.70 km/s, ratio 1.76, independent of A, B, wavelength and θ. With A=B=0 both curves collapse to zero.")
  ],
  notes:[
    L("势函数是位移的生成源，不是位移本身。标量势 φ 的梯度给出无旋 P 位移 u_P，沿传播方向振动；矢量势 ψ 的旋度给出无散 S 位移 u_S，横向振动。均匀介质中二者独立，以 α、β 各自传播，所以地震记录先 P 后 S。","Potentials generate displacement—they are not displacement itself. Gradient of φ gives curl-free P displacement u_P vibrating along propagation; curl of ψ gives divergence-free S displacement u_S vibrating transversely. In uniform media they stay uncoupled, travel at α and β, hence P arrives before S.")
  ],
  controls:[
    {id:"A",label:L("P 势振幅","P potential"),unit:"m²",min:0,max:2,step:0.1,value:1},
    {id:"B",label:L("S 势振幅","S potential"),unit:"m²",min:0,max:2,step:0.1,value:1},
    {id:"wl",label:L("波长","Wavelength"),unit:"km",min:1,max:10,step:0.5,value:3},
    {id:"th",label:L("传播角","Angle θ"),unit:"°",min:0,max:90,step:5,value:30}
  ],
  presets:[
    {label:L("纯 P 波","Pure P"),values:{A:1.5,B:0,wl:4,th:0}},
    {label:L("纯 S 波","Pure S"),values:{A:0,B:1.5,wl:5,th:90}}
  ],
  scene:L("P/S 势与位移矢量场","P/S potentials and displacement vectors"),
  plot:L("一个波长内的位移与散度、旋度（归一化）","Normalized displacement, divergence and curl over one wavelength"),
  animate:true,
  compute({A,B,wl,th}, t) {
    const alpha = 3000;
    const beta = 1700;
    const k = 2 * Math.PI / (wl * 1000);
    const theta = th * Math.PI / 180;
    const nx = Math.cos(theta), ny = Math.sin(theta);
    const phaseP = 2 * Math.PI * t;
    const phaseS = (beta / alpha) * phaseP;
    const xmaxKm = wl;

    const Pscale = Math.max(A * k, 1e-9);
    const Sscale = Math.max(B * k, 1e-9);
    const divPeak = A * k * k;
    const curlPeak = B * k * k;
    const ep = divPeak > 1e-12 ? divPeak : 1;
    const es = curlPeak > 1e-12 ? curlPeak : 1;

    const speedP = alpha / 1000, speedS = beta / 1000;
    const ratio = (alpha / beta).toFixed(2);

    const metrics = [
      [L("P 相速度","P phase speed"), speedP.toFixed(2), "km/s"],
      [L("S 相速度","S phase speed"), speedS.toFixed(2), "km/s"],
      [L("P 散度峰","Peak div u_P"), divPeak.toExponential(2), ""],
      [L("S 旋度峰","Peak curl u_S"), curlPeak.toExponential(2), ""]
    ];

    const N = 120;
    const upL = [], usT = [], divS = [], curlS = [];
    for (let i = 0; i <= N; i++) {
      const xm = (i / N) * xmaxKm * 1000;
      const phP = k * xm - phaseP;
      const phS = k * xm - phaseS;
      const cP = Math.cos(phP), sP = Math.sin(phP);
      const cS = Math.cos(phS), sS = Math.sin(phS);
      upL.push([xm / 1000, A * k * cP / Pscale]);
      usT.push([xm / 1000, B * k * cS / Sscale]);
      divS.push([xm / 1000, -A * k * k * sP / ep]);
      curlS.push([xm / 1000, B * k * k * sS / es]);
    }

    const insight = L(
      "波长 "+wl+" km，θ="+th+"°。P 位移沿传播方向，旋度为零。S 位移垂直传播方向，散度为零。两者的相速度比为 "+ratio+"。",
      "At λ="+wl+" km and θ="+th+"°, P is longitudinal and curl-free. S is transverse and divergence-free. Their speed ratio is "+ratio+"."
    );

    return {
      metrics,
      insight,
      chart: {
        x: L("距离 (km)", "Distance (km)"),
        y: L("归一化场量", "Normalized field"),
        series: [
          { name: L("u_P 纵向","u_P longitudinal"), points: upL.map(p => [p[0], p[1]]), color: "#2563eb" },
          { name: L("u_S 切向","u_S tangential"), points: usT.map(p => [p[0], p[1]]), color: "#db602a" },
          { name: L("div u_P","div u_P"), points: divS.map(p => [p[0], p[1]]), color: "#008678", dash: true },
          { name: L("curl u_S","curl u_S"), points: curlS.map(p => [p[0], p[1]]), color: "#854bc7", dash: true }
        ],
        xlim: [0, xmaxKm],
        ylim: [-1.15, 1.15],
        markers: [{ x: wl / 4, y: (A>0?upL:usT)[N/4][1], label: "λ/4" }]
      },
      paint(g) {
        // ψ_z generates (∂yψ_z, −∂xψ_z). Draw each component, with y increasing up.
        const cx=300, cy=150, span=484, scale=36/Math.max(A,B,1);
        g.rect(24,40,552,221,"#f4f8fd","#dce6f1",1);
        g.text(30,21,L("位移分量","Displacement components"),"#192f4b",17,"left");
        g.text(568,21,"λ = "+wl+" km · θ = "+th+"°","#51657c",16,"right");
        for(let j=-2;j<=2;j++){
          for(let i=-4;i<=4;i++){
            const X=i*span/8, Y=j*40, x=cx+X, y=cy-Y;
            const p=2*Math.PI*(nx*X+ny*Y)/span;
            const up=scale*A*Math.cos(p-phaseP);
            const us=scale*B*Math.cos(p-phaseS);
            g.circle(x,y,2.4,"#bccde0");
            if(Math.abs(up)>2.5)g.arrow(x,y,x+nx*up,y-ny*up,"#2563eb",2);
            if(Math.abs(us)>2.5)g.arrow(x,y,x+ny*us,y+nx*us,"#db602a",2);
          }
        }
        g.line(38,292,65,292,"#2563eb",3);
        g.text(75,292,"P ∥ k","#2563eb",17,"left");
        g.line(172,292,199,292,"#db602a",3);
        g.text(209,292,"S ⊥ k","#db602a",17,"left");
        g.text(485,292,L("传播方向","Propagation"),"#192f4b",16,"right");
        g.arrow(535-19*nx,289+19*ny,535+19*nx,289-19*ny,"#192f4b",2.5);
      }
    };
  },
  quiz: {
    q: L("把标量势改为 φ=A·cos(k·x−ω_P t)，均匀介质中 P 位移的旋度与 S 位移的散度各为多少？","If scalar potential becomes φ=A·cos(k·x−ω_P t), in a homogeneous medium what are curl of P displacement and divergence of S displacement?"),
    options: [
      L("都为 0（恒等式）","Both 0 (identities)"),
      L("P 旋度为 k²A、S 散度为 0","curl(P)=k²A, div(S)=0"),
      L("P 旋度非零，因余弦求导","curl(P) nonzero due to cosine derivative")
    ],
    correct: 0,
    why: L("梯度场无旋、旋度场无散是恒等式：∇×(∇φ)≡0、∇·(∇×ψ)≡0，与正弦或余弦无关。理想极限下两者均为 0；有限差分残差只是离散误差。","Gradient fields are curl-free and solenoidal fields divergence-free identically: ∇×(∇φ)≡0, ∇·(∇×ψ)≡0, regardless of sine or cosine. Both are 0 in the ideal limit; finite-difference residuals are discretization error.")
  }
}));

;
register("3.4", L => ({
  question:L("简谐平面波怎样由波数与角频率决定？", "How do wavenumber and angular frequency describe a plane wave?"),
  intro:L("把波前拉直，像远处平行波纹：等相位面彼此平行、整体沿法向传播。用 f、c 和方向角算波数向量，再看波峰与质点随相位如何移动。", "Stretch the wavefronts straight, like distant parallel ripples: equal-phase surfaces are parallel and move along the normal. From f, c and a direction angle, compute the wavevector, then watch crests and particle motion advance with phase."),
  formula:L("u = A cos(ω t − k·x − δ)，k = (ω/c) n̂，ω = 2πf", "u = A cos(ω t − k·x − δ), k = (ω/c) n̂, ω = 2πf"),
  derivation:L("简谐平面波的标量位移相位为 φ = ω t − k·x − δ。等相位面由 ω t − k·x − δ = 常数确定，对该式求导得 k·dx/dt = ω，故 n̂·dx/dt = ω/k = c。ω = 2πf 为角频率（rad/s），k = (2π/λ) n̂ 为波数向量（rad/m），n̂ 为传播方向单位向量，δ 为初相（rad）。沿 n̂ 走一个波长，k·x 增 2π，波形复原；沿波前（⊥ n̂）移动相位不变。δ 只把波形沿 n̂ 平移 −δ/k，不改速度与周期。本页取纵波偏振（位移沿 n̂），动画同时显示等相位面与质点位移。", "For a harmonic plane wave the scalar displacement phase is φ = ω t − k·x − δ. Setting ω t − k·x − δ = const and differentiating gives k·dx/dt = ω, hence n̂·dx/dt = ω/k = c. Here ω = 2πf is angular frequency (rad/s), k = (2π/λ) n̂ the wavevector (rad/m), n̂ the unit propagation direction, δ the initial phase (rad). Moving one wavelength along n̂ adds 2π to k·x and restores the waveform; moving along the wavefront (⊥ n̂) leaves phase unchanged. δ shifts the waveform along n̂ by δ/k without changing speed or period. A longitudinal polarization (displacement along n̂) is shown, together with the phase fronts."),
  limits:L("假设介质均匀各向同性、线性小变形、单一频率、无限延拓；忽略衰减、频散、边界反射与多次波叠加。ω 与 k 必须用 rad，不能用 Hz；方向角在水平面内。介质频散或各向异性时 c 随频率/方向改变，相速度可不同于群速度与能量速度。动画中的 t 是 0 到 1 的进度，映射到一个周期 T，页面标注的物理时间据此换算。", "Assumes a homogeneous isotropic linear medium, a single frequency, infinite extent; neglects attenuation, dispersion, boundary reflections and multiples. ω and k must be in rad, not Hz; the angle is horizontal-plane. Under dispersion or anisotropy c varies with frequency/direction and phase speed may differ from group and energy speed. The animation's t is a normalized 0..1 progress value mapped onto one period T; displayed physical time follows that mapping."),
  steps:[
    L("设 f=2 Hz、c=4000 m/s、θ=0°、A=1 m：读出 λ=c/f=2000 m、k=ω/c≈0.00314 rad/m、T=0.5 s；把相位拖到 t=0.25（即 0.125 s）看波峰沿 +x 前进 c·t=500 m。", "Set f=2 Hz, c=4000 m/s, θ=0°, A=1 m: read λ=c/f=2000 m, k=ω/c≈0.00314 rad/m, T=0.5 s; sweep to t=0.25 of the cycle (0.125 s) and check crest position is c·t=500 m along +x."),
    L("对照：把 θ 改为 45° 或 90°，确认等相位面转为垂直于 n̂、波峰沿 n̂ 而非 x 轴前进；改变 δ，核对波峰平移 −δ/k，间距仍为 λ。", "Control: set θ to 45° or 90° and confirm the fronts turn perpendicular to n̂ and crests travel along n̂, not the x-axis; vary δ to shift the fronts by −δ/k while keeping spacing λ.")
  ],
  notes:[
    L("例题 3.4.1 的要点是先分清时间项与空间项：u = A cos(ω t − k·x − δ) 中 ω t 用 (rad/s)×s 得 rad，k·x 用 (rad/m)×m 同样得 rad，二者相减才有意义。若把 f 当作 ω，波长会差 2π 倍。本页先用固定相位读相邻波峰间距得 λ，再用 k=2π/λ 与 ω=kc 反推，与 2πf 对照；同时观察 δ 只平移波形、不改周期，从而把单位与相位约定确认清楚。", "Example 3.4.1 turns on separating the time and space terms: in u = A cos(ω t − k·x − δ), ω t is (rad/s)×s and k·x is (rad/m)×m, both in radians before subtraction. Treating f as ω mis-scales the wavelength by 2π. Read λ from adjacent crests at fixed phase, then invert k=2π/λ and ω=kc to compare with 2πf; meanwhile note δ only shifts the waveform, not its period, confirming units and phase conventions.")
  ],
  controls:[
    {id:"f", label:L("频率", "Frequency"), unit:"Hz", min:0.5, max:5, step:0.1, value:2},
    {id:"c", label:L("波速", "Wave speed"), unit:"m/s", min:1000, max:6000, step:100, value:4000},
    {id:"delta", label:L("初相 δ","Initial phase δ"),unit:"°",min:-180,max:180,step:15,value:0},
    {id:"phi", label:L("传播方向角", "Propagation angle"), unit:"°", min:0, max:90, step:5, value:0},
    {id:"A", label:L("振幅", "Amplitude"), unit:"m", min:0.2, max:2, step:0.1, value:1}
  ],
  presets:[
    {label:L("近地表标准", "Standard surface"), values:{f:2, c:3000, phi:0, delta:0, A:1}},
    {label:L("斜入射", "Oblique incidence"), values:{f:1.5, c:5000, phi:45, delta:45, A:1.5}}
  ],
  scene:L("平面波等相位面与质点位移", "Plane-wave phase fronts and particle displacement"),
  plot:L("波峰位置随物理时间变化", "Crest position vs physical time"),
  animate:true,
  compute({f, c, phi, A, delta=0}, t){
    const TWO_PI = 2 * Math.PI;
    const omega = TWO_PI * f;
    const k = omega / c;
    const lambda = c / f;
    const Tp = 1 / f;
    const angDeg = (typeof phi === "number" && isFinite(phi)) ? phi : 0;
    const ang = angDeg * Math.PI / 180;
    const nx = Math.cos(ang), ny = -Math.sin(ang);
    const tt = (typeof t === "number" && isFinite(t)) ? Math.min(1, Math.max(0,t)) : 0.25;
    const timeS = tt * Tp;
    const offset = delta*Math.PI/(180*k);
    const distCrest = c * timeS - offset;
    const uAt = (sAlongN) => A * Math.cos(omega * timeS - k * (sAlongN+offset));
    const uAt0 = uAt(0); // 新增：x=0 点瞬时位移

    // 曲线：x 为物理时间 s（覆盖 0..2T），y 为沿 n̂ 的波峰位置
    const tMin = 0;
    const tMax = 2.0 * Tp;
    const M = 90;
    const pts = [];
    for(let i = 0; i <= M; i++){
      const tv = tMax * i / M;
      pts.push([tv, c * tv - offset]);
    }
    const serieName = L("波峰 s=c·t−δ/k", "Crest s=c·t−δ/k");
    const series = [{name: serieName, points: pts, color:"#2563eb"}];
    const markers = [];
    if(timeS >= 0){
      const timeClamped = Math.min(Math.max(timeS, tMin), tMax);
      markers.push({x: timeClamped, y: distCrest, label: L("当前", "Now"), color:"#db602a"});
    }

    const metrics = [
      [L("波长 λ", "Wavelength λ"), lambda.toFixed(1), "m"],
      [L("波数 k", "Wavenumber k"), k.toFixed(4), "rad/m"],
      [L("周期 T", "Period T"), Tp.toFixed(3), "s"],
      [L("振幅 A", "Amplitude A"), A.toFixed(3), "m"],
      [L("x=0 点位移 uAt(0)", "Displacement at x=0 uAt(0)"), uAt0.toFixed(3), "m"]
    ];
    const insight = L(
      `ω=${omega.toFixed(2)} rad/s，k=${k.toFixed(4)} rad/m，ω/k=${(omega/k).toFixed(1)} m/s（= 设定 c），周期 T=${Tp.toFixed(3)} s。当前相位对应 t=${timeS.toFixed(3)} s，波峰沿 n̂（θ=${angDeg}°）位置为 ${distCrest.toFixed(0)} m；等相位面间距恒为 λ。振幅 A=${A.toFixed(3)} m，x=0 点瞬时位移 uAt(0)=${uAt0.toFixed(3)} m。`,
      `ω=${omega.toFixed(2)} rad/s, k=${k.toFixed(4)} rad/m, ω/k=${(omega/k).toFixed(1)} m/s (= set c), period T=${Tp.toFixed(3)} s. Current phase gives t=${timeS.toFixed(3)} s, crest position is ${distCrest.toFixed(0)} m along n̂ (θ=${angDeg}°); front spacing stays λ. Amplitude A=${A.toFixed(3)} m, displacement at x=0 uAt(0)=${uAt0.toFixed(3)} m.`
    );
    return {
      metrics,
      insight,
      chart:{
        x:L("物理时间 (s)", "Physical time (s)"),
        y:L("沿 n̂ 的位置 (m)", "Position along n̂ (m)"),
        logX:false,
        logY:false,
        series,
        markers
      },
      paint(g){
        const W = 600, H = 320;
        const x0 = 60, x1 = 560, y0 = 52, y1 = 268;
        g.rect(12, 14, 576, 292, "#f0f5f9", "#d6e2f0", 1);
        g.text(W / 2, 32, L("等相位面 ⊥ n̂", "Fronts ⊥ n̂"), "#192f4b", 17, "center");
        const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
        // 自适应比例：确保 2.2 个波长适应显示区
        const scalePixPerMeter = 170 / (lambda * 2.2);
        const wlPx = lambda * scalePixPerMeter;
        // 等相位面位置：波峰沿 n̂ 位置 s_m = mλ + c·timeS − δ/k
        const shift = distCrest;
        const maxM = Math.max(Math.ceil(220 / Math.max(wlPx, 1)) + 2, 10);
        for(let m = -maxM; m <= maxM; m++){
          const sM = m * lambda + shift;
          const offPx = sM * scalePixPerMeter;
          const px = cx + offPx * nx;
          const py = cy + offPx * ny;
          const tx = -ny, ty = nx;
          const len = 190;
          const col = (Math.abs(m) % 2 === 0) ? "#2563eb" : "#854bc7";
          g.line(px + tx * len, py + ty * len, px - tx * len, py - ty * len, col, 2);
        }
        // 传播方向轴
        g.arrow(cx - nx * 205, cy - ny * 205, cx + nx * 215, cy + ny * 215, "#243754", 2);
        g.text(Math.min(Math.max(cx + nx * 230, 24), W - 40), Math.min(Math.max(cy + ny * 230, 56), y1 - 8), "n̂", "#243754", 16, "left");
        // 原点质点位移（纵波沿 n̂）
        const uNow = uAt0; // 使用已计算的 uAt0
        const uPx = uNow * 46;
        g.line(cx, cy, cx + nx * uPx, cy + ny * uPx, "#008678", 3);
        g.circle(cx + nx * uPx, cy + ny * uPx, 4, "#008678", "none", 2);
        g.circle(cx, cy, 3, "#192f4b", "none", 2);
        g.text(cx, cy - 16, L("u(0,t)", "u(0,t)"), "#008678", 16, "center");
        // 当前波峰标记（s = shift 处）
        const cxp = cx + shift * scalePixPerMeter * nx;
        const cyp = cy + shift * scalePixPerMeter * ny;
        if(cxp > 14 && cxp < 586 && cyp > 44 && cyp < 296){
          g.circle(cxp, cyp, 6, "#db602a", "none", 2);
        }
        g.text(W / 2, 288, 
          L(`θ=${angDeg}°  λ=${lambda.toFixed(0)} m  t=${timeS.toFixed(3)} s`, `θ=${angDeg}°  λ=${lambda.toFixed(0)} m  t=${timeS.toFixed(3)} s`),
          "#192f4b", 16, "center");
      }
    };
  },
  quiz:{
    q:L("某简谐平面波频率 f=1.5 Hz、波速 c=3000 m/s，求波长与波数；若初相 δ 增加 π/2，波峰沿传播方向平移多少？", "For a harmonic plane wave with f=1.5 Hz and c=3000 m/s, find wavelength and wavenumber; if δ increases by π/2, by how much do crests shift along n̂?"),
    options:[
      L("λ=2000 m，k≈0.00314 rad/m，平移 -500 m（滞后）", "λ=2000 m, k≈0.00314 rad/m, shift -500 m (lag)"),
      L("λ=2000 m，k≈0.00314 rad/m，平移 +500 m（超前）", "λ=2000 m, k≈0.00314 rad/m, shift +500 m (lead)"),
      L("λ=4500 m，k≈0.00140 rad/m，平移 -1125 m", "λ=4500 m, k≈0.00140 rad/m, shift -1125 m")
    ],
    correct:0,
    why:L("λ=c/f=3000/1.5=2000 m；ω=2πf≈9.425 rad/s，k=ω/c≈0.00314 rad/m。相位 φ = ωt − k·x − δ，等相位条件为 ωt − k·x − δ = 常数。δ 增加 Δδ = π/2 时，为保持相位不变，k·x 必须减少 Δδ，即波峰沿 n̂ 平移 Δs = −Δδ/k = −π/(2k) = −λ/4 = −500 m。负号表示波峰向后（−n̂）移动，即相位滞后。", "λ=c/f=3000/1.5=2000 m; ω=2πf≈9.425 rad/s, k=ω/c≈0.00314 rad/m. Phase φ = ωt − k·x − δ. Setting φ = const, an increase δ → δ+Δδ requires k·x to decrease by Δδ to keep φ constant: Δs = −Δδ/k = −π/(2k) = −λ/4 = −500 m. The negative sign means crests shift backward along −n̂, i.e. phase lag.")
  }
}));

;
register("3.5", L => ({
  question:L("P 波与 S 波的质点如何运动？","How do particles move in P and S waves?"),
  intro:L("拍手时空气沿射线推挤产生纵波，甩绳时质点横向摆动产生横波。地震记录里 P 波初动沿射线、S 波垂直射线。用滑块调节入射角 θ、偏振角 ψ 和频率 f，观察质点轨迹与时间分量曲线，验证偏振关系。","A clap sends a longitudinal push along the ray; a shaken rope sends a transverse swing. In seismograms, the P arrival moves along the ray and the S arrival moves across it. Use the sliders for incidence angle θ, polarization angle ψ and frequency f to inspect the particle orbit and time-component curves, verifying the polarization relationships."),
  formula:L("u_P = A n·cos(ωt),  u_S = B m·cos(ωt),  n·m = 0","u_P = A n·cos(ωt),  u_S = B m·cos(ωt),  n·m = 0"),
  derivation:L("设射线单位矢量 n = (sinθ, cosθ)，θ 从竖直轴量起，向右为正。P 波位移幅值 A=1 沿 n。S 波幅值 B=1 沿 m：m 由入射面内法向 (cosθ, −sinθ) 绕射线外向旋转偏振角 ψ 得到。ψ=0° 为纯 SV（在入射面内），ψ=90° 为纯 SH（垂直入射面）。角频率 ω = 2πf，t 为时间。质点轨迹在 x=0 处绘制：P 轨迹为平行 n 的直线，SV 轨迹为平行 m 的直线，SH 只作为出平面振幅柱显示。","Let the ray unit vector be n = (sinθ, cosθ) with θ measured from vertical, positive to the right. P displacement amplitude A=1 is along n. S displacement amplitude B=1 is along m: m is obtained by rotating the in-plane normal (cosθ, −sinθ) about the ray outward by polarization angle ψ. ψ=0° is pure SV (in the incidence plane), ψ=90° is pure SH (normal to it). Angular frequency ω = 2πf, with t the time. The particle orbit at x=0 is drawn: the P orbit is a line parallel to n, the SV orbit a line parallel to m, and SH appears only as an out-of-plane amplitude bar."),
  limits:L("限于均匀各向同性弹性介质中的平面简谐波，忽略衰减与散射；射线近似要求波长远小于构造尺度。SH 为出平面分量，不在剖面内形成轨迹。演示时窗固定为 2 s，频率只改变振动周期，不改变偏振方向。振幅 A=1、B=1 为固定演示值，不随频率和入射角变化，仅作为本示例中的归一化值。","Planar harmonic waves in a homogeneous isotropic elastic medium only; attenuation and scattering are neglected; the ray approximation requires wavelength far below structural scale. SH is an out-of-plane component and does not form an in-plane trajectory. The time window is fixed at 2 s. Frequency changes the oscillation period but preserves polarization direction. Amplitudes A=1 and B=1 are fixed demonstration values, independent of frequency and incidence angle, and are the normalized values used in this example."),
  steps:[
    L("保持 θ=45°、ψ=0°，把 f 从 0.5 Hz 调到 5 Hz，对比 P 与 SV 的时间分量：P 分量同号，SV 分量反号；轨迹始终正交，周期数约等于 2f。","With θ=45° and ψ=0°, sweep f from 0.5 Hz to 5 Hz and compare the P and SV time components: P components share the same sign, SV components have opposite signs; the orbits remain orthogonal, with about 2f cycles visible."),
    L("固定 θ=30°、f=2 Hz，把 ψ 从 0° 扫到 90°，记录 SV 长轴与射线夹角和 SH 占比：ψ=0° 时夹角约 90°、SH=0%；ψ=90° 时 SV 消失、SH=100%。","Fix θ=30° and f=2 Hz, then sweep ψ from 0° to 90° and note the SV axis-to-ray angle and SH fraction: at ψ=0° the angle is about 90° with SH=0%; at ψ=90° the SV component vanishes and SH=100%."),
    L("保持 ψ=0°，把 θ 从 0° 扫到 90°，读出 P 的 u_x 分量和 SV 的 u_y 分量：θ=0° 时 P 只有竖直、SV 只有水平；θ=90° 时二者互换。","Keep ψ=0° and sweep θ from 0° to 90°, reading the P u_x and SV u_y components: at θ=0° P is purely vertical and SV purely horizontal; at θ=90° they exchange roles.")
  ],
  notes:[],
  controls:[
    {id:"theta", label:L("入射角θ","Incidence angle θ"), unit:"°", min:0, max:90, step:1, value:45},
    {id:"psi", label:L("偏振角ψ","Polarization angle ψ"), unit:"°", min:0, max:90, step:1, value:0},
    {id:"f", label:L("频率 f","Frequency f"), unit:"Hz", min:0.5, max:5, step:0.1, value:2}
  ],
  presets:[
    {label:L("θ=45° 标准 SV","θ=45° canonical SV"), values:{theta:45, psi:0, f:2}},
    {label:L("θ=30° ψ=30° 混合","θ=30° ψ=30° mixed"), values:{theta:30, psi:30, f:1.5}},
    {label:L("θ=0° ψ=60° 近 SH","θ=0° ψ=60° mostly SH"), values:{theta:0, psi:60, f:2.5}}
  ],
  scene:L("射线方向与 P、SV、SH 偏振矢量","Ray direction with P, SV and SH polarization vectors"),
  plot:L("P 与 SV 的时间分量曲线","P and SV time-component curves"),
  animate:true,
  compute({theta, psi, f}, t) {
    const th = theta * Math.PI / 180;
    const ps = psi * Math.PI / 180;
    const ax = Math.sin(th), ay = Math.cos(th);
    const mx = Math.cos(th), my = -Math.sin(th);
    const svAmp = Math.cos(ps), shAmp = Math.sin(ps);
    const svx = mx * svAmp, svy = my * svAmp;
    const w = 2 * Math.PI * f, T = 2;
    const N = 240;
    const ptsPx = [], ptsPy = [], ptsSVx = [], ptsSVy = [];
    for (let i = 0; i <= N; i++) {
      const tt = T * i / N;
      const c = Math.cos(w * tt);
      ptsPx.push([tt, c * ax]);
      ptsPy.push([tt, c * ay]);
      ptsSVx.push([tt, c * svx]);
      ptsSVy.push([tt, c * svy]);
    }
    const svNorm = Math.hypot(svx, svy);
    let svAngle = "—";
    if (svNorm > 1e-6) {
      const dot = Math.abs((svx * ax + svy * ay) / svNorm);
      svAngle = Math.round(Math.acos(Math.min(1, dot)) * 180 / Math.PI) + "°";
    }
    const sTotal = Math.hypot(svNorm, shAmp);
    const shPct = sTotal > 1e-9 ? (shAmp / sTotal) * 100 : 0;
    const cyc = f * T;
    const pUx = ax, pUy = ay;
    const svUx = svx, svUy = svy;
    return {
      metrics: [
        [L("P 的 u_x","P u_x"), pUx.toFixed(2), ""],
        [L("P 的 u_y","P u_y"), pUy.toFixed(2), ""],
        [L("SV 轴向与射线夹角","SV axis to ray"), svAngle, ""],
        [L("SH 占 S 振幅","SH fraction of S"), shPct.toFixed(1) + "%", ""]
      ],
      insight:L(`θ=${theta}°、ψ=${psi}°：P 分量 (${pUx.toFixed(2)}, ${pUy.toFixed(2)})；SV 分量 (${svUx.toFixed(2)}, ${svUy.toFixed(2)})，轴向与射线夹角 ${svAngle}，SH 占 S 振幅 ${shPct.toFixed(1)}%；f=${f.toFixed(1)} Hz 在 2 s 窗口内约 ${cyc.toFixed(1)} 个周期。`,`θ=${theta}°, ψ=${psi}°: P components (${pUx.toFixed(2)}, ${pUy.toFixed(2)}); SV components (${svUx.toFixed(2)}, ${svUy.toFixed(2)}), axis-to-ray angle ${svAngle}, SH occupies ${shPct.toFixed(1)}% of S amplitude; f=${f.toFixed(1)} Hz gives about ${cyc.toFixed(1)} cycles in 2 s.`),
      chart:{
        x:L("时间 t (s)","Time t (s)"),
        y:L("位移 (无量纲)","Displacement (a.u.)"),
        series:[
          {name:L("P u_x","P u_x"), points:ptsPx, color:"#2563eb"},
          {name:L("P u_y","P u_y"), points:ptsPy, color:"#db602a"},
          {name:L("SV u_x","SV u_x"), points:ptsSVx, color:"#008678", dash:true},
          {name:L("SV u_y","SV u_y"), points:ptsSVy, color:"#854bc7", dash:true}
        ],
        markers:[
          {x: T*t, y: Math.cos(w*T*t)*ax, label:"P"},
          {x: T*t, y: Math.cos(w*T*t)*svx, label:"SV"}
        ]
      },
      paint(g) {
        const px = 116, py = 144, RN = 76;
        g.rect(12, 14, 272, 214, "#f0f5f9", "#c9d7ea", 2);
        g.text(148, 30, L("射线与偏振矢量","Ray and polarization"), "#192f4b", 17);
        g.line(px, py - 88, px, py + 66, "#8797ab", 2, true);
        g.arrow(px, py, px + ax * RN, py - ay * RN, "#2563eb", 3);
        g.text(px + ax * RN + 8, py - ay * RN - 14, "n", "#2563eb", 16);
        const pLen = 48;
        g.arrow(px, py, px + ax * pLen, py - ay * pLen, "#db602a", 3);
        g.text(px + ax * pLen + 12, py - ay * pLen + 10, "P", "#db602a", 17);
        const svLen = 48 * svAmp;
        if (svLen > 1.5) {
          g.arrow(px, py, px + mx * svLen, py - my * svLen, "#008678", 3);
          g.text(px + mx * svLen + 12, py - my * svLen + 6, "SV", "#008678", 17);
        } else {
          g.text(215, 200, L("SV≈0","SV≈0"), "#008678", 16);
        }
        if (shAmp > 0.03) {
          g.circle(229, 259, 16 * shAmp, "#edf4ff", "#854bc7", 2);
          g.circle(229, 259, 4 * shAmp, "#854bc7", "none", 1);
          g.text(229, 295, "SH", "#854bc7", 16);
        } else {
          g.text(228, 270, "SH=0", "#854bc7", 16);
        }
        g.text(64, 270, `θ=${theta}°`, "#243754", 16);
        g.text(139, 270, `ψ=${psi}°`, "#243754", 16);

        const ox = 450, oy = 136, sc = 76;
        g.rect(300, 14, 288, 214, "#ffffff", "#c9d7ea", 2);
        g.text(444, 32, L("质点轨迹平面","Orbit plane"), "#192f4b", 17);
        g.line(ox - 116, oy, ox + 116, oy, "#c9d7ea", 2, true);
        g.line(ox, oy + 84, ox, oy - 84, "#c9d7ea", 2, true);
        g.text(ox + 104, oy + 20, "u_x", "#243754", 16);
        g.text(ox + 22, oy - 75, "u_y", "#243754", 16);
        g.line(ox - ax * sc, oy + ay * sc, ox + ax * sc, oy - ay * sc, "#2563eb", 2, true);
        if (svNorm > 0.05) {
          const dx = svx, dy = svy;
          g.line(ox - dx * sc, oy + dy * sc, ox + dx * sc, oy - dy * sc, "#008678", 2, true);
        }
        const ph = w * T * t, sA = Math.cos(ph);
        g.circle(ox + sA * ax * sc, oy - sA * ay * sc, 7, "#db602a", "#192f4b", 2);
        if (svNorm > 0.05) {
          const dx = svx, dy = svy;
          g.circle(ox + sA * dx * sc, oy - sA * dy * sc, 7, "#008678", "#192f4b", 2);
        }
        g.rect(322, 250, 244, 26, "#f0f5f9", "#c9d7ea", 1);
        g.rect(322, 250, 244 * shAmp, 26, "#854bc7", "none", 1);
        g.text(444, 294, L("SH 出平面振幅","SH out-of-plane"), "#192f4b", 16);
        g.text(322, 282, `SH=${(sTotal > 1e-9 ? (shAmp / sTotal * 100) : 0).toFixed(0)}%`, "#192f4b", 16);
      }
    };
  },
  quiz:{
    q:L("θ=30°、ψ=30° 时，SH 占总 S 振幅的百分比是多少？","At θ=30° and ψ=30°, what percentage of total S amplitude is SH?"),
    options:[
      L("50%","50%"),
      L("约 87%","about 87%"),
      L("约 30%","about 30%")
    ],
    correct:0,
    why:L("总 S 振幅为 √(cos²ψ + sin²ψ) = 1，SH 振幅为 sinψ = sin30° = 0.5，故 SH 占 0.5/1 = 50%。","Total S amplitude is √(cos²ψ + sin²ψ) = 1, SH amplitude is sinψ = sin30° = 0.5, so SH fraction is 0.5/1 = 50%.")
  }
}));

;
register("3.6", L => ({
  question:L("球面波振幅为何随距离按 1/r 衰减？","Why does a spherical wave decay as 1/r?"),
  intro:L("点源在均匀介质中向外辐射球面波，能量穿过越来越大的球面。把不同半径处的脉冲按 r 归一后对比，可区分几何扩散与真实衰减，并检验 1/r 律。","A point source radiates spherical waves in a uniform medium while energy crosses ever-larger spheres. Comparing pulses at different radii after normalizing by r separates geometric spreading from true attenuation and tests the 1/r law."),
  formula:L("φ=A0r0F(t−r/α)/r，u_r≈−A0r0F′(t−r/α)/(rα)","φ=A0r0F(t−r/α)/r, u_r≈−A0r0F′(t−r/α)/(rα)"),
  derivation:L("取无量纲子波 F(τ)=sinc²(πfτ)，τ=t−r/α 为推迟时间。球面势 φ=A0r0F(τ)/r，A0 为源振幅（m²）、r0=1 m 为源半径；远场径向位移取主导项 u_r≈−A0r0F′(τ)/(rα)，振幅正比 1/r。F′ 的峰值约为 0.540166πf，故峰值随 f 加倍而加倍。r 足够大时近场 1/r²、1/r³ 项可忽略。","Take dimensionless wavelet F(τ)=sinc²(πfτ) with τ=t−r/α. The spherical potential φ=A0r0F(τ)/r with A0 source amplitude (m²), r0=1 m source radius; the far-field radial displacement keeps the leading term u_r≈−A0r0F′(τ)/(rα), amplitude ∝ 1/r. The peak of F′ is about 0.540166πf, so doubling f doubles the peak. Near-field 1/r² and 1/r³ terms vanish for large r."),
  limits:L("假设均匀各向同性无损介质、点源、r>0 且 r 远大于波长与近场尺度；近场 1/r²、1/r³ 项不适用。实际介质的衰减、散射、面波转换与震源方向性都会改变振幅。r→0 解奇异，需用有限源半径 r0 截断；本近似要求 r≫r0 且 r≫α/(2πf)。","Assumes homogeneous isotropic lossless medium, point source, r>0 and r far beyond wavelength and near-field scale; near-field 1/r², 1/r³ terms excluded. Real attenuation, scattering, surface-wave conversion and source directivity alter amplitudes. The solution is singular as r→0, truncated at finite source radius r0; this approximation requires r≫r0 and r≫α/(2πf)."),
  steps:[
    L("设 A₀=1 m²、α=6000 m/s、f=1 Hz，观察推迟时间 τ 从 −2 到 2 s 时的瞬时径向位移，核对 τ=0 时位移为零。","Set A₀=1 m², α=6000 m/s and f=1 Hz. Follow radial displacement over retarded time τ from −2 to 2 s and check that it vanishes at τ=0."),
    L("对比 6 km 和 60 km 两个预设，远处峰值为近处的 0.100。将 f 从 1 Hz 调到 2 Hz，峰值加倍，归一脉冲变窄。","Compare the 6 km and 60 km presets. The distant peak is 0.100 of the closer one. Doubling f from 1 to 2 Hz doubles the peak and narrows the normalized pulse.")
  ],
  notes:[],
  controls:[
    {id:"r",label:L("观测半径","Radius"),unit:"km",min:3,max:300,step:1,value:12},
    {id:"A0",label:L("源振幅","Source amplitude"),unit:"m²",min:0.2,max:2,step:0.05,value:1},
    {id:"alpha",label:L("波速","Wave speed"),unit:"m/s",min:2000,max:8000,step:100,value:6000},
    {id:"f",label:L("主频","Frequency"),unit:"Hz",min:0.5,max:4,step:0.25,value:1}
  ],
  presets:[
    {label:L("近场对照","Near-field pair"),values:{r:6,A0:1,alpha:6000,f:1}},
    {label:L("远场十倍","Far-field ×10"),values:{r:60,A0:1,alpha:6000,f:1}}
  ],
  scene:L("球面波前与径向探针","Spherical wavefront and radial probe"),
  plot:L("远场位移振幅随半径的双对数曲线","Log–log far-field amplitude versus radius"),
  animate:true,
  compute({r,A0,alpha,f}, t){
    const r0 = 1;               // m
    const R = r * 1000;         // m
    const R10 = 10 * R;         // m

    // Dimensionless wavelet F(τ) = sinc²(πfτ)
    const F = tau => {
      const q = Math.PI * f * tau;
      if (Math.abs(q) < 1e-9) return 1;
      const s = Math.sin(q) / q;
      return s * s;
    };

    // Analytic derivative F'(τ) = 2πf * sinc(q) * (cos q − sinc q)/q
    const Fp = tau => {
      const q = Math.PI * f * tau;
      if (Math.abs(q) < 1e-6) return -2 * Math.PI * f * q / 3;
      const s = Math.sin(q) / q;
      const c = Math.cos(q);
      return (2 * Math.PI * f) * s * (c - s) / q;
    };

    // Far-field radial displacement (m): leading 1/r term
    const uFar = (Rk, tt) => {
      const tau = tt - Rk / alpha;
      return -A0 * r0 * Fp(tau) / (Rk * alpha);
    };

    // Peak of |F'| ≈ 0.540166πf (computed from the exact analytic derivative)
    const maxFp = 0.540166 * Math.PI * f;
    const peakFar = (Rk, ff=f) => A0 * r0 * (0.540166 * Math.PI * ff) / (Rk * alpha);

    // Current values
    const uInst = uFar(R, R/alpha + (t - 0.5) * 4 / f);
    const pkCurrent = peakFar(R);
    const pk10 = peakFar(R10);
    const ratio = pk10 / pkCurrent;   // exactly 0.1 for any admissible r
    
    

    // Log–log amplitude series for peaks at fixed radii (A0=1 m, α=6000 m/s, f=1 Hz)
    const rr = [3,5,10,20,50,100,200,300];
    const decay = rr.map(k => [k, peakFar(k * 1000)]);
    const Lcurve = rr.map(k => [k, decay[0][1] * (rr[0] / k)]); // reference 1/r anchored at r=3 km

    const tauWave = (t - 0.5)*4/f;

    return {
      metrics:[
        [L("推迟时间 τ","Retarded time τ"), tauWave.toFixed(3), "s"],
        [L("瞬时 u_r","Instant u_r"), uInst.toExponential(2), "m"],
        [L("当前峰值","Current peak"), pkCurrent.toExponential(2), "m"],
        [L("峰值比 10r/r","Peak ratio 10r/r"), ratio.toFixed(3), ""]
      ],
      insight:L("r="+r+" km 处远场峰值约 "+pkCurrent.toExponential(2)+" m；r 放大十倍比值恒为 "+ratio.toFixed(3)+"。f 加倍使峰值约 "+(peakFar(R, f*2)/peakFar(R, f)).toFixed(2)+" 倍而 r·u_r 脉冲宽度减半。","At r="+r+" km the far-field peak is about "+pkCurrent.toExponential(2)+" m; ten-fold r gives ratio "+ratio.toFixed(3)+". Doubling f doubles the peak and halves the r·u_r pulse width."),
      chart:{
        x:L("半径 (km)","Radius (km)"),
        y:L("|u_r| 峰值 (m)","Peak |u_r| (m)"),
        logX:true,
        logY:true,
        series:[
          {name:L("|u_r| 衰减","|u_r| decay"), points:decay, color:"#2563eb", dots:true},
          {name:L("参考 1/r","Reference 1/r"), points:Lcurve, color:"#db602a", dash:true}
        ],
        markers:[{x:r, y:pkCurrent, label:"r"}]
      },
      paint(g){
        g.rect(0,0,600,320,"#f0f5f9");
        
        const cx = 175, cy = 160;
        const maxR = 130;
        
        // A single front marks zero retarded time. It reaches the probe at τ=0.
        const pxPerM = maxR / (R+2*alpha/f);
        const rad = (R+alpha*tauWave)*pxPerM;
        if(rad>4)g.circle(cx,cy,rad,"none","#2563eb",2);
        g.circle(cx,cy,6,"#db602a","#192f4b",2);
        g.text(cx-14,cy-16,L("点源","Source"),"#192f4b",16,"right");
        const pR=R*pxPerM;
        const px = cx + pR, py = cy;
        g.arrow(cx, cy, px, py, "#008678", 2);
        g.circle(px, py, 5, "#854bc7", "#192f4b", 2);
        g.text(px+12, py+20, L("观测点","Probe"), "#854bc7", 16, "left");
        
        // Right panel: bar heights for peak amplitudes at r, 10r, 100r scaled by 1/r
        const baseY = 290, x0 = 350, w = 34, gap = 52;
        g.line(x0 - 6, baseY, 588, baseY, "#192f4b", 2, false);
        
        // Normalize by pk(3 km) so bars fit
        const pkRef = Math.max(pkCurrent, 1e-30);
        for (let i = 0; i < 3; i++) {
          const rk = r * Math.pow(10, i);
          const h = 70 / Math.pow(10, i);
          const xpos = x0 + i * gap;
          const col = (i % 2 === 0) ? "#2563eb" : "#db602a";
          g.rect(xpos, baseY - h, w, h, col, "none", 0);
          g.text(xpos + w/2, baseY - h - 10, (i===0 ? "r" : (i===1 ? "10r" : "100r")), "#192f4b", 16);
        }
        g.text((x0 + 588)/2, 20, L("峰高按 1/r 归一","Heights ∝ 1/r"), "#192f4b", 16);
        
        // Annotate the current probe amplitude as a small tick on the bar
        const hCur = 70;
        g.circle(x0 + w/2, baseY - hCur, 4, "#854bc7", "#192f4b", 2);
        
        // Wavelet inset: demonstrate r·u_r normalized pulse (r-independent)
        const insetX = 420, insetY = 90, insetW = 150, insetH = 80;
        g.rect(insetX, insetY, insetW, insetH, "#edf4ff", "#2563eb", 1);
        const tau0 = -1.5;
        const tauEnd = 1.5;
        const Npts = 80;
        for (let i = 0; i < Npts; i++) {
          const tau1 = tau0 + (tauEnd - tau0) * i / Npts;
          const val = -Fp(tau1) / maxFp;   // normalized to unit peak
          const x1 = insetX + 10 + (i / Npts) * (insetW - 20);
          const y1 = insetY + insetH - 10 - (val * 0.8 + 1) * 0.5 * (insetH - 20);
          const tau2 = tau0 + (tauEnd - tau0) * (i+1) / Npts;
          const val2 = -Fp(tau2) / maxFp;
          const x2 = insetX + 10 + ((i+1) / Npts) * (insetW - 20);
          const y2 = insetY + insetH - 10 - (val2 * 0.8 + 1) * 0.5 * (insetH - 20);
          g.line(x1, y1, x2, y2, "#854bc7", 2, false);
        }
        if(tauWave>=tau0 && tauWave<=tauEnd){
          const px=insetX+10+(tauWave-tau0)/(tauEnd-tau0)*(insetW-20);
          const py=insetY+insetH/2-0.4*(insetH-20)*uInst/pkCurrent;
          g.circle(px,py,4,"#db602a");
        }
        g.text(insetX + insetW/2, insetY - 12, L("归一脉冲 ±1.5 s","Normalized ±1.5 s"), "#192f4b", 16);
      }
    };
  },
  quiz:{
    q:L("若观测半径由 20 km 增至 200 km，远场径向位移峰值变为原来的约多少？","If the radius increases from 20 km to 200 km, what fraction of the far-field peak amplitude remains?"),
    options:[
      L("约 0.01 倍","about 0.01×"),
      L("约 0.1 倍","about 0.1×"),
      L("不变","unchanged")
    ],
    correct:1,
    why:L("远场 u_r 正比 1/(rα)，r 增大十倍则振幅约变为 0.1 倍；同时 r·u_r 归一后波形形状不变。","Far-field u_r ∝ 1/(rα); ten-fold r gives about 0.1×; the normalized r·u_r shape is unchanged.")
  }
}));

;
register("3.7", L => ({
  question:L("合成地震图三法如何受网格波长比约束？","How does grid spacing affect a synthetic seismogram?"),
  intro:L("比较均匀层内一次反射的三种合成记录。射线给出几何走时，频谱叠加分别采用连续介质波数和二阶差分频散公式。这里直接合成频率分量，不在时空网格中求解波场。","Compare one reflection in a uniform layer. The ray model gives the geometric arrival. Two spectral sums use the continuous wavenumber and the dispersion relation for second-order finite differences. Both sums synthesize the pulse directly in frequency space."),
  formula:L("λmin = c / fmax，nλ = λmin / Δx，t0 = 2d / c","λmin = c / fmax, nλ = λmin / Δx, t0 = 2d / c"),
  derivation:L("法向入射时往返时间 t₀=2d/c，最小波长 λmin=c/fmax，网格距 Δx=λmin/nλ。将雷克子波谱在 0 至 fmax 间离散，连续波数 k=2πf/c，差分波数 kₙ=2asin[sin(πfΔt)/C]/Δx，其中 C=cΔt/Δx=0.7。按相位 2kd−2πft 叠加各频率，比较主峰到时。","For normal incidence t₀=2d/c, λmin=c/fmax and Δx=λmin/nλ. Sample the Ricker spectrum from 0 to fmax. Compare k=2πf/c with the finite-difference wavenumber kₙ=2asin[sin(πfΔt)/C]/Δx, where C=cΔt/Δx=0.7. Sum the frequency components with phase 2kd−2πft and compare their peak times."),
  limits:L("仅考虑一维均匀层中的正入射，忽略几何扩散、衰减和多次波。谱截断会产生旁瓣。三条记录按峰值归一化，仅比较波形和相位。固定 C=0.7 满足一维稳定条件，减少每波长网格点会加剧频散。到时按 2 ms 采样。","The model assumes normal incidence in a uniform 1-D layer and omits spreading, attenuation and multiples. Spectral truncation can produce sidelobes. Peaks are normalized for timing and shape comparisons. The fixed Courant number 0.7 satisfies the 1-D stability limit. A coarse grid increases dispersion. Peak times use 2 ms samples."),
  steps:[
    L("设 c=4 km/s、fmax=10 Hz、nλ=16，此时 Δx=0.025 km。读出三法主峰：射线与波数应一致到 0.2% 以内，读出差分频散模型的主峰到时差。","Set c=4 km/s, fmax=10 Hz, nλ=16, giving Δx=0.025 km. Read the peaks: ray and wavenumber should agree within 0.2%, then read the peak delay for the dispersion model."),
    L("把 nλ 从 4 依次增至 32，观察差分相位/频散误差随 nλ 增大总体下降；记下误差首次小于 2% 时的 nλ。","Raise nλ from 4 through 32 and observe that the finite-difference phase/dispersion error generally decreases; note the nλ at which it first drops below 2%.")
  ],
  notes:[],
  controls:[
    {id:"c",label:L("介质速度","Medium speed"),unit:"km/s",min:2,max:8,step:0.1,value:4},
    {id:"fmax",label:L("最高频率","Maximum frequency"),unit:"Hz",min:2,max:20,step:0.5,value:10},
    {id:"nlam",label:L("每波长网格点数","Grid points per wavelength"),unit:"",min:4,max:32,step:1,value:16}
  ],
  presets:[
    {label:L("网格不足","Under-resolved"),values:{c:3,fmax:16,nlam:5}},
    {label:L("网格充足","Well-resolved"),values:{c:6,fmax:6,nlam:28}}
  ],
  scene:L("网格波长比与三法走时示意","Grid resolution and peak times"),
  plot:L("三法合成地震图","Ray and spectral seismograms"),
  animate:false,
  compute({c, fmax, nlam}, t) {
    const d = 2.0;
    const R = 0.5;
    const t0 = 2 * d / c;
    const lamMin = c / fmax;
    const dx = lamMin / nlam;
    const f0 = 0.5 * fmax;
    const dt = 0.002;
    const M = Math.ceil((t0 + 1 / f0 + 0.2) / dt) + 1;
    const dtFD = 0.7 * dx / c;
    const T = M * dt;

    const rickerWave = (s) => {
      const u = Math.PI * f0 * s;
      return R * (1 - 2 * u * u) * Math.exp(-u * u);
    };

    // Ray method: exact geometric arrival
    const ray = new Array(M);
    for (let j = 0; j < M; j++) {
      const tt = j * dt;
      ray[j] = rickerWave(tt - t0);
    }

    // Spectral synthesis: wavenumber summation with Ricker spectrum
    // Weight W(f) = (f/f0)^2 * exp(-(f/f0)^2), spectrum centered at f0
    // Continuous phase: k_cont = 2*pi*f/c
    // Sum over frequency 0..fmax with dense sampling
    const nF = 120;
    const df = fmax / (nF - 1);
    const wn = new Array(M).fill(0);
    for (let j = 0; j < M; j++) {
      const tt = j * dt;
      let sum = 0;
      let wsum = 0;
      for (let n = 0; n < nF; n++) {
        const f = n * df;
        if (f < 0.001) continue;
        const w = Math.pow(f / f0, 2) * Math.exp(-Math.pow(f / f0, 2));
        const k = 2 * Math.PI * f / c;
        const phase = 2 * k * d - 2 * Math.PI * f * tt;
        sum += w * Math.cos(phase);
        wsum += w;
      }
      wn[j] = R * (wsum > 0 ? sum / wsum : 0);
    }

    // Scale wavenumber trace to ray peak for comparison
    let pRay = 1e-12, pWn = 1e-12;
    for (let j = 0; j < M; j++) {
      if (Math.abs(ray[j]) > pRay) pRay = Math.abs(ray[j]);
      if (Math.abs(wn[j]) > pWn) pWn = Math.abs(wn[j]);
    }
    if (pWn > 1e-12 && pRay > 1e-12) {
      for (let j = 0; j < M; j++) wn[j] *= pRay / pWn;
    }

    // Finite-difference phase velocity via dispersion relation
    // Second-order centered scheme: sin(pi*f*dt) = C * sin(pi*f*dt) ... 
    // Dispersion relation: sin(π f Δt) = C sin(k Δx / 2).
    // where C = c*dt/dx is the Courant number
    const C_actual = 0.7;
    
    // Numerical phase: for each frequency, k_num = (2/dx) * asin(sin(pi*f*dt) / C_actual)
    // Only valid when |sin(pi*f*dt)/C_actual| <= 1, i.e. stable frequencies
    const fd = new Array(M).fill(0);
    let fdNorm = 1e-12;
    
    for (let j = 0; j < M; j++) {
      const tt = j * dt;
      // Center time for Ricker: shift so peak aligns with t0 for comparison
      const s = tt - t0;
      let sum = 0;
      let wsum = 0;
      for (let n = 0; n < nF; n++) {
        const f = n * df;
        if (f < 0.001) continue;
        const w = Math.pow(f / f0, 2) * Math.exp(-Math.pow(f / f0, 2));
        const sinVal = Math.sin(Math.PI * f * dtFD) / C_actual;
        if (Math.abs(sinVal) > 1.0) continue;
        const kNum = (2 / dx) * Math.asin(sinVal);
        // Phase: 2*kNum*d - 2*pi*f*tt
        const phase = 2 * kNum * d - 2 * Math.PI * f * tt;
        sum += w * Math.cos(phase);
        wsum += w;
      }
      fd[j] = R * (wsum > 0 ? sum / wsum : 0);
      if (Math.abs(fd[j]) > fdNorm) fdNorm = Math.abs(fd[j]);
    }
    
    // Scale fd to ray peak
    if (fdNorm > 1e-12 && pRay > 1e-12) {
      for (let j = 0; j < M; j++) fd[j] *= pRay / fdNorm;
    }

    // Peak timing estimates around t0
    const pickPeakNear = (arr, center, window) => {
      const lo = Math.max(0, Math.floor((center - window) / dt));
      const hi = Math.min(arr.length - 1, Math.ceil((center + window) / dt));
      let idx = lo, best = 0;
      for (let j = lo; j <= hi; j++) {
        if (Math.abs(arr[j]) > best) {
          best = Math.abs(arr[j]);
          idx = j;
        }
      }
      return idx * dt;
    };
    const searchWindow = Math.max(1.5 / f0, t0 * 0.6);
    const tRay = pickPeakNear(ray, t0, searchWindow);
    const tWn = pickPeakNear(wn, t0, searchWindow);
    const tFd = pickPeakNear(fd, t0, searchWindow * 1.5);
    const errWn = Math.abs(tWn - t0) / t0 * 100;
    const errFd = Math.abs(tFd - t0) / t0 * 100;

    // Build chart points
    const ptsRay = [], ptsWn = [], ptsFd = [];
    const step = Math.max(1, Math.floor(M / 250));
    for (let j = 0; j < M; j += step) {
      const tt = j * dt;
      ptsRay.push([tt, ray[j]]);
      ptsWn.push([tt, wn[j]]);
      ptsFd.push([tt, fd[j]]);
    }

    const cleanArr = (arr) => arr.map(p => [p[0], Number.isFinite(p[1]) ? p[1] : 0]);
    const cleanRay = cleanArr(ptsRay);
    const cleanWn = cleanArr(ptsWn);
    const cleanFd = cleanArr(ptsFd);

    const metrics = [
      [L("波长 λmin","Wavelength λmin"), lamMin.toFixed(3), "km"],
      [L("网格间距 Δx","Grid spacing Δx"), dx.toFixed(4), "km"],
      [L("差分走时误差","FD timing error"), errFd.toFixed(2), "%"]
    ];
    
    const insight = L(
      "c=" + c.toFixed(1) + " km/s、fmax=" + fmax.toFixed(1) + " Hz，λmin=" + lamMin.toFixed(3) + " km，Δx=" + dx.toFixed(4) + " km；射线和波数走时接近 t0=" + t0.toFixed(4) + " s（波数偏差 " + errWn.toFixed(2) + "%），二阶差分偏差 " + errFd.toFixed(2) + "%。nλ 增大时差分误差总体减小。",
      "At c=" + c.toFixed(1) + " km/s and fmax=" + fmax.toFixed(1) + " Hz, λmin=" + lamMin.toFixed(3) + " km, Δx=" + dx.toFixed(4) + " km; ray and wavenumber arrivals are close to t0=" + t0.toFixed(4) + " s (wavenumber bias " + errWn.toFixed(2) + "%), second-order difference bias " + errFd.toFixed(2) + "%. Raising nλ generally reduces the difference error."
    );

    const Tmax = Math.min(T, Math.max(t0 * 1.7, t0 + 0.35, 0.9));
    for (let j = 0; j < M; j++) { ray[j] /= pRay || 1; wn[j] /= pRay || 1; fd[j] /= pRay || 1; }

    return {
      metrics,
      insight,
      chart:{
        x:L("时间 (s)","Time (s)"),
        y:L("归一化振幅","Normalized amplitude"),
        xlim:[0, Tmax],
        ylim:[-1.15, 1.15],
        series:[
          {name:L("射线法","Ray"),points:cleanRay,color:"#2563eb"},
          {name:L("波数求和","Wavenumber"),points:cleanWn,color:"#db602a"},
          {name:L("二阶差分","2nd-order FD"),points:cleanFd,color:"#008678",dash:true}
        ],
        markers:[{x:t0,y:0.95,label:"t0"}]
      },
      paint(g) {
        const W = 600, H = 320;
        const pad = 14;
        
        // Panel 1: Geometry and travel time comparison
        g.rect(pad, pad, W - 2 * pad, 130, "#edf4ff", "#2563eb", 2);
        g.text(pad + 12, pad + 20, L("走时对比 (s)","Travel time comparison (s)"), "#192f4b", 17, "left");
        
        const xL = pad + 210, xR = W - pad - 50, yBar = pad + 76;
        g.line(xL, yBar, xR, yBar, "#192f4b", 2);
        
        const tmin = Math.max(0, t0 * 0.7), tmax = Math.max(t0 * 1.4, t0 + 0.1);
        const xm = (tt) => xL + (Math.min(Math.max(tt, tmin), tmax) - tmin) / (tmax - tmin) * (xR - xL);
        
        g.line(xm(t0), yBar - 42, xm(t0), yBar + 26, "#192f4b", 2, true);
        g.text(xm(t0), yBar + 40, L("t0=" + t0.toFixed(3) + " s","t0=" + t0.toFixed(3) + " s"), "#192f4b", 16);
        
        const rows = [
          {lab:L("射线","RAY"), val:tRay, col:"#2563eb", dy:-32},
          {lab:L("波数","WN"), val:tWn, col:"#db602a", dy:-8},
          {lab:L("差分","FD"), val:tFd, col:"#008678", dy:16}
        ];
        for (const r of rows) {
          const xx = xm(r.val);
          g.circle(xx, yBar + r.dy, 6, r.col);
          g.text(pad + 14, yBar + r.dy + 5, r.lab + "  " + r.val.toFixed(3) + " s", r.col, 16, "left");
        }
        g.text(xR, yBar + 40, L("时间 (s)","Time (s)"), "#192f4b", 16, "right");

        // Panel 2: Spectral comparison - continuous vs numerical wavenumber
        g.rect(pad, pad + 138, W - 2 * pad, 158, "#f0f5f9", "#008678", 2);
        g.text(pad + 12, pad + 158, L("相速度比 cₙ/c","Phase speed ratio cₙ/c"), "#192f4b", 17, "left");
        
        const px0 = pad + 90, px1 = W - pad - 40, py = pad + 256;
        g.line(px0, py, px1, py, "#192f4b", 2);
        
        // Draw continuous and modelled phase velocity curves
        const nCurve = 80;
        const fMaxPlot = fmax;
        
        const yC = py - 68;
        g.line(px0, yC, px1, yC, "#2563eb", 2, true);
        g.text(pad + 12, yC, "1.000", "#2563eb", 16, "left");
        
        // Numerical phase velocity curve
        g.path([[px0, py]], "#db602a", 2, "none", false);
        for (let n = 0; n <= nCurve; n++) {
          const f = n * fMaxPlot / nCurve;
          if (f < 0.001) continue;
          const sinVal = Math.sin(Math.PI * f * dtFD) / C_actual;
          if (Math.abs(sinVal) > 1.0) continue;
          const kNum = (2 / dx) * Math.asin(sinVal);
          const cNum = 2 * Math.PI * f / kNum;
          const xx = px0 + (f / fMaxPlot) * (px1 - px0);
          const yy = yC + (1 - cNum / c) * (py - yC) / 0.10;
          g.circle(xx, yy, 1.7, "#db602a");
        }
        g.text(pad + 12, py, "0.900", "#192f4b", 16, "left");
        g.text(px1, pad+158, L("橙点为差分频散模型","Orange dots · FD model"), "#db602a", 16, "right");
        
        // Axis labels
        g.arrow(px0, py + 18, px1, py + 18, "#192f4b", 2);
        g.text(px1, py + 34, "0 – " + fMaxPlot.toFixed(1) + " Hz", "#192f4b", 16, "right");
        
        // Grid spacing annotation
        g.text(pad + 12, py + 34, L("Δx=" + dx.toFixed(4) + " km","Δx=" + dx.toFixed(4) + " km"), "#008678", 16, "left");
      }
    };
  },
  quiz:{
    q:L("速度 4 km/s、最高频率 20 Hz、每波长 6 点，网格间距约为多少？","For c=4 km/s, fmax=20 Hz and 6 points per wavelength, what is the grid spacing?"),
    options:[L("0.0083 km","0.0083 km"),L("0.0333 km","0.0333 km"),L("0.200 km","0.200 km")],
    correct:1,
    why:L("λmin = c/fmax = 4/20 = 0.2 km；Δx = λmin/6 = 0.0333 km。选项 0.0083 km 相当于每波长 24 点，0.200 km 是整波长。","λmin = c/fmax = 4/20 = 0.2 km, so Δx = λmin/6 = 0.0333 km. Option 0.0083 km corresponds to 24 points per wavelength; 0.200 km is a full wavelength.")
  }
}));

;
register("3.8", L => ({
  question:L("网格分辨率如何限制可模拟的地震波频率？","How does grid resolution limit the frequencies we can simulate?"),
  intro:L("把地下切成方格来算波动，格子越粗越省算力，但粗到连一个波长都画不清时就会出现假波形。这里用频率、步长、核数估算每波长格点数、内存与相对耗时，看为何高分辨率地震模拟离不开高性能计算。","A coarser grid saves memory and computing time, but too few points per wavelength distort the signal. Vary frequency, grid spacing and core count to compare sampling density, memory use and relative computational cost."),
  formula:L("dx ≤ cmin/(10f)，dt ≤ dx/(√3·cmax)，M ∝ N³，计算量 ∝ N³·Nt ∝ dx⁻⁴","dx ≤ cmin/(10f), dt ≤ dx/(√3·cmax), M ∝ N³, work ∝ N³·Nt ∝ dx⁻⁴"),
  derivation:L("三维显式交错网格经验要求每波长至少约 10 个格点，所以空间步长 dx 不超过 cmin/(10f)，cmin 为最小波速（m/s），f 为最高频率（Hz）。显式差分稳定需库朗数 √3·cmax·dt/dx ≤ 1（cmax 为最大波速），由此定出时间步上限 dt，总步数 Nt = 模拟时长/dt。模型体积为 N³ 格点，内存约 ∝ N³；除以核数 P 后的计算量约 ∝ N³·Nt。于是 dx 减半，内存约增 8 倍、计算量约增 16 倍。","A 3-D explicit staggered grid empirically needs ≥10 points per wavelength, so dx ≤ cmin/(10f), where cmin is the min wave speed (m/s) and f the max frequency (Hz). Stability requires Courant √3·cmax·dt/dx ≤ 1 (cmax the max speed), which caps dt and gives Nt = duration/dt steps. The volume is N³ cells, so memory ∝ N³, and work per core ∝ N³·Nt/P. Halving dx thus grows memory ≈8× and compute ≈16×."),
  limits:L("本模型为均匀介质、显式有限差分的量级粗估：忽略吸收边界、内存带宽、通信与 IO，实际速度远低于理想峰值，故只比较相对量而不报绝对秒数。频散判据来自简单二阶格式的经验：每波长少于约 10 点时高频成分明显失真、波形相关性下降；少于 4 点时基本不可用。","This is an order-of-magnitude estimate for a homogeneous-medium explicit finite-difference scheme: absorbing boundaries, memory bandwidth, communication and IO are ignored, so real speed is far below peak—hence we report relative amounts, not absolute seconds. The dispersion rule is empirical for a simple second-order scheme: below ~10 points per wavelength high frequencies distort and correlation drops; below 4 points it is unusable."),
  steps:[
    L("设 cmin=3000 m/s、dx=12 m，把 f 从 5 Hz 提到 20 Hz。左图使用所选 dx，内存不变。右图按每波长 10 点重新估计步长，允许步长从 60 m 降至 15 m，所需内存约增至 64 倍。","Set cmin=3000 m/s and dx=12 m. Raise f from 5 to 20 Hz. The left panel keeps dx fixed, so memory stays constant. The right plot assumes 10 points per wavelength. The allowed step falls from 60 to 15 m and memory rises by a factor of 64."),
    L("固定 f=10 Hz、cmin=3000 m/s，把 dx 从 12 m 减到 10 m。核对左图每波长格点数从 25 增至 30，两者均满足 10 点判据。内存从约 0.018 GB 增至 0.032 GB。","Keep f=10 Hz and cmin=3000 m/s. Reduce dx from 12 to 10 m. Check that the left panel changes from 25 to 30 points per wavelength, both above the 10-point rule. Memory rises from about 0.018 GB to 0.032 GB."),
    L("把 P 从 8 加到 256 而其他不变，确认内存条不变、相对耗时约随核数成反比下降。","Raise P from 8 to 256 with other settings fixed: memory stays unchanged while relative runtime drops roughly inversely with cores.")
  ],
  notes:[],
  controls:[
    {id:"f",label:L("观测频率","Observed frequency"),unit:"Hz",min:4,max:20,step:1,value:10},
    {id:"dx",label:L("空间步长","Grid step"),unit:"m",min:4,max:20,step:1,value:12},
    {id:"P",label:L("处理器核数","Processor cores"),unit:"",min:8,max:256,step:8,value:64},
    {id:"cmin",label:L("最小速度","Min velocity"),unit:"m/s",min:1500,max:4500,step:100,value:3000}
  ],
  presets:[
    {label:L("粗网格 频散","Coarse, dispersive"),values:{f:20,dx:20,P:64,cmin:3000}},
    {label:L("满足判据","Meets rule"),values:{f:10,dx:10,P:64,cmin:3000}},
    {label:L("高频高负载","High freq load"),values:{f:18,dx:8,P:128,cmin:2500}}
  ],
  scene:L("三维波场网格与波长覆盖示意","3-D wave grid and wavelength coverage"),
  plot:L("按每波长 10 点估算的内存与耗时","Memory and work at 10 points per wavelength"),
  animate:false,
  compute({f,dx,P,cmin}, t){
    const cmax=cmin*1.8, dur=1.0;
    const dxReq=cmin/(10*f);
    const ppw=cmin/(f*dx);
    const dtCFL=dx/(Math.sqrt(3)*cmax);
    const Nt=Math.ceil(dur/dtCFL);
    const Ldom=1000;
    const N=Math.max(6,Math.round(Ldom/dx));
    const cells=N*N*N;
    const memGB=cells*8*4/1e9;
    const work=cells*Nt*20;
    const runRel=work/P/1e9;
    const ratio=dx/dxReq;
    const ok=ratio<=1.0;

    const metrics=[
      [L("允许步长","Required dx"),dxReq.toFixed(2),"m"],
      [L("每波长点数","Points/wavelength"),ppw.toFixed(1),""],
      [L("相对耗时","Relative work"),runRel.toPrecision(3),"rel"]
    ];
    // Ideal continuous-size estimate at the limiting dx. Preserve small values on the log plot.
    const fs=Array.from({length:17},(_,i)=>4+i);
    const memPts=fs.map(ff=>[ff,(Ldom*10*ff/cmin)**3*32/1e9]);
    const runPts=fs.map(ff=>{
      const reqDx=cmin/(10*ff), n=Ldom/reqDx, nt=dur*Math.sqrt(3)*cmax/reqDx;
      return [ff,n**3*nt*20/P/1e9];
    });
    const insight=L(
      `每波长 ${ppw.toFixed(1)} 点：`+(ok?`满足 10 点判据，网格内存约 ${memGB.toFixed(3)} GB，相对耗时 ${runRel.toPrecision(3)}。`:`未满足 10 点判据，允许步长仅 ${dxReq.toFixed(2)} m，当前偏大 ${((dx/dxReq-1)*100).toFixed(0)}%。`),
      `Points/wavelength = ${ppw.toFixed(1)}: `+(ok?`meets the 10-point rule; memory ≈ ${memGB.toFixed(3)} GB, relative work ${runRel.toPrecision(3)}.`:`below the 10-point rule; allowed dx is only ${dxReq.toFixed(2)} m, currently ${((dx/dxReq-1)*100).toFixed(0)}% too large.`)
    );
    return {
      metrics,
      insight,
      chart:{
        x:L("频率 (Hz)","Frequency (Hz)"),
        y:L("内存 (GB) 与相对耗时","Memory (GB) and relative work"),
        series:[
          {name:L("内存 (GB)","Memory (GB)"),points:memPts,dots:true},
          {name:L("相对耗时","Relative work"),points:runPts,dash:true,dots:true,color:"#db602a"}
        ],
        logY:true,
        markers:[{x:f,y:(Ldom*10*f/cmin)**3*32/1e9,label:f+" Hz"}],
        xlim:[4,20]
      },
      paint(g){
        const ox=52, oy=232, cell=30, sk=0.55, zdx=14, zdy=20;
        const cols=5, rows=4, layers=4;
        const gridColor=ok?"#2563eb":"#db602a";
        for(let k=0;k<layers;k++){
          const bx=ox+k*zdx, by=oy-k*zdy;
          for(let j=0;j<=rows;j++){
            const y0=by-j*sk*cell;
            g.line(bx,y0,bx+cols*cell,y0,gridColor,2);
          }
          for(let i=0;i<=cols;i++){
            const x0=bx+i*cell;
            g.line(x0,by,x0,by-rows*sk*cell,"#9bb6d8",2);
          }
        }
        for(let i=0;i<=cols;i++){
          const x0=ox+i*cell, y0=oy;
          g.line(x0,y0,x0+(layers-1)*zdx,y0-(layers-1)*zdy,"#9bb6d8",2);
        }
        g.text(148,35,L("当前网格","Selected grid"),"#192f4b",17);
        g.text(148,278,"dx = "+dx+" m · N = "+N,"#192f4b",16);
        const waveY=68;
        const wlPx=260, gx=300;
        const stride=Math.max(1,Math.ceil(ppw/48));
        const stepPx=wlPx/ppw;
        g.rect(gx,waveY-26,wlPx,52,"#edf4ff","#9bb6d8",1);
        for(let i=0;i<ppw;i+=stride){
          const x=gx+i*stepPx;
          g.line(x,waveY-26,x,waveY+26,"#9bb6d8",1);
          g.circle(x,waveY+Math.sin(i/ppw*2*Math.PI)*22,2.1,"#2563eb");
        }
        if(stride>1)g.text(148,74,L("每 "+stride+" 格标一点","Sample stride = "+stride),"#52657c",15);
        const pts=[];
        const samples=60;
        for(let s=0;s<=samples;s++){
          const px=gx+s/samples*wlPx;
          const py=waveY+Math.sin(s/samples*2*Math.PI)*22;
          pts.push([px,py]);
        }
        g.path(pts,"#008678",2);
        g.text(gx+wlPx/2,waveY+44,L(`每波长 ${ppw.toFixed(1)} 点`,"Points/wavelength "+ppw.toFixed(1)),"#008678",16);
        const okColor=ok?"#008678":"#db602a";
        g.text(gx+wlPx/2,waveY-48,ok?L("满足 ≥10 点","≥10 points OK"):L("不足 10 点","<10 points"),okColor,16);
        const barX=300, barW=190;
        g.text(barX,150,L("内存","Memory"),"#2563eb",16,"left");
        const memW=barW*memGB/0.5;
        g.rect(barX,164,barW,22,"#edf4ff","#2563eb",2);
        g.rect(barX,164,memW,22,"#2563eb");
        g.text(barX+6,200,memGB.toFixed(3)+" GB","#192f4b",16,"left");
        g.text(barX,240,L("相对耗时 · 对数","Work · log(1+x)"),"#db602a",16,"left");
        const runW=barW*Math.log1p(runRel)/Math.log1p(138);
        g.rect(barX,254,barW,22,"#f0f5f9","#db602a",2);
        g.rect(barX,254,runW,22,"#db602a");
        g.text(barX+6,290,runRel.toPrecision(3)+" rel","#192f4b",16,"left");
      }
    };
  },
  quiz:{
    q:L("均匀介质中最小速度 3000 m/s，想模拟 12 Hz 的波，则显式网格的空间步长上限约是多少？若把步长再缩小一半，内存与计算量各约增大多少倍？","At 3000 m/s and 12 Hz, what is the maximum grid spacing for ten points per wavelength? If we halve the spacing and time step in 3-D, how do memory and computational work scale?"),
    options:[L("dx ≤ 25 m；内存 ×8、计算 ×16","dx ≤ 25 m; memory ×8, compute ×16"),L("dx ≤ 25 m；内存 ×16、计算 ×16","dx ≤ 25 m; memory ×16, compute ×16"),L("dx ≤ 50 m；内存 ×8、计算 ×16","dx ≤ 50 m; memory ×8, compute ×16")],
    correct:0,
    why:L("由 dx ≤ cmin/(10f) = 3000/120 = 25 m。步长减半使每方向格点数翻倍，体积按 2³ = 8 倍，内存 ∝ dx⁻³ 即 ×8；CFL 下时间步也减半、总步数翻倍，计算量 ∝ dx⁻⁴ 即 ×16。","From dx ≤ cmin/(10f) = 3000/120 = 25 m. Halving dx doubles cells per axis, so volume grows 2³ = 8 and memory ∝ dx⁻³ gives ×8; under CFL, dt halves and step count doubles, so compute ∝ dx⁻⁴ gives ×16.")
  }
}));

;
register("3.9", L => ({
  question:L("二维弹性波有限差分如何稳定？","What keeps a 2-D elastic finite-difference simulation stable?"),
  intro:L("地表敲击后，P 与 S 波以不同速度向外扩散并被自由表面反射。我们利用解析子波示意传播，评估差分计算的稳定条件。调节速度和网格参数，观察 Courant 数与每波长采样点数的变化。","A surface tap sends P and S waves outward at different speeds, reflected by the free surface. We use an analytical wavelet to sketch propagation and assess the stability condition of the difference scheme. Adjust speeds and grid parameters to watch the Courant number and nodes per wavelength."),
  formula:L("C = α·Δt/Δx ≤ 1/√2；λ_min = β/f_max ≥ 10Δx","C = α·Δt/Δx ≤ 1/√2; λ_min = β/f_max ≥ 10 dx"),
  derivation:L("二维各向同性介质中 SH 波满足 ü = β²∇²u，P–SV 可由拉梅形式分离。等距二阶中心差分把二阶时间与空间导数离散成网格递推，冯·诺依曼分析给出以最快波速 α 表达的稳定条件 C=αΔt/Δx≤1/√2。因 P 与 S 共存时 S 波波长更短，最短物理波长必须取 β/f_max，并要求其至少 10Δx 以抑制频散。本页接收曲线为解析子波到时示意，不用于替代网格实测。","In a 2-D isotropic medium SH satisfies ü = β²∇²u and P–SV separate via Lamé forms. Equispaced second-order centered differences discretize the time and space derivatives; von Neumann analysis gives the stability limit C=αΔt/Δx ≤ 1/√2 governed by the fastest speed α. With both P and S present, the shortest wavelength is β/f_max and must cover at least 10 dx to suppress dispersion. The receiver trace here is an analytical arrival sketch, not a grid measurement."),
  limits:L("1/√2 只适用于等距二阶中心差分，不适用于高阶格式或变网格。吸收边界层过薄会残留人工反射；频率过高或 β 过小会使 S 波采样不足而出现频散。所有速度满足 α>β>0，介质各向同性、线性弹性。","The 1/√2 limit applies only to equispaced second-order centered differences, not to higher-order or variable grids. Too-thin absorbing layers leave artificial reflections; high frequency or small beta undersamples the S wave and causes dispersion. Speeds satisfy α > β > 0 in a linear isotropic elastic medium."),
  steps:[
    L("设 α=6000 m/s、β=3500 m/s、dx=20 m、dt=0.001 s，确认 C=0.300 稳定且 λ_min=175 m、每波长 8.8 点<10，说明 S 波被欠采样。","Set α=6000, β=3500, dx=20, dt=0.001. Confirm C=0.300 is stable but λ_min=175 m gives 8.8 nodes <10, so the S wave is undersampled."),
    L("在上一组参数下把 dx 减到 10 m，确认每波长点数加倍到 17.5、频散提示消失；再把 dt 升到 0.003 s，观察 C=1.800 触发失稳提示。","Keep the previous speeds and reduce dx to 10 m: nodes per λ_min double to 17.5 and the dispersion flag clears; then raise dt to 0.003 s to trigger the instability flag with C=1.800."),
    L("固定 α=8000 m/s、β=3000 m/s、dx=25 m，逐步增大 dt 直到超过 0.0022 s，验证临界 C≈0.707 与 dt_max=dx/(√2·α)。","Fix α=8000, β=3000, dx=25 and increase dt until beyond 0.0022 s, verifying the threshold near C≈0.707 against dt_max=dx/(√2·α).")
  ],
  notes:[],
  controls:[
    {id:"alpha",label:L("P 波速度","P-wave speed"),unit:"m/s",min:5000,max:9000,step:100,value:6000},
    {id:"beta",label:L("S 波速度","S-wave speed"),unit:"m/s",min:1000,max:4000,step:100,value:3500},
    {id:"dx",label:L("网格间距","Grid spacing"),unit:"m",min:10,max:60,step:5,value:20},
    {id:"dt",label:L("时间步长","Time step"),unit:"s",min:0.0005,max:0.004,step:0.0005,value:0.001}
  ],
  presets:[
    {label:L("稳定细网格","Stable fine grid"),values:{alpha:6000,beta:3500,dx:10,dt:0.001}},
    {label:L("高速失稳","Fast unstable"),values:{alpha:9000,beta:4000,dx:20,dt:0.004}}
  ],
  scene:L("二维网格波场与自由表面","2-D grid wavefield with free surface"),
  plot:L("接收点解析地震图 P/S 到时","Receiver analytical seismogram with P/S arrivals"),
  animate:true,
  compute({alpha,beta,dx,dt}, t){
    // 物理约束：若用户通过控件组合使 alpha <= beta，则强制将 beta 调整为 alpha - 100
    // 但因控件范围 alpha:5000–9000, beta:1000–4000，正常情况下 alpha > beta 始终成立。
    const sqrt2 = Math.sqrt(2);
    const C = alpha * dt / dx;
    const ulim = 1 / sqrt2;
    const stable = C <= ulim;
    const fmax = 20;
    const r = 2000;
    const tP = r / alpha;
    const tS = r / beta;
    const lamP = alpha / fmax;
    const lamS = beta / fmax;
    const lamMin = Math.min(lamP, lamS);
    const nppw = lamMin / dx;
    const resolved = nppw >= 10;
    const tmax = tS + 0.12;
    const npts = 900;
    const sigma = 1 / (2 * fmax);
    const src = (tt, t0) => Math.exp(-((tt - t0) ** 2) / (2 * sigma * sigma)) * Math.cos(2 * Math.PI * fmax * (tt - t0));
    const pts = [];
    for (let i = 0; i <= npts; i++){
      const tt = tmax * i / npts;
      const amp = 0.45 * src(tt, tP) + 0.25 * src(tt, tS);
      pts.push([Number(tt.toFixed(4)), Number(amp.toFixed(4))]);
    }
    const dtMax = dx / (sqrt2 * alpha);
    const metrics = [
      [L("Courant 数 C","Courant number C"), C.toFixed(3), ""],
      [L("最短波长 λ_min","Shortest λ_min"), lamMin.toFixed(0), "m"],
      [L("每波长网格数","Nodes per λ_min"), nppw.toFixed(1), ""]
    ];
    const insight = !stable
      ? L("C=" + C.toFixed(3) + " 超过 1/√2≈0.707，需减小 dt 至 ≤" + dtMax.toFixed(4) + " s 或增大 dx。","C=" + C.toFixed(3) + " exceeds 1/√2≈0.707; reduce dt to ≤" + dtMax.toFixed(4) + " s or increase dx.")
      : (resolved
        ? L("稳定：C=" + C.toFixed(3) + "≤0.707；λ_min=" + lamMin.toFixed(0) + " m 由 S 波控制，每波长 " + nppw.toFixed(1) + " 点≥10。r=2000 m 处 P 波约 " + tP.toFixed(3) + " s、S 波约 " + tS.toFixed(3) + " s。","Stable: C=" + C.toFixed(3) + "≤0.707; λ_min=" + lamMin.toFixed(0) + " m is S-limited, " + nppw.toFixed(1) + " nodes ≥10. At r=2000 m, P arrives near " + tP.toFixed(3) + " s and S near " + tS.toFixed(3) + " s.")
        : L("稳定：C=" + C.toFixed(3) + "，但由 S 波决定的 λ_min=" + lamMin.toFixed(0) + " m 仅 " + nppw.toFixed(1) + " 点<10，将出现频散，宜减小 dx。","Stable: C=" + C.toFixed(3) + " but λ_min=" + lamMin.toFixed(0) + " m, set by the S wave, has only " + nppw.toFixed(1) + " nodes <10; dispersion will appear, so reduce dx."));
    return {
      metrics,
      insight,
      chart:{
        x:L("时间 (s)","Time (s)"),
        y:L("相对振幅","Relative amplitude"),
        series:[
          {name:L("解析地震图","Analytical trace"),points:pts,color:"#2563eb",dots:false}
        ],
        markers:[{x:Number(tP.toFixed(4)),y:0.45,label:"P"},{x:Number(tS.toFixed(4)),y:0.25,label:"S"}],
        xlim:[0,Number(tmax.toFixed(3))],
        ylim:[-0.7,0.7]
      },
      paint(g){
        const nx = 24, ny = 10;
        const gx = 22, gy = 18;
        const x0 = 48, y0 = 72;
        const surfaceY = y0 - 16;
        g.line(x0 - 12, surfaceY, x0 + nx * gx + 8, surfaceY, "#192f4b", 3);
        g.text(x0 - 8, surfaceY - 26, L("自由表面 σ·n=0","Free surface σ·n=0"), "#192f4b", 16, "left");
        g.text(390, surfaceY - 26, L("镜像节点","mirror nodes"), "#9aa7b0", 15, "left");
        const si = 7, sj = 4;
        const sx = x0 + si * gx, sy = y0 + sj * gy;
        const rx = x0 + 17 * gx, ry = y0;
        g.circle(sx, sy, 5, "#854bc7", "#192f4b", 2);
        g.text(sx - 10, sy + 28, L("震源","Source"), "#854bc7", 16, "center");
        g.circle(rx, ry, 5, "#008678", "#192f4b", 2);
        g.text(rx, ry - 16, L("接收点","Receiver"), "#008678", 16, "center");
        for (let j = 0; j < ny; j++){
          for (let i = 0; i < nx; i++){
            const px = x0 + i * gx, py = y0 + j * gy;
            const dist = Math.hypot(px - sx, py - sy);
            const k = dist / (2.2 * gx);
            const phase = k - t * 2 * Math.PI;
            const amp = Math.exp(-0.28 * k) * Math.cos(phase);
            const rr = Math.max(1.1, 3.0 * Math.abs(amp));
            g.circle(px, py, rr, amp >= 0 ? "#2563eb" : "#db602a", "none", 1.2);
            if (j < 2){
              const mirrorY = 2 * surfaceY - py;
              if (mirrorY > 18)
                g.circle(px, mirrorY, Math.max(0.8, 1.8 * Math.abs(amp)), "#9aa7b0", "none", 0.8);
            }
          }
        }
        const barX = 70, barY = 272, barW = 460, barH = 14;
        g.rect(barX, barY, barW, barH, "#edf4ff", "#192f4b", 2);
        const frac = Math.min(1, C / ulim);
        g.rect(barX, barY, Math.max(4, barW * frac), barH, stable ? "#008678" : "#db602a", "none");
        g.text(barX, barY - 14, L("C = " + C.toFixed(3), "C = " + C.toFixed(3)), "#192f4b", 16, "left");
        g.text(barX + barW, barY - 14, L("上限 1/√2≈0.707", "Limit 1/√2≈0.707"), "#192f4b", 16, "right");
        if (!stable)
          g.text(300, barY + barH + 24, L("失稳：需减小 dt 或增大 dx","Unstable: reduce dt or increase dx"), "#db602a", 16, "center");
        else if (!resolved)
          g.text(300, barY + barH + 24, L("频散：S 波每波长点数 <10","Dispersion: S-wave nodes per λ <10"), "#db602a", 16, "center");
        else
          g.text(300, barY + barH + 24, L("稳定且采样充分","Stable and well resolved"), "#008678", 16, "center");
      }
    };
  },
  quiz:{
    q:L("α=8000 m/s、β=3000 m/s、dx=25 m，若 f_max=20 Hz，等距二阶中心差分的最大 dt 是多少？","For α=8000 m/s, β=3000 m/s, dx=25 m and f_max=20 Hz, what is the largest stable dt for equispaced second-order centered differences?"),
    options:[L("约 0.0022 s","About 0.0022 s"),L("约 0.0044 s","About 0.0044 s"),L("约 0.0011 s","About 0.0011 s")],
    correct:0,
    why:L("稳定极限由最快波速 α 控制：C=αΔt/Δx≤1/√2，故 Δt_max=25/(1.414×8000)≈0.0022 s。β 只决定最短波长，不影响 CFL 上界。","The stability limit is governed by the fastest speed α: C=αΔt/Δx ≤ 1/√2, so Δt_max = 25/(1.414×8000) ≈ 0.0022 s. β only fixes the shortest wavelength, not the CFL bound.")
  }
}));

;
register("3.10", L => ({
  question:L("怎样用反射走时与振幅反演层速度和反射系数？","How can we recover layer velocity and reflectivity from seismic data?"),
  intro:L("水平层反射的走时取决于炮检距，振幅受阻抗差影响。本节用经验公式示意空间频散和振幅损失。时间步只用于检查 CFL 稳定条件，未运行全波差分模拟。","Reflection time depends on offset, and reflection amplitude depends on the impedance contrast. Empirical formulas illustrate spatial dispersion and amplitude loss. The time step is used only to check the CFL condition. No full wavefield is simulated."),
  formula:L("t(x)=√(x²+4h²)/α₁ ， R=(ρ₂α₂−ρ₁α₁)/(ρ₂α₂+ρ₁α₁) ， λ=α₁/f₀","t(x)=√(x²+4h²)/α₁ , R=(ρ₂α₂−ρ₁α₁)/(ρ₂α₂+ρ₁α₁) , λ=α₁/f₀"),
  derivation:L("震源在地表 z=0，水平界面深 h，上覆层速度为 α₁（m/s），下伏层速度为 α₂（m/s），炮检距为 x（m）。反射波在界面以上沿直线射线近似，往返路程 √(x²+(2h)²)，故走时 t=√(x²+4h²)/α₁；平方得 t²=(x²)/(α₁²)+4h²/α₁²，可用 t² 对 x² 的斜率反解 α₁，但 α₂ 不在走时公式中出现，不能由直达反射走时直接反演。α₂ 只能借助正入射振幅反射系数 R=(ρ₂α₂−ρ₁α₁)/(ρ₂α₂+ρ₁α₁)，由已知 ρ₁、α₁、ρ₂ 和实测 R 解得 α₂=α₁ρ₁(1+R)/(ρ₂(1−R))。本实验把网格距 dx（m）用于经验频散公式，时间步 dt（s）只用于稳定性检查，不逐步求解波场。检查每波长点数 ppw=α₁/(f₀dx) 与 CFL=max(α₁,α₂)·dt/dx≤1/√2（二维等距网格）是否满足稳定性条件，并把走时反演 α₁、振幅比反演 α₂ 与解析值对照。","A source sits on the surface z=0, a horizontal interface at depth h, the upper layer has velocity α₁ (m/s), the lower layer α₂ (m/s); offset is x (m). The reflected ray follows a straight path above the interface of length √(x²+(2h)²), so traveltime t=√(x²+4h²)/α₁; squaring gives t²=(x²/α₁²)+4h²/α₁², whose slope against x² yields α₁, while α₂ does not appear in the traveltime formula and cannot be recovered from the direct reflected arrival alone. α₂ is obtained from the normal-incidence amplitude reflection coefficient R=(ρ₂α₂−ρ₁α₁)/(ρ₂α₂+ρ₁α₁): with known ρ₁, α₁, ρ₂ and measured R, α₂=α₁ρ₁(1+R)/(ρ₂(1−R)). Grid spacing dx (m) enters the empirical dispersion model. The time step dt (s) is used only for the stability check. No time-domain wavefield is solved. We check points per wavelength ppw=α₁/(f₀dx) and CFL=max(α₁,α₂)·dt/dx≤1/√2 (2-D uniform grid) for stability, then compare traveltime-inverted α₁ and amplitude-ratio-inverted α₂ with analytic values."),
  limits:L("假设二维声学近似、界面水平、层内常密度、无衰减，且反射为近正入射，故用正入射 R 作振幅比。ρ 与 α 取每层常数。走时反演只对上覆层 α₁ 灵敏；α₂ 必须由振幅比 R 与已知密度求得。数值要求稳定 CFL=max(α₁,α₂)·dt/dx≤1/√2（大约0.707），并至少每最短波长 10 个网格点（ppw≥10），否则网格频散使有效相速度偏低、振幅被压低，反演结果失真；层厚须显著大于子波波长，否则上下反射干涉而走时与振幅均不可靠。真实的弹性 P-SV 反射、振幅随炮检距变化（AVO）、几何扩散与衰减均未包含，因此数值仅作教学量级演示。","Assumptions: a 2-D acoustic approximation, horizontal interface, constant density per layer, no attenuation, and near-normal incidence so normal-incidence R serves as the amplitude ratio, with constant ρ and α in each layer. Traveltime inversion is sensitive only to the upper-layer α₁; α₂ must be recovered from the amplitude ratio R together with the known densities. Numerically, stability requires CFL=max(α₁,α₂)·dt/dx≤1/√2 (about 0.707) and at least 10 grid points per shortest wavelength (ppw≥10); otherwise grid dispersion lowers the effective phase velocity and damps amplitudes, biasing the inversion. Layer thickness must exceed the wavelet wavelength, else top and bottom reflections interfere and corrupt traveltime and amplitude. True elastic P-SV reflection, offset-dependent amplitude (AVO), geometric spreading and attenuation are excluded, so the numbers are a teaching-level demonstration only."),
  steps:[
    L("固定 h=600 m、α₁=3000 m/s、α₂=4500 m/s、dt=0.2 ms，先从 dx=4 m 起读取 x=200 m 处走时与反演 α₁；再把 dx 依次调到 3 m、2 m（ppw 由 25 到 33.3 再到 50），记录 ppw 与 α₁ 相对误差，确认误差随 ppw 增大而下降并最终小于 1%。","With h=600 m, α₁=3000 m/s, α₂=4500 m/s, f₀=30 Hz, dx=4 m and dt=0.2 ms, read the traveltime and inverted α₁ at x=200 m; then step dx from 4 m to 3 m to 2 m, noting ppw and α₁ relative error to confirm the error falls as ppw increases and eventually drops below 1%."),
    L("固定 h=600 m、α₁=3000 m/s，保持 dx=2 m、f₀=30 Hz、dt=0.2 ms，令炮检距 x 取 0、200、400 m 三个值，把三个 (x², t²) 点连成直线，验证斜率≈1/α₁²并反算出 α₁。","With h=600 m and α₁=3000 m/s, keep dx=2 m, f₀=30 Hz and dt=0.2 ms; set the offset x to 0, 200 and 400 m, plot the three (x², t²) points as a line, and verify the slope ≈1/α₁² to recover α₁."),
    L("在 dx=2 m、dt=0.2 ms 下，把 f₀ 由 30 Hz 提到 60 Hz（ppw 由 50 降到 25，仍≥10），再提到 80 Hz（ppw=18.75），误差仍小；再把 dx 加到 6 m、f₀=70 Hz（ppw≈7.1＜10），观察 α₁ 与 R 的误差同时增大（波散展宽），再把 dx/f₀ 调回，确认误差回落——固定 dx 调频时 CFL 不变；保持 dt、α₁ 不变而把 dx 从 2 m 增至 6 m 时，CFL 由 0.45 降至 0.15，区分了空间分辨率与数值稳定性两件事。","At dx=2 m and dt=0.2 ms, raise f₀ from 30 Hz to 60 Hz (ppw drops from 50 to 25, still ≥10) and to 80 Hz (ppw=18.75) with small errors; then increase dx to 6 m at f₀=70 Hz (ppw≈7.1<10) and watch both α₁ and R errors grow (dispersion broadening); restore dx/f₀ and confirm the errors fall — keeping dx constant while changing f₀ leaves CFL unchanged; increasing dx from 2 to 6 at fixed dt and α₁ lowers CFL from 0.45 to 0.15.")],
  notes:[],
  controls:[
    {id:"dx",label:L("网格距","Grid spacing"),unit:"m",min:1,max:6,step:0.25,value:2},
    {id:"dt",label:L("时间步","Time step"),unit:"ms",min:0.05,max:1.5,step:0.05,value:0.2},
    {id:"f0",label:L("子波主频","Wavelet frequency"),unit:"Hz",min:10,max:80,step:5,value:30},
    {id:"x",label:L("炮检距","Offset"),unit:"m",min:0,max:600,step:20,value:200}
  ],
  presets:[
    {label:L("标准模型","Standard model"),values:{dx:2,dt:0.2,f0:30,x:200}},
    {label:L("细网格示例","Fine-grid example"),values:{dx:1.5,dt:0.1,f0:25,x:120}},
    {label:L("欠采样","Undersampled"),values:{dx:6,dt:0.3,f0:70,x:400}}
  ],
  scene:L("震源—界面—检波器射线几何与子波传播示意","Source–interface–receiver ray geometry and wavelet propagation"),
  plot:L("解析与数值走时随炮检距变化曲线","Analytic and modelled traveltime versus offset"),
  animate:true,
  compute({dx,dt,f0,x}, t) {
    const a1 = 3000, r1 = 2500;
    const a2 = 4500, r2 = 2700;
    const h = 600;

    const dt_s = dt * 1e-3;
    const lambda1 = a1 / f0;
    const ppw = lambda1 / dx;
    const cfl = Math.max(a1, a2) * dt_s / dx;
    const stable = cfl <= Math.SQRT1_2;
    const good = ppw >= 10 && stable;

    const dispFactor = 1 + 0.35 / (ppw * ppw);
    const v1_num = a1 / dispFactor;

    const path = Math.sqrt(x * x + 4 * h * h);
    const t_ref = path / a1;
    const t_num = path / v1_num;
    const a1_fit = path / t_num;
    const vel_err = Math.abs(a1_fit - a1) / a1 * 100;

    const Z1 = r1 * a1, Z2 = r2 * a2;
    const R_true = (Z2 - Z1) / (Z2 + Z1);
    const amp_loss = 1 - 0.22 * Math.exp(-(ppw - 5) / 3) * Math.pow(Math.min(1, 5 / Math.max(ppw, 5)), 2);
    const R_meas = R_true * amp_loss;
    const a2_from_R = a1 * r1 * (1 + R_meas) / (r2 * (1 - R_meas));
    const a2_err = Math.abs(a2_from_R - a2) / a2 * 100;

    const pts = [], ptsNum = [];
    for (let i = 0; i <= 60; i++) {
      const xi = i * 10;
      const p = Math.sqrt(xi * xi + 4 * h * h);
      pts.push([xi, p / a1]);
      ptsNum.push([xi, p / v1_num]);
    }

    const xs = [0, 200, 400];
    let sx2 = 0, st2 = 0, sxx = 0, sxt = 0;
    const n = xs.length;
    for (let i = 0; i < n; i++) {
      const X2 = xs[i] * xs[i] * 1e-6;
      const tt = Math.sqrt(xs[i] * xs[i] + 4 * h * h) / v1_num;
      const T2 = tt * tt;
      sx2 += X2; st2 += T2; sxx += X2 * X2; sxt += X2 * T2;
    }
    const slope = (n * sxt - sx2 * st2) / (n * sxx - sx2 * sx2);
    const a1_from_slope = 1 / Math.sqrt(Math.max(slope, 1e-12) * 1e-6);

    return {
      metrics:[
        [L("反演 α₁","Inverted α₁"), stable ? a1_fit.toFixed(2) : L("失稳","N/A"), stable ? "m/s" : ""],
        [L("每波长点数","Points/λ"), ppw.toFixed(1), ""],
        [L("理论反射系数 R","Theoretical R"), R_true.toFixed(4), ""],
        [L("模型反射系数","Modelled R"), stable ? R_meas.toFixed(4) : L("失稳","N/A"), ""]
      ],
      insight: !stable ? L("CFL=" + cfl.toFixed(3) + " 超出二维稳定上限 1/√2，已隐藏经验估计与反演值，仅显示解析参考。将时间步减至 " + (1000*dx/(a2*Math.sqrt(2))).toFixed(3) + " ms 以下。","CFL = " + cfl.toFixed(3) + " exceeds the 2-D stability limit 1/√2. Only analytical references are shown. Reduce the time step below " + (1000*dx/(a2*Math.sqrt(2))).toFixed(3) + " ms.") : L(`λ=α₁/f₀=${lambda1.toFixed(0)} m，每波长 ${ppw.toFixed(1)} 点；CFL=${cfl.toFixed(3)}（稳定限 0.707）。x=${x.toFixed(0)} m 处解析走时 ${t_ref.toFixed(3)} s、经验频散走时 ${t_num.toFixed(3)} s，反演 α₁=${a1_fit.toFixed(2)} m/s（误差 ${vel_err.toFixed(3)}%）；由振幅比 R 反演 α₂=${a2_from_R.toFixed(0)} m/s（误差 ${a2_err.toFixed(1)}%）。由 t²–x² 斜率反算得 α₁=${a1_from_slope.toFixed(2)} m/s。${good ? "满足采样与稳定条件。" : "未达每波长≥10点或稳定性要求，结果不可靠。"}`,
        `λ=α₁/f₀=${lambda1.toFixed(0)} m, ${ppw.toFixed(1)} points per wavelength; CFL=${cfl.toFixed(3)} (stable limit 0.707). At x=${x.toFixed(0)} m, analytic traveltime ${t_ref.toFixed(3)} s and modelled ${t_num.toFixed(3)} s, inverting α₁=${a1_fit.toFixed(2)} m/s (error ${vel_err.toFixed(3)}%); amplitude-ratio inversion gives α₂=${a2_from_R.toFixed(0)} m/s (error ${a2_err.toFixed(1)}%). The t²–x² slope recovers α₁=${a1_from_slope.toFixed(2)} m/s. ${good ? "Sampling and CFL checks pass." : "Fails the ≥10 points-per-wavelength or stability requirement; results are unreliable."}`),
      chart:{
        x:L("炮检距 x (m)","Offset x (m)"),
        y:L("走时 t (s)","Traveltime t (s)"),
        series:[
          {name:L("解析走时","Analytic t"),points:pts,color:"#2563eb"},
          ...(stable ? [{name:L("经验频散走时","Dispersion model"),points:ptsNum,color:"#db602a",dash:true}] : [])
        ],
        markers:[{x:x, y:t_ref, label:L("当前","now")}]
      },
      paint(g) {
        const surfY = 62, intfY = 196;
        g.rect(20, surfY, 560, intfY - surfY, "#edf4ff");
        g.rect(20, intfY, 560, 300 - intfY, "#f0f5f9");
        g.line(20, surfY, 580, surfY, "#192f4b", 2);
        g.line(20, intfY, 580, intfY, "#008678", 3);
        g.text(300, 34, L("地表 (z=0)","Surface (z=0)"), "#192f4b", 17);
        g.text(300, intfY + 24, L("界面 z=h","Interface z=h"), "#008678", 17);

        const srcX = 80;
        g.circle(srcX, surfY - 2, 7, "#db602a", "#192f4b", 2);
        g.text(srcX, surfY - 22, L("震源","Src"), "#db602a", 16);

        const scaleX = 440 / 600;
        const recX = Math.min(576, srcX + x * scaleX);
        g.arrow(recX, surfY - 2, recX, surfY + 14, "#854bc7", 2.5);
        g.text(Math.min(540, recX + 4), surfY - 22, L("检波","Rec"), "#854bc7", 16);

        const reflX = (srcX + recX) / 2;
        g.circle(reflX, intfY, 6, "#008678", "#192f4b", 2);
        g.line(srcX, surfY + 2, reflX, intfY - 3, "#2563eb", 2.5, false);
        g.line(reflX, intfY - 3, recX, surfY + 2, "#db602a", 2.5, false);

        const phase = Math.min(1, Math.max(0,t));
        const segDown = Math.hypot(reflX - srcX, intfY - surfY);
        const segUp = Math.hypot(recX - reflX, surfY - intfY);
        const frac = segDown / (segDown + segUp + 1e-9);
        let wx, wy;
        if (phase < frac) {
          const k = phase / frac;
          wx = srcX + (reflX - srcX) * k;
          wy = surfY + (intfY - surfY) * k;
        } else {
          const k = (phase - frac) / (1 - frac + 1e-9);
          wx = reflX + (recX - reflX) * k;
          wy = intfY + (surfY - intfY) * k;
        }
        g.circle(wx, wy, 9, "rgba(219,96,42,0.22)", "#db602a", 2);
        g.circle(wx, wy, 4, "#db602a", "none", 0);

        g.text(60, (surfY + intfY) / 2, "α₁", "#2563eb", 16);
        g.text(60, intfY + 44, "α₂", "#db602a", 16);
        g.arrow(566, surfY, 566, intfY, "#192f4b", 2);
        g.text(548, (surfY + intfY) / 2, "h", "#192f4b", 16);

        const cflShow = Math.max(a1, a2) * dt_s / dx;
        const ppwShow = (a1 / f0 / dx).toFixed(1);
        g.text(150, 284, L("每波长点数","PPW") + " " + ppwShow, "#192f4b", 16);
        g.text(400, 284, "CFL " + cflShow.toFixed(3) + " · " + (stable ? L("稳定","stable") : L("不稳定","unstable")),
          stable ? "#008678" : "#db602a", 16);
      }
    };
  },
  quiz:{
    q:L("同一模型下把子波主频从 30 Hz 提到 60 Hz 而 dx=2 m 不变，最直接的结果是？","For the same model, doubling the wavelet frequency from 30 Hz to 60 Hz at fixed dx=2 m most directly causes:"),
    options:[
      L("每波长点数增加，走时误差减小","Points per wavelength increase and traveltime error decreases"),
      L("每波长点数由50减为25，仍满足 ppw≥10，CFL 不变","Points per wavelength drop from 50 to 25, still ≥10, and CFL is unchanged"),
      L("反射系数解析值改变，因为 R 依赖频率","The analytic reflection coefficient changes because R depends on frequency")
    ],
    correct:1,
    why:L("每波长点数 ppw=α₁/(f₀·dx)，f₀ 翻倍则 ppw 减半。CFL 与 f₀ 无关故不变，且 ppw=25 仍满足 ppw≥10 的空间分辨率判据，因此走时与 R 误差仍很小——这正说明数值稳定性与空间分辨率是两件独立的事。解析 R 只由阻抗 ρ₁α₁、ρ₂α₂ 决定，与频率无关。","Points per wavelength ppw=α₁/(f₀·dx); doubling f₀ halves ppw. CFL is independent of f₀ so it is unchanged, and 25 points per wavelength still meet the ≥10 rule. Resolution and stability are separate. Analytic R depends only on impedances ρ₁α₁ and ρ₂α₂, not on frequency.")
  }
}));

