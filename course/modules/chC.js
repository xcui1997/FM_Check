register("C.1", L => ({
  question:L("走时场如何由程函方程给出？","How does the travel-time field arise from the eikonal equation?"),
  intro:L("把石子丢进速度不均匀的池水，波纹到达每一点的时间构成走时场。改变慢度异常与方向，观察慢侧等时线变密、快侧等时线变疏、射线如何偏折，并用残差判断数值解是否可信。","Drop a stone into a pool with uneven speed; arrival times form a travel-time field. Change the slowness anomaly and direction to see how contours bunch closer on the slow side, rays bend, and residuals reveal numerical accuracy."),
  formula:L("|∇T(r)| = 1/v(r) = s(r)","|∇T(r)| = 1/v(r) = s(r)"),
  derivation:L("设 T(x,y) 为点源到各格点的最早到达时间（单位 s），等时线 T=常数 即波前。高频各向同性近似下，程函方程 |∇T|=1/v 使波前传播方向与 ∇T 平行；在均匀介质中 T=r/v，梯度恰好等于径向单位矢量乘以慢度 s=1/v。非均匀介质里射线沿 ∇T 弯曲，|∇T| 与当地慢度 s 的偏差反映数值误差；沿梯度方向剖面与均匀参考线 r/v₀ 对比，可直观判断速度变化带来的提前或滞后。","Let T(x,y) be the first-arrival time in seconds; the level set T=constant is the wavefront. In the high-frequency isotropic limit, the eikonal equation |∇T|=1/v makes wavefronts propagate parallel to ∇T; for uniform media T=r/v, and the gradient equals the radial unit vector times the slowness s=1/v. In non-uniform media rays bend along ∇T, and the difference between |∇T| and local slowness s measures numerical error. The profile along the gradient direction compared with the uniform reference r/v₀ shows how slowness changes advance or delay the arrival."),
  limits:L("假设速度场平滑、各向同性、高频（波长远小于速度变化尺度），且无影区与焦散。震源处梯度不唯一，邻近点差分精度下降；过粗网格会引入走时误差，残差通常相应升高。","Assumes a smooth, isotropic, high-frequency field (wavelength far below the speed-gradient scale) without shadow zones or caustics. The gradient is non-unique at the source, degrading nearby differences; coarse grids introduce travel-time errors and usually increase the residual."),
  steps:[
    L("设异常 0%、间距 0.25 km，核对 10 km 处走时是否约为 3.333 s、残差是否低于 0.005 s/km。","Set anomaly 0% and dx 0.25 km; check that the 10 km travel time is near 3.333 s and the residual is below 0.005 s/km."),
    L("把异常调到 25%、方向 90°，观察高慢度侧（+y）相同时间到达的距离更短，等时线沿该侧压缩；再增间距到 1 km 对照残差上升。","Raise the anomaly to 25% with direction 90°; the higher-slowness side (+y) reaches shorter distance at equal time, so contours compress on that side. Raise dx to 1 km to compare the larger residual."),
    L("把方向转到 0° 与 180°，确认压缩与偏折方向随慢度梯度反向而翻转。","Rotate the direction to 0° and 180°; confirm that compression and bending switch sides when the slowness gradient reverses.")
  ],
  notes:[],
  controls:[
    {id:"a",label:L("慢度异常幅度","Slowness anomaly"),unit:"%",min:0,max:30,step:1,value:0},
    {id:"ang",label:L("梯度方向","Gradient direction"),unit:"°",min:0,max:360,step:5,value:90},
    {id:"dx",label:L("网格间距","Grid spacing"),unit:"km",min:0.25,max:1,step:0.25,value:0.25},
    {id:"xs",label:L("震源横向位置","Source x-position"),unit:"km",min:-10,max:0,step:1,value:0}
  ],
  presets:[
    {label:L("均匀介质","Uniform medium"),values:{a:0,ang:90,dx:0.25,xs:0}},
    {label:L("强慢度异常","Strong anomaly"),values:{a:25,ang:90,dx:0.5,xs:-4}},
    {label:L("横向梯度","Horizontal gradient"),values:{a:20,ang:0,dx:0.25,xs:0}}
  ],
  scene:L("等时线、射线与慢度方向","Contours, rays and slowness direction"),
  plot:L("选定方向的走时剖面","Travel times along the selected direction"),
  animate:true,
  compute({a,ang,dx,xs}, t){
    // Place the source on a node even when dx does not divide 20 km.
    const h=dx, sx=Math.ceil((xs+20)/h), sy=Math.ceil(20/h);
    const X0=xs-sx*h, Y0=-sy*h;
    const N=1+Math.max(2*sy,sx+Math.ceil((20-xs)/h));
    const v0 = 3, s0 = 1/v0;
    const amp = a/100;
    const rad = ang*Math.PI/180;
    const gx = Math.cos(rad), gy = Math.sin(rad);

    const S = new Float64Array(N*N);
    for(let j=0;j<N;j++){
      const y = Y0 + j*h;
      for(let i=0;i<N;i++){
        const x = X0 + i*h;
        const along = (x*gx + y*gy)/20;
        S[j*N+i] = Math.max(0.2, s0*(1 + amp*along));
      }
    }
    const T = new Float64Array(N*N);
    T.fill(Infinity);
    const done = new Uint8Array(N*N);
    T[sy*N+sx] = 0;
    const heap = [[sy*N+sx,0]];
    const less = (p,q) => heap[p][1] < heap[q][1];
    const swap = (p,q) => { const tmp = heap[p]; heap[p] = heap[q]; heap[q] = tmp; };
    const push = (k) => {
      heap.push([k,T[k]]);
      let c = heap.length - 1;
      while(c > 0){
        const p = (c - 1) >> 1;
        if(!less(c,p)) break;
        swap(c,p);
        c = p;
      }
    };
    const pop = () => {
      const top = heap[0];
      const last = heap.pop();
      if(heap.length){
        heap[0] = last;
        let p = 0;
        for(;;){
          const l = 2*p + 1;
          const r = l + 1;
          let m = p;
          if(l < heap.length && less(l,m)) m = l;
          if(r < heap.length && less(r,m)) m = r;
          if(m === p) break;
          swap(p,m);
          p = m;
        }
      }
      return top[0];
    };
    const solve2 = (a1, b1, s) => {
      const hs = h * s;
      const d = a1 - b1;
      if(Math.abs(d) >= hs) return Infinity;
      const disc = 2*hs*hs - d*d;
      const r = (a1 + b1 + Math.sqrt(disc))/2;
      return r >= Math.max(a1,b1) ? r : Infinity;
    };
    let guardGlobal = 0;
    const maxPop = N*N*4;
    while(heap.length && guardGlobal < maxPop){
      guardGlobal++;
      const k = pop();
      if(done[k]) continue;
      done[k] = 1;
      const i = k % N;
      const j = Math.floor(k / N);
      const nbrs = [[i+1,j],[i-1,j],[i,j+1],[i,j-1]];
      for(let n=0; n<4; n++){
        const ni = nbrs[n][0];
        const nj = nbrs[n][1];
        if(ni < 0 || nj < 0 || ni >= N || nj >= N) continue;
        const nk = nj*N + ni;
        if(done[nk]) continue;
        const s = S[nk];
        let a1 = Infinity, b1 = Infinity;
        let hasA = false, hasB = false;
        if(ni > 0 && done[nj*N + ni - 1]){
          a1 = T[nj*N + ni - 1];
          hasA = true;
        }
        if(ni < N-1 && done[nj*N + ni + 1]){
          const tmp = T[nj*N + ni + 1];
          if(!hasA || tmp < a1){ a1 = tmp; hasA = true; }
        }
        if(nj > 0 && done[(nj-1)*N + ni]){
          b1 = T[(nj-1)*N + ni];
          hasB = true;
        }
        if(nj < N-1 && done[(nj+1)*N + ni]){
          const tmp = T[(nj+1)*N + ni];
          if(!hasB || tmp < b1){ b1 = tmp; hasB = true; }
        }
        let val = Infinity;
        if(hasA && hasB){
          val = solve2(a1, b1, s);
          if(!isFinite(val)) val = Math.min(a1, b1) + h*s;
        }
        else if(hasA) val = a1 + h*s;
        else if(hasB) val = b1 + h*s;
        if(val < T[nk]){
          T[nk] = val;
          push(nk);
        }
      }
    }
    const xi = (x) => {
      const v = Math.round((x - X0)/h);
      return Math.max(0, Math.min(N-1, v));
    };
    const yi = (y) => {
      const v = Math.round((y - Y0)/h);
      return Math.max(0, Math.min(N-1, v));
    };
    const tat = (x,y) => {
      const fx=(x-X0)/h,fy=(y-Y0)/h;
      const i=Math.max(0,Math.min(N-2,Math.floor(fx)));
      const j=Math.max(0,Math.min(N-2,Math.floor(fy)));
      const k=j*N+i, a=fx-i,b=fy-j;
      return (1-b)*((1-a)*T[k]+a*T[k+1])+b*((1-a)*T[k+N]+a*T[k+N+1]);
    };
    const alongX = (10 - xs) >= 0; // xs <= 0, so along positive x
    const t10x = tat(xs + 10, 0);
    const t10unif = 10/v0;
    let sumR2 = 0, cnt = 0;
    for(let j=2; j<N-2; j++){
      const y = Y0 + j*h;
      for(let i=2; i<N-2; i++){
        const k = j*N + i;
        if(!isFinite(T[k])) continue;
        const rx = (X0 + i*h) - xs;
        const ry = y - 0;
        const dist = Math.hypot(rx, ry);
        if(dist < 2.5*h) continue;
        const tx = (T[k+1] - T[k-1])/(2*h);
        const ty = (T[k+N] - T[k-N])/(2*h);
        const mag = Math.hypot(tx, ty);
        if(!isFinite(mag)) continue;
        const s = S[k];
        const diff = mag - s;
        sumR2 += diff*diff;
        cnt++;
      }
    }
    const rms = cnt ? Math.sqrt(sumR2/cnt) : 0;
    const prof = [];
    for(let r=1.5; r<=16; r+=0.5){
      const x = xs + r*gx;
      const y = r*gy;
      if(x < -20 || x > 20 || y < -20 || y > 20) continue;
      const tt = tat(x, y);
      if(isFinite(tt)) prof.push([r, tt]);
    }
    if(!prof.length) prof.push([1.5, 1.5/v0]);
    const rMax = prof.length ? prof[prof.length-1][0] : 10;
    const waveR = Math.min(1, Math.max(0,t)) * Math.min(14, rMax);
    const lvAnim0 = tat(xs + waveR*gx, waveR*gy);
    const lvAnim = isFinite(lvAnim0) ? lvAnim0 : (waveR/v0);
    const t10grad = tat(xs + 10*gx, 10*gy);
    const t10uni = 10/v0;
    const dt10grad = t10grad - t10uni;
    const dt10x = t10x - t10unif;

    return {
      metrics:[
        [a===0?L("剖面 10 km 走时","Time at 10 km"):L("沿梯度 10 km 走时","Time at 10 km along ∇"), (isFinite(t10grad) ? t10grad : 10/v0).toFixed(3), "s"],
        [L("均匀参考 10 km","Uniform reference 10 km"), t10uni.toFixed(3), "s"],
        [L("残差 RMS","Residual RMS"), rms.toFixed(4), "s/km"]
      ],
      insight: a===0 ? L(
        "均匀介质中慢度梯度为零，等时线理论上为同心圆。沿 "+ang+"° 方向距源 10 km 的数值走时为 "+t10grad.toFixed(3)+" s，解析值为 3.333 s。网格离散与插值可引入微小偏差。",
        "Uniform slowness gives concentric circular fronts. At 10 km along "+ang+"°, the computed time is "+t10grad.toFixed(3)+" s versus the analytic 3.333 s. Grid discretization and interpolation can introduce small differences."
      ) : L("沿慢度梯度取 10 km 处走时 "+(isFinite(t10grad) ? t10grad : 10/v0).toFixed(3)+" s，较均匀参考 3.333 s "+(dt10grad>=0?"滞后":"提前")+" "+Math.abs(isFinite(dt10grad) ? dt10grad : 0).toFixed(3)+" s。梯度方向 "+ang+"° 时高慢度侧距离更短，等时线压缩；网格间距 "+dx.toFixed(2)+" km 下全残差 RMS "+rms.toFixed(4)+" s/km。","At 10 km along the slowness gradient, the travel time is "+(isFinite(t10grad) ? t10grad : 10/v0).toFixed(3)+" s, "+(dt10grad>=0?"later":"earlier")+" than the uniform reference 3.333 s by "+Math.abs(isFinite(dt10grad) ? dt10grad : 0).toFixed(3)+" s. For gradient direction "+ang+"°, the higher-slowness side reaches shorter distance at equal time, so contours compress. At dx="+dx.toFixed(2)+" km the full-field RMS residual is "+rms.toFixed(4)+" s/km."),
      chart:{
        x:L("沿剖面距离 (km)","Profile distance (km)"),
        y:L("走时 (s)","Travel time (s)"),
        series:[
          {name:L("走时 T(r)","Travel time T(r)"),points:prof,color:"#2563eb"},
          {name:L("参考 r/v₀","Reference r/v₀"),points:prof.map(p => [p[0], p[0]/v0]),color:"#db602a",dash:true}
        ],
        markers:[{x:10,y:t10grad,label:"10 km"}]
      },
      paint(g){
        const pad = 26;
        const W = 600;
        const H = 320;
        const mx = (x) => W/2 + x/40*(H - 2*pad);
        const my = (y) => pad + (y + 20)/40*(H - 2*pad);
        g.rect(mx(-20), my(-20), mx(20)-mx(-20), my(20)-my(-20), "#f0f5f9");
        if(amp > 0.001){
          for(let j=0; j<N-1; j+=2){
            for(let i=0; i<N-1; i+=2){
              const x = X0 + i*h;
              const y = Y0 + j*h;
              const along = (x*gx + y*gy)/20;
              const sVal = s0*(1 + amp*along);
              const norm = Math.max(0, Math.min(1, (S[j*N+i] - s0)/(s0*amp)));
              const col = `rgba(219,96,42,${0.08 + (isFinite(norm)?norm:0)*0.14})`;
              g.rect(mx(x), my(y), mx(x+2*h)-mx(x), my(y+2*h)-my(y), col);
            }
          }
        }
        const levels = [2,4,6,8,10,12,14,16];
        for(let li=0; li<levels.length; li++){
          const lv = levels[li];
          let countSeg = 0;
          for(let j=0; j<N-1; j++){
            for(let i=0; i<N-1; i++){
              if(X0+i*h < -20 || X0+(i+1)*h>20 || Y0+j*h< -20 || Y0+(j+1)*h>20)continue;
              const k = j*N + i;
              const a0 = T[k];
              const b0 = T[k+1];
              const c0 = T[k+N+1];
              const d0 = T[k+N];
              if(!isFinite(a0) || !isFinite(b0) || !isFinite(c0) || !isFinite(d0)) continue;
              const mn = Math.min(a0,b0,c0,d0);
              const mxv = Math.max(a0,b0,c0,d0);
              if(mn > lv || mxv < lv) continue;
              const pts = [];
              const cut = (p, q, pi, pj, qi, qj) => {
                if((p < lv) !== (q < lv) && p !== q){
                  const f = (lv - p)/(q - p);
                  pts.push([mx(X0 + (pi + (qi-pi)*f)*h), my(Y0 + (pj + (qj-pj)*f)*h)]);
                }
              };
              cut(a0, b0, i, j, i+1, j);
              cut(b0, c0, i+1, j, i+1, j+1);
              cut(c0, d0, i+1, j+1, i, j+1);
              cut(d0, a0, i, j+1, i, j);
              if(pts.length === 2){
                g.line(pts[0][0], pts[0][1], pts[1][0], pts[1][1], a === 0 ? "#008678" : "#854bc7", 2, false);
                countSeg++;
              }
            }
          }
        }
        const numRays = 12;
        for(let k=0; k<numRays; k++){
          const th = k/numRays*Math.PI*2;
          let px = xs + Math.cos(th)*1.6;
          let py = Math.sin(th)*1.6;
          if(px > 19) px = 19; if(px < -19) px = -19;
          if(py > 19) py = 19; if(py < -19) py = -19;
          let alive = true;
          let guard = 0;
          const pts = [[mx(xs), my(0)], [mx(px), my(py)]];
          while(alive && guard < 120 && pts.length < 200){
            guard++;
            const i = xi(px);
            const j = yi(py);
            if(i < 1 || j < 1 || i > N-2 || j > N-2){ alive = false; break; }
            const kk = j*N + i;
            const tx = (T[kk+1] - T[kk-1])/(2*h);
            const ty = (T[kk+N] - T[kk-N])/(2*h);
            const mag = Math.hypot(tx, ty);
            if(!isFinite(mag) || mag < 1e-8){ alive = false; break; }
            const step = 0.6;
            px += tx/mag*step;
            py += ty/mag*step;
            if(px < -19 || px > 19 || py < -19 || py > 19){ alive = false; break; }
            pts.push([mx(px), my(py)]);
          }
          if(pts.length > 2) g.path(pts, "#2563eb", 2, "none", false);
        }
        g.circle(mx(xs), my(0), 5, "#db602a", "none", 2);
        if(lvAnim > 0.2 && lvAnim < 18){
          let countSegA = 0;
          for(let j=0; j<N-1; j++){
            for(let i=0; i<N-1; i++){
              if(X0+i*h < -20 || X0+(i+1)*h>20 || Y0+j*h< -20 || Y0+(j+1)*h>20)continue;
              const k = j*N + i;
              const a0 = T[k];
              const b0 = T[k+1];
              const c0 = T[k+N+1];
              const d0 = T[k+N];
              if(!isFinite(a0) || !isFinite(b0) || !isFinite(c0) || !isFinite(d0)) continue;
              const mn = Math.min(a0,b0,c0,d0);
              const mxv = Math.max(a0,b0,c0,d0);
              if(mn > lvAnim || mxv < lvAnim) continue;
              const pts = [];
              const cut = (p, q, pi, pj, qi, qj) => {
                if((p < lvAnim) !== (q < lvAnim) && p !== q){
                  const f = (lvAnim - p)/(q - p);
                  pts.push([mx(X0 + (pi + (qi-pi)*f)*h), my(Y0 + (pj + (qj-pj)*f)*h)]);
                }
              };
              cut(a0, b0, i, j, i+1, j);
              cut(b0, c0, i+1, j, i+1, j+1);
              cut(c0, d0, i+1, j+1, i, j+1);
              cut(d0, a0, i, j+1, i, j);
              if(pts.length === 2){
                g.line(pts[0][0], pts[0][1], pts[1][0], pts[1][1], "#008678", 2, false);
                countSegA++;
              }
            }
          }
        }
        if(a > 0){
          const cx = mx(0);
          const cy = my(-12);
          const lenpx = 36*(0.5 + amp*2);
          g.arrow(cx, cy, cx + gx*lenpx, cy + gy*lenpx, "#db602a", 2);
          g.text(cx + gx*(lenpx+10), cy + gy*(lenpx+10), L("∇s","∇s"), "#db602a", 16, "center");
        }
        g.text(23,62,L("等时线","Contours"),a===0?"#008678":"#854bc7",16,"left");
        g.text(23,90,L("射线","Rays"),"#2563eb",16,"left");
        g.arrow(486,61,548,61,"#243754",2);
        g.arrow(486,61,486,123,"#243754",2);
        g.text(563,61,"x","#243754",16);
        g.text(486,140,"y","#243754",16);
        g.text(mx(xs), my(6), L("源","Src"), "#db602a", 16, "center");
      }
    };
  },
  quiz:{
    q:L("均匀介质 v=3 km/s 中，一点到源为 10 km，其走时梯度模长应为多少？","In a uniform medium with v=3 km/s, what is the magnitude of the travel-time gradient at a point 10 km from the source?"),
    options:[L("1/3 s/km","1/3 s/km"),L("3 s/km","3 s/km"),L("10/3 s","10/3 s")],
    correct:0,
    why:L("程函方程 |∇T|=1/v，故 |∇T|=1/3 s/km。梯度方向即径向单位矢量 ê_r，与距离无关。","The eikonal equation gives |∇T|=1/v=1/3 s/km. The gradient direction is the radial unit vector ê_r, independent of distance.")
  }
}));

