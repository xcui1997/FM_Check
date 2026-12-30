register("4.1", L => ({
  question:L("两层介质中折射定律如何决定走时？","How does Snell’s law govern travel time across two layers?"),
  intro:L("震源在上层，接收点在下层，射线在水平界面上折射。改变两层速度、层厚或水平距离，观察入射角与折射角如何按 sin i₁/v₁ = sin i₂/v₂ 变化，并核对实际走时是否与 Snell 定律的预估值一致。","A source lies in the upper layer and a receiver in the lower layer; the ray refracts at a flat interface. Vary the two speeds, layer thickness, or horizontal distance to see how incidence and refraction angles follow sin i₁/v₁ = sin i₂/v₂, and check whether the actual travel time matches the Snell-law estimate."),
  formula:"sin i₁/v₁ = sin i₂/v₂ = p",
  derivation:L("设界面水平，上层速度 v₁、源深 h，下层速度 v₂、接收点垂向深度同为 h，水平距离为 D。射线在界面折点横坐标为 x，则走时 τ(x)=√(h²+x²)/v₁+√(h²+(D−x)²)/v₂。对 x 求导并令 dτ/dx=0 得 sin i₁/v₁=sin i₂/v₂，其中 i₁、i₂ 均从界面法线量起，p 为水平慢度。求解该方程得到唯一折点位置，再代回即得最小走时，可与图中极小值对照。","The interface is flat; the upper layer has speed v₁ and source depth h, while the lower layer has speed v₂ and a receiver at the same vertical depth h, separated horizontally by D. If the ray bends at interface offset x, the travel time is τ(x)=√(h²+x²)/v₁+√(h²+(D−x)²)/v₂. Differentiating τ with respect to x and setting dτ/dx=0 yields sin i₁/v₁=sin i₂/v₂, where both angles are measured from the interface normal and p is the horizontal slowness. Solving this equation gives a unique bend point, whose time is the minimum and can be checked against the curve shown."),
  limits:L("假设分界面水平，两层各向同性均匀，射线为高频直线段，忽略弯曲、衰减和反射。要求 v₁、v₂>0 且 D≥0。当 v₂>v₁ 且 sin i₁ 达到 v₁/v₂ 时，折射角恰好为 90°，射线沿界面滑行，这就是临界情形；超过临界后普通透射波不复存在，本模型只讨论入射角不超过临界的情形。","Assumes a flat interface, homogeneous isotropic layers, straight high-frequency rays, ignoring bending, attenuation, and reflections. Requires v₁, v₂>0 and D≥0. When v₂>v₁ and sin i₁ reaches v₁/v₂, the refraction angle is exactly 90° and the ray travels along the interface; that is the critical case. Beyond critical incidence no ordinary transmitted ray exists; this model considers only incidence angles up to critical."),
  steps:[L("取 v₁=6 km/s、v₂=8 km/s、h=10 km、D=12 km，读出折点横坐标 x 与两角，验证 sin i₁/6=sin i₂/8，并与图中走时极小值核对。","Set v₁=6 km/s, v₂=8 km/s, h=10 km, D=12 km. Read the bend offset x and both angles, verify sin i₁/6=sin i₂/8, and compare the result with the travel-time minimum in the plot."),L("取 v₁=8 km/s、v₂=4 km/s、h=10 km、D=10 km，观察下层变慢时折射角如何小于入射角，说明射线为何更贴向法线，并核对 sin i₁/8=sin i₂/4。","Set v₁=8 km/s, v₂=4 km/s, h=10 km, D=10 km. Observe how the refraction angle becomes smaller than the incidence angle when the lower layer is slower, explain why the ray bends toward the normal, and check sin i₁/8=sin i₂/4."),L("保持 v₁=6 km/s、v₂=8 km/s 不变，把 D 从 4 km 拖到 18 km，记录折点 x、入射角和水平慢度 p 的变化方向，判断 p 是否随 D 单调增大。","Keep v₁=6 km/s and v₂=8 km/s fixed, drag D from 4 km to 18 km. Record how the bend offset x, incidence angle, and horizontal slowness p change, and judge whether p increases monotonically with D.")],
  notes:[],
  controls:[
    {id:"v1",label:L("上层速度","Upper speed"),unit:"km/s",min:2,max:8,step:0.1,value:6},
    {id:"v2",label:L("下层速度","Lower speed"),unit:"km/s",min:2,max:8,step:0.1,value:8},
    {id:"h",label:L("层厚","Layer thickness"),unit:"km",min:2,max:20,step:0.5,value:10},
    {id:"D",label:L("水平距离","Horizontal distance"),unit:"km",min:2,max:20,step:0.2,value:12}
  ],
  presets:[
    {label:L("快下伏层","Fast lower layer"),values:{v1:6,v2:8,h:10,D:18}},
    {label:L("慢下伏层","Slow lower layer"),values:{v1:8,v2:4,h:10,D:10}}
  ],
  scene:L("两层折射几何","Two-layer refraction geometry"),
  plot:L("走时随折点位置的曲线","Travel time versus bend offset"),
  animate:false,
  compute({v1,v2,h,D}){
    const z=h;
    function tauAt(x){
      return Math.hypot(h,x)/v1 + Math.hypot(z,D-x)/v2;
    }

    // Find the ray parameter p = sin i1 / v1 that satisfies the two-point
    // boundary problem for the actual bend offset. Combine the geometry:
    // tan i1 = x/h, tan i2 = (D-x)/z, and sin i1/v1 = sin i2/v2.
    // Use a robust golden-section search on tau over x in [0,D].
    function goldenSection(){
      let lo=0, hi=D;
      const gr=0.6180339887498949;
      let c=hi-gr*(hi-lo);
      let d=lo+gr*(hi-lo);
      let fc=tauAt(c);
      let fd=tauAt(d);
      for(let k=0;k<80;k++){
        if(fc<fd){
          hi=d; d=c; fd=fc;
          c=hi-gr*(hi-lo);
          fc=tauAt(c);
        }else{
          lo=c; c=d; fc=fd;
          d=lo+gr*(hi-lo);
          fd=tauAt(d);
        }
      }
      return (lo+hi)/2;
    }

    const xopt=goldenSection();
    const tauOpt=tauAt(xopt);
    const aOpt=Math.hypot(h,xopt);
    const bOpt=Math.hypot(z,D-xopt);

    // sin of angles measured from the normal
    const sin1=xopt/aOpt;
    const sin2=(D-xopt)/bOpt;
    const pFromUpper=sin1/v1;
    const pFromLower=sin2/v2;

    const i1=Math.asin(Math.max(-1,Math.min(1,sin1)));
    const i2=Math.asin(Math.max(-1,Math.min(1,sin2)));
    const deg1=i1*180/Math.PI;
    const deg2=i2*180/Math.PI;
    const critAngle=(v2>v1)?Math.asin(v1/v2)*180/Math.PI:NaN;

    const N=121;
    const pts=[];
    for(let k=0;k<N;k++){
      const xs=D*k/(N-1);
      pts.push([xs,tauAt(xs)]);
    }

    const metrics=[
      [L("最小走时","Min travel time"),tauOpt.toFixed(3),"s"],
      [L("入射角 i₁","Incidence i₁"),deg1.toFixed(1),"°"],
      [L("折射角 i₂","Refraction i₂"),deg2.toFixed(1),"°"]
    ];

    let insight;
    if(v2>v1 && !isNaN(critAngle)){
      const pCrit=1/v2;
      insight=L(
        "临界角 "+critAngle.toFixed(1)+"°，临界慢度 "+pCrit.toFixed(4)+" s/km。当前折射角 "+deg2.toFixed(1)+"°，距掠射还差 "+(90-deg2).toFixed(1)+"°。折点 x≈"+xopt.toFixed(2)+" km，p="+pFromUpper.toFixed(4)+" s/km。",
        "Critical angle "+critAngle.toFixed(1)+"°, critical slowness "+pCrit.toFixed(4)+" s/km. Refraction at "+deg2.toFixed(1)+"° is "+(90-deg2).toFixed(1)+"° short of grazing. Bend x≈"+xopt.toFixed(2)+" km, p="+pFromUpper.toFixed(4)+" s/km."
      );
    }else{
      insight=L("折点 x≈"+xopt.toFixed(2)+" km，sin i₁/v₁="+pFromUpper.toFixed(4)+" 与 sin i₂/v₂="+pFromLower.toFixed(4)+" 数值相等，走时 "+tauOpt.toFixed(3)+" s。","Bend at x≈"+xopt.toFixed(2)+" km, sin i₁/v₁="+pFromUpper.toFixed(4)+" equals sin i₂/v₂="+pFromLower.toFixed(4)+", travel time "+tauOpt.toFixed(3)+" s.");
    }

    return {
      metrics,
      insight,
      chart:{
        x:L("折点水平偏移 (km)","Bend offset (km)"),
        y:L("走时 (s)","Travel time (s)"),
        series:[{name:L("τ(x)","τ(x)"),points:pts,dots:false}],
        markers:[{x:xopt,y:tauOpt,label:L("极小","min")}]
      },
      paint(g){
        const W=600,H=320;
        const x0=60, x1=W-30, y0=44, y1=H-40;
        const ifaceY=(y0+y1)/2;
        const worldW=Math.max(D,1e-3);
        const pxPerKm=Math.min((x1-x0-20)/worldW,(ifaceY-y0-14)/h);
        const hPix=Math.min(ifaceY-y0-14, y1-ifaceY-14, h*pxPerKm);

        const xOf=km=>(x0+x1)/2+(km-D/2)*pxPerKm;
        const srcX=xOf(0), recX=xOf(D), bendX=xOf(xopt);
        const srcY=ifaceY-hPix, recY=ifaceY+hPix;

        g.rect(x0,y0,x1-x0,ifaceY-y0,"#edf4ff","none",0);
        g.rect(x0,ifaceY,x1-x0,y1-ifaceY,"#f0f5f9","none",0);
        g.line(x0,ifaceY,x1,ifaceY,"#192f4b",2,false);

        g.text(x0+8,ifaceY-16,L("v₁="+v1.toFixed(1),"v₁="+v1.toFixed(1)),"#2563eb",16,"left");
        g.text(x0+8,ifaceY+20,L("v₂="+v2.toFixed(1),"v₂="+v2.toFixed(1)),"#db602a",16,"left");

        g.line(bendX,ifaceY-30,bendX,ifaceY+30,"#854bc7",2,true);

        g.line(srcX,srcY,bendX,ifaceY,"#2563eb",3,false);
        g.line(bendX,ifaceY,recX,recY,"#db602a",3,false);

        g.circle(srcX,srcY,5,"#2563eb","#192f4b",2);
        g.circle(recX,recY,5,"#db602a","#192f4b",2);
        g.circle(bendX,ifaceY,5,"#008678","#192f4b",2);

        // Draw angle arcs that respect the ray directions measured from
        // the upward/downward normal at the bend point.
        const R=22;
        const arcStep=8;

        const drawAngleArc=(normalSign, rayDirX, rayDirY, color)=>{
          const points=[];
          // Starting point: from bend along the normal
          points.push([bendX, ifaceY+normalSign*R]);
          const cosPhi=normalSign>0?1:-1;
          for(let k=1;k<=arcStep;k++){
            const a=k/arcStep; // 0..1
            // Rotate the normal vector toward the ray direction by fraction a
            let nx=0, ny=normalSign;
            let ux=rayDirX, uy=rayDirY;
            const ll=Math.hypot(ux,uy)||1;
            ux/=ll; uy/=ll;
            const dot=nx*ux+ny*uy;
            const cross=nx*uy-ny*ux;
            const phi=Math.atan2(cross,dot);
            const theta=phi*a;
            const cx=bendX + (Math.cos(theta)*nx - Math.sin(theta)*ny)*R;
            const cy=ifaceY + (Math.sin(theta)*nx + Math.cos(theta)*ny)*R;
            points.push([cx,cy]);
          }
          g.path(points,color,2);
        };

        const upperDirX=srcX-bendX, upperDirY=srcY-ifaceY;
        drawAngleArc(-1, upperDirX, upperDirY, "#2563eb");

        const lowerDirX=recX-bendX, lowerDirY=recY-ifaceY;
        drawAngleArc(1, lowerDirX, lowerDirY, "#db602a");

        // Wavefront ticks along each ray segment to suggest propagation.
        const drawTicks=(ax,ay,bx,by,color)=>{
          const dx=bx-ax, dy=by-ay, len=Math.hypot(dx,dy)||1;
          const px=-dy/len*7, py=dx/len*7;
          for(let k=1;k<=4;k++){
            const f=k/5;
            const fx=ax+dx*f, fy=ay+dy*f;
            g.line(fx-px,fy-py,fx+px,fy+py,color,2,true);
          }
        };
        drawTicks(srcX,srcY,bendX,ifaceY,"#2563eb");
        drawTicks(bendX,ifaceY,recX,recY,"#db602a");

        // Labels for angles, positioned away from the normal so they do not
        // overlap each other or the normal marking.
        g.text(bendX-30,ifaceY-24,"i₁","#2563eb",16,"right");
        g.text(bendX+30,ifaceY+26,"i₂","#db602a",16,"left");

        g.text((x0+x1)/2,y1+20,L("青点为按 Snell 定律确定的最优折点","Teal dot = optimal bend point from Snell’s law"),"#192f4b",16,"center");
      }
    };
  },
  quiz:{
    q:L("设 v₁=6 km/s、v₂=8 km/s。若入射角恰好等于临界角 arcsin(6/8)≈48.6°，折射角为多少？","With v₁=6 km/s and v₂=8 km/s, if the incidence angle is exactly the critical angle arcsin(6/8)≈48.6°, what is the refraction angle?"),
    options:[
      L("45°","45°"),
      L("90°","90°"),
      L("60°","60°")
    ],
    correct:1,
    why:L("临界时 sin i₂ = sin i₁·v₂/v₁ = (6/8)·(8/6)=1，所以 i₂=90°，透射射线沿界面滑行。这只有在下层更快时才会发生。","At critical incidence, sin i₂ = sin i₁·v₂/v₁ = (6/8)·(8/6)=1, so i₂=90° and the transmitted ray travels along the interface. This can only occur when the lower layer is faster.")
  }
}));

;
register("4.2", L => ({
  question: L("分层与梯度介质中射线怎样折返？", "Where do rays turn in a depth-dependent velocity model?"),
  intro: L("把地下三层水平地层想成不同速度的跑道，射线斜穿时每层折角不同，最后折回地面。拖动射线参数 p 与层厚，看出射距离 X 和双程走时 T 如何随 p 变化；再切到线性梯度，用 N 层阶梯逼近真正的圆弧射线，检验半径 R=1/(bp)。", "Picture three horizontal layers as tracks of different speed; a ray bends at each interface and returns to the surface. Vary ray parameter p and layer thickness to see how offset X and two-way time T respond, then switch to a linear gradient and fit N thin layers against the exact circular ray of radius R=1/(bp)."),
  formula: "X(p)=2Σ h_i p /η_i,  T(p)=2Σ h_i /(v_i² η_i),  η_i=√(1/v_i²−p²),  R=1/(bp)",
  derivation: L("射线参数 p=sinθ/v 在水平层状介质中守恒，θ 是射线与竖直方向的夹角。第 i 层慢度 u_i=1/v_i，竖直慢度 η_i=√(u_i²−p²)，单程水平位移 Δx_i=h_i p/η_i，单程走时 Δt_i=h_i/(v_i² η_i)；因下行再返回，X 与 T 取两倍单程和。线性梯度 v=a+bz 的连续解是圆心在 (x₀,−a/b)、半径 R=1/(bp) 的圆弧；把总厚 H 切成 N 层等厚、取各层带中速度，p 不变地逐层折角求和即逼近真实圆弧。本实验只计算到 H 处再对称反射的双程，不是层内自然回折。用本实验改变 p、dz、b、N，检查阶梯射线边界是否贴合 R 圆弧。", "Ray parameter p=sinθ/v is conserved in horizontal layers with θ measured from vertical. Layer i has slowness u_i=1/v_i and vertical slowness η_i=√(u_i²−p²), giving one-way offset Δx_i=h_i p/η_i and one-way time Δt_i=h_i/(v_i² η_i); the ray goes down and back, so X and T are twice the one-way sums. A linear gradient v=a+bz has the exact circular ray centered at (x₀,−a/b) with radius R=1/(bp). Slicing total thickness H into N equal layers at mid-layer speeds and summing bends at fixed p approximates that circle. The experiment only computes the down-going path to H and reflects symmetrically for the two-way leg, not natural turning inside the gradient. Vary p, dz, b and N and check the staircase against R."),
  limits: L("假设水平分层，在 H 处对称反射，忽略绕射和衰减；沿程必须 pv<1。梯度模式 b>0、p>0 时半径 R=1/(bp)，p 有效值不超过 0.97/(a+bH)，所以在 H 以上不发生自然回折。平滑梯度且远离临界时，中点分层法的走时和距离误差随 N 增大而减小；b=0 时无有限半径，射线退化为直线。", "Assumes horizontal layering, symmetric reflection at H, neglecting diffraction and attenuation; pv<1 along the path. For gradient mode b>0, p>0 radius R=1/(bp) with p effectively capped at 0.97/(a+bH), so no natural turning above H. For smooth gradients away from criticality, mid-layer staircase time and distance errors decrease as N increases; b=0 gives no finite radius and straight rays."),
  steps: [
    L("先选 b=0，取层厚 1 km、层速 2/3/4 km/s、p=0.10 s/km，读左侧 X 是否约为 1.91 km，并与右图 X(p) 曲线上 p=0.10 的点对齐。", "First select b=0, set dz=1 km, speeds 2/3/4 km/s and p=0.10 s/km; check that X reads about 1.91 km and matches the point p=0.10 on the right X(p) curve."),
    L("固定层速 2/3/4 与 p=0.12，把 dz 从 0.5 增到 2，确认 X 与 T 都随 dz 线性放大 4 倍。", "Hold speeds at 2/3/4 km/s and p=0.12 s/km, sweep dz from 0.5 to 2 km and confirm both X and T scale by 4."),
    L("设 dz=1 km、b=0.5 s⁻¹、p=0.1 s/km，圆弧半径 R=20 km。比较 N=4 和 64 时的水平距离误差，说明为何图上即使看不出差别，数值仍会变。","Set dz = 1 km, b = 0.5 s⁻¹ and p = 0.1 s/km, so the arc radius is 20 km. Compare the offset errors at N = 4 and 64. Why do the numbers change even if the curves look identical?")
  ],
  notes: [
    L("三层模型里 p 固定即各层折角固定（Snell）。p=0.10 s/km、v=(2,3,4) km/s 给 u=(0.5,0.333,0.25) s/km，η=(0.490,0.318,0.229) s/km，每 km 层厚单程水平位移 p/η=(0.204,0.314,0.437) km，h=1 km 时 X=2×(0.204+0.314+0.437)=1.91 km；p 逼近 1/v_max=0.25 s/km 时 η 趋于零、X 与 T 剧增，故须限制 p<1/v_max 避免虚根。", "In the layered model p fixes every bend by Snell. With p=0.10 s/km and v=(2,3,4) km/s we get u=(0.5,0.333,0.25) s/km, η=(0.490,0.318,0.229) s/km, so each 1 km layer gives one-way offset p/η=(0.204,0.314,0.437) km; at h=1 km X=2×(0.204+0.314+0.437)=1.91 km. As p approaches 1/v_max=0.25 s/km the η vanish and X, T diverge, so keep p<1/v_max to avoid imaginary roots."),
    L("线性梯度 v=a+bz 切成 N 层，每层厚 dzz=H/N，速度取带中值 a+b·z_j，p 不变故 θ_j=arcsin(p v_j)。阶梯近似与半径 R=1/(bp) 的圆弧可能只差不到一个像素，以水平距离误差为准；b 单位 s⁻¹、p 单位 s/km，bp 单位 km⁻¹，R 单位 km，量纲自洽。", "A linear gradient v=a+bz sliced into N layers of thickness dzz=H/N with mid-layer speed a+b·z_j keeps p fixed so θ_j=arcsin(p v_j). The staircase can lie within one pixel of the arc of radius R=1/(bp), so compare the numerical offset errors. Units: b in s⁻¹, p in s/km, so bp is km⁻¹ and R is km.")
  ],
  controls: [
    { id: "p", label: L("射线参数", "Ray parameter"), unit: "s/km", min: 0.05, max: 0.23, step: 0.01, value: 0.1 },
    { id: "dz", label: L("层厚", "Layer thickness"), unit: "km", min: 0.5, max: 2, step: 0.1, value: 1 },
    { id: "b", label: L("梯度 b", "Gradient b"), unit: "s⁻¹", min: 0, max: 1, step: 0.1, value: 0.5 },
    { id: "N", label: L("分层数 N", "Layers N"), unit: "", min: 4, max: 64, step: 4, value: 32 }
  ],
  presets: [
    { label: L("三层 2-3-4", "Layers 2-3-4"), values: { p: 0.1, dz: 1, b: 0, N: 32 } },
    { label: L("浅射线", "Shallow p"), values: { p: 0.14, dz: 1, b: 0.6, N: 16 } },
    { label: L("陡射线", "Steep p"), values: { p: 0.06, dz: 1.5, b: 0.4, N: 64 } }
  ],
  scene: L("三层折射射线路径与线性梯度圆弧", "Three-layer refracted path and gradient circular arc"),
  plot: L("出射距离 X 随射线参数 p 的变化", "Offset X versus ray parameter p"),
  animate: false,
  compute({ p, dz, b, N }, t) {
    const vFixed = [2, 3, 4];
    const uFixed = vFixed.map(vi => 1 / vi);
    const vmax = Math.max(...vFixed);
    const pSafe = Math.min(p, 0.97 / vmax);

    const eta = uFixed.map(ui => Math.sqrt(Math.max(ui * ui - pSafe * pSafe, 1e-12)));
    let Xs = 0, Ts = 0;
    for (let i = 0; i < 3; i++) {
      Xs += pSafe * dz / eta[i];
      Ts += dz / (vFixed[i] * vFixed[i] * eta[i]);
    }
    const X = 2 * Xs;
    const T = 2 * Ts;

    const H = 3 * dz;
    const useGrad = b > 0;
    const Nn = Math.round(N);
    const dzz = H / Nn;
    const a0 = 2;
    const vBottom = a0 + b * H;
    const pGrad = useGrad ? Math.min(pSafe, 0.97 / vBottom) : pSafe;
    const R = useGrad ? 1 / (b * pGrad) : Infinity;

    let Xg = 0, Tg = 0;
    const stepPts = [[0, 0]];
    let dep = 0;
    for (let j = 0; j < Nn; j++) {
      const zj = dep + dzz / 2;
      const vj = a0 + b * zj;
      const uj = 1 / vj;
      const ej = Math.sqrt(Math.max(uj * uj - pGrad * pGrad, 1e-12));
      const dx = pGrad * dzz / ej;
      Xg += dx;
      Tg += dzz / (vj * vj * ej);
      dep += dzz;
      stepPts.push([Xg, dep]);
    }
    const Xg2 = 2 * Xg;
    const Tg2 = 2 * Tg;

    let xcArc = 0, zTurn = 0, xEnd = 0;
    let Xarc = 0;
    if (useGrad) {
      const arcX = (q, z) => (Math.sqrt(1 - (q * a0) ** 2) - Math.sqrt(1 - (q * (a0 + b * z)) ** 2)) / (b * q);
      zTurn = H;
      xEnd = arcX(pGrad, H);
      Xarc = 2 * xEnd;
    }

    const pList = [];
    const pmaxPlot = useGrad ? 0.97 / (a0 + b * H) : 0.97 / vmax;
    const arcX = (q, z) => (Math.sqrt(1 - (q * a0) ** 2) - Math.sqrt(1 - (q * (a0 + b * z)) ** 2)) / (b * q);
    for (let k = 0; k <= 40; k++) {
      const pk = pmaxPlot * k / 40;
      if (pk <= 0) continue;
      if (useGrad) {
        const Rk = 1 / (b * pk);
        const cT = Math.sqrt(Math.max(1 - Math.pow((H - Rk) / Rk, 2), 0));
        pList.push([pk, 2 * (arcX(pk, H))]);
      } else {
        let xk = 0;
        for (let i = 0; i < 3; i++) {
          const ek = Math.sqrt(Math.max(uFixed[i] * uFixed[i] - pk * pk, 1e-12));
          xk += pk * dz / ek;
        }
        pList.push([pk, 2 * xk]);
      }
    }
    const xCurX = useGrad ? Xarc : X;
    const plotMaxX = pList.reduce((m, q) => Math.max(m, q[1]), 0);
    const maxXVal = Math.max(xCurX, X, plotMaxX, 2);
    const yLimMax = Math.ceil(maxXVal * 1.35);

    const insight = useGrad
      ? L("梯度模式 p=" + pGrad.toFixed(2) + " s/km，解析半径 R=" + R.toFixed(1) + " km，连续圆弧出射 X=" + Xarc.toFixed(6) + " km；N=" + Nn + " 层阶梯给出 " + Xg2.toFixed(6) + " km（相对差 " + (Math.abs(Xg2 - Xarc) / Math.max(Xarc, 1e-6) * 100).toFixed(5) + "%），增大 N 收敛。", "Gradient mode p=" + pGrad.toFixed(2) + " s/km: analytic R=" + R.toFixed(1) + " km, arc offset X=" + Xarc.toFixed(6) + " km; N=" + Nn + " staircase layers give " + Xg2.toFixed(6) + " km (" + (Math.abs(Xg2 - Xarc) / Math.max(Xarc, 1e-6) * 100).toFixed(5) + "% off), converging as N grows.")
      : L("三层 p=" + pSafe.toFixed(2) + " s/km、总厚 " + H.toFixed(1) + " km 时 X=" + X.toFixed(2) + " km、T=" + T.toFixed(2) + " s；p 接近 1/v_max=" + (1 / vmax).toFixed(2) + " s/km 时 η 变小、X 与 T 同时剧增。", "Three layers at p=" + pSafe.toFixed(2) + " s/km, total depth " + H.toFixed(1) + " km give X=" + X.toFixed(2) + " km, T=" + T.toFixed(2) + " s; as p nears 1/v_max=" + (1 / vmax).toFixed(2) + " s/km the η shrink and both X and T grow rapidly.");

    return {
      metrics: [
        [Math.abs((useGrad?pGrad:pSafe)-p)>1e-10 ? L("p 已截限","Clipped p") : L("有效 p","Effective p"), (useGrad?pGrad:pSafe).toFixed(4), "s/km"],
        [L("出射距离 X", "Offset X"), (useGrad ? Xarc : X).toFixed(2), "km"],
        [L("双程走时 T", "Two-way T"), (useGrad ? Tg2 : T).toFixed(2), "s"],
        [useGrad ? L("圆弧半径 R", "Arc radius R") : L("总厚度 H", "Total H"), useGrad ? R.toFixed(1) : H.toFixed(1), "km"],
        ...(useGrad ? [[L("距离误差 |ΔX|","Offset error |ΔX|"), (1000*Math.abs(Xarc-Xg2)).toPrecision(4), "m"]] : [])
      ],
      insight,
      chart: {
        x: L("射线参数 p (s/km)", "Ray parameter p (s/km)"),
        y: L("出射距离 X (km)", "Offset X (km)"),
        series: [
          { name: L("X(p)", "X(p)"), points: pList, dots: false }
        ],
        markers: [{ x: useGrad ? pGrad : pSafe, y: xCurX, label: "X" }],
        xlim: [0, pmaxPlot * 1.05],
        ylim: [0, yLimMax]
      },
      paint(g) {
        g.rect(12, 14, 576, 292, "#f8fbff", "#cfe0f5", 1);
        g.line(46, 284, 572, 284, "#192f4b", 2);
        g.line(46, 28, 46, 284, "#192f4b", 2);
        g.text(566, 300, L("水平距离 (km)", "Offset (km)"), "#192f4b", 16, "right");
        g.text(20, 30, L("深度 (km)", "Depth (km)"), "#192f4b", 16, "left");

        const totalH = H;
        const maxX = Math.max(useGrad ? Math.max(Xarc,Xg2)*1.28 : X*1.28, 4);
        const zSpan = useGrad ? Math.max(Math.min(R, totalH), totalH) : totalH;
        const zTop = 28, zBot = 284;
        const sx = Math.min(520 / maxX, (zBot - zTop) / zSpan);
        const sz = sx;
        const origin = 306 - 0.5*(useGrad ? Math.max(Xarc,Xg2) : X)*sx;
        const toX = xm => origin + xm * sx;
        const toY = zm => zTop + zm * sz;

        for (let i = 1; i <= 3; i++) {
          const zz = i * dz;
          if (zz <= zSpan + 1e-6) {
            g.line(46, toY(zz), 572, toY(zz), "#d9e6f5", 1, true);
          }
        }
        if (!useGrad) {
          g.text(52, toY(dz * 0.5), "v1=2", "#8aa0b6", 16, "left");
          g.text(52, toY(dz * 1.5), "v2=3", "#8aa0b6", 16, "left");
          g.text(52, toY(dz * 2.5), "v3=4", "#8aa0b6", 16, "left");
        } else {
          g.text(52, 62, "R=" + R.toFixed(1) + " km", "#854bc7", 16, "left");
          g.text(52, 87, "N=" + Nn, "#2563eb", 16, "left");
        }

        if (!useGrad) {
          let xc = 0, zc = 0;
          const down = [[0, 0]];
          for (let i = 0; i < 3; i++) {
            const dxh = pSafe / eta[i];
            xc += dxh * dz;
            zc += dz;
            down.push([xc, zc]);
          }
          const full = down.slice();
          let xm = xc, zm = zc;
          for (let i = 2; i >= 0; i--) {
            const dxh = pSafe / eta[i];
            xm += dxh * dz;
            zm -= dz;
            full.push([xm, zm]);
          }
          const scr = full.map(q => [toX(q[0]), toY(q[1])]);
          g.path(scr, "#2563eb", 2);
          g.circle(scr[0][0], scr[0][1], 4, "#2563eb");
          g.circle(scr[3][0], scr[3][1], 4, "#db602a");
          g.circle(scr[scr.length - 1][0], scr[scr.length - 1][1], 4, "#008678");
          g.text(scr[0][0] + 10, scr[0][1] + 14, "p=" + pSafe.toFixed(2), "#192f4b", 16, "left");
        } else {
          const K = 60;
          const arcPts = [];
          for (let k = 0; k <= K; k++) {
            const z = zTurn * k / K;
            const x = arcX(pGrad, z);
            arcPts.push([toX(x), toY(z)]);
          }
          g.path(arcPts, "#854bc7", 2);
          const arcPts2 = arcPts.map(q => [toX(2 * xEnd) - (q[0] - origin), q[1]]);
          g.path(arcPts2, "#854bc7", 2);

          const stepScr = stepPts.map(q => [toX(q[0]), toY(q[1])]);
          const stepFull = stepScr.slice();
          const lastX = stepPts[stepPts.length - 1][0];
          for (let k = stepScr.length - 2; k >= 0; k--) {
            stepFull.push([toX(2 * lastX) - (stepScr[k][0] - origin), stepScr[k][1]]);
          }
          g.path(stepFull, "#2563eb", 2, "none", true);
          g.circle(toX(xEnd), toY(zTurn), 4, "#db602a");
          g.circle(toX(0), toY(0), 4, "#008678");
          g.circle(toX(2 * xEnd), toY(0), 4, "#008678");
        }
      }
    };
  },
  quiz: {
    q: L("三层 v=(2,3,4) km/s、每层 1 km、p=0.1 s/km 时，双程出射距离 X 最接近？", "Three 1 km layers with v=(2,3,4) km/s and p=0.1 s/km; two-way offset X is closest to?"),
    options: [L("0.95 km", "0.95 km"), L("1.91 km", "1.91 km"), L("3.82 km", "3.82 km")],
    correct: 1,
    why: L("η≈(0.490,0.318,0.229) s/km，单程 Σ p/η ≈ 0.955 km，双程 X≈1.91 km。", "η≈(0.490,0.318,0.229) s/km gives one-way Σ p/η ≈ 0.955 km, so two-way X≈1.91 km.")
  }
}));

;
register("4.3", L => ({
  question:L("折合走时与 τ(p) 怎样互验？","How can we compare reduced travel time with intercept time τ(p)?"),
  intro:L("把走时曲线减去一条斜率为 1/v_red 的直线，陡坡就变成容易读的起伏；再把同一组走时按 τ＝T−pX 变换，其斜率就是负的水平距离。本实验只考虑两层底界的一次反射，其 T(X) 与 τ(p) 互为勒让德变换；T_red 只做斜率平移，代码没有直达波。","Subtracting a line of slope 1/v_red from a travel-time curve turns a steep ramp into a readable undulation; transforming the same travel times by τ＝T−pX makes the slope equal minus the horizontal distance. Here only the first-order reflection from the bottom of the two-layer model is considered; its T(X) and τ(p) are Legendre transforms of each other. T_red is only a slope shift, and the code has no direct wave."),
  formula:L("T_red(X)＝T(X)−X/v_red，τ(p)＝T−pX，dτ/dp＝−X，dT/dX＝p","T_red(X) = T(X) - X/v_red , τ(p) = T - pX , dτ/dp = -X , dT/dX = p"),
  derivation:L("在水平均匀两层介质中，射线参数 p＝sin i / v 取值于 0 到 1/v₂（v₂ 为下层速度），走时对水平距离的导数即 p（s/km）。对 p 求导 dτ/dp＝T′−X−pX′，用 T′＝pX′ 化简得 −X，所以 τ(p) 的切线斜率就是负的水平距离。折合走时只是减去斜率为 1/v_red 的直线，剩余斜率 p−1/v_red。实验用数值差分求 dτ/dp 并与真实 X 对照，再改变 v_red 观察折合曲线何时变平、何时仍倾斜。","In a horizontally homogeneous two-layer medium the ray parameter p = sin i / v runs from 0 to 1/v₂ (v₂ is the lower-layer speed), and the derivative of travel time with respect to horizontal distance is p (s/km). Differentiating τ with respect to p gives dτ/dp = T′ − X − pX′, which reduces to −X using T′ = pX′; hence the tangent slope of τ(p) is minus the horizontal distance. Reduced travel time only subtracts a line of slope 1/v_red, leaving slope p − 1/v_red. The experiment computes dτ/dp by finite difference, compares it with the true X, then varies v_red to see when the reduced curve flattens and when it stays tilted."),
  limits:L("模型假定界面水平、层内速度恒定、忽略地球曲率与地形，射线按 Snell 定律折射；临界角 p＝1/v₂ 处水平走时趋近无穷，因此滑块上限略低于它。折合速度是分析者任意选取的常数，不是任何层的物理速度，也不等于局部视速度。τ(p) 对低速带产生的影区只给出走时极值分支，网格过粗会低估数值微分误差。","The model assumes flat interfaces, constant velocity within each layer, and neglects Earth curvature and topography; rays refract by Snell's law. At the critical angle p = 1/v₂ the horizontal range diverges, so the slider stops just short of it. The reduction velocity is a freely chosen analysis constant, not a physical layer velocity and not the local apparent velocity. For shadow zones from low-velocity layers τ(p) provides only the travel-time extremum branch, and a coarse grid underestimates the differencing error."),
  steps:[
    L("把折合速度先调到 10.0 km/s，读靠近临界的远偏移反射支（p≈0.15）折合斜率，p−1/v_red≈+0.05 应为正；再调到 5.0 km/s，斜率为负，曲线明显下降，记下两次读数。","Set the reduction velocity to 10.0 km/s and read the reduced slope of the near-critical far-offset reflection branch (p≈0.15); p − 1/v_red ≈ +0.05 should be positive. Then set 5.0 km/s, the slope becomes negative and the curve clearly descends, noting both readings."),
    L("把 p 从 0.08 缓慢增到 0.15 s/km，读出 τ(p) 切线斜率的绝对值并与水平距离 X 对照，确认相对误差保持在 2% 以内；注意 p 接近 0.16 s/km 时距离快速增长。","Slowly raise p from 0.08 to 0.15 s/km, read the absolute tangent slope of τ(p), compare it with the horizontal distance X, and confirm the relative error stays within 2%; note the distance grows rapidly as p approaches 0.16 s/km.")
  ],
  notes:[
    L("折合速度只是你选的一把尺子，不是射线真正感受到的速度。把它调到某个震相的视速度，只会让该段走时曲线在这把尺子下变平；其他分支的斜率各自按 p−1/v_red 平移。因此在同一张图上，折合不会改变曲线的凹凸顺序，只改变整体的倾斜倾向。量纲上 v_red 取 km/s，1/v_red 得 s/km，才能与走时斜率 p 相减，不可把折合后的时间再当作物理走时去解释。","The reduction velocity is merely a ruler you choose, not a velocity the ray feels. Matching it to one phase's apparent velocity only flattens that branch under this ruler; other branches shift independently by p − 1/v_red. On a single plot, reduction preserves the sequence of concavity and changes only the overall tilt. Dimensionally v_red in km/s gives 1/v_red in s/km so it can be subtracted from the travel-time slope p; the reduced time must not be interpreted as a physical travel time."),
    L("τ(p)＝T−pX 的几何意义是把走时曲线在某点作切线、看它与时间轴的截距。因为 dτ/dp＝−X 且 X≥0，τ(p) 曲线越陡的地方对应水平距离越大；p 趋近临界值时 τ(p) 的切线越来越陡（|dτ/dp|=X 趋于无穷）、对应距离趋于无穷；而在 τ(p) 取极值处 X 恰为零，即垂直入射的射线。用两点差分估计斜率时若步长过大就会跨过曲率变化，核验时应关注误差随步长的变化，而不是只盯某一个点的数值。","Geometrically τ(p) = T − pX is the time-axis intercept of the tangent to the travel-time curve. Because dτ/dp = −X with X ≥ 0, steeper parts of τ(p) correspond to larger horizontal distances; as p approaches the critical value the tangent of τ(p) grows steeper and the distance diverges; where τ(p) has an extremum X is zero, i.e. a vertical ray. With two-point differences a step that is too large straddles curvature changes, so watch how the error varies with step size rather than a single value.")
  ],
  controls:[
    {id:"vred",label:L("折合速度","Reduction velocity"),unit:"km/s",min:5,max:10,step:0.5,value:6.5},
    {id:"p",label:L("射线参数","Ray parameter"),unit:"s/km",min:0.01,max:0.16,step:0.005,value:0.10},
    {id:"h2",label:L("下层厚度","Lower-layer thickness"),unit:"km",min:1,max:6,step:0.5,value:3}
  ],
  presets:[
    {label:L("远偏移近临界","Far offset near critical"),values:{vred:6.0,p:0.15,h2:5}},
    {label:L("中等 p 折合近零","Medium p near zero"),values:{vred:8.0,p:0.12,h2:3}}
  ],
  scene:L("分层射线与 τ(p) 切线示意","Layered ray and τ(p) tangent sketch"),
  plot:L("折合走时与 τ(p) 曲线","Reduced travel time and τ(p) curves"),
  animate:false,
  compute({vred,p,h2}, t){
    const v1 = 3.0, v2 = 6.0;
    const h1 = 2.0;
    const H2 = h2;
    const pCrit = 1 / v2;

    function ray(pp){
      if(!(pp >= 0) || pp >= pCrit) return null;
      const s1 = pp * v1, s2 = pp * v2;
      if(s1 >= 1 || s2 >= 1) return null;
      const c1 = Math.sqrt(1 - s1 * s1), c2 = Math.sqrt(1 - s2 * s2);
      const T = 2 * h1 / (v1 * c1) + 2 * H2 / (v2 * c2);
      const X = 2 * h1 * s1 / c1 + 2 * H2 * s2 / c2;
      const tau = T - pp * X;
      return {T, X, tau};
    }

    const pSafe = Math.min(Math.max(p, 0.01), 0.16);
    const cur = ray(pSafe);
    if(!cur) return {metrics:[], insight:L("射线参数超出临界值","Ray parameter exceeds the critical value"), chart:{x:L("距离 X (km)","Distance X (km)"),y:L("时间 (s)","Time (s)"),series:[]}, paint(){}};

    const dp = Math.min(0.01, Math.max(0.002, 0.04 * (pCrit - pSafe)));
    const pLo = Math.max(0.001, pSafe - dp);
    const pHi = Math.min(pCrit - 0.005, pSafe + dp);
    const r1 = ray(pLo);
    const r2 = ray(pHi);
    let dtaudp = -cur.X, relErr = 0;
    if(r1 && r2){
      dtaudp = (r2.tau - r1.tau) / (pHi - pLo);
      relErr = cur.X > 0.5 ? Math.abs(-dtaudp - cur.X) / cur.X * 100 : 0;
    }

    const N = 100;
    const Xd = [], Td = [], Xr = [], Tr = [];
    for(let i=0;i<=N;i++){
      const pp = 0.001 + (0.165 - 0.001) * i / N;
      const r = ray(pp);
      if(r){
        Xd.push(r.X); Td.push(r.T);
        Xr.push(r.X); Tr.push(r.T - r.X / vred);
      }
    }
    const red = Xr.map((x,i)=>[x, Tr[i]]);
    const raw = Xd.map((x,i)=>[x, Td[i]]);
    const xMaxRaw = Xd.length ? Math.ceil(Math.max(...Xd)) : 100;
    const xMax = Math.max(20, xMaxRaw);

    const slopeRed = pSafe - 1 / vred;
    const flatten = Math.abs(slopeRed) < 0.02;

    const metrics = [
      [L("水平距离 X","Horizontal distance X"), cur.X.toFixed(1), "km"],
      [L("走时 T","Travel time T"), cur.T.toFixed(2), "s"],
      [L("dτ/dp 相对误差","dτ/dp relative error"), relErr.toFixed(2), "%"]
    ];

    const insight = flatten
      ? L(`折合速度 ${vred.toFixed(1)} km/s 令该震相折合斜率为 ${slopeRed.toFixed(4)} s/km，曲线近乎水平；τ 数值微分得 dτ/dp=${dtaudp.toFixed(2)} km，对应 X=${(-dtaudp).toFixed(1)} km，与真值偏差 ${relErr.toFixed(2)}%。`,
            `At v_red = ${vred.toFixed(1)} km/s this phase has reduced slope ${slopeRed.toFixed(4)} s/km, nearly flat; the τ derivative is ${dtaudp.toFixed(2)} km, giving X = ${(-dtaudp).toFixed(1)} km, a ${relErr.toFixed(2)}% deviation.`)
      : L(`折合斜率 ${slopeRed.toFixed(4)} s/km 由 p−1/v_red 决定，曲线仍倾斜；τ 微分给 dτ/dp=${dtaudp.toFixed(2)} km，对应 X=${(-dtaudp).toFixed(1)} km，与滑块真值偏差 ${relErr.toFixed(2)}%。`,
            `Reduced slope ${slopeRed.toFixed(4)} s/km is set by p − 1/v_red and still tilted; the τ derivative gives ${dtaudp.toFixed(2)} km, i.e. X = ${(-dtaudp).toFixed(1)} km, a ${relErr.toFixed(2)}% deviation.`);

    function paint(g){
      const lx0 = 24, lx1 = 280, ly0 = 34, ly1 = 42 + 244*h1/(h1+H2), ly2 = 286;
      g.rect(lx0, ly0, lx1 - lx0, ly1 - ly0, "#edf4ff");
      g.rect(lx0, ly1, lx1 - lx0, ly2 - ly1, "#f0f5f9");
      g.line(lx0, ly1, lx1, ly1, "#192f4b", 2);
      g.line(lx0, ly0, lx1, ly0, "#192f4b", 2);
      g.line(lx0, ly2, lx1, ly2, "#192f4b", 2);
      g.text(lx0 + 8, ly0 + 20, `v₁=${v1.toFixed(1)} km/s`, "#192f4b", 16, "left");
      g.text(lx0 + 8, ly1 + 26, `v₂=${v2.toFixed(1)} km/s`, "#192f4b", 16, "left");

      const sx = lx0 + 30, sy = ly0 + 8;
      g.circle(sx, sy, 6, "#db602a", "#192f4b", 2);
      g.text(32, ly0 + 7, L("源","S"), "#db602a", 16, "left");

      const maxPlotX = Math.max(cur.X, 1);
      const toX = (dist) => sx + (dist / maxPlotX) * (lx1 - lx0 - 60);
      const dx1 = h1 * Math.tan(Math.asin(Math.min(pSafe * v1, 0.999)));
      const dx2 = H2 * Math.tan(Math.asin(Math.min(pSafe * v2, 0.999)));
      const totalDx = dx1 + dx2;
      const xDn = toX(dx1);
      const xUp = toX(dx1 + dx2);
      const xRef = toX(2 * (dx1 + dx2));
      g.path([[sx, sy], [xDn, ly1], [xUp, ly2], [toX(dx1+2*dx2),ly1], [xRef, ly0 + 8]], "#2563eb", 2.5);
      g.circle(xRef, ly0 + 8, 5, "#008678", "#192f4b", 2);

      g.text(150, 18, `p=${pSafe.toFixed(3)} s/km  X=${cur.X.toFixed(0)} km`, "#854bc7", 16, "center");

      const ox = 330, oy = 292, sw = 236, sh = 168;
      g.rect(ox, oy - sh, sw, sh, "#f0f5f9", "#192f4b", 2);
      g.text(ox + sw / 2, oy - sh - 14, L("τ(p) 与切线","τ(p) and tangent"), "#192f4b", 16, "center");

      const p0 = 0.01, p1 = 0.165;
      const tauA = ray(p0), tauB = ray(p1);
      if(tauA && tauB && tauA.tau > tauB.tau){
        const pts = [];
        for(let i=0;i<=80;i++){
          const pp = p0 + (p1 - p0) * i / 80;
          const r = ray(pp);
          if(!r) continue;
          const tx = ox + 12 + (pp - p0) / (p1 - p0) * (sw - 24);
          const ty = oy - 12 - (r.tau - tauB.tau) / (tauA.tau - tauB.tau) * (sh - 32);
          if(isFinite(tx) && isFinite(ty)) pts.push([tx, ty]);
        }
        if(pts.length > 1) g.path(pts, "#2563eb", 2);

        const curX = ox + 12 + (pSafe - p0) / (p1 - p0) * (sw - 24);
        const curY = oy - 12 - (cur.tau - tauB.tau) / (tauA.tau - tauB.tau) * (sh - 32);
        if(isFinite(curX) && isFinite(curY)){
          g.circle(curX, curY, 4, "#db602a");
          const tangentStep = pSafe >= 0.155 ? -20 : 20; const tanX2 = curX + tangentStep;
          const tanY2 = curY + tangentStep * cur.X * (p1-p0)*(sh-32)/((tauA.tau-tauB.tau)*(sw-24));
          if(tanX2 <= ox + sw - 4 && tanY2 >= oy - sh + 4 && tanY2 <= oy - 4){
            g.line(curX, curY, tanX2, tanY2, "#db602a", 2, true);
            g.text(curX - 6, curY - 8, `-X=${(-cur.X).toFixed(0)}`, "#db602a", 16, "right");
          }
        }
      }

      g.text(ox + sw / 2, oy - sh + 20, L("横轴 p (s/km)","p (s/km)"), "#192f4b", 16, "center");
    }

    return {
      metrics,
      insight,
      chart:{
        x:L("距离 X (km)","Distance X (km)"),
        y:L("时间 (s)","Time (s)"),
        series:[
          {name:L("折合走时 T_red","Reduced T_red"), points:red, color:"#2563eb"},
          {name:L("原始走时 T","Raw T"), points:raw, color:"#db602a", dash:true}
        ],
        markers:[{x:cur.X, y:cur.T - cur.X / vred, label:"A"}],
        xlim:[0, xMax]
      },
      paint
    };
  },
  quiz:{
    q:L("某震相在 X=200 km 处走时 36 s。若折合速度取 8 km/s，则 T_red 为多少？","A phase arrives at X=200 km with T=36 s. With reduction velocity 8 km/s, what is T_red?"),
    options:[L("11 s","11 s"),L("25 s","25 s"),L("36 s","36 s")],
    correct:0,
    why:L("T_red＝T − X/v_red＝36 − 200/8＝36 − 25＝11 s。折合只是减去一条直线，斜率为 p − 1/v_red，并不改变走时本身的物理含义。","T_red = T − X/v_red = 36 − 200/8 = 36 − 25 = 11 s. Reduction subtracts a straight line of slope 1/v_red and does not change the physical travel time.")
  }
}));

;
register("4.4", L => ({
  question: L("低速带会使回折波缺失，反射波还能到达吗？","Can reflections arrive in the shadow of turning rays?"),
  intro: L("比较盖层回折、深层回折和低速带底反射三条走时分支。两条回折支之间的距离空档只针对回折波，反射波可以进入这个区间。","Compare rays turning in the cap or at depth with reflections from the base of the low-velocity zone (LVZ). A gap between turning-ray branches can still contain reflected arrivals."),
  formula: "p = sin i / v,  p_max = 1 / v_cap(h)",
  derivation: L("从竖直量起的角度为 i，p = sin i / v 沿射线守恒。p_max = 1/v_cap(h) 是穿过盖层的慢度上限。p_max ≤ p < 1/v₀ 时在盖层回折。若 p < p_max，射线可到达低速带底。下伏层速度为 v₃，p < 1/v₃ 时存在透射，且可有部分反射。1/v₃ < p < p_max 时发生全反射。仅计算回折支空档 ΔX = max(0, X深层最小 − X盖层最大)。","Measure i from vertical. The ray parameter p = sin i / v is conserved. For p_max = 1/v_cap(h), rays with p_max ≤ p < 1/v₀ turn in the cap. Rays with p < p_max can reach the LVZ base. If the underlying speed is v₃, transmission and partial reflection are possible below p = 1/v₃. For 1/v₃ < p < p_max there is total reflection. The gap ΔX = max(0, X_deep,min − X_cap,max) concerns turning rays only."),
  limits: L("采用水平分层的标量射线模型，只比较几何走时。不计算振幅、波型转换、临界折射波及多次波。深层回折支只采样图示的深度范围。带底反射虚线包含临界点两侧的反射。","A horizontally layered scalar ray model predicts geometric times only. Amplitudes, mode conversions, head waves and multiples are omitted. Deep turning rays are sampled over the plotted model depth. The dashed reflection branch includes both subcritical and postcritical incidence."),
  steps: [
    L("设 h = 15 km、Δv = 1.5 km/s、带顶深度 24 km。先量两支回折波之间的空档 ΔX，再检查带底反射线。在约 104 km 处可见超临界反射。","Set h = 15 km, Δv = 1.5 km/s and the LVZ top to 24 km. Measure the gap ΔX between turning branches. Find a postcritical reflection near 104 km within that gap."),
    L("把 Δv 从 0.5 km/s 升到 2.0 km/s，观察低速带内水平偏移减小，ΔX 随之减小或保持为零；再把 h 从 5 km 增到 40 km，验证 p_max = 1/v_cap(h) 随盖层厚度增大而减小。","Raise Δv from 0.5 to 2.0 km/s and observe the shorter offset in the LVZ as ΔX decreases or stays zero; then increase h from 5 to 40 km and verify that p_max = 1/v_cap(h) decreases as cap thickness grows.")
  ],
  notes: [],
  controls: [
    { id: "h", label: L("盖层厚度","Cap thickness"), unit: "km", min: 5, max: 40, step: 1, value: 15 },
    { id: "dv", label: L("低速降幅","LVZ velocity drop"), unit: "km/s", min: 0.5, max: 2.0, step: 0.1, value: 1.5 },
    { id: "dp", label: L("带顶深度","Zone top depth"), unit: "km", min: 20, max: 60, step: 2, value: 24 }
  ],
  presets: [
    { label: L("薄盖层弱降速","Thin cap, weak drop"), values: { h: 8, dv: 0.6, dp: 24 } },
    { label: L("厚盖层强降速","Thick cap, strong drop"), values: { h: 30, dv: 1.9, dp: 40 } }
  ],
  scene: L("P 波速度剖面与低速带射线路径","P-wave velocity profile and ray paths across the LVZ"),
  plot: L("回折波与带底反射走时","Turning rays and LVZ base reflections"),
  animate: false,
  compute({ h, dv, dp }, t) {
    const v0 = 5.0;
    const grad = 0.075;
    const vcapH = v0 + grad * h;
    const v2 = Math.max(1.5, vcapH - dv);
    const v3 = vcapH + 0.8;
    const zoneTop = Math.max(dp, h + 4);
    const zoneBot = zoneTop + 15;
    const deepTop = zoneBot + 8;
    const deepMax = Math.max(deepTop + 40, zoneBot + 60);
    const depthMax = deepMax + 20;
    const pMax = 1.0 / vcapH;
    const deepGrad = 0.04;

    function velocity(z) {
      if (z <= h) return v0 + grad * z;
      if (z <= zoneTop) return vcapH;
      if (z <= zoneBot) return v2;
      if (z <= deepTop) return v3;
      return v3 + deepGrad * (z - deepTop);
    }

    function capTurningDepth(p) {
      if (p <= 0) return null;
      const z = (1.0 / p - v0) / grad;
      if (z >= 0 && z <= h + 1e-10) return Math.min(z, h);
      return null;
    }

    function deepTurningDepth(p) {
      if (p <= 0) return null;
      const targetV = 1.0 / p;
      if (targetV <= v3) return null;
      const z = deepTop + (targetV - v3) / deepGrad;
      if (z > deepTop && z <= deepMax) return z;
      return null;
    }

    function integrateSeg(depthStart, depthEnd, p, isGradient, gVal) {
      const dz = depthEnd - depthStart;
      if (dz <= 0) return { x: 0, tm: 0 };
      const vA = velocity(depthStart);
      const vB = velocity(depthEnd);
      const sinA = p * vA;
      const sinB = p * vB;
      if (sinA > 1.0 + 1e-10 || sinB > 1.0 + 1e-10) return null;
      if (!isGradient || !gVal) {
        const v = velocity((depthStart + depthEnd) / 2);
        const c = Math.sqrt(Math.max(1e-14, 1 - (p * v) * (p * v)));
        return { x: dz * p * v / c, tm: dz / (v * c) };
      }
      const cA = Math.sqrt(Math.max(1e-14, 1 - sinA * sinA));
      const cB = Math.sqrt(Math.max(1e-14, 1 - sinB * sinB));
      const xSeg = p === 0 ? 0 : (cA - cB) / (gVal * p);
      const tSeg = Math.log((vB * (1 + cA)) / (vA * (1 + cB))) / gVal;
      return { x: xSeg, tm: tSeg };
    }

    function integrateToDepth(p, zTurn) {
      let xTotal = 0, tTotal = 0;
      const segs = [];
      if (zTurn <= h) {
        segs.push([0, zTurn]);
      } else {
        segs.push([0, h]);
        if (zoneTop > h) segs.push([h, zoneTop]);
        segs.push([zoneTop, zoneBot]);
        if (zTurn > zoneBot) segs.push([zoneBot, deepTop]);
        if (zTurn > deepTop) segs.push([deepTop, zTurn]);
      }
      for (const seg of segs) {
        const s0 = seg[0], s1 = seg[1];
        if (s1 <= s0) continue;
        const isGrad = (s1 <= h && s0 >= 0) || (s0 >= deepTop);
        const gVal = isGrad ? ((s1 <= h) ? grad : deepGrad) : 0;
        const res = integrateSeg(s0, s1, p, isGrad, gVal);
        if (res === null) return null;
        xTotal += res.x;
        tTotal += res.tm;
      }
      if (!isFinite(xTotal) || !isFinite(tTotal)) return null;
      return { x: 2 * xTotal, t: 2 * tTotal };
    }

    const capPts = [];
    const deepPts = [];
    const N = 200;

    const p0 = 1.0 / v0;
    const pCapMin = pMax;
    const pCapMax = p0 * (1 - 1e-6);

    for (let i = 0; i <= N; i++) {
      const p = pCapMin + (pCapMax - pCapMin) * i / N;
      const zt = capTurningDepth(p);
      if (zt === null) continue;
      const res = integrateToDepth(p, zt);
      if (res && isFinite(res.x) && isFinite(res.t) && res.x > 0 && res.t > 0) {
        capPts.push([p, res.x, res.t]);
      }
    }

    const pDeepMax = Math.min(1.0 / v3 * (1 - 1e-6), pMax * 0.999);
    const pDeepMin = 1.0 / (v3 + deepGrad * (deepMax - deepTop) * 0.98);
    const pDeepSpan = Math.max(pDeepMax - pDeepMin, 1e-9);
    const pDeepLo = Math.max(pDeepMin, 1.0 / (vcapH + deepGrad * (deepMax - deepTop)));

    for (let i = 0; i <= N; i++) {
      const p = pDeepMin + pDeepSpan * i / N;
      if (p >= pMax) continue;
      const zt = deepTurningDepth(p);
      if (zt === null) continue;
      const res = integrateToDepth(p, zt);
      if (res && isFinite(res.x) && isFinite(res.t) && res.x > 0 && res.t > 0) {
        deepPts.push([p, res.x, res.t]);
      }
    }

    capPts.sort((a, b) => a[1] - b[1]);
    // Keep increasing p order around the deep-branch cusp.

    let xCapMax = 0, tCapMax = 0;
    for (const q of capPts) {
      if (q[1] > xCapMax) {
        xCapMax = q[1];
        tCapMax = q[2];
      }
    }

    let xDeepMin = Infinity, tDeepMin = 0, pDeepStart = null;
    for (const q of deepPts) {
      if (q[1] > 0 && q[1] < xDeepMin) {
        xDeepMin = q[1];
        tDeepMin = q[2];
        pDeepStart = q[0];
      }
    }

    const hasDeep = isFinite(xDeepMin) && deepPts.length >= 2;
    const gap = hasDeep ? Math.max(0, xDeepMin - xCapMax) : 0;

    const xpSeries = [];
    if (capPts.length >= 2) {
      xpSeries.push({ name: L("盖层回折支","Cap branch"), points: capPts.map(q => [+q[1].toFixed(2), +q[2].toFixed(2)]) });
    }
    if (hasDeep) {
      xpSeries.push({ name: L("深层回折支","Deep branch"), points: deepPts.map(q => [+q[1].toFixed(2), +q[2].toFixed(2)]) });
    }

    const markers = [];
    if (capPts.length >= 2) {
      markers.push({ x: +xCapMax.toFixed(2), y: +tCapMax.toFixed(2), label: L("p_max","p_max") });
    }
    if (hasDeep && pDeepStart !== null) {
      markers.push({ x: +xDeepMin.toFixed(2), y: +tDeepMin.toFixed(2), label: L("深层起点","Deep start") });
    }

    const xChartMax = Math.max(xCapMax * 1.25, hasDeep ? xDeepMin * 1.2 : 10, 10);
    // Both partial and total reflections return from the base of the LVZ.
    // Sample uniformly in offset so grazing incidence cannot skip across the plot.
    const refl = p => integrateToDepth(p, zoneBot);
    const reflectionPts = [];
    for (let k=0; k<=120; k++) {
      const target=xChartMax*k/120;
      let lo=0, hi=pMax;
      for(let j=0;j<29;j++){
        const p=(lo+hi)/2;
        if (refl(p).x < target) lo=p;
        else hi=p;
      }
      reflectionPts.push([target,refl(k ? (lo+hi)/2 : 0).t]);
    }
    const critical=refl(1/v3);
    const criticalLabel=L("临界反射","Critical");
    if(critical.x <= xChartMax) markers.push({x:critical.x,y:critical.t,label:criticalLabel});
    xpSeries[0].color="#2563eb";
    xpSeries[1].color="#008678";
    xpSeries.push({name:L("带底反射","LVZ reflection"),points:reflectionPts,color:"#854bc7",dash:true});
    const tChartMax = 1.15*Math.max(tCapMax,reflectionPts.at(-1)[1], ...deepPts.filter(q=>q[1]<=xChartMax).map(q=>q[2]));

    return {
      metrics: [
        [L("临界射线参数 p_max","Critical p_max"), pMax.toFixed(4), "s/km"],
        [dp<zoneTop?L("带顶已截限","LVZ top clipped"):L("带顶深度","LVZ depth"), zoneTop.toFixed(0),"km"],
        [L("盖层最大偏移","Max cap offset"), xCapMax.toFixed(1), "km"],
        [L("回折支空档 ΔX","Turning-ray gap ΔX"), gap.toFixed(1), "km"]
      ],
      insight: (dp<zoneTop?L("带顶由 "+dp+" km 调整至 h+4="+zoneTop+" km，以保留至少 4 km 的间隔。","The requested LVZ top at "+dp+" km is clipped to h+4 = "+zoneTop+" km to preserve 4 km of separation. "):"") + L("盖层底部速度 v_cap(h) = " + vcapH.toFixed(2) + " km/s，故 p_max = " + pMax.toFixed(4) + " s/km。盖层支止于 X = " + xCapMax.toFixed(1) + " km，深层支最小 X = " + (hasDeep ? xDeepMin.toFixed(1) : "—") + " km，回折波空档为 " + gap.toFixed(1) + " km。带底反射在 X = " + critical.x.toFixed(1) + " km 达到临界角，更远处为全反射。","Cap bottom velocity v_cap(h) = " + vcapH.toFixed(2) + " km/s, so p_max = " + pMax.toFixed(4) + " s/km. The cap branch ends at X = " + xCapMax.toFixed(1) + " km and the deep branch starts at X = " + (hasDeep ? xDeepMin.toFixed(1) : "—") + " km, leaving a " + gap.toFixed(1) + " km gap for turning rays. The base reflection is critical at X = " + critical.x.toFixed(1) + " km and total at larger offsets."),
      chart: {
        x: L("偏移距 X (km)","Offset X (km)"),
        y: L("走时 T (s)","Travel time T (s)"),
        series: xpSeries,
        markers: markers,
        xlim: [0, +xChartMax.toFixed(2)],
        ylim: [0, +tChartMax.toFixed(2)]
      },
      paint(g) {
        const top = 58, bot = 263;
        const yOf = d => top + d/depthMax*(bot-top);
        const xOf = v => 34+175*(v-2)/(velocity(depthMax)-2);
        const xRay = x => 266+300*x/Math.max(xDeepMin,xCapMax,1);
        const y1 = yOf(zoneTop), y2 = yOf(zoneBot);
        g.rect(31,y1,538,y2-y1,"#ffead7");
        g.text(550,(y1+y2)/2,L("低速带","LVZ"),"#a8431b",16,"right");
        g.line(33,top,215,top,"#192f4b",2);
        g.line(33,top,33,bot,"#192f4b",2);
        g.line(266,top,566,top,"#192f4b",2);
        g.text(122,30,L("速度 (km/s)","Velocity (km/s)"),"#192f4b",16);
        g.text(415,30,L("回折与带底反射","Turning and reflected rays"),"#192f4b",16);
        const profile = [[v0,0],[vcapH,h],[vcapH,zoneTop],[v2,zoneTop],[v2,zoneBot],[v3,zoneBot],[v3,deepTop],[velocity(depthMax),depthMax]];
        g.path(profile.map(([v,z])=>[xOf(v),yOf(z)]),"#2563eb",3);
        g.text(28,293,L("带顶 ","LVZ top ")+zoneTop+" km · v = "+v2.toFixed(2)+" km/s","#a8431b",16,"left");
        g.text(562,293,"ΔX = "+gap.toFixed(1)+" km","#243754",16,"right");
        // Integrate through each interface and mirror the down-going branch.
        function traceRay(p,zt,color) {
          const down=[[0,0]];
          let x=0, z=0;
          const edges=zt<=h ? [zt] : zt===zoneBot ? [h,zoneTop,zoneBot] : [h,zoneTop,zoneBot,deepTop,zt];
          for(const end of edges){
            const slope = z<h ? grad : z>=deepTop ? deepGrad : 0;
            const start=z;
            for(let i=1;i<=24;i++){
              const next=i===24?end:start+(end-start)*i/24;
              const seg=integrateSeg(z,next,p,!!slope,slope);
              if(!seg)return;
              x+=seg.x;
              z=next;
              down.push([x,z]);
            }
          }
          const full=down.concat(down.slice(0,-1).reverse().map(([a,b])=>[2*x-a,b]));
          g.path(full.map(([a,b])=>[xRay(a),yOf(b)]),color,2.5);
          g.circle(xRay(2*x),top,4,color);
        }
        const targetX = (xDeepMin + xCapMax)/2;
        let lower=0, upper=pMax;
        for(let i=0;i<30;i++){
          const p=(lower+upper)/2;
          if(refl(p).x<targetX) lower=p;
          else upper=p;
        }
        traceRay((lower+upper)/2,zoneBot,"#854bc7");
        traceRay(pMax,h,"#2563eb");
        if(hasDeep)traceRay(pDeepStart,deepTurningDepth(pDeepStart),"#008678");
        g.circle(xRay(0),top,5,"#db602a");
      }
    };
  },
  quiz: {
    q: L("盖层速度随深度线性增加，地表速度 v0 = 5 km/s，底部速度 v_cap(h) = 7 km/s；其下低速带速度 v_LVZ = 5.5 km/s。地表入射射线要在盖层内回折，p 必须满足什么条件？","A cap velocity increases linearly with depth, with surface velocity v0 = 5 km/s, reaching v_cap(h) = 7 km/s at its base; below it the LVZ velocity is v_LVZ = 5.5 km/s. What condition must p satisfy for a surface ray to turn inside the cap?"),
    options: [
      L("p ≤ 1/5.5 s/km，因为低速带中更容易满足 sin i ≤ 1","p ≤ 1/5.5 s/km, since sin i ≤ 1 is easier in the slower layer"),
      L("1/7 ≤ p < 1/5 s/km，即 1/v_cap(h) ≤ p < 1/v0","1/7 ≤ p < 1/5 s/km, i.e. 1/v_cap(h) ≤ p < 1/v0"),
      L("p 可以任意大，只要入射角足够小","p can be arbitrarily large provided the incidence angle is small enough")
    ],
    correct: 1,
    why: L("在盖层内回折要求 p·v_cap(z)=1 的解落在 0<z≤h 内，故 1/v_cap(h)≤p<1/v0，即 1/7≤p<1/5 s/km。","Turning inside the cap requires p·v_cap(z) = 1 at some 0 < z ≤ h, so 1/v_cap(h) ≤ p < 1/v0, i.e. 1/7 ≤ p < 1/5 s/km.")
  }
}));

;
register("4.5", L => ({
  question:L("一维射线方程组如何闭合自检？","How can we check that the ray integrals satisfy T = τ + pX?"),
  intro:L("射线下潜后，可能在层内回折，也可能到达底界后反射。用同一个射线参数 p 积分出水平距离 X、走时 T 和截距时间 τ，检验 T 是否等于 τ+pX，并观察穿透深度如何随 p 变化。","Trace a ray that either turns within a layer or reflects from its base. Integrate horizontal distance X, travel time T and intercept time τ for the same ray parameter p. Check T = τ + pX as you vary p."),
  formula:L("η = √(u²−p²),  X = 2∫ p/η dz,  T = 2∫ u²/η dz,  τ = 2∫ η dz,  T = τ + pX","η = √(u²−p²),  X = 2∫ p/η dz,  T = 2∫ u²/η dz,  τ = 2∫ η dz,  T = τ + pX"),
  derivation:L("速度只随深度变化 v(z)=v0+0.004z（km/s），慢度 u=1/v，斯涅尔定律给出射线参数 p=sinθ/v 恒定。定义 η=√(u²−p²)（单位 s/km），转向深度处 u=p 即 η=0。地表到地表的往返积分给出 X=2∫₀^zc p/η dz、T=2∫₀^zc u²/η dz、τ=2∫₀^zc η dz，其中 zc 是实际积分终止深度。由恒等式 u²=η²+p² 逐点可得 T=τ+pX，故用同一组积分算出的三者必然闭合，残差只反映数值精度。","With depth-only velocity v(z)=v0+0.004z (km/s), slowness u=1/v, Snell's law keeps the ray parameter p=sinθ/v constant. Define η=√(u²−p²) (units s/km); at the turning depth u=p so η=0. The surface-to-surface integrals give X=2∫₀^zc p/η dz, T=2∫₀^zc u²/η dz, τ=2∫₀^zc η dz, where zc is the actual integration terminus. Since u²=η²+p² pointwise, T=τ+pX follows, so the three integrals computed from the same quadrature must close; the residual only reflects numerical precision."),
  limits:L("仅适用于速度只随深度变化、无横向不均匀的平层模型。p 必须小于地表慢度 1/v0，否则射线不折返。线性梯度模型截断于层底 H：当转向深度 zc_raw≤H 时为真折返，X 与 T 随 p 增大而减小；当 zc_raw>H 时射线未及折返即达层底，积分在 zc=H 处截断，属底界反射近似，X 与 T 随 p 增大而增大。近临界 p→1/v0 时被积函数在回折点有可积奇性，采用变量替换后积分有限，p→1/v0 时 X,T→0。","Valid only for depth-only laterally uniform models; p must be less than surface slowness 1/v0 or the ray does not turn. The linear-gradient model is truncated at layer base H: when turning depth zc_raw≤H it is a true turning ray, and X, T decrease as p increases; when zc_raw>H the ray reaches the base without turning, the integral stops at zc=H as a base-reflection approximation, and X, T increase with p. As p→1/v0, the integrand has an integrable singularity at the turning point; after the change of variables the integrals are finite, and X,T→0 as p→1/v0."),
  steps:[
    L("v0=6 H=30 时 p=.05 转深3500km、p=.15 转深166.67km，均在底界截断；p=.165 真回折，转深15.15km。","Fix v0=6.0 km/s and H=30 km. At p=0.05 s/km, the formula zc=(1/p−6)/0.004 gives a turning depth of 3500 km, far beyond the layer, so the integral truncates at 30 km; raising p to 0.15 s/km still yields zc=166.67 km, still beyond the layer, so it remains base-truncated; only at p=0.165 s/km does zc≈15.15 km become smaller than the layer and the ray truly turns. The residual T−τ−pX should stay at the 1e-9 s level."),
    L("保持 v₀=6 km/s、H=30 km，对比 p=0.164 和 0.166 s/km。两组都在层内回折，深度分别约 24.39 和 6.02 km。读取 X、T、τ，核对 T=τ+pX。","Keep v₀=6 km/s and H=30 km. Compare p=0.164 and 0.166 s/km. Both rays turn within the layer at depths of about 24.39 and 6.02 km, respectively. Read X, T and τ, then check T=τ+pX.")
  ],
  notes:[],
  controls:[
    {id:"v0", label:L("地表速度","Surface speed"), unit:"km/s", min:5, max:8, step:0.1, value:6},
    {id:"p", label:L("射线参数","Ray parameter"), unit:"s/km", min:0.05, max:0.166, step:0.001, value:0.14},
    {id:"H", label:L("层厚","Layer thickness"), unit:"km", min:10, max:40, step:1, value:30}
  ],
  presets:[
    {label:L("底界截断","Base-truncated"), values:{v0:6, p:0.08, H:30}},
    {label:L("真折返射线","True turning ray"), values:{v0:6, p:0.165, H:30}}
  ],
  scene:L("转向深度与积分变量联动","Turning depth and linked integral variables"),
  plot:L("X、T、τ 随射线参数 p 变化","X, T, τ versus ray parameter p"),
  animate:false,
  compute({v0, p, H}, t){
    const grad = 0.004;
    const u = z => 1 / (v0 + grad * z);
    const pCrit = 1 / v0;
    const pSafe = Math.min(p, 0.999 * pCrit);
    const zcRaw = (1 / pSafe - v0) / grad;
    const turningBranch = zcRaw <= H && zcRaw > 0;
    const zc = turningBranch ? zcRaw : H;
    const truncated = !turningBranch;
    
    function integrateToDepth(pk, zEnd, isTurning){
      const N = isTurning ? 400 : 200;
      const dq = 1 / N;
      let xSum = 0, tSum = 0, tauSum = 0;
      
      function trapezoidFromSamples(){
        let xa = 0, ta = 0, sa = 0;
        for (let i = 0; i <= N; i++){
          const q = i * dq;
          const w = (i === 0 || i === N) ? 0.5 : 1;
          if (isTurning){
            const z = zEnd * (1 - q * q);
            const dz = 2 * zEnd * q * dq;
            const uu = u(z);
            const eta2 = uu * uu - pk * pk;
            if (i === 0){
              const etaSlope = Math.sqrt(2*grad*zEnd*pk**3);
              const lim = 2 * zEnd / etaSlope;
              xa += w * pk * lim * dq;
              ta += w * (uu * uu) * lim * dq;
            } else if (eta2 > 1e-20){
              const eta = Math.sqrt(eta2);
              xa += w * (pk / eta) * dz;
              ta += w * (uu * uu / eta) * dz;
              sa += w * eta * dz;
            }
          } else {
            const z = zEnd * (i * dq);
            const dz = zEnd * dq;
            const uu = u(z);
            const eta2 = uu * uu - pk * pk;
            if (eta2 > 1e-20){
              const eta = Math.sqrt(eta2);
              xa += w * (pk / eta) * dz;
              ta += w * (uu * uu / eta) * dz;
              sa += w * eta * dz;
            }
          }
        }
        return [xa, ta, sa];
      }
      
      const [xa, ta, sa] = trapezoidFromSamples();
      return [2 * xa, 2 * ta, 2 * sa];
    }
    
    const [Xtot, Ttot, tautot] = integrateToDepth(pSafe, zc, turningBranch);
    const resid = Math.abs(Ttot - (tautot + pSafe * Xtot));
    const vb = v0+grad*zc;
    const ca = Math.sqrt(1-(pSafe*v0)**2), cb = turningBranch ? 0 : Math.sqrt(1-(pSafe*vb)**2);
    const exactT = 2*Math.log(vb*(1+ca)/(v0*(1+cb)))/grad;
    
    const M = 60;
    const pLo = 0.05;
    const pHi = Math.max(pSafe, Math.min(0.999 * pCrit, 0.19));
    const sx = [], st = [], spX = [];
    for (let k = 0; k <= M; k++){
      const pk = pLo + (pHi - pLo) * k / M;
      const zr = (1 / pk - v0) / grad;
      const tb = zr <= H && zr > 0;
      const zz = tb ? zr : H;
      const [xV, tV, tauV] = integrateToDepth(pk, zz, tb);
      sx.push([pk, xV]);
      st.push([pk, tV]);
      spX.push([pk, tauV]);
    }
    
    const trendWord = turningBranch ? L("减小","decreasing") : L("增大","increasing");
    
    return {
      metrics:[
        [pSafe<p ? L("p 已截限","Clipped p") : L("有效 p","Effective p"), pSafe.toFixed(5),"s/km"],
        [L("走时积分误差","Time quadrature error"), Math.abs(Ttot-exactT).toExponential(2),"s"],
        [L("水平距离 X","Distance X"), Xtot.toFixed(2), "km"],
        [L("走时 T","Travel time T"), Ttot.toFixed(2), "s"],
        [L("截距时间 τ","Intercept τ"), tautot.toFixed(2), "s"]
      ],
      insight: truncated
        ? L("p=" + pSafe.toFixed(3) + " s/km 的转向深度 " + zcRaw.toFixed(1) + " km 已超过层厚，按底界 H=" + H.toFixed(0) + " km 截断；X=" + Xtot.toFixed(1) + " km、T=" + Ttot.toFixed(2) + " s 随 p " + trendWord + "，闭合残差 " + resid.toExponential(2) + " s。","At p=" + pSafe.toFixed(3) + " s/km the turning depth " + zcRaw.toFixed(1) + " km exceeds layer thickness, so the integral truncates at base H=" + H.toFixed(0) + " km; X=" + Xtot.toFixed(1) + " km, T=" + Ttot.toFixed(2) + " s " + trendWord + " with p, closure residual " + resid.toExponential(2) + " s.")
        : L("p=" + pSafe.toFixed(3) + " s/km 使射线在 zc=" + zc.toFixed(1) + " km 真折返，X=" + Xtot.toFixed(1) + " km、T=" + Ttot.toFixed(2) + " s " + trendWord + "，闭合残差 " + resid.toExponential(2) + " s。","At p=" + pSafe.toFixed(3) + " s/km the ray truly turns at zc=" + zc.toFixed(1) + " km, giving X=" + Xtot.toFixed(1) + " km, T=" + Ttot.toFixed(2) + " s " + trendWord + " with p, closure residual " + resid.toExponential(2) + " s."),
      chart:{
        x:L("射线参数 p (s/km)","Ray parameter p (s/km)"),
        y:L("X 为 km；T 与 τ 为 s","X in km; T and τ in s"),
        series:[
          {name:L("水平距离 X (km)","Distance X (km)"), points:sx, color:"#2563eb"},
          {name:L("走时 T (s)","Travel time T (s)"), points:st, color:"#db602a"},
          {name:L("截距时间 τ (s)","Intercept τ (s)"), points:spX, color:"#008678"}
        ],
        markers:[{x:pSafe, y:Xtot, label:"X"}]
      },
      paint(g){
        const leftM = 64, rightM = 560, topM = 46, botM = 268;
        g.rect(12, 14, 576, 300, "#f0f5f9", "#c7d4e0", 1);
        const zMax = H + Math.max(6, 0.15 * H);
        const scaleZ = (botM - topM) / zMax;
        const yH = topM + H * scaleZ;
        g.line(leftM, topM, leftM, botM, "#192f4b", 2);
        g.line(leftM, topM, rightM, topM, "#192f4b", 2);
        g.text(leftM - 10, topM, "0", "#243754", 16, "right");
        g.text(leftM - 10, yH, H.toFixed(0), "#243754", 16, "right");
        g.text(leftM - 10, botM, zMax.toFixed(0), "#243754", 16, "right");
        g.text(leftM - 10, (topM + botM) / 2, L("深度 km","Depth km"), "#243754", 16, "right");
        g.rect(leftM, topM, 16, yH - topM, "#edf4ff", "#2563eb", 1);
        g.rect(leftM, yH, 16, botM - yH, "#f0f5f9", "#008678", 1);
        g.line(leftM, yH, rightM, yH, "#008678", 2);
        
        const yT = topM + Math.min(zc, zMax) * scaleZ;
        if (turningBranch) g.line(leftM + 18, yT, rightM - 20, yT, "#854bc7", 2, true);
        
        const x0 = leftM + 70, x1 = rightM - 30;
        const xm = (x0 + x1) / 2;
        const pts = [];
        const steps = 60;
        for (let i = 0; i <= steps; i++){
          const s = i / steps;
          const px = x0 + (x1 - x0) * s;
          // In a constant velocity gradient cos(i) falls linearly with horizontal distance.
          const ci = ca - (ca - cb) * 2 * Math.min(s,1-s);
          const depth = (Math.sqrt(Math.max(0,1-ci*ci))/pSafe - v0)/grad;
          const py = topM + depth * scaleZ;
          pts.push([px, py]);
        }
        g.path(pts, "#db602a", 3);
        if (zc <= zMax) g.circle(xm, yT, 5, "#db602a", "#192f4b", 2);
        g.text(x0, topM - 18, "p=" + pSafe.toFixed(3) + " s/km", "#2563eb", 16, "left");
        g.text(rightM, topM - 18, (truncated ? L("底界反射 ","Reflection ") : L("回折 ","Turning ")) + zc.toFixed(1) + " km", "#854bc7", 16, "right");
        g.text(90, 291, "X=" + Xtot.toFixed(1) + " km", "#192f4b", 17, "left");
        g.text(290, 291, "T=" + Ttot.toFixed(2) + " s", "#db602a", 17, "center");
        g.text(565, 291, L("横纵比例不同","Axes scaled separately"), "#51657c", 15, "right");
      }
    };
  },
  quiz:{
    q:L("p=0.12 s/km、X=140 km、τ=12.5 s 时走时 T 应为多少？","Given p=0.12 s/km, X=140 km, τ=12.5 s, what should travel time T be?"),
    options:[L("16.8 s","16.8 s"), L("29.3 s","29.3 s"), L("12.5 s","12.5 s")],
    correct:1,
    why:L("由闭合关系 T=τ+pX=12.5+0.12×140=12.5+16.8=29.3 s，pX 是斜走时中随距离线性增长的部分。","From the closure T=τ+pX=12.5+0.12×140=12.5+16.8=29.3 s; pX is the distance-linear part of the slant travel time.")
  }
}));

;
register("4.6", L => ({
  question:L("球对称地球中射线参数如何控制走时？","How does the ray parameter control travel time in a spherical Earth?"),
  intro:L("地球近似球对称，速度只随半径变化。均匀球内射线是一条弦，射线参数 p=R cos(Δ/2)/v 由震中距唯一确定。调节速度可看走时按 1/v 缩放，验证 p=dT/dΔ（弧度）。","Earth is nearly spherically symmetric, with speed depending only on radius. In a uniform sphere the ray is a chord, and the ray parameter p=R cos(Δ/2)/v is fixed by epicentral distance. Adjust speed to see travel time scale as 1/v and check p=dT/dΔ in radians."),
  formula:L("p = R cos(Δ/2)/v = dT/dΔ，T = 2R sin(Δ/2)/v，Δ 用弧度","p = R cos(Δ/2)/v = dT/dΔ, T = 2R sin(Δ/2)/v, Δ in radians"),
  derivation:L("均匀球内波速 v 恒定时射线为连接震源与台站的弦。弦长 L=2R sin(Δ/2)，走时 T=L/v。射线参数 p=dT/dΔ=(R/v)cos(Δ/2)，因此 Δ=2 arccos(pv/R)。p 从 0（Δ=180°）增至 R/v（Δ=0°），T 从最大值 2R/v≈1592.75 s (v=8 km/s) 非线性降至 0。本节固定 R=6371 km，用速度与震中距滑块算出 p 和弦走时，并与 T(Δ) 曲线切线斜率比对。","In a uniform sphere with constant speed v, the ray is the chord joining source and receiver. Chord length L=2R sin(Δ/2) gives travel time T=L/v. The ray parameter p=dT/dΔ=(R/v)cos(Δ/2), so Δ=2 arccos(pv/R). As p rises from 0 (Δ=180°) to R/v (Δ=0°), T falls nonlinearly from the maximum 2R/v≈1592.75 s (v=8 km/s) to 0. Here R=6371 km is fixed; the speed and distance sliders give p and the chord time, which you can compare with the tangent slope of T(Δ)."),
  limits:L("仅适用于球对称、速度恒定的均匀弹性球，忽略衰减、各向异性、界面反射与折射。震源须在近地表。p 有效范围 0≤p≤R/v；超出后 cos 定义域失效、射线不存在。模型不处理 Δ>180° 的多次绕射或地核阴影区。","Valid only for a uniform elastic sphere with constant speed and spherical symmetry, ignoring attenuation, anisotropy, and interface reflections or refractions. Source must be near the surface. Valid p range is 0≤p≤R/v; beyond this the arccos argument leaves its domain and no ray exists. Rays wrapping past 180° or core shadow zones are not treated."),
  steps:[
    L("设 v=8 km/s、Δ=90°，读 p 应为 R cos45°/8≈563 s/rad；走时 2R sin45°/8≈1126.2 s，与面板一致。","Set v=8 km/s and Δ=90°; read p=R cos45°/8≈563 s/rad and T=2R sin45°/8≈1126.2 s, matching the readout."),
    L("固定 v=8 km/s，把 Δ 从 180° 降到 0°，观察 p 从 0 升到 R/v≈796.4 s/rad，T 从最大值 1592.8 s 按 sin(Δ/2) 曲线非线性降到 0。","Hold v=8 km/s and lower Δ from 180° to 0°; watch p rise from 0 to R/v≈796.4 s/rad while T falls nonlinearly from 1592.8 s to 0 following sin(Δ/2)."),
    L("固定 Δ=60°，取 v=2、5、8 km/s，核对 p=R cos30°/v 与 T=2R sin30°/v；走时与 p 均随 1/v 变化，曲线斜率 dT/dΔ=(R/v)cos30° 也随 1/v 缩小。","Hold Δ=60° and try v=2, 5, 8 km/s; confirm p=R cos30°/v and T=2R sin30°/v. T scales as 1/v while the curve slope dT/dΔ=(R/v)cos30° also shrinks as 1/v.")
  ],
  notes:[],
  controls:[
    {id:"v",label:L("速度","Speed"),unit:"km/s",min:2,max:8,step:0.1,value:8},
    {id:"D",label:L("震中距","Distance"),unit:"deg",min:0,max:180,step:1,value:90}
  ],
  presets:[
    {label:L("均匀球 90°","Uniform 90°"),values:{v:8,D:90}},
    {label:L("过球心 180°","Diametral ray 180°"),values:{v:8,D:180}},
    {label:L("慢速 45°","Slow 45°"),values:{v:3,D:45}}
  ],
  scene:L("均匀球弦射线与半径几何","Uniform-sphere chord ray and radius geometry"),
  plot:L("走时 T 与震中距 Δ 曲线","Travel time T versus epicentral distance Δ"),
  animate:true,
  compute({v,D}, t) {
    const R = 6371;
    const vv = Math.max(v, 1e-3);
    const Drad = Math.max(0, Math.min(180, D)) * Math.PI / 180;
    const chordKm = 2 * R * Math.sin(Drad / 2);
    const T = chordKm / vv;
    const p = (R / vv) * Math.cos(Drad / 2);
    const pMax = R / vv;
    const slopeDeg = p * Math.PI / 180;
    const phase = Math.min(1,Math.max(0,t));
    const pts = [];
    for (let i = 0; i <= 180; i += 1) {
      const a = i * Math.PI / 180;
      pts.push([i, 2 * R * Math.sin(a / 2) / vv]);
    }
    const series = [
      {name:L("走时 T","Travel time T"),points:pts,color:"#2563eb",dots:false}
    ];
    const x0 = Math.max(0, D - 20);
    const x1 = Math.min(180, D + 20);
    const y0 = T + (x0 - D) * slopeDeg;
    const y1 = T + (x1 - D) * slopeDeg;
    series.push({name:L("切线斜率 pπ/180（s/°）","Tangent slope pπ/180 (s/°)"),points:[[x0,y0],[D,T],[x1,y1]],color:"#db602a",dash:true,dots:false});
    const Tmax = 2 * R / vv;
    const ymax = Tmax * 1.05;
    const DeltaOfP = (pvrv) => {
      const rr = Math.max(0, Math.min(1, pvrv));
      return 2 * Math.acos(rr) * 180 / Math.PI;
    };
    const pDegShown = Math.min(Math.max(p, 0), pMax);
    const deltaP = DeltaOfP(pDegShown / pMax);
    return {
      metrics:[
        [L("走时","Time"), T.toFixed(1), "s"],
        [L("弦长","Chord"), chordKm.toFixed(1), "km"],
        [L("射线参数","Ray param"), p.toFixed(1), "s/rad"]
      ],
      insight:L("Δ=" + D.toFixed(0) + "°、v=" + vv.toFixed(1) + " km/s 时 T=2R sin(Δ/2)/v=" + T.toFixed(1) + " s，p=R cos(Δ/2)/v=" + p.toFixed(1) + " s/rad；同一 p 代入 Δ=2 arccos(pv/R) 得 " + deltaP.toFixed(1) + "°。","At Δ=" + D.toFixed(0) + "°, v=" + vv.toFixed(1) + " km/s: T=2R sin(Δ/2)/v=" + T.toFixed(1) + " s and p=R cos(Δ/2)/v=" + p.toFixed(1) + " s/rad; the same p gives Δ=2 arccos(pv/R)=" + deltaP.toFixed(1) + "°."),
      chart:{
        x:L("震中距 Δ (°)","Epicentral distance Δ (°)"),
        y:L("走时 T (s)","Travel time T (s)"),
        xlim:[0,180],
        ylim:[0,ymax],
        series:series,
        markers:[{x:D,y:T,label:"P"}]
      },
      paint(g){
        const cx = 300, cy = 160, RR = 132;
        g.rect(8,8,584,304,"#ffffff","#e2ebf5",1);
        g.circle(cx, cy, RR, "#edf4ff", "#2563eb", 2);
        const srcAng = -Math.PI / 6;
        const sx = cx + RR * Math.cos(srcAng);
        const sy = cy + RR * Math.sin(srcAng);
        const angStep = Drad;
        const ex = cx + RR * Math.cos(srcAng + angStep);
        const ey = cy + RR * Math.sin(srcAng + angStep);
        g.line(sx, sy, ex, ey, "#db602a", 3);
        g.line(cx, cy, sx, sy, "#c7d6ea", 2, true);
        g.line(cx, cy, ex, ey, "#c7d6ea", 2, true);
        g.circle(cx, cy, 3, "#192f4b", "none");
        g.circle(sx, sy, 5, "#192f4b", "none");
        g.circle(ex, ey, 5, "#db602a", "none");
        g.text(sx - 16, sy - 14, L("震源","S"), "#192f4b", 16, "right");
        g.text(ex + (ex > cx ? 14 : -14), ey + (ey > cy ? 18 : -18), L("台站","A"), "#db602a", 16, ex > cx ? "left" : "right");
        g.text(cx - 14, cy + 16, "C", "#192f4b", 16, "right");
        const arcPts = [];
        const steps = 80;
        for (let k = 0; k <= steps; k++) {
          const a = srcAng + angStep * (k / steps);
          arcPts.push([cx + (RR + 16) * Math.cos(a), cy + (RR + 16) * Math.sin(a)]);
        }
        g.path(arcPts, "#008678", 2, "none", false);
        const midX = (sx + ex) / 2;
        const midY = (sy + ey) / 2;
        g.circle(midX, midY, 4, "#db602a", "none");
        const pdotX = sx + (ex - sx) * phase;
        const pdotY = sy + (ey - sy) * phase;
        g.circle(pdotX, pdotY, 5, "#854bc7", "none");
        g.text(pdotX + 12, pdotY - 10, L("波包","Pulse"), "#854bc7", 16, "left");
        g.text(475, 35, L("Δ=" + D.toFixed(0) + "°","Δ=" + D.toFixed(0) + "°"), "#008678", 18, "left");
        g.text(475, 62, L("v=" + vv.toFixed(1) + " km/s","v=" + vv.toFixed(1) + " km/s"), "#192f4b", 18, "left");
        g.text(475, 89, "p=" + p.toFixed(1) + " s/rad", "#854bc7", 18, "left");
        g.text(475, 116, L("T=" + T.toFixed(1) + " s","T=" + T.toFixed(1) + " s"), "#db602a", 18, "left");
      }
    };
  },
  quiz:{
    q:L("均匀球 R=6371 km、v=8 km/s，Δ=180° 时 p 与走时各为多少？","In a uniform sphere R=6371 km, v=8 km/s, what are p and T for Δ=180°?"),
    options:[
      L("p=0 s/rad，T≈1592.8 s","p=0 s/rad, T≈1592.8 s"),
      L("p≈796.4 s/rad，T=0 s","p≈796.4 s/rad, T=0 s"),
      L("p≈563.0 s/rad，T≈1126.2 s","p≈563.0 s/rad, T≈1126.2 s")
    ],
    correct:0,
    why:L("Δ=180° 时弦为直径，cos(Δ/2)=cos90°=0，故 p=0；T=2R sin90°/v=2×6371/8≈1592.8 s。p=0 对应射线从球心穿过，走时最长。","At Δ=180° the chord is the diameter: cos(Δ/2)=cos90°=0, so p=0; T=2R sin90°/v=2×6371/8≈1592.8 s. p=0 corresponds to a ray through the center with maximum travel time.")
  }
}));

;
register("4.7", L => ({
  question:L("展平变换怎样保持走时？","How does flattening preserve travel time?"),
  intro:L("把弯曲地球展平成半空间是射线追踪的常用等效方法。调节震源深度与速度后，球面与展平模型的走时应一致。本节用可调参数定量比较两条T(X)曲线并查看偏差。","Flattening a curved Earth into a half-space is a common equivalence in ray tracing. After rescaling depth and velocity, spherical and flattened travel times should agree. Here we compare T(X) curves quantitatively with adjustable parameters and inspect the mismatch."),
  formula:"v_f = v(r)·R/r,  z_f = R·ln(R/r),  X = R·Δ,  p_f = p/R",
  derivation:L("球对称介质中射线参数 p=r·sin i/v(r) 守恒。令展平深度 z_f=R·ln(R/r)，展平速度 v_f=v(r)·R/r，则平面模型中 p_f=p/R 守恒，水平距离 X=R·Δ 不变。长度与速度同乘 R/r，故 ds/v 不变，走时严格相同。本实验用线性速度 v(r)=v0+(R−r)·g，对球面与展平直达波分别积分，比较T(X)偏差。","In a spherically symmetric medium the ray parameter p=r·sin i/v(r) is conserved. Let z_f=R·ln(R/r) and v_f=v(r)·R/r; then p_f=p/R is conserved in the flat model and X=R·Δ is unchanged. Length and velocity are both multiplied by R/r, so ds/v and the travel time stay the same. Here we use v(r)=v0+(R−r)·g and compare direct-wave T(X) curves from both models."),
  limits:L("要求球对称、各向同性，射线不得接近地心（r→0时v_f奇异）。数值积分产生离散误差；z_f仅当z/R很小时接近真实深度z。震源过深或速度梯度大时，折返射线需扣除折返段。","Requires spherical symmetry, isotropy, and rays not approaching the centre (v_f singular as r→0). Quadrature adds discretisation error; z_f approaches true depth only when z/R is small. For deep sources or strong gradients, turning rays need special treatment."),
  steps:[
    L("保持 R=6371 km、z=80 km，把v0从4 km/s调到9 km/s，查看球面与展平T(X)两条曲线几乎重合，并记录最大百分比偏差。","Hold R=6371 km and z=80 km; sweep v0 from 4 to 9 km/s. Check that the spherical and flattened T(X) curves nearly overlap and note the maximum percent deviation."),
    L("把R降到2000 km，其他不变。精确变换与R无关，两条T(X)曲线仍应几乎重合，偏差只来自数值积分。","Lower R to 2000 km while keeping other inputs fixed. The exact transform is independent of R, so the two T(X) curves should still nearly match, with deviation due only to quadrature."),
    L("对比z=10 km与z=600 km：查看z_f与真实深度z的差值。z/R很小时两者接近；z/R较大时z_f明显大于z，但走时仍一致。","Compare z=10 km and z=600 km: inspect the gap z_f−z. They are close when z/R is small; z_f exceeds z at large z/R, while travel times still agree.")
  ],
  notes:[],
  controls:[
    {id:"R",label:L("地表半径","Surface radius"),unit:"km",min:2000,max:7000,step:1,value:6371},
    {id:"z",label:L("震源深度","Source depth"),unit:"km",min:10,max:600,step:10,value:80},
    {id:"v0",label:L("地表速度","Surface velocity"),unit:"km/s",min:4,max:9,step:0.1,value:6.5},
    {id:"g",label:L("速度梯度","Velocity gradient"),unit:"/s",min:0,max:0.15,step:0.01,value:0.05}
  ],
  presets:[
    {label:L("浅层梯度","Shallow gradient"),values:{R:6371,z:80,v0:6.5,g:0.08}},
    {label:L("均匀球","Uniform sphere"),values:{R:6371,z:200,v0:6.5,g:0}},
    {label:L("小地球","Small Earth"),values:{R:2000,z:120,v0:6,g:0.05}}
  ],
  scene:L("球面与展平几何对照","Spherical vs flattened geometry"),
  plot:L("直达波走时曲线 T(X)","Direct-wave travel time T(X)"),
  animate:false,
  compute({R,z,v0,g}, t){
    const vSph = r => v0 + (R - r) * g;
    const r_src = Math.max(R - z, 0.02 * R);
    const zUse = R - r_src;
    const pMax = 0.985 * Math.min(...Array.from({length:61}, (_,i) => {
      const r = r_src + (R - r_src) * i / 60;
      return r / vSph(r);
    }));

    function sphIntegrals(p){
      const N = 96;
      let delta = 0, time = 0;
      for(let i=0;i<N;i++){
        const ra = r_src + (R - r_src) * i / N;
        const rb = r_src + (R - r_src) * (i + 1) / N;
        const f = r => {
          const vv = vSph(r);
          const q = p * vv / r;
          if(q >= 0.9999) return null;
          const s = 1 / Math.sqrt(1 - q * q);
          return {d: q * s / r, t: s / vv};
        };
        const A = f(ra), B = f(rb);
        if(!A || !B) return null;
        delta += 0.5 * (A.d + B.d) * (rb - ra);
        time += 0.5 * (A.t + B.t) * (rb - ra);
      }
      return {delta, time};
    }

    function flatTime(p){
      let offset = 0;
      const pF = p / R;
      const zfmax = R * Math.log(R / r_src);
      const N = 96;
      let time = 0;
      for(let i=0;i<N;i++){
        const za = zfmax * i / N;
        const zb = zfmax * (i + 1) / N;
        const f = zf => {
          const r = R * Math.exp(-zf / R);
          const vv = vSph(r) * R / r;
          const q = pF * vv;
          if(q >= 0.9999) return null;
          const c=Math.sqrt(1-q*q);
          return { t:1/(vv*c), x:q/c };
        };
        const A = f(za), B = f(zb);
        if(!A || !B) return null;
        time += 0.5 * (A.t + B.t) * (zb - za);
        offset += 0.5 * (A.x + B.x) * (zb - za);
      }
      return {time,offset};
    }

    const nS = 40;
    const sSph = [], sFlat = [];
    let maxErr = 0, midX = 0, midT = 0, midFlat = 0, midRatio = 1;

    for(let k=0;k<=nS;k++){
      const p = pMax * k / nS;
      const sph = sphIntegrals(p);
      if(!sph) continue;
      const X = R * sph.delta;
      const flat = flatTime(p);
      if(!flat) continue;
      const ft = flat.time;
      sSph.push([X, sph.time]);
      sFlat.push([flat.offset, ft]);
      if(k > 0){
        const e = Math.abs(ft - sph.time) / Math.max(sph.time, 1e-9);
        if(e > maxErr) maxErr = e;
      }
      if(k === Math.floor(nS * 0.6)){
        midX = X; midT = sph.time; midFlat = ft; midRatio = ft / sph.time;
      }
    }

    if(sSph.length < 2){
      sSph.push([0,0],[1,1]);
      sFlat.push([0,0],[1,1]);
    }

    const zfmax = R * Math.log(R / r_src);
    const zR = zUse / R;

    const insight = L(
      `R=${R} km，z=${zUse.toFixed(0)} km，v0=${v0.toFixed(1)} km/s，g=${g.toFixed(2)} /s：z_f=${zfmax.toFixed(1)} km，最大走时偏差 ${(maxErr*100).toFixed(4)}%。x≈${midX.toFixed(0)} km 处球面 T=${midT.toFixed(1)} s，展平 T=${midFlat.toFixed(1)} s，比值 ${midRatio.toFixed(4)}。z/R=${zR.toFixed(4)}；剩余差异来自离散积分。`,
      `R=${R} km, z=${zUse.toFixed(0)} km, v0=${v0.toFixed(1)} km/s, g=${g.toFixed(2)} /s: z_f=${zfmax.toFixed(1)} km, max travel-time deviation ${(maxErr*100).toFixed(4)}%. At x≈${midX.toFixed(0)} km spherical T=${midT.toFixed(1)} s, flat T=${midFlat.toFixed(1)} s, ratio ${midRatio.toFixed(4)}. z/R=${zR.toFixed(4)}; residual mismatch comes from quadrature.`
    );

    return {
      metrics:[
        [L("展平深度 z_f","Flat depth z_f"), zfmax.toFixed(1), "km"],
        [L("最大偏差","Max deviation"), (maxErr*100).toFixed(4), "%"],
        [L("z/R 比","z/R ratio"), zR.toFixed(4), ""]
      ],
      insight,
      chart:{
        x:L("水平距离 X (km)","Epicentral distance X (km)"),
        y:L("走时 T (s)","Travel time T (s)"),
        series:[
          {name:L("球面","Spherical"),points:sSph,color:"#2563eb",dots:true},
          {name:L("展平","Flattened"),points:sFlat,color:"#db602a",dash:true,dots:true}
        ],
        markers:[{x:midX,y:midT,label:L("T(X)","T(X)")}]
      },
      paint(g){
        // Local cross-sections at the same magnification, centered on the marked p.
        const p = 0.6*pMax;
        const span = Math.max(100, zfmax*1.25, midX*1.1);
        const sc = 197/span;
        const yTop = 66;
        for(const flat of [false,true]){
          const x0 = flat ? 340 : 44;
          const color = flat ? "#db602a" : "#2563eb";
          const proj = (x,z) => flat ? [x0+x*sc,yTop+sc*z] :
            [x0+(R-z)*Math.sin(x/R)*sc,yTop+(z+(R-z)*(1-Math.cos(x/R)))*sc];
          g.text(x0+104,29,flat?L("展平剖面","Flat section"):L("球面局部","Spherical section"),color,17);
          for(let j=0;j<=4;j++){
            const depth=span*j/4;
            const surface=Array.from({length:41},(_,i)=>proj((i/40-0.07)*span,depth));
            g.path(surface,j?"#bed1e4":"#192f4b",j?1:2);
          }
          let x=0;
          const src=flat?zfmax:zUse;
          const path=[proj(0,src)];
          for(let i=1;i<=96;i++){
            const dz=src/96, depth=src-(i-0.5)*dz;
            const r=flat ? R*Math.exp(-depth/R) : R-depth;
            const q=p*vSph(r)/r;
            x+=dz*q/Math.sqrt(1-q*q)*(flat?1:R/r);
            path.push(proj(x,src-i*dz));
          }
          g.path(path,color,3);
          g.circle(...path[0],5,"#a8431b");
          g.circle(...path[path.length-1],4,"#008678");
          g.text(x0+100,300,(flat?"z_f":"z")+" = "+src.toFixed(1)+" km",color,16);
        }
      }
    };
  },
  quiz:{
    q:L("展平变换保持走时不变的直接原因是什么？","What directly keeps travel time invariant under the flattening transform?"),
    options:[
      L("长度和速度同时乘以相同的 R/r 因子，使 ds/v 不变","Length and velocity are both multiplied by R/r, leaving ds/v unchanged"),
      L("重力加速度保持不变","Gravitational acceleration stays constant"),
      L("震源深度远小于地球半径","Source depth is much smaller than Earth radius"),
      L("速度梯度必须为零","Velocity gradient must be zero")
    ],
    correct:0,
    why:L("变换令 z_f=R·ln(R/r) 且 v_f=v·R/r，路径微元与速度同乘 R/r，因此被积函数 ds/v 严格不变。z/R 很小只是让 z_f 接近真实深度，并非走时不变的必要条件。","The transform sets z_f=R·ln(R/r) and v_f=v·R/r, multiplying both path element and velocity by R/r, so the integrand ds/v is unchanged. A small z/R only makes z_f close to true depth; it is not required for travel-time invariance.")
  }
}));

;
register("4.8", L => ({
  question:L("垂直分层介质中射线如何弯折并影响走时？","How does a layer with a different speed change a ray’s path and travel time?"),
  intro:L("把地下看成速度随深度变化的层状介质，中间夹一层速度异常。地震波从地表一点以斜入射角射向地层，观察异常层速度和厚度怎样改变路径弯曲与走时，并对照直线匀速基准理解费马原理的驻值含义。","Treat the subsurface as depth-varying layers with one anomalous layer. A seismic ray launches from the surface at an oblique angle; watch how the layer's velocity and thickness bend the path and shift the travel time, compared with a uniform straight-ray baseline."),
  formula:L("sin θ / v = p，T = ∫ ds / v，|∇T| = 1/v","sin θ / v = p, T = ∫ ds / v, |∇T| = 1/v"),
  derivation:L("在各向同性分层介质中，射线参数 p = sinθ/v 沿射线守恒（水平分层时为 Snell 常量），其中 θ 是射线与垂直方向的夹角，v 是局部速度，p 的单位是 s/km。射线方程 d/ds(u dr/ds) = ∇u，u = 1/v，使慢度梯度指向低速一侧，因此射线在进入低速层时向法线方向偏折，偏折角由 Δθ = asin(p·vA) − asin(p·v0) 给出，随 θ 变号。程序沿深度分层用中点积分累加 T = ∫ ds/v，并按对称路径计算双程走时 Ttotal = 2·Tdown；直线匀速基准必须按实际斜入射几何取 Tref = 2·zEnd/(v0·cosθ0)，其中 zEnd 是反射深度，θ0 是初始出射角，保证 dv = 0 时走时增量严格为零。","In isotropic layered media the ray parameter p = sinθ/v is conserved along the ray (Snell's law for horizontal layers), where θ is the angle from vertical, v the local speed, and p has units s/km. The ray equation d/ds(u dr/ds) = ∇u with u = 1/v makes the slowness gradient point toward slower material, bending the ray toward the normal when it enters a slow layer; the angular deflection is Δθ = asin(p·vA) − asin(p·v0), which reverses sign with θ. The code integrates with midpoint sampling through depth layers, accumulates T = ∫ ds/v, and doubles the downgoing time for the symmetric two-way path; the uniform straight-ray baseline is computed as Tref = 2·zEnd/(v0·cosθ0), where zEnd is the reflector depth and θ0 the launch angle, so the travel-time shift is exactly zero when dv = 0."),
  limits:L("假设介质各向同性、速度只随深度变化且分层界面平直；几何射线近似要求异常层尺度远大于波长。只有向更快层入射时才可能达到临界 |p|v=1，超过临界不再有传播透射波。本页范围 |p|v≤0.55。强梯度或界面起伏会破坏一维近似。默认和预设采用斜入射以展示折射，垂直入射时偏折角为零。","Assumes isotropic media, depth-only velocity variation and flat layers; geometric rays require anomalies much larger than the wavelength. Only incidence toward a faster layer can reach the critical limit |p|v=1, beyond which no propagating transmitted wave exists. This page keeps |p|v≤0.55. Strong gradients or topography break the 1-D approximation. Default and presets use oblique incidence to demonstrate refraction; deflection vanishes at normal incidence."),
  steps:[
    L("固定厚度 w = 60 km、出射角 θ = 20°，把速度扰动 dv 从 −10% 调到 +10%（步长 1%），记录偏折角与走时增量的符号变化，并注意 dv = 0 时两者是否为零。","Hold thickness w = 60 km and launch angle θ = 20°, sweep dv from −10% to +10% (step 1%), recording the signs of deflection and travel-time shift, and check both vanish at dv = 0."),
    L("固定 dv = −8%、θ = 20°，把宽度 w 从 20 km 增加到 120 km，观察偏折角是否保持不变、走时增量是否随厚度线性增大，并与图中走时增量曲线对比。","Hold dv = −8% and θ = 20°, raise width w from 20 km to 120 km; check the deflection stays constant while the travel-time shift grows linearly with thickness, and compare with the plotted travel-time curve."),
    L("把初始出射角 theta 从 −30° 调到 +30°，确认 dv = 0 时路径为直线，并观察偏折方向随 theta 变号（对称性），垂直入射时偏折角归零。","Vary launch angle theta from −30° to +30°, confirm the dv = 0 path is straight, and observe the deflection flips sign with theta (symmetry), vanishing at normal incidence.")
  ],
  notes:[],
  controls:[
    {id:"dv", label:L("异常层速度扰动","Layer velocity anomaly"), unit:"%", min:-10, max:10, step:1, value:-8},
    {id:"w", label:L("异常层厚度","Layer thickness"), unit:"km", min:20, max:120, step:10, value:60},
    {id:"theta", label:L("初始出射角","Launch angle"), unit:"°", min:-30, max:30, step:2, value:20},
    {id:"v0", label:L("背景速度","Background speed"), unit:"km/s", min:5, max:8, step:0.2, value:6}
  ],
  presets:[
    {label:L("快异常层","Fast layer"), values:{dv:8, w:60, theta:20, v0:6}},
    {label:L("慢异常层","Slow layer"), values:{dv:-10, w:80, theta:10, v0:6}}
  ],
  scene:L("分层速度、射线路径与等时点","Layered velocity, ray path and isochron dots"),
  plot:L("走时增量随速度扰动变化曲线","Travel-time shift vs. velocity anomaly"),
  animate:false,
  compute({dv, w, theta, v0}, t) {
    const zMid = 100;
    const z1 = zMid - w / 2;
    const z2 = zMid + w / 2;
    const zTotal = 200;
    const vAnom = v0 * (1 + dv / 100);

    const vel = (z) => (z >= z1 && z <= z2) ? vAnom : v0;

    const theta0 = theta * Math.PI / 180;
    const sin0 = Math.sin(theta0);
    const p = sin0 / v0;
    const cosTheta0 = Math.cos(theta0);

    // 检查全反射：|p*vMin| >= 1 时射线无法到达底部
    const vMin = Math.max(v0, vAnom);
    if (Math.abs(p) * vMin >= 0.999) {
      const metrics = [
        [L("偏折角","Deflection"), "—", "°"],
        [L("总走时","Total travel time"), "—", "s"],
        [L("走时增量","Travel-time shift"), "—", "s"]
      ];
      return {
        metrics,
        insight:L("当前参数组合导致全反射，射线无法到达底部反射面。请减小出射角或降低异常层速度。","Current parameters cause total reflection; the ray cannot reach the bottom reflector. Reduce the launch angle or lower the anomalous layer velocity."),
        chart:{
          x:L("速度扰动 (%)","Velocity anomaly (%)"),
          y:L("走时增量 (s)","Travel-time shift (s)"),
          series:[{name:L("异常层走时增量","Layer shift"), points:[]}],
          markers:[]
        },
        paint(g) {
          g.rect(12, 14, 576, 292, "#f0f5f9");
          g.text(300, 160, L("全反射：射线未能到达底部","Total reflection: ray cannot reach bottom"), "#db602a", 18, "center");
        }
      };
    }

    const nStep = 400;
    const dz = zTotal / nStep;

    const traceDown = () => {
      const pts = [[0, 0]];
      let x = 0, z = 0;
      let T = 0;
      for (let i = 0; i < nStep; i++) {
        const zMidPt = z + 0.5 * dz;
        const vz = vel(zMidPt);
        const pv = p * vz;
        if (Math.abs(pv) >= 0.999) break;
        const cosT = Math.sqrt(1 - pv * pv);
        const tanT = pv / cosT;
        const dx = tanT * dz;
        const ds = dz / cosT;
        x += dx;
        z += dz;
        T += ds / vz;
        pts.push([x, z]);
      }
      return { pts, T, zEnd: z };
    };

    const down = traceDown();
    const zEnd = down.zEnd;
    const xTurn = down.pts[down.pts.length - 1][0];
    const Tdown = down.T;
    const Ttotal = 2 * Tdown;

    // 全路径：下行后对称上行（从最深点镜像回地表）
    const pathPts = [...down.pts];
    for (let i = down.pts.length - 2; i >= 0; i--) {
      const [px, pz] = down.pts[i];
      pathPts.push([2 * xTurn - px, pz]);
    }

    // 基准：直线匀速双程走时（对应实际斜入射几何）
    const Tref = (2 * zEnd) / (v0 * cosTheta0);
    const dT = Ttotal - Tref;

    // 偏折角：由 Snell 定律直接计算（与厚度无关），随 θ 变号
    const signP = Math.sign(p) || 1;
    const sinBg = Math.min(0.999, Math.abs(p) * v0);
    const thetaBg = Math.asin(sinBg);
    const sinAnom = Math.min(0.999, Math.abs(p) * vAnom);
    const thetaAnom = Math.asin(sinAnom);
    const deflectDeg = signP * (thetaAnom - thetaBg) * 180 / Math.PI;

    const metrics = [
      [L("偏折角","Deflection"), deflectDeg.toFixed(2), "°"],
      [L("总走时","Total travel time"), Ttotal.toFixed(3), "s"],
      [L("走时增量","Travel-time shift"), dT.toFixed(3), "s"]
    ];

    const signWord = dv < 0
      ? L("慢异常使射线向法线偏折，走时增大","the slow layer bends rays toward the normal and lengthens travel time")
      : (dv > 0
        ? L("快异常使射线远离法线偏折，走时减小","the fast layer bends rays away from the normal and shortens travel time")
        : L("无异常，射线为直线","no anomaly, straight path"));

    const insight = L(
      "当 dv = " + dv.toFixed(0) + "%（v = " + vAnom.toFixed(2) + " km/s）、厚度 " + w.toFixed(0) + " km、出射角 " + theta.toFixed(0) + "° 时，" +
      signWord + "，总走时 " + Ttotal.toFixed(3) + " s，相对基准增量 " + dT.toFixed(3) + " s。",
      "At dv = " + dv.toFixed(0) + "% (v = " + vAnom.toFixed(2) + " km/s), thickness " + w.toFixed(0) + " km and launch angle " + theta.toFixed(0) + "°, " +
      signWord + "; total travel time is " + Ttotal.toFixed(3) + " s with a shift of " + dT.toFixed(3) + " s from baseline."
    );

    // 走时增量扫描：精确双程斜入射公式 ΔT = 2w[1/(vA cosθA) − 1/(v0 cosθ0)]
    const chartPts = [];
    for (let k = -10; k <= 10; k += 1) {
      const frac = k / 100;
      const vA = v0 * (1 + frac);
      const sinA = Math.min(0.999, Math.abs(p) * vA);
      const cosA0 = cosTheta0;
      const cosA = Math.sqrt(Math.max(1e-9, 1 - sinA * sinA));
      const dt = 2 * w * (1 / (vA * cosA) - 1 / (v0 * cosTheta0));
      chartPts.push([k, dt]);
    }
    const series = [
      { name:L("异常层走时增量","Layer shift"), points:chartPts, color:"#2563eb" }
    ];
    const markers = [{ x: dv, y: dT, label:"δv" }];

    return {
      metrics,
      insight,
      chart:{
        x:L("速度扰动 (%)","Velocity anomaly (%)"),
        y:L("走时增量 (s)","Travel-time shift (s)"),
        series,
        markers
      },
      paint(g) {
        const W = 600, H = 320;
        g.rect(12, 14, 576, 292, "#f0f5f9");

        const topY = 72, botY = 252;
        const xLeft = 60, xRight = 550;
        const depthToY = (z) => topY + (z / zTotal) * (botY - topY);
        const y1 = depthToY(z1);
        const y2 = depthToY(z2);

        // 背景层
        g.rect(xLeft, topY, xRight - xLeft, botY - topY, "#eaf1fb", "#b8c9e8", 2);
        // 异常层
        const layerFill = dv < 0 ? "#fbe3d6" : (dv > 0 ? "#dbe7fb" : "#f0f5f9");
        const layerStroke = dv < 0 ? "#db602a" : (dv > 0 ? "#2563eb" : "#a0b4cc");
        g.rect(xLeft, y1, xRight - xLeft, y2 - y1, layerFill, layerStroke, 2);

        // 速度色带
        for (let i = 0; i < 40; i++) {
          const zz = (i / 40) * zTotal;
          const vz = vel(zz);
          const norm = (vz - 5) / (8 - 5);
          const shade = Math.round(240 - norm * 80);
          const yy = depthToY(zz);
          g.rect(xRight + 8, yy, 18, (botY - topY) / 40 + 1, "rgb(" + (shade - 20) + "," + shade + "," + (shade + 15) + ")");
        }
        g.text(xRight + 17, topY - 14, L("v","v"), "#192f4b", 16, "center");

        // 射线路径映射
        const maxX = Math.max(1e-6, ...pathPts.map(p1 => Math.abs(p1[0])));
        const xScale = (botY-topY)/zTotal;
        const cx0 = (xLeft + xRight) / 2;
        const mapX = (xx) => cx0 + xx * xScale;
        const mapY = (zz) => depthToY(zz);

        const screenPath = pathPts.map(([px, pz]) => [mapX(px), mapY(pz)]);
        g.path(screenPath, "#192f4b", 3);

        // 等时点：沿下行路径等时间间隔
        const nMark = 8;
        const stepT = Tdown / nMark;
        let acc = 0, k = 0;
        for (let i = 1; i < down.pts.length && k < nMark; i++) {
          const [x1p, z1p] = down.pts[i - 1];
          const [x2p, z2p] = down.pts[i];
          const zMid2 = (z1p + z2p) / 2;
          const vz = vel(zMid2);
          const segT = Math.sqrt((x2p - x1p) ** 2 + (z2p - z1p) ** 2) / vz;
          acc += segT;
          if (acc >= stepT) {
            acc -= stepT;
            k++;
            g.circle(mapX(x2p), mapY(z2p), 4, "#008678", "none");
          }
        }

        // 端点
        g.circle(mapX(0), mapY(0), 5, "#2563eb", "none");
        g.circle(mapX(2 * xTurn), mapY(0), 5, "#db602a", "none");

        // 标签
        g.text(xLeft + 4, topY - 12, L("地表 z=0","Surface z=0"), "#243754", 16, "left");
        g.text(xLeft + 4, botY + 14, L("深度","Depth") + " " + zTotal + " km", "#243754", 16, "left");
        g.text(cx0, y1 - 12, L("异常层","Layer") + " " + (dv >= 0 ? "+" : "") + dv.toFixed(0) + "%", layerStroke, 16, "center");
        g.text(xRight - 4, topY - 12, L("偏折","Defl") + " " + deflectDeg.toFixed(2) + "°", "#192f4b", 16, "right");
        g.text(xRight - 4, botY + 14, L("T","T") + " " + Ttotal.toFixed(2) + " s", "#192f4b", 16, "right");
      }
    };
  },
  quiz:{
    q:L("出射角 θ = 20°、背景速度 6 km/s 时，若异常层速度降低 10%，偏折角符号如何？","With launch angle θ = 20° and background speed 6 km/s, if the anomalous layer is 10% slower, what is the sign of the deflection?"),
    options:[
      L("向法线，偏折角为负（θ_anom − θ_bg < 0）","Toward the normal, deflection negative (θ_anom − θ_bg < 0)"),
      L("远离法线，偏折角为正（θ_anom − θ_bg > 0）","Away from the normal, deflection positive (θ_anom − θ_bg > 0)"),
      L("偏折角严格为零","Deflection is exactly zero")
    ],
    correct:0,
    why:L("由 Snell 守恒 sinθ/v = p，进入低速层后 v 减小，sinθ 必须减小，即 θ（与法线夹角）变小，θ_anom − θ_bg 为负，射线向法线偏折。入射角为负时偏折角变正，仍向法线。垂直入射无偏折。","By Snell conservation sinθ/v = p, entering a slower layer reduces v so sinθ decreases, i.e., θ from the normal shrinks: θ_anom − θ_bg is negative and the ray bends toward the normal. When the launch angle is negative the deflection becomes positive, still toward the normal. At normal incidence there is no deflection.")
  }
}));

;
register("4.9", L => ({
  question:L("震相名称怎样对应射线路径？","How do phase names map onto ray paths?"),
  intro:L("地震图上每个到时都对应一条从震源出发的射线，震相名就是路径的压缩记录。用同一震源的 Pg、Pb、Pn、PmP 与跨核的 PKJKP，把地壳厚度、射线参数与命名规则逐段对应。","Every arrival is a ray leaving the source and obeying reflection and refraction laws; its name is a compressed record of the path. With one source and the crustal phases Pg, Pb, Pn, PmP plus the core-traversing PKJKP, we match crustal thickness, ray parameter and naming rules leg by leg."),
  formula:L("t = Σᵢ sᵢ/vᵢ，p = sin i / v 沿射线恒定","t = Σᵢ sᵢ/vᵢ, with p = sin i / v constant along the ray"),
  derivation:L("在水平层状模型中，射线在每层以同一水平慢度 p = sin i / v 传播，走时为各段路径长度除以该层波速之和。地壳内 Pg 为直达、Pb 为基底折射、Pn 为莫霍临界折射、PmP 为莫霍反射；穿过地幔后进入液态外核记 K，进入内核纵波记 I，内核横波记 J，小写 c 与 i 分别标核幔边界和内外核界面的反射。通过 h、H、X 控件，X 可调，p 由震相决定，计算各震相走时并画出路径，检验命名是否自洽。","In a flat layered model each leg travels at the same horizontal slowness p = sin i / v, and traveltime is the sum of leg lengths divided by layer velocities. In the crust Pg is direct, Pb the basement head wave, Pn the Moho head wave, PmP the Moho reflection. Through the mantle the wave is P, in the liquid outer core K, in the inner core it is I for P and J for S; lowercase c and i mark reflections at the core–mantle and inner–outer core boundaries. With the controls h, H, and X (adjustable distance), p is determined by the phase, giving traveltimes and ray paths to test whether the naming is consistent."),
  limits:L("一维水平层状模型、小震中距近似；外核只传纵波，故无 S 穿外核；未计球面射线弯曲的三叉与影区、衰减与散射，速度用均值、PmP 在两层中按共同的 p 追踪，地壳图垂直夸大，核相图只示意穿层顺序，走时只作量级比较；PKJKP 振幅极弱，实际需大震叠加。","Flat layered model with small-distance approximation; the outer core carries only P, so no S crosses it; the spherical bending, triplications, shadow zones, attenuation and scattering are ignored, and velocities are averages and PmP uses a common p across two layers. Depth is exaggerated and the core sketch shows the crossing sequence only; so times are order-of-magnitude checks; PKJKP amplitudes are extremely weak and need large events plus stacking."),
  steps:[
    L("置 h=10 km、H=40 km、地表源、X=600 km，记录 Pg、Pb、Pn、PmP 四个到时，确认到时顺序由截距与层速度比决定，而非固定 Pg 最先、PmP 最晚。","Set h=10 km, H=40 km, X=600 km, record the four times and confirm the arrival order is set by intercepts and layer velocity ratios, not a fixed Pg-first, PmP-last order."),
    L("把 H 从 30 增到 50 km，观察 Pb 与 Pn 的到时差变化，再比较近距和远距 PmP、Pg 的到时顺序。","Raise H from 30 to 50 km, watch the Pb–Pn time gap change, and compare PmP and Pg at short and long offsets at the same distance."),
    L("各首波有自己的临界距 Xc=2Σhᵢp/√(vᵢ⁻²−p²)，Pb 取上层，Pn 取上、下两层；X 降到各自临界值以下相应分支消失。","Each head wave has its own critical distance Xc=2Σhᵢp/√(vᵢ⁻²−p²): Pb uses the upper layer, Pn uses both upper and lower layers. When X drops below each critical distance, the corresponding branch disappears.")
  ],
  notes:[
    L("地壳四个震相共享同一震源，差别只在是否触及基底与莫霍：直达波走直线，临界折射波沿高速界面滑行，反射波在莫霍弹回。到时先后由层厚与速度比决定，Pb 和 Pn 的到时差可用来反演地壳厚度。","The four crustal phases share one source and differ only in whether they touch the basement or Moho: the direct ray is straight, the head waves glide along a high-speed interface, and the reflection bounces off the Moho. Arrival order is set by layer thickness and velocity ratios, and the Pb–Pn time gap can be inverted for crustal thickness."),
    L("全地球震相名按路径顺序拼接：P 是地幔纵波，K 是外核纵波，I 与 J 分别是内核纵波与横波，c 与 i 标反射而非穿越。PKIKP 与 PKJKP 的差别就在内核段是纵波还是横波，名字本身就是这条路径的简明说明。","Whole-Earth names are spelled in leg order: P is mantle P, K outer-core P, I and J the inner-core P and S, with c and i marking reflections rather than transmissions. PKIKP and PKJKP differ only in whether the inner-core leg is P or S; the name itself is a compact reading of the path."),
    L("外核是液体，关键约束是它不传体 S，所以任何震相名里都不会有 S 穿外核的结构。J 段要求射线参数足够小（球对称下 p<r/v 逐层判据，水平近似以 p<1/vM 穿莫霍折射线为先）才能进入内核，给出观测内核横波的定量门槛，也解释了 PKJKP 为何极难记录。","The outer core is liquid, so its key constraint is that it carries no body S, and no phase name contains an S crossing the outer core. The J leg requires the ray parameter to be small enough to enter the inner core, which sets a quantitative threshold for observing inner-core S and explains why PKJKP is extremely rare.")
  ],
  controls:[
    {id:"h",label:L("上地壳厚度","Upper-crust thickness"),unit:"km",min:2,max:28,step:1,value:10},
    {id:"H",label:L("莫霍深度","Moho depth"),unit:"km",min:30,max:50,step:1,value:40},
    {id:"X",label:L("震中距","Epicentral distance"),unit:"km",min:10,max:800,step:10,value:600}
  ],
  presets:[
    {label:L("典型观测","Typical"),values:{h:10,H:40,X:600}},
    {label:L("浅源薄壳","Shallow thin crust"),values:{h:5,H:32,X:600}},
    {label:L("地表源厚壳","Thick crust"),values:{h:20,H:48,X:800}}
  ],
  scene:L("地球剖面射线路径","Earth cross-section ray paths"),
  plot:L("走时—震中距与震相分支","Traveltime vs epicentral distance and phase branches"),
  animate:false,
  compute({h,H,X},t){
    const v1=6.0, v2=6.6, v3=8.0;
    const dz=H-h;
    const tPg=X/v1;
    const pPg=1/v1;

    const pPb=1/v2;
    const qPb=Math.sqrt(1/(v1*v1)-pPb*pPb);
    const XcPb=2*h*pPb/qPb;
    const tPb=(X>=XcPb) ? (pPb*X+2*h*qPb) : NaN;

    const pPn=1/v3;
    const qPn=Math.sqrt(1/(v1*v1)-pPn*pPn);
    const q23=Math.sqrt(1/(v2*v2)-pPn*pPn); const XcPn=2*pPn*(h/qPn+dz/q23);
    const tPn=(X>=XcPn)?pPn*X+2*(h*qPn+dz*q23):NaN;

    function reflection(offset){
      let lo=0, hi=1/v2;
      for(let i=0;i<50;i++){
        const p=(lo+hi)/2;
        const span=2*p*(h/Math.sqrt(1/v1**2-p*p)+dz/Math.sqrt(1/v2**2-p*p));
        if(span>offset)hi=p;
        else lo=p;
      }
      const p=(hi+lo)/2, q1=Math.sqrt(1/v1**2-p*p), q2=Math.sqrt(1/v2**2-p*p);
      return {time:p*offset+2*(h*q1+dz*q2), bend:h*p/q1};
    }
    const pmp=reflection(X), tPmP=pmp.time;

    const list=[{n:"Pg",t:tPg,valid:true}];
    if(isFinite(tPb)) list.push({n:"Pb",t:tPb,valid:true});
    if(isFinite(tPn)) list.push({n:"Pn",t:tPn,valid:true});
    list.push({n:"PmP",t:tPmP,valid:true});
    const order=list.slice().sort((a,b)=>a.t-b.t).map(a=>a.n).join(" → ");

    const gapPnPb=(isFinite(tPn)&&isFinite(tPb)) ? (tPn-tPb).toFixed(2) : "—";
    const gapUnit=(isFinite(tPn)&&isFinite(tPb)) ? "s" : "";

    const metrics=[
      [L("Pg 到时","Pg time"),tPg.toFixed(1),"s"],
      [L("Pb 到时","Pb time"),isFinite(tPb)?tPb.toFixed(1):"—","s"],
      [L("Pn 到时","Pn time"),isFinite(tPn)?tPn.toFixed(1):"—","s"],
      [L("Pn-Pb 到时差","Pn-Pb gap"),gapPnPb,gapUnit],
      [L("PmP 到时","PmP time"),tPmP.toFixed(1),"s"]
    ];

    const insight=L("h="+h+" km、H="+H+" km、X="+X+" km 时，到时顺序为 "+order+"；Pg 走时对应 p="+pPg.toFixed(3)+" s/km，Pb 临界 p="+pPb.toFixed(3)+" s/km，Pn 临界 p="+pPn.toFixed(3)+" s/km。核相 PKP 与 PKJKP 需球面射线理论，本节仅作定性命名，不给数值走时。","At h="+h+" km, H="+H+" km, X="+X+" km the arrival order is "+order+"; Pg has p="+pPg.toFixed(3)+" s/km, Pb critical p="+pPb.toFixed(3)+" s/km, Pn critical p="+pPn.toFixed(3)+" s/km. Core phases PKP and PKJKP require spherical ray theory, so this section gives only qualitative naming, not numerical times.");

    const direct=[],pbS=[],pnS=[],pmpS=[];
    const xMax=Math.max(250,X+100);
    for(let x=0;x<=xMax;x+=10){
      direct.push([x,x/v1]);
      const tpb=(x>=XcPb)?pPb*x+2*h*qPb:null;
      if(tpb!==null) pbS.push([x,tpb]);
      const tpn=(x>=XcPn)?pPn*x+2*(h*qPn+dz*q23):null;
      if(tpn!==null) pnS.push([x,tpn]);
      pmpS.push([x,reflection(x).time]);
    }
    const series=[
      {name:"Pg",points:direct},
      {name:"Pb",points:pbS,dash:true},
      {name:"Pn",points:pnS,dash:true},
      {name:"PmP",points:pmpS,dash:true}
    ];

    const chart={
      x:L("震中距 (km)","Epicentral distance (km)"),
      y:L("走时 (s)","Traveltime (s)"),
      xlim:[0,xMax],
      series,
      markers:[{x:X,y:tPg,label:"Pg"}]
    };

    const paint=g=>{
      const x0=34,x1=324,top=65,bottom=246,mid=top+(bottom-top)*h/H;
      const x=a=>x0+(x1-x0)*a/X;
      g.rect(x0,top,x1-x0,mid-top,"#e0efff");
      g.rect(x0,mid,x1-x0,bottom-mid,"#c7dbef");
      g.line(x0,mid,x1,mid,"#75859a",1);
      g.line(x0,bottom,x1,bottom,"#192f4b",2);
      g.text(177,29,L("地壳剖面","Crustal section")+" · "+X+" km","#192f4b",16);
      const path=(points,col)=>g.path(points.map(([a,b])=>[x(a),b]),col,2.5);
      path([[0,top],[X,top]],"#2563eb");
      if(isFinite(tPb))path([[0,top],[XcPb/2,mid],[X-XcPb/2,mid],[X,top]],"#db602a");
      const a=h*pPn/qPn;
      if(isFinite(tPn))path([[0,top],[a,mid],[XcPn/2,bottom],[X-XcPn/2,bottom],[X-a,mid],[X,top]],"#008678");
      path([[0,top],[pmp.bend,mid],[X/2,bottom],[X-pmp.bend,mid],[X,top]],"#854bc7");
      for(const x of [x0,x1])g.circle(x,top,4,"#192f4b");
      ["Pg","Pb","Pn","PmP"].forEach((name,i)=>{
        const valid=list.some(s=>s.n===name);
        g.text(62+i*78,281,valid?name:name+" —",valid?["#2563eb","#db602a","#008678","#854bc7"][i]:"#8e9aad",16);
      });
      const cx=469,cy=154;
      g.text(cx,29,"PKJKP","#192f4b",16);
      g.circle(cx,cy,105,"#e0efff","#2563eb",2);
      g.circle(cx,cy,60,"#ffe8dc","#db602a",2);
      g.circle(cx,cy,24,"#dff2ee","#008678",2);
      const r=[-105,-60,-24,24,60,105];
      const points=r.map(d=>[cx+.55*d,cy+Math.sqrt(1-.55**2)*d]);
      g.path(points,"#192f4b",2);
      for(let j=0;j<5;j++){
        const [a,b]=points[j],[c,d]=points[j+1];
        g.text((a+c)/2+15,(b+d)/2-5,"PKJKP"[j],"#192f4b",16);
      }
      for(const j of [0,5])g.circle(...points[j],4,"#192f4b");
      g.text(cx,284,L("内核横波 J","Inner-core S wave J"),"#008678",16);
    };
    return {metrics,insight,chart,paint};
  },
  quiz:{
    q:L("按震相命名规则，PKKP 表示什么物理路径？","According to phase naming rules, what physical path does PKKP represent?"),
    options:[
      L("射线在外核内传播并在核幔边界内侧反射，合法且可观测","The ray travels through the outer core and reflects from the underside of the core–mantle boundary"),
      L("射线穿过外核后在内核边界反射，应写作 PKiKP，PKKP 不合法","The ray traverses the outer core and reflects at the inner-core boundary; it should be PKiKP, so PKKP is invalid"),
      L("K 代表内核纵波，PKKP 是穿核路径的另一种写法","K denotes inner-core P, so PKKP is another way to write a core-traversing path")
    ],
    correct:0,
    why:L("K 专指外核纵波，内核纵波记 I，内核横波记 J；c 与 i 分别标核幔边界与内外核界面的反射。PKKP 中两段 K 之间没有内核传播段，反射发生在核幔边界内侧，故 PKKP 合法；若在内外核边界反射才写作 PKiKP。液态外核不传体 S，因此不存在 S 穿外核的命名。","K is strictly outer-core P; inner-core P is I, inner-core S is J; c and i mark reflections at the core–mantle and inner–outer core boundaries. PKKP has no inner-core segment between its two K legs, so the reflection is at the inner side of the core–mantle boundary and PKKP is legal; PKiKP is the form for a reflection at the inner-core boundary. The liquid outer core carries no body S, so no name has S crossing the outer core.")
  }
}));

;
register("4.10", L => ({
  question:L("远震体波在台网记录中如何被识别与分离？","How are teleseismic body waves identified and separated in network records?"),
  intro:L("把全球台网想成一圈听诊器：震中距决定波走哪条路径、何时到达，频率带决定哪些震相能从噪声中凸显，震级决定信号有多响。先读走时支上看何时到，再看三分量上P与S的先后次序和偏振方向。","Think of the global network as a ring of stethoscopes: epicentral distance sets the path and arrival time, the frequency band decides which phases rise above noise, and magnitude sets how loud the signal is. Read the travel-time branches to see when phases arrive, then the arrival order and polarization on three components."),
  formula:L("Δt_PS = 2R·sin(Δ/2)·(1/β − 1/α)","Δt_PS = 2R·sin(Δ/2)·(1/β − 1/α)"),
  derivation:L("本实验限定Δ在30°–90°，采用均匀球体弦路径模型：L=2R·sin(Δ/2)，R=6371 km，Δ为震中距（度）。P波速度α=10.2 km/s，S波速度β=6.0 km/s（教学假定的常数）。走时t_P=L/α，t_S=L/β，到时差Δt_PS=L·(1/β−1/α)，随Δ增大而增大。几何扩散近似取振幅∝1/L，即随距离衰减。验证：Δ=60°时L=2×6371×sin(30°)=6371 km，Δt_PS=6371×(1/6.0−1/10.2)=6371×0.0686≈437 s。真实走时还受径向速度变化和射线弯曲影响，本节数值为模型近似。P、S 的信噪比分别取 Z、T 分量的纯信号波包峰值除以噪声振幅。三分量共用反双曲正弦压缩标尺。","This experiment restricts Δ to 30°–90° and uses a uniform-sphere chord-path model: L = 2R·sin(Δ/2), with R = 6371 km and Δ the epicentral distance in degrees. P-wave speed α = 10.2 km/s, S-wave speed β = 6.0 km/s (teaching-assumed constants). Travel times are t_P = L/α and t_S = L/β, giving Δt_PS = L·(1/β − 1/α), which increases with Δ. Geometric spreading is approximated by amplitude ∝ 1/L, decaying with distance. Check: at Δ = 60°, L = 2×6371×sin(30°) = 6371 km, so Δt_PS = 6371×(1/6.0−1/10.2) = 6371×0.0686 ≈ 437 s. Actual travel times are also affected by radial velocity variations and ray bending, so these values are model approximations. P and S SNR use clean packet peaks on Z and T respectively, divided by noise amplitude. All traces use a common asinh scale."),
  limits:L("均匀球体弦路径模型仅适用于30°–90°震中距；更近时地球曲率影响小但非均匀性显著，更远时体波沿弦传播的假设失效。真实地球中存在核幔边界反射与折射，远震走时并非简单弦长关系。103°–142°为直达P波的传统阴影区，但仍可见绕射Pdiff与内核相PKIKP。振幅仅含几何扩散1/L，忽略辐射花样、台站响应和衰减。","The uniform-sphere chord-path model applies only to 30°–90° epicentral distances; at shorter distances heterogeneity dominates, and at longer distances the chord-path assumption fails. In the real Earth core-mantle reflections and refractions make teleseismic travel times non-linear with chord length. The interval 103°–142° is the traditional direct-P shadow, yet diffracted Pdiff and inner-core PKIKP remain visible. Amplitude includes only geometric spreading 1/L, omitting radiation pattern, instrument response and attenuation."),
  steps:[L("把震中距设到60°、震级M=6、中心频率0.05 Hz，读图中P与S到时差，应约为437 s（L=6371 km，Δt=L·(1/6−1/10.2)）。","Set epicentral distance to 60°, magnitude M = 6, centre frequency 0.05 Hz, read the P–S delay from the plot; it should be about 437 s (L = 6371 km, Δt = L·(1/6−1/10.2))."),
    L("保持Δ=60°，把M从5逐格调到8，观察三分量合成记录振幅与P信噪比按每增1震级约放大10倍增长，SNR越过3时P更易辨识。","Hold Δ = 60° and sweep M from 5 to 8 in steps; watch the three-component amplitude and P SNR grow about 10× per magnitude unit, with P becoming easier to identify once SNR passes 3."),
    L("把Δ从30°推到90°，观察弦长L=2R·sin(Δ/2)从约3299 km增至9010 km，到时差从约226 s增至约618 s，且振幅随1/L减小。","Move Δ from 30° to 90°, watch chord length L = 2R·sin(Δ/2) grow from 3299 km to 9010 km, delay from about 226 s to 618 s, and amplitude decrease as 1/L."),
    L("观察旋转后R/T/Z三分量：P到达窗内主要能量应落在Z与R，S到达窗主要落在T与R，切向T在P窗内应较小。","After rotation to R/T/Z, P-window energy should sit mainly on Z and R, S-window energy mainly on T and R, and the transverse T should be small in the P window.")],
  notes:[],
  controls:[
    {id:"M",label:L("震级","Magnitude"),unit:"",min:5,max:8,step:0.1,value:6},
    {id:"delta",label:L("震中距","Epicentral distance"),unit:"°",min:30,max:90,step:1,value:60},
    {id:"freq",label:L("中心频率","Centre frequency"),unit:"Hz",min:0.01,max:1,step:0.01,value:0.05}
  ],
  presets:[
    {label:L("近台M6","Near M6"),values:{M:6,delta:35,freq:0.2}},
    {label:L("中距M7","Mid M7"),values:{M:7,delta:60,freq:0.05}},
    {label:L("远台弱震","Distant weak"),values:{M:5.2,delta:85,freq:0.02}}
  ],
  scene:L("均匀球弦路径与三分量合成记录","Uniform-sphere chord path and three-component synthetic record"),
  plot:L("P、S走时及到时差随震中距变化","P, S travel times and delay vs epicentral distance"),
  animate:false,
  compute({M,delta,freq},t){
    const R=6371, alpha=10.2, beta=6.0;
    const rad = delta * Math.PI / 180;
    const chordL = 2 * R * Math.sin(rad / 2);
    const tP = chordL / alpha;
    const tS = chordL / beta;
    const dtPS = tS - tP;
    const Lref = 2 * R * Math.sin(60 * Math.PI / 360);
    const geom = Lref / chordL;
    const ampScale = Math.pow(10, (M - 6));
    const fAtten = 1 / Math.sqrt(1 + Math.pow(freq / 0.5, 2));
    const ampP = 1.0 * geom * ampScale * fAtten;
    const ampS = ampP * 0.6;
    const noise = 0.03 * (1 + 0.4 * (freq / 0.05));
    let snrP=0, snrS=0;
    const polP_Z = 0.72, polP_R = 0.38, polP_T = 0.12;
    const polS_T = 0.80, polS_R = 0.50, polS_Z = 0.20;
    const energyZR = (polP_Z*polP_Z + polP_R*polP_R) /
      (polP_Z*polP_Z + polP_R*polP_R + polP_T*polP_T);

    // 修复：tEnd 必须包含 tS 后 120 s，不再使用硬上限截断
    const tEnd = Math.max(tS, 120) + 120;
    // 修复：采样率按最高噪声频率限制，避免 1 Hz 混叠
    const fNoise = Math.max(freq * 1.7, 0.2); // 最高正弦频率分量
    const N = Math.max(120, Math.floor(tEnd * fNoise * 6));
    const zPts = [], rPts = [], tPts = [];
    const arrivalWindow = (tt, tc) => {
      const d = tt - tc;
      if (d < -8 || d > 45) return 0;
      return Math.exp(-Math.max(0, d) / 15) *
        Math.sin(2 * Math.PI * freq * Math.max(0, d)) *
        Math.min(1, (d + 8) / 10);
    };
    for (let i = 0; i <= N; i++) {
      const tt = tEnd * i / N;
      const pEnv = arrivalWindow(tt, tP);
      const sEnv = arrivalWindow(tt, tS);
      snrP=Math.max(snrP, Math.abs(ampP*polP_Z*pEnv)/noise);
      snrS=Math.max(snrS, Math.abs(ampS*polS_T*sEnv)/noise);
      // 修复：噪声与信号使用同一尺度，不再乘以 0.02
      const n1 = Math.sin(2 * Math.PI * freq * tt * 1.3);
      const n2 = Math.sin(2 * Math.PI * freq * tt * 0.9);
      const n3 = Math.sin(2 * Math.PI * freq * tt * 1.7);
      const z = ampP * polP_Z * pEnv + ampS * polS_Z * sEnv + noise * n1;
      const r = ampP * polP_R * pEnv + ampS * polS_R * sEnv + noise * n2;
      const tg = ampP * polP_T * pEnv + ampS * polS_T * sEnv + noise * n3;
      zPts.push([tt, z]);
      rPts.push([tt, r]);
      tPts.push([tt, tg]);
    }
    const branchP = [], branchS = [], branchD = [];
    for (let d = 30; d <= 90; d += 2) {
      const Ll = 2 * R * Math.sin(d * Math.PI / 360);
      const tp = Ll / alpha;
      const ts = Ll / beta;
      branchP.push([d, tp]);
      branchS.push([d, ts]);
      branchD.push([d, ts - tp]);
    }
    const markers = [{x: delta, y: tP, label: "P"}];
    const metrics = [
      [L("弦长L","Chord L"), chordL.toFixed(0), "km"],
      [L("P–S到时差","P–S delay"), dtPS.toFixed(1), "s"],
      [L("P信噪比","P SNR"), snrP.toFixed(1), "—"]
    ];
    const verdict = (snrP > 3 && snrS > 3) ? L("P与S均可识别","P and S detectable") :
      (snrP > 3 ? L("仅P可识别","only P detectable") : L("弱于SNR门限","below SNR threshold"));
    const insight = L(
      "Δ=" + delta.toFixed(0) + "°：L=" + chordL.toFixed(0) + " km，t_P=" + tP.toFixed(1) +
      " s，Δt_PS=" + dtPS.toFixed(1) + " s，SNR=" + snrP.toFixed(1) + "，" + verdict +
      "；P的Z/R能量占比" + (energyZR * 100).toFixed(0) + "%。",
      "At Δ=" + delta.toFixed(0) + "°: L=" + chordL.toFixed(0) + " km, t_P=" + tP.toFixed(1) +
      " s, Δt_PS=" + dtPS.toFixed(1) + " s, SNR=" + snrP.toFixed(1) + ", " + verdict +
      "; P Z/R energy fraction " + (energyZR * 100).toFixed(0) + "%."
    );
    return {
      metrics,
      insight,
      chart:{
        x:L("震中距 (°)","Epicentral distance (°)"),
        y:L("走时 (s)","Travel time (s)"),
        xlim:[28,92],
        ylim:[0,Math.min(1900, tS + 250)],
        series:[
          {name:L("P到时","P arrival"), points:branchP, color:"#2563eb"},
          {name:L("S到时","S arrival"), points:branchS, color:"#db602a"},
          {name:L("P–S差","P–S delay"), points:branchD, color:"#008678"}
        ],
        markers
      },
      paint(g){
        const cx = 130, cy = 190, Rr = 100;
        g.circle(cx, cy, Rr, "#edf4ff", "#2563eb", 2.5);
        const sx = cx - Rr, sy = cy;
        const stations = [];
        for (let d = 30; d <= 90; d += 10) {
          const ang = Math.PI + d * Math.PI / 180;
          stations.push({d, x: cx + Rr * Math.cos(ang), y: cy + Rr * Math.sin(ang)});
        }
        const curAng = Math.PI + delta * Math.PI / 180;
        const ex = cx + Rr * Math.cos(curAng);
        const ey = cy + Rr * Math.sin(curAng);
        g.circle(sx, sy, 6, "#db602a", "#192f4b", 2);
        g.text(sx - 22, sy - 8, L("震源","source"), "#192f4b", 15, "right");
        g.line(sx, sy, ex, ey, "#2563eb", 2.5);
        g.circle(ex, ey, 7, "#008678", "#192f4b", 2);
        g.text(ex + 14, ey - 6, L("台站","station"), "#192f4b", 15, "left");
        const midX = (sx + ex) / 2, midY = (sy + ey) / 2;
        g.text(midX + 14, midY - 6, L("L=2R·sin(Δ/2)","L=2R·sin(Δ/2)"), "#2563eb", 14, "left");
        stations.forEach(st => {
          const active = Math.abs(st.d - delta) < 6;
          g.circle(st.x, st.y, active ? 5 : 3, active ? "#db602a" : "#854bc7", "#192f4b", 1.5);
        });
        const bx = 260, by = 40, bw = 320;
        const bh = 52;
        const drawTrace = (pts, baseY, color, label) => {
          g.rect(bx, baseY, bw, bh, "#f0f5f9", "#2563eb", 1.5);
          // A single fixed scale spanning the full three-magnitude range.
          const mx = Math.asinh(200/0.1);
          const n = pts.length;
          const pathPts = [];
          for (let i = 0; i < n; i++) {
            const x = bx + bw * (pts[i][0] / pts[n - 1][0]);
            const y = baseY + bh / 2 - (Math.asinh(pts[i][1] / 0.1) / mx) * (bh * 0.45);
            pathPts.push([x, y]);
          }
          g.path(pathPts, color, 2);
          g.text(bx + 6, baseY + 13, label, "#192f4b", 14, "left");
        };
        drawTrace(zPts, 28, "#2563eb", "Z");
        drawTrace(rPts, 90, "#db602a", "R");
        drawTrace(tPts, 152, "#008678", "T");
        g.text(bx, 16, L("旋转三分量","rotated components"), "#243754", 16, "left");
        const tEndVal = Math.max(tS, 120) + 120;
        const pxP = bx + bw * Math.min(1, tP / tEndVal);
        const pxS = bx + bw * Math.min(1, tS / tEndVal);
        g.line(pxP, 28, pxP, 204, "#854bc7", 2, true);
        g.line(pxS, 28, pxS, 204, "#008678", 2, true);
        g.text(pxP, 226, "P", "#854bc7", 15);
        g.text(pxS, 226, "S", "#008678", 15);
        g.text(bx + bw / 2, 252, L("时间 (s) · 统一 asinh 标尺","Time (s) · common asinh scale"), "#243754", 15);
        g.text(80, 292, L("P→Z/R","P → Z/R"), "#2563eb", 14, "left");
        g.text(170, 292, L("S→T/R","S → T/R"), "#008678", 14, "left");
      }
    };
  },
  quiz:{
    q:L("按本节弦路径模型，Δ=45°时弦长L与P–S到时差Δt_PS分别约为多少？","Using the chord-path model, at Δ=45° what are the chord length L and P–S delay Δt_PS approximately?"),
    options:[
      L("L≈4877 km，Δt≈335 s","L≈4877 km, Δt≈335 s"),
      L("L≈6371 km，Δt≈437 s","L≈6371 km, Δt≈437 s"),
      L("L≈9010 km，Δt≈618 s","L≈9010 km, Δt≈618 s")
    ],
    correct:0,
    why:L("Δ=45°时L=2×6371×sin(22.5°)=12742×0.3827≈4877 km，Δt=4877×(1/6−1/10.2)=4877×0.0686≈334.6 s，取335 s。选项二对应Δ=60°，选项三对应Δ=90°。","At Δ=45°, L=2×6371×sin(22.5°)=12742×0.3827≈4877 km, and Δt=4877×(1/6−1/10.2)=4877×0.0686≈334.6 s, rounded to 335 s. Option 2 matches Δ=60° and option 3 matches Δ=90°.")
  }
}));

;
register("4.11", L => ({
  question:L("三层走时曲线如何反演层厚？","How can we estimate layer thicknesses from three travel-time branches?"),
  intro:L("陆上测线记录Pg、Pb、Pn三个震相。在双层厚度可调、源深可变的模型中，先读各支斜率获得层速度，再用Pb与Pn首波截距反演h₁与h₂，并与真实输入逐项对照。","A land spread records Pg, Pb and Pn. With adjustable layer thicknesses and source depth, read the branch slopes for layer velocities, then use the Pb and Pn head-wave intercepts to invert h₁ and h₂ and compare with the true inputs."),
  formula:L("T = X/v_head + τ_head;  τ_head = Σ (2hᵢ−δᵢ₁ zₛ)√(vᵢ⁻² − v_head⁻²)","T = X/v_head + τ_head;  τ_head = Σ (2hᵢ−δᵢ₁ zₛ)√(vᵢ⁻² − v_head⁻²)"),
  derivation:L("对水平常速层，首波沿高速层顶滑行，走时为直线T=X/v_head+τ_head。对Pb首波，τb=(2h₁−zs)√(1/v₁²−1/v₂²)，只含h₁；对Pn首波，τn=(2h₁−zs)√(1/v₁²−1/v₃²)+2h₂√(1/v₂²−1/v₃²)。先由τb解出h₁，再代入τn解出h₂，即完成反演。根据 Pg 的 T²–X² 斜率估计 v₁。用测线内的 Pb、Pn 走时分别拟合速度与截距，测线未覆盖的分支不作反演。","For flat constant-velocity layers a head wave travels along the top of the faster layer, giving T=X/v_head+τ_head. The Pb intercept is τb=(2h₁−zs)√(1/v₁²−1/v₂²), containing only h₁; the Pn intercept is τn=(2h₁−zs)√(1/v₁²−1/v₃²)+2h₂√(1/v₂²−1/v₃²). Solve τb for h₁, substitute into τn to get h₂. Fit the Pg slope in T² versus X² to estimate v₁. Estimate velocities and intercepts from the Pb and Pn arrivals within the spread only."),
  limits:L("假设水平均匀、层内常速，忽略衰减、转换波和界面弯曲。源深大于h₁时按h₁截断，反演值仅当首波临界距在测线内才可靠。Pn要求v₃>v₂，否则第三支消失。","Assumes flat uniform layers with no attenuation, converted phases or interface curvature. Source depth is clamped to h₁ if it exceeds h₁. Inversion is reliable only when critical distances fall inside the spread. Pn requires v₃>v₂; otherwise the third branch disappears."),
  steps:[
    L("默认参数先读Pg远支斜率，斜率倒数约为5.0 km/s；再读Pb斜率倒数约6.5 km/s，用Pb截距τb反演h₁，应接近10 km。","At default settings read the Pg far slope; its reciprocal is near 5.0 km/s. Then the Pb slope reciprocal is near 6.5 km/s. Use the Pb intercept τb to invert h₁, which should be close to 10 km."),
    L("把源深从0增至8 km，记录Pb截距与临界距的减小量；再用Pn截距联合反演h₂，与真实15 km比较。","Raise source depth from 0 to 8 km and record the decrease of the Pb intercept and critical distance; then use the Pn intercept with h₁ to invert h₂ and compare with the true 15 km.")
  ],
  notes:[],
  controls:[
    {id:"h1",label:L("第一层厚度","Layer 1 thickness"),unit:"km",min:4,max:20,step:0.5,value:10},
    {id:"h2",label:L("第二层厚度","Layer 2 thickness"),unit:"km",min:6,max:30,step:0.5,value:15},
    {id:"zs",label:L("震源深度","Source depth"),unit:"km",min:0,max:8,step:0.5,value:4},
    {id:"xmax",label:L("最大距离","Max distance"),unit:"km",min:60,max:260,step:10,value:200}
  ],
  presets:[
    {label:L("浅源厚层","Shallow thick"),values:{h1:14,h2:26,zs:2,xmax:250}},
    {label:L("深源薄层","Deep thin"),values:{h1:6,h2:10,zs:6,xmax:140}}
  ],
  scene:L("三层模型中的Pg、Pb、Pn射线路径","Pg, Pb and Pn ray paths in three layers"),
  plot:L("走时曲线T(X)与临界距","Travel-time T(X) with critical distances"),
  animate:false,
  compute({h1,h2,zs,xmax}){
    const v1=5.0, v2=6.5, v3=8.0;
    const zsUse = Math.min(zs, h1);
    const clamped = zs > h1 + 1e-9;

    function legX(z0,z1,vv,p){
      if(z1<=z0) return 0;
      const N=80, dz=(z1-z0)/N;
      let s=0;
      for(let i=0;i<N;i++){
        const z=z0+(i+0.5)*dz;
        const d=1-p*p*vv*vv;
        if(d<=1e-12) return NaN;
        s += (p*vv)/Math.sqrt(d)*dz;
      }
      return s;
    }
    function legT(z0,z1,vv,p){
      if(z1<=z0) return 0;
      const N=80, dz=(z1-z0)/N;
      let s=0;
      for(let i=0;i<N;i++){
        const z=z0+(i+0.5)*dz;
        const r=1/(vv*vv)-p*p;
        if(r<=1e-12) return NaN;
        s += Math.sqrt(r)*dz;
      }
      return s;
    }

    function pgDirect(x){
      return {X:x, T:Math.hypot(x,zsUse)/v1};
    }

    function pbTurning(p){
      if(p<=0 || p>=1/v2) return null;
      const a=legX(zsUse,h1,v1,p), b=legX(0,h1,v1,p);
      const ta=legT(zsUse,h1,v1,p), tb=legT(0,h1,v1,p);
      const X=a+b;
      if(!isFinite(X)||!isFinite(ta)||!isFinite(tb)||X<=0) return null;
      return {X, T:X*p+ta+tb};
    }

    function pbHeadPoint(){
      const p=1/v2;
      const a=legX(zsUse,h1,v1,p), b=legX(0,h1,v1,p);
      const ta=legT(zsUse,h1,v1,p), tb=legT(0,h1,v1,p);
      const X=a+b;
      if(!isFinite(X)||!isFinite(ta)||!isFinite(tb)||X<=0) return null;
      return {X, T:X*p+ta+tb, tau:ta+tb, p};
    }

    function makeBranch(gen,pmax,N=120,maxPts=90){
      const pts=[];
      for(let i=1;i<=N;i++){
        const p=pmax*0.999*(i/N);
        const r=gen(p);
        if(r && isFinite(r.X) && isFinite(r.T) && r.X>0 && r.X<=xmax*1.05)
          pts.push([r.X,r.T]);
      }
      pts.sort((a,b)=>a[0]-b[0]);
      if(pts.length>maxPts){
        const st=Math.ceil(pts.length/maxPts);
        const out=pts.filter((_,i)=>i%st===0);
        if(out[out.length-1]!==pts[pts.length-1]) out.push(pts[pts.length-1]);
        return out;
      }
      return pts;
    }

    const pgPts=[];
    {
      const N=120;
      for(let i=1;i<=N;i++){
        const x=xmax*(i/N);
        const r=pgDirect(x);
        if(r && isFinite(r.T) && r.X>0 && r.X<=xmax) pgPts.push([r.X,r.T]);
      }
      pgPts.sort((a,b)=>a[0]-b[0]);
      if(pgPts.length>90){
        const st=Math.ceil(pgPts.length/90);
        const out=pgPts.filter((_,i)=>i%st===0);
        if(out[out.length-1]!==pgPts[pgPts.length-1]) out.push(pgPts[pgPts.length-1]);
        pgPts.length=0; pgPts.push(...out);
      }
    }
    const pgFitRaw=null;

    const pbHead=pbHeadPoint();
    let pbPts=[];
    if(pbHead && pbHead.X<xmax){
      const X0=pbHead.X, N=60;
      const Xend=xmax;
      const headPts=[];
      for(let i=0;i<=N;i++){
        const X=X0+(Xend-X0)*i/N;
        headPts.push([X, X*(1/v2)+pbHead.tau]);
      }
      pbPts=headPts;
    } else {
      pbPts=[];
    }

    function pnHeadPoint(){
      const p=1/v3;
      const as=legX(zsUse,h1,v1,p), bs=legX(h1,h1+h2,v2,p);
      const br=legX(h1,h1+h2,v2,p), cr=legX(0,h1,v1,p);
      const tas=legT(zsUse,h1,v1,p), tbs=legT(h1,h1+h2,v2,p);
      const tbr=legT(h1,h1+h2,v2,p), tcr=legT(0,h1,v1,p);
      const Xarr=[as,bs,br,cr], Tarr=[tas,tbs,tbr,tcr];
      if(Xarr.some(x=>!isFinite(x))||Tarr.some(x=>!isFinite(x))) return null;
      const Xc=Xarr.reduce((s,x)=>s+x,0);
      const tau=Tarr.reduce((s,x)=>s+x,0);
      return {Xc, tau, T0:Xc*p+tau, p};
    }
    const pnHead=pnHeadPoint();
    let pnPts=[];
    if(pnHead && pnHead.Xc<xmax){
      const N=60, Xend=xmax;
      for(let i=0;i<=N;i++){
        const X=pnHead.Xc+(Xend-pnHead.Xc)*i/N;
        pnPts.push([X, X*(1/v3)+pnHead.tau]);
      }
    }

    function fitSlope(pts){
      if(!pts||pts.length<3) return {vapp:NaN, slope:NaN};
      const sel=pts.slice(Math.floor(pts.length*0.5));
      let n=sel.length, sx=0, sy=0, sxx=0, sxy=0;
      for(const pt of sel){
        const x=pt[0], y=pt[1];
        sx+=x; sy+=y; sxx+=x*x; sxy+=x*y;
      }
      const den=n*sxx-sx*sx;
      if(Math.abs(den)<1e-9) return {vapp:NaN, slope:NaN};
      const slope=(n*sxy-sx*sy)/den;
      if(slope<=0) return {vapp:NaN, slope:NaN};
      return {vapp:1/slope, slope, intercept:(sy-slope*sx)/n};
    }

    const pgFit=fitSlope(pgPts);
    const pbFit=fitSlope(pbPts), pnFit=fitSlope(pnPts);
    const slowSq=fitSlope(pgPts.map(([x,t])=>[x*x,t*t])).slope;
    const s12=Math.sqrt(slowSq-pbFit.slope**2);
    const s13=Math.sqrt(slowSq-pnFit.slope**2);
    const s23=Math.sqrt(pbFit.slope**2-pnFit.slope**2);
    const tauPb=pbFit.intercept, tauPn=pnFit.intercept;
    const h1est = isFinite(tauPb) ? (tauPb/s12+zsUse)/2 : NaN;
    const h2est = (isFinite(tauPn) && isFinite(h1est)) ? (tauPn-(2*h1est-zsUse)*s13)/(2*s23) : NaN;

    const series=[
      {name:L("Pg","Pg"),points:pgPts,color:"#2563eb"},
      {name:L("Pb","Pb"),points:pbPts,color:"#db602a"}
    ];
    if(pnPts.length>=2) series.push({name:L("Pn","Pn"),points:pnPts,color:"#008678"});

    for(const s of series){
      if(s.points.length>100){
        const st=Math.ceil(s.points.length/100);
        const out=s.points.filter((_,i)=>i%st===0);
        if(out[out.length-1]!==s.points[s.points.length-1]) out.push(s.points[s.points.length-1]);
        s.points=out;
      }
    }

    let tmax=1;
    for(const s of series) for(const pt of s.points) tmax=Math.max(tmax,pt[1]);
    const ylimMax=Math.max(6, Math.min(90, tmax*1.05));

    const markers=[];
    if(pbHead && pbHead.X<=xmax) markers.push({x:pbHead.X, y:pbHead.T, label:L("Pb Xc","Pb Xc")});
    if(pnHead && pnHead.Xc<=xmax) markers.push({x:pnHead.Xc, y:pnHead.T0, label:L("Pn Xc","Pn Xc")});

    const metricVels = `${isFinite(pgFit.vapp)?pgFit.vapp.toFixed(1):"—"}/${isFinite(pbFit.vapp)?pbFit.vapp.toFixed(1):"—"}/${isFinite(pnFit.vapp)?pnFit.vapp.toFixed(1):"—"}`;
    const metricInv = `${isFinite(h1est)?h1est.toFixed(1):"—"}/${isFinite(h2est)?h2est.toFixed(1):"—"}`;
    const metricPn = pnHead ? `${pnHead.Xc.toFixed(0)} / ${pnHead.tau.toFixed(2)}` : "—";

    const insight = L(
      `视速度Pg/Pb/Pn≈${metricVels} km/s；Pb截距τb=${isFinite(tauPb)?tauPb.toFixed(2):"—"} s，反演h₁≈${isFinite(h1est)?h1est.toFixed(1):"—"} km（真值${h1.toFixed(1)} km）；Pn截距τn=${isFinite(tauPn)?tauPn.toFixed(2):"—"} s，反演h₂≈${isFinite(h2est)?h2est.toFixed(1):"—"} km（真值${h2.toFixed(1)} km）。`+(clamped?" 源深超过h₁，已按h₁截断。":""),
      `Apparent velocities Pg/Pb/Pn≈${metricVels} km/s; Pb intercept τb=${isFinite(tauPb)?tauPb.toFixed(2):"—"} s gives h₁≈${isFinite(h1est)?h1est.toFixed(1):"—"} km (true ${h1.toFixed(1)} km); Pn intercept τn=${isFinite(tauPn)?tauPn.toFixed(2):"—"} s gives h₂≈${isFinite(h2est)?h2est.toFixed(1):"—"} km (true ${h2.toFixed(1)} km).`+(clamped?" Source depth exceeded h₁ and was clamped.":"")
    );

    return {
      metrics:[
        [L("视速度Pg/Pb/Pn","v_app Pg/Pb/Pn"), metricVels, "km/s"],
        [L("反演h₁/h₂","Inverted h₁/h₂"), metricInv, "km"],
        [L("Pn临界距/截距","Pn Xc/τn"), metricPn, "km / s"]
      ],
      insight,
      chart:{
        x:L("距离 X (km)","Distance X (km)"),
        y:L("走时 T (s)","Travel time T (s)"),
        xlim:[0, xmax],
        ylim:[0, ylimMax],
        series,
        markers
      },
      paint(g){
        const x0=42, y0=52, w=516, h=212;
        const Htot=h1+h2+5;
        const y1=y0+h*(h1/Htot);
        const y2=y0+h*((h1+h2)/Htot);
        const zsrc=zsUse;
        const ysrc=y0+h*(zsrc/Htot);
        const xs=x0+72;

        g.rect(x0,y0,w,h,"#f0f5f9","#192f4b",2);
        g.line(x0,y1,x0+w,y1,"#854bc7",2,true);
        g.line(x0,y2,x0+w,y2,"#008678",2,true);
        g.text(x0+10,y1-12,`v₁=${v1.toFixed(1)}`,"#854bc7",16,"left");
        g.text(x0+10,y2-12,`v₂=${v2.toFixed(1)}`,"#008678",16,"left");
        g.text(x0+10,y0+h-10,`v₃=${v3.toFixed(1)}`,"#192f4b",16,"left");
        g.text(x0+w-10,y0+16,L("地表","Surface"),"#192f4b",16,"right");

        g.circle(xs,ysrc,6,"#db602a","#db602a",2);
        g.text(xs,ysrc-16,"S","#db602a",16,"center");

        const toX=km=>xs+(w-98)*km/xmax;
        const rec=toX(xmax);
        g.line(xs,ysrc,rec,y0,"#2563eb",2);
        if(pbPts.length){
          const a=legX(zsUse,h1,v1,1/v2), b=legX(0,h1,v1,1/v2);
          g.path([[xs,ysrc],[toX(a),y1],[toX(xmax-b),y1],[rec,y0]],"#db602a",3);
          g.text(186,25,"Pb Xc="+pbHead.X.toFixed(1)+" km","#a8431b",16);
        }
        if(pnPts.length){
          const a=legX(zsUse,h1,v1,1/v3), b=legX(h1,h1+h2,v2,1/v3), c=legX(0,h1,v1,1/v3);
          g.path([[xs,ysrc],[toX(a),y1],[toX(a+b),y2],[toX(xmax-c-b),y2],[toX(xmax-c),y1],[rec,y0]],"#008678",3);
          g.text(413,25,"Pn Xc="+pnHead.Xc.toFixed(1)+" km","#008678",16);
        } else {
          g.text(413,25,L("测线未到 Pn 临界距","Spread too short for Pn"),"#52657c",16);
        }
        g.circle(rec,y0,5,"#192f4b");
        const ly=y0+h+26;
        g.rect(x0+10,ly-4,16,6,"#2563eb");
        g.text(x0+32,ly,"Pg","#2563eb",16,"left");
        g.rect(x0+80,ly-4,16,6,"#db602a");
        g.text(x0+102,ly,"Pb","#db602a",16,"left");
        g.rect(x0+150,ly-4,16,6,"#008678");
        g.text(x0+172,ly,"Pn","#008678",16,"left");
        g.text(x0+230,ly,clamped?L("源深已截断为h₁","Source clamped to h₁"):L("源深≤h₁","Source ≤ h₁"),"#192f4b",16,"left");
      }
    };
  },
  quiz:{
    q:L("源深从0增至8 km时（仍在第一层内），Pb截距τb与临界距Xc如何变化？","As source depth rises from 0 to 8 km (still within layer 1), how do Pb intercept τb and critical distance Xc change?"),
    options:[
      L("τb减小，Xc减小","τb decreases, Xc decreases"),
      L("τb增大，Xc增大","τb increases, Xc increases"),
      L("τb不变，Xc不变","Both unchanged")
    ],
    correct:0,
    why:L("τb=(2h₁−zs)√(1/v₁²−1/v₂²)，zs增大使(2h₁−zs)减小，故截距线性减小；临界距Xc由同一临界射线路径的水平投影给出，也随zs增大而左移。","τb=(2h₁−zs)√(1/v₁²−1/v₂²); larger zs reduces (2h₁−zs), so the intercept decreases linearly. The critical distance Xc comes from the same critical-ray horizontal projection and also moves left.")
  }
}));

