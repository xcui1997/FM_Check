register("E.1", L => ({
  question:L("移动平均核如何改变脉冲的波形与频谱？","How does a moving-average kernel reshape a pulse in time and frequency?"),
  intro:L("地震记录常被仪器与路径多次“涂抹”，褶积正是这种涂抹的数学描述。这里拖动核宽与延迟，看输入 u、核 v 与输出 y 并排变化，理解平滑、延迟与主峰展宽的来源。","Seismograms are smoothed by instrument and path effects—convolution describes that smearing. Drag kernel width and shift τ to watch input u, kernel v and output y side by side, revealing smoothing, delay and peak broadening."),
  formula:L("y[n] = Σₖ u[k]·v[n−k]","y[n] = Σₖ u[k]·v[n−k]"),
  derivation:L("离散褶积把核 v 翻转并逐个样本滑过输入 u，每步作乘加。若 v 为 N 点矩形（N≥2）且归一化 Σv=1，则 y 是 N 点滑动均值，其幅频为 sinc，首个零点 f=1/(NΔt)；延迟 τ 令输出整体平移右移 round(τ/Δt) 个样本。核归一时直流增益为 1，输出长度为 N+M−1。","Discrete convolution flips v, slides it across u and accumulates products. With an N-point rectangle normalized by Σv=1, y is the N-point moving average (N≥2); its amplitude spectrum is sinc with first null at f=1/(NΔt), and shift τ translates the output by round(τ/Δt) samples. DC gain is 1 when the kernel is normalized, and length is N+M−1."),
  limits:L("矩形核假设样本间隔为 Δt、与 u 同采样率；频域相乘实现线性褶积须补零至 N+M−1 以避免循环卷绕。三角核为两个矩形核的褶积，峰值更高、首零点频率约 2/((N−1)Δt)（N≥5，N=3 时退化为单点核无零点）；陡峭边缘和窄脉冲时离散近似连续积分的误差增大。N=1 时矩形核为单点恒等核，不改变信号。","The rectangle assumes samples spaced by Δt and the same rate as u; frequency-domain multiplication needs zero padding to N+M−1 to avoid circular wrap. The triangle is a self-convolution of rectangles—higher peak, first null near 2/((N−1)Δt) (for N≥5; N=3 degenerates to a unit pulse with no null); sharp edges and narrow pulses increase discrete-vs-continuous error. At N=1 the rectangle is a one-point identity kernel."),
  steps:[
    L("将核设为矩形、宽度 N=5、τ=0、采样 Δt=0.02 s，确认输出等于 5 点滑动均值，输出长度应为 41+5−1=45 点，直流增益为 1。","Set rectangle kernel, N=5, τ=0, Δt=0.02 s; verify output equals the 5-point moving average, length is 41+5−1=45 points, and DC gain is 1."),
    L("固定 N=5，比较 τ=0 与 τ=0.10 s：主峰应平移 5 个样本，幅度不变；再把 τ 归零切换三角核，比较两核峰值与首零点频率（三角峰值约 .962，矩形约 .860；首零点分别为 25 Hz 与 10 Hz）（N=5、Δt=0.02 s）。","Hold N=5 and compare τ=0 with τ=0.10 s: peak shifts 5 samples without amplitude change; reset τ and switch to triangle to compare peak values and first null frequencies (triangle peak ≈ .962, rectangle ≈ .860; first nulls at 25 Hz and 10 Hz respectively) (N=5, Δt=0.02 s)."),
    L("取 τ=0、N=1 时应得 y=u（单点恒等核，输出无展宽）；切换形状为脉冲（shape=2，同样为单点核）亦得 y=u，检验归一化与直流增益的关系。","At N=1 the output must equal u (one-point identity, no broadening); with zero delay, switching to the impulse kernel (shape=2) also returns u with unity DC gain.")
  ],
  notes:[],
  controls:[
    {id:"N",label:L("核宽 N（样本）","Kernel width N (samples)"),unit:"",min:1,max:11,step:2,value:5},
    {id:"tau",label:L("延迟 τ","Delay τ"),unit:"s",min:0,max:0.30,step:0.02,value:0},
    {id:"shape",label:L("核形状（0 矩形 1 三角 2 脉冲）","Kernel shape (0 rect,1 tri,2 pulse)"),unit:"",min:0,max:2,step:1,value:0},
    {id:"dt",label:L("采样间隔 Δt","Sample interval Δt"),unit:"s",min:0.01,max:0.05,step:0.01,value:0.02}
  ],
  presets:[
    {label:L("滑动平均 N=5","Boxcar N=5"),values:{N:5,tau:0,shape:0,dt:0.02}},
    {label:L("三角核展宽 N=7","Triangle broadening N=7"),values:{N:7,tau:0.06,shape:1,dt:0.02}},
    {label:L("单点恒等 N=1","Identity pulse N=1"),values:{N:1,tau:0,shape:0,dt:0.02}}
  ],
  scene:L("输入 u、核 v 与输出 y 并置的褶积示意","Side-by-side convolution of input u, kernel v and output y"),
  plot:L("时间序列与褶积输出（幅值）","Time series and convolved output (amplitude)"),
  animate:false,
  compute({N,tau,shape,dt}, t){
    const M=41;
    const nshift=Math.round(tau/dt);
    const u=[];
    for(let k=0;k<M;k++){
      const c1=0.20, c2=0.55;
      const g=(c,a,w)=>a*Math.exp(-0.5*Math.pow((k*dt-c)/w,2));
      u.push(g(c1,1.0,0.05)+g(c2,-0.6,0.07));
    }
    const v=[];
    if(shape===0){
      for(let j=0;j<N;j++) v.push(1/N);
    } else if(shape===1){
      if(N===1){
        v.push(1);
      } else if(N===3){
        v.push(0,1,0);
      } else {
        const half=(N-1)/2;
        let s=0;
        for(let j=0;j<N;j++){
          const dist=Math.abs(j-half);
          const val=Math.max(0,1-dist/half);
          v.push(val);
          s+=val;
        }
        for(let j=0;j<N;j++) v[j]/=s;
      }
    } else {
      v.push(1);
    }
    const Lout=v.length+M-1;
    const y=new Array(Lout).fill(0);
    for(let n=0;n<Lout;n++){
      let s=0;
      for(let k=0;k<M;k++){
        const q=n-k;
        if(q>=0 && q<v.length) s+=u[k]*v[q];
      }
      y[n]=s;
    }
    const yS=new Array(Lout+nshift).fill(0);
    for(let n=0;n<Lout;n++) yS[n+nshift]=y[n];
    const sumV=v.reduce((a,b)=>a+b,0);
    const sumU=u.reduce((a,b)=>a+b,0);
    const sumY=yS.reduce((a,b)=>a+b,0);
    const peakIdx=yS.reduce((bi,val,i)=>val>yS[bi]?i:bi,0);
    const nKernel=(shape===2)?1:N;
    const isUnit=(shape===2)||(shape===0&&N===1)||(shape===1&&N<=3);
    const nullF=isUnit?0:(shape===1?2/((N-1)*dt):1/(N*dt));
    const maxT=(Lout+nshift-1)*dt;
    const shapeName = shape===0?L("矩形","rectangle"):(shape===1?L("三角形","triangle"):L("单点脉冲","unit pulse"));
    const metrics=[
      [L("输出长度","Output length"),String(yS.length),L("点","pts")],
      [L("首零点频率","First null freq"),isUnit?L("无零点","No null"):nullF.toFixed(1),isUnit?"":"Hz"],
    ];
    const shiftText=(nshift*dt).toFixed(2);
    metrics.push([L("附加延迟","Added delay"),shiftText,"s"]);
    const insight=L(`${shapeName}核（N=${nKernel}）：${isUnit?L("增益为 1 且无零点","unity gain with no null"):`首零点约 ${nullF.toFixed(1)} Hz`}；延迟 τ=${tau.toFixed(2)} s 使输出右移 ${nshift} 个样本。核总和 ${sumV.toFixed(3)}，直流增益 ${sumV.toFixed(3)}。频域相乘需补零至 ${Lout} 点。`,
      `With a ${shapeName.toLowerCase()} kernel (N=${nKernel}): ${isUnit?"unity gain with no null":`first null near ${nullF.toFixed(1)} Hz`}; delay τ=${tau.toFixed(2)} s shifts the output by ${nshift} samples. Kernel sum ${sumV.toFixed(3)}, DC gain ${sumV.toFixed(3)}. Frequency-domain multiplication must pad to ${Lout} points.`);
    const chart={
      x:L("时间 (s)","Time (s)"),y:L("幅值","Amplitude"),
      series:[
        {name:L("输入 u","Input u"),points:u.map((val,k)=>[+(k*dt).toFixed(4),+val.toFixed(4)]),color:"#2563eb",dots:true},
        {name:L("输出 y","Output y"),points:yS.map((val,k)=>[+(k*dt).toFixed(4),+val.toFixed(4)]),color:"#db602a"}
      ],
      markers:[{x:+(peakIdx*dt).toFixed(4),y:+yS[peakIdx].toFixed(4),label:L("峰","Peak")}],
      xlim:[0,+maxT.toFixed(4)],ylim:[-1.1,1.1]
    };
    const paint=(g)=>{
      // Common time and amplitude scales make pulse shape, delay and attenuation comparable.
      function panel(left, label, col) {
        g.rect(left,29,178,237,"#f4f8fc","#d6e2ef",1);
        g.text(left+89,53,label,col,17);
        g.line(left+12,170,left+166,170,"#8aa2b7",1,true);
      }
      function signal(arr,left,color){
        const pts=arr.map((v,i)=>[left+12+154*i/(yS.length-1),170-87*v]);
        g.path(pts,color,2.5);
        g.text(left+89,245,L("峰值 ","Peak ")+Math.max(...arr).toFixed(3),color,16);
      }
      panel(15,L("输入 u","Input u"),"#2563eb");
      panel(211,L("核 v","Kernel v"),"#008678");
      panel(407,L("输出 y","Output y"),"#db602a");
      signal(u,15,"#2563eb");
      signal(yS,407,"#db602a");
      v.forEach((val,j)=>{
        const x=300+(j-(v.length-1)/2)*Math.min(25,145/Math.max(1,v.length-1));
        const y=170-87*val;
        g.line(x,170,x,y,"#008678",3);
        g.circle(x,y,3.5,"#008678");
      });
      g.text(300,245,"Σv = "+sumV.toFixed(2),"#008678",16);
      g.text(300,296,L("额外延迟 ","Added delay ")+nshift+L(" 个样本"," samples")+" · "+shiftText+" s","#243754",17);
    };
    return {metrics,insight,chart,paint};
  },
  quiz:{
    q:L("输入为 64 点非零尾部序列，Δt=0.02 s，用 N=8 点归一化矩形核做 64 点循环褶积，会产生什么伪影且首个零点频率是多少？","With a 64-point input having nonzero tail, Δt=0.02 s, and an 8-point normalized rectangle kernel applied via 64-point circular convolution, what artifact appears and what is the first null frequency?"),
    options:[
      L("端点卷绕混叠；零点 6.25 Hz","End wrap-around aliasing; null at 6.25 Hz"),
      L("无伪影；零点 6.25 Hz","No artifact; null at 6.25 Hz"),
      L("端点卷绕混叠；零点 3.13 Hz","End wrap-around aliasing; null at 3.13 Hz")
    ],
    correct:0,
    why:L("64 点输入与 8 点核的线性褶积需 64+8−1=71 点，只用 64 点循环乘积使尾部卷绕到前部。首零点 f=1/(NΔt)=1/(8×0.02)=6.25 Hz。","Linear convolution of 64-point input and 8-point kernel needs 64+8−1=71 points; 64-point circular product wraps tail into head. First null f=1/(NΔt)=1/(8×0.02)=6.25 Hz.")
  }
}));

;
register("E.2", L => ({
  question:L("离散采样如何决定傅里叶谱的形状？","How does discrete sampling shape a Fourier spectrum?"),
  intro:L("数字地震仪只记录离散时刻的振幅。对一段余弦波与矩形脉冲做 DFT，观察信号持续时间、窗型及采样间隔如何影响频谱，比较主瓣宽度和频格间距。本实验按教材正号约定 Xk=Σx[n]e^(+i2πkn/NFFT)，与 e^(+iωt) 正变换一致；改用负号仅相位共轭，幅度谱不变。","Digital instruments record amplitude only at discrete instants. Run a DFT on a cosine and a rectangular pulse: explore how signal duration, taper and sampling interval shape the spectrum. Compare the main-lobe width with the padded frequency spacing. We use the textbook positive-sign convention Xk=Σx[n]e^(+i2πkn/NFFT), matching e^(+iωt); the negative sign only conjugates phase, leaving the amplitude spectrum unchanged."),
  formula:L("Xk=Σ(n=0..N-1) x[n]e^(+i2πkn/NFFT)，Δf_grid=1/(NFFT·Δt)，Δf_true=1/T，f_Nyq=1/(2Δt)","Xk=Σ(n=0..N-1) x[n]e^(+i2πkn/NFFT), Δf_grid=1/(NFFT·Δt), Δf_true=1/T, f_Nyq=1/(2Δt)"),
  derivation:L("把长度 T=NΔt 的记录按均匀采样截成 N 个样本 x[n]=x(nΔt)，DFT 将其投影到 NFFT 个等间隔复指数上，得 Xk=X(fk)，其中频格间距 Δf_grid=1/(NFFT·Δt)。补零增大 NFFT 使格距变小，只是在同一连续谱上插值，并不提高由 T 决定的真实分辨力 1/T。单边幅度 A(fk)=2|Xk|/N 用于 0<k<NFFT/2，直流与 Nyquist 处不乘 2。Δt 决定最高可分辨频率 f_Nyq=1/(2Δt)。","Cut a record of length T=NΔt into N equally spaced samples x[n]=x(nΔt); the DFT projects them onto NFFT equally spaced complex exponentials, giving Xk=X(fk) with grid spacing Δf_grid=1/(NFFT·Δt). Zero-padding increases NFFT and makes the grid finer, but only interpolates the same continuous spectrum; it does not improve the true resolution 1/T set by T. The single-sided amplitude A(fk)=2|Xk|/N applies for 0<k<NFFT/2, without the factor 2 at DC and Nyquist. Δt fixes the highest resolvable frequency f_Nyq=1/(2Δt)."),
  limits:L("假设均匀采样、无混叠、信号在窗内平稳；1/T 是分辨尺度的量级（矩形窗主瓣约 2/T、Hann 约 4/T），不是严格的谱线分辨极限。加 Hann 窗压低旁瓣但展宽主瓣并把峰高降为约一半。补零只缩小频格格距，不能提高真实分辨力。脉冲模式下首个控件以秒计，实际τ=min(输入宽度,T)。","Assumes uniform sampling, no aliasing and a stationary signal over the window; the 1/T scale is a main-lobe width, not an exact line-resolution limit. A Hann window lowers sidelobes but widens the main lobe and roughly halves the peak height. Zero-padding only shrinks the grid spacing, never improving true resolution. In pulse mode the first control is in seconds and τ=min(input width, T)."),
  steps:[
    L("选矩形窗、信号频率 5 Hz、幅值 1、窗长 2 s（Δt=1/128 s），读谱峰应在 5 Hz 附近、幅度约 1.00；把幅值改为 0.5 看峰高同比减半，把频率调到 5.2 Hz 看谱泄漏。","Choose rectangular window, frequency 5 Hz, amplitude 1, window 2 s (Δt=1/128 s): the peak sits near 5 Hz with amplitude about 1.00. Set amplitude 0.5 to see the peak halve; nudge frequency to 5.2 Hz to see leakage."),
    L("保持 5 Hz，把窗长从 4 s 缩到 0.5 s，主瓣宽度从约 0.5 Hz 展宽到约 4 Hz，而 Nyquist 与 Δt 不变；切到 Hann 窗，旁瓣明显下降、主瓣再展宽约一倍（由 2/T 到 4/T；注意 T=4 s 时 2/T=0.5 Hz，T=0.5 s 时 2/T=4 Hz）。","Keep 5 Hz and shorten the window from 4 s to 0.5 s: the main-lobe width spreads from about 0.5 Hz to about 4 Hz while Nyquist and Δt stay fixed. Switch to Hann: sidelobes drop and the main lobe roughly doubles again."),
    L("切到矩形脉冲模式，脉冲宽调为 0.2 s、窗长 2 s，首零应在 1/τ=5 Hz 附近；把窗长加到 4 s，真实分辨力 1/T 从 0.5 Hz 降到 0.25 Hz，但脉冲支持区间和补零后频格不变，归一化谱形和首零位置不变。","Switch to rectangular-pulse mode, width 0.2 s, window 2 s: the first null should lie near 1/τ=5 Hz. Lengthen the window to 4 s so true resolution 1/T drops from 0.5 Hz to 0.25 Hz but the pulse support and padded frequency grid stay fixed, as do the normalized spectrum shape and the null location."),
    L("脉冲模式加 Hann 窗（flags=3）时，对脉冲支持区间乘 0.5+0.5cos(2π(t−T/2)/τ) 后首零约在 2/τ，主瓣约为矩形脉冲的两倍宽，旁瓣低很多；比较 flags=2 与 flags=3 的谱峰高度和零位。","In pulse mode with Hann (flags=3), multiply the pulse support by 0.5+0.5cos(2π(t−T/2)/τ); the first null then lies near 2/τ, the main lobe roughly doubles compared with the rectangular pulse, and sidelobes drop strongly. Compare peak height and null location with flags=2.")
  ],
  notes:[],
  controls:[
    {id:"f1",label:L("频率/脉冲宽(秒)","Frequency / Pulse width (s)"),unit:"Hz or s",min:0.2,max:20,step:0.2,value:5},
    {id:"A",label:L("幅值","Amplitude"),unit:"",min:0.2,max:2,step:0.1,value:1},
    {id:"T",label:L("窗长","Window length"),unit:"s",min:0.5,max:4,step:0.1,value:2},
    {id:"flags",label:L("窗型/信号","Window / Signal"),unit:"",min:0,max:3,step:1,value:0}
  ],
  presets:[
    {label:L("矩形窗、5 Hz、T=2 s","Rect window, 5 Hz, T=2 s"),values:{f1:5,A:1,T:2,flags:0}},
    {label:L("Hann窗、5 Hz、T=4 s","Hann window, 5 Hz, T=4 s"),values:{f1:5,A:1,T:4,flags:1}},
    {label:L("矩形脉冲 τ=0.2 s、T=2 s","Rect pulse τ=0.2 s, T=2 s"),values:{f1:0.2,A:1,T:2,flags:2}},
    {label:L("Hann 脉冲 τ=0.4 s、T=2 s","Hann pulse τ=0.4 s, T=2 s"),values:{f1:0.4,A:1,T:2,flags:3}}
  ],
  scene:L("时域波形与DFT幅度谱示意","Time-domain waveform and DFT amplitude spectrum"),
  plot:L("单边幅度谱 vs 频率","Single-sided amplitude spectrum vs frequency"),
  animate:false,
  compute({f1,A,T,flags}, t){
    const mode = flags >= 2 ? 1 : 0;
    const winType = (flags % 2 === 0) ? 0 : 1;
    const dt=1/128;
    const N=Math.max(16,Math.min(1024,Math.round(T/dt)));
    const NFFT=1024;
    const dfGrid=1/(NFFT*dt);
    const dfTrue=1/T;
    const fNyq=0.5/dt;
    const half=NFFT/2+1;
    const xs=new Array(N);
    const tau = Math.min(Math.max(f1,0.2), T);
    for(let n=0;n<N;n++){
      const tn=n*dt;
      const w = (winType<0.5) ? 1 : 0.5-0.5*Math.cos(2*Math.PI*n/(N-1));
      let v;
      if(mode<0.5){
        v = A*Math.cos(2*Math.PI*f1*tn);
        xs[n]=v*w;
      } else {
        const support = Math.abs(tn-T/2);
        let pulseW = 1;
        if(support <= tau/2){
          if(winType>=0.5){
            pulseW = 0.5+0.5*Math.cos(2*Math.PI*(tn-T/2)/tau);
          }
          v = A * pulseW;
        } else {
          v = 0;
        }
        xs[n]=v;
      }
    }
    const mags=new Array(half);
    let peakFreq=0, peakAmp=0;
    for(let k=0;k<half;k++){
      let re=0, im=0;
      for(let n=0;n<N;n++){
        const ang=2*Math.PI*k*n/NFFT;
        re += xs[n]*Math.cos(ang);
        im += xs[n]*Math.sin(ang);
      }
      const mag=Math.hypot(re,im);
      const amp = (k===0||k===NFFT/2) ? mag/N : 2*mag/N;
      mags[k]=amp;
      const fk=k*dfGrid;
      if(fk<=fNyq && amp>peakAmp){ peakAmp=amp; peakFreq=fk; }
    }
    const winFactor = (winType<0.5)?1:0.5;
    const lobeW = (mode<0.5) ? ((winType<0.5) ? 2/T : 4/T) : ((winType<0.5) ? 2/tau : 4/tau);
    const specPts=[];
    const kLimit = Math.min(half, 1+Math.floor(fNyq/dfGrid));
    specPts.push([0, mags[0]]);
    for(let k=1;k<kLimit;k++){
      const a = mags[k];
      specPts.push([k*dfGrid, a]);
    }
    const firstNull = (mode<0.5) ? f1 : ((winType<0.5) ? 1/(dt*xs.filter(v=>v!==0).length) : 2/tau);
    const tPts=[];
    const nShow=Math.min(N, 400);
    for(let i=0;i<nShow;i++){
      const n=Math.round(i*(N-1)/Math.max(1,nShow-1));
      tPts.push([n*dt, xs[n]]);
    }
    const expectedPeak = (mode<0.5) ? A*winFactor : A*(tau/T)*winFactor;
    const metrics=[
      [L("频格 Δf_grid","Grid Δf_grid"), dfGrid.toFixed(3), "Hz"],
      [L("真实分辨 1/T","True res. 1/T"), dfTrue.toFixed(2), "Hz"],
      [L("峰频/首零","Peak/first null"), ((mode<0.5)?peakFreq:firstNull).toFixed(2), "Hz"]
    ];
    const insight = (mode<0.5)
      ? ((winType<0.5)
        ? L(`矩形窗 T=${T.toFixed(1)} s 给出 Δf_grid≈${dfGrid.toFixed(3)} Hz（补零后），真实分辨力 1/T≈${dfTrue.toFixed(2)} Hz；${f1.toFixed(1)} Hz 信号峰幅 ${peakAmp.toFixed(2)}（理论 ${A.toFixed(2)}），主瓣宽约 ${(2/T).toFixed(2)} Hz。`,`Rect window at T=${T.toFixed(1)} s gives Δf_grid≈${dfGrid.toFixed(3)} Hz after zero-padding; true resolution 1/T≈${dfTrue.toFixed(2)} Hz. The ${f1.toFixed(1)} Hz tone peaks at ${peakAmp.toFixed(2)} (theory ${A.toFixed(2)}); main-lobe width about ${(2/T).toFixed(2)} Hz.`)
        : L(`Hann 窗把峰高压到 ${peakAmp.toFixed(2)}（期望 ${(0.5*A).toFixed(2)}），旁瓣更低但主瓣展宽到约 ${(4/T).toFixed(2)} Hz；频格 Δf_grid≈${dfGrid.toFixed(3)} Hz，真实分辨力仍为 1/T≈${dfTrue.toFixed(2)} Hz。`,`Hann window drops the peak to ${peakAmp.toFixed(2)} (expected ${(0.5*A).toFixed(2)}); sidelobes fall but the main lobe widens to about ${(4/T).toFixed(2)} Hz; grid Δf_grid≈${dfGrid.toFixed(3)} Hz, true resolution still 1/T≈${dfTrue.toFixed(2)} Hz.`))
      : L(`脉冲宽 τ=${tau.toFixed(2)} s，${(winType<0.5)?"矩形":"Hann"}窗首零约 ${firstNull.toFixed(2)} Hz，直流幅值 ${mags[0].toFixed(2)}（理论 A·τ/T·win=${expectedPeak.toFixed(2)}）。补零后格距 Δf_grid=${dfGrid.toFixed(3)} Hz，真实分辨力 1/T=${dfTrue.toFixed(2)} Hz。固定脉冲的谱宽由其宽度与窗形决定。`,`Pulse width τ=${tau.toFixed(2)} s, ${(winType<0.5)?"rectangular":"Hann"} window first null about ${firstNull.toFixed(2)} Hz, DC amplitude ${mags[0].toFixed(2)} (theory A·τ/T·win=${expectedPeak.toFixed(2)}). After zero-padding grid Δf_grid=${dfGrid.toFixed(3)} Hz, true resolution 1/T=${dfTrue.toFixed(2)} Hz. A fixed pulse retains the bandwidth set by its width and window.`);
    return {
      metrics,
      insight,
      chart:{
        x:L("频率 (Hz)","Frequency (Hz)"),
        y:L("幅度","Amplitude"),
        xlim:[0, fNyq],
        ylim:[0, Math.max(0.01, peakAmp*1.15)],
        series:[
          {name:L("A(f)","A(f)"),points:specPts,color:"#2563eb",dots:false}
        ],
        markers:[
          {x:Math.min((mode<0.5)?f1:firstNull, fNyq), y:mode<0.5?peakAmp:0, label:(mode<0.5)?`f1=${f1.toFixed(1)}`:(L('首零=', '1st null = ') + firstNull.toFixed(1))}
        ]
      },
      paint(g){
        const xL=56, xR=572;
        g.text(14,24,L("时域波形","Time domain"),"#192f4b",16,"left");
        g.line(xL,132,xR,132,"#8494ab",2);
        g.line(xL,42,xL,132,"#8494ab",2);
        const yMid=87;
        const ampScale=40/Math.max(0.05, A*1.15);
        let prev=null;
        for(let i=0;i<tPts.length;i++){
          const tt=tPts[i][0], vv=tPts[i][1];
          const px=xL+(xR-xL)*(tt/Math.max(1e-6,T));
          const py=yMid - vv*ampScale;
          if(prev) g.line(prev[0],prev[1],px,py,"#2563eb",2);
          prev=[px,py];
        }
        if(winType>=0.5 && mode<0.5){
          const pts=[];
          for(let i=0;i<=40;i++){
            const f=i/40;
            const wv=0.5-0.5*Math.cos(2*Math.PI*f);
            pts.push([xL+(xR-xL)*f, 132 - wv*18]);
          }
          g.path(pts,"#db602a",2);
        } else if(mode>=0.5 && winType>=0.5){
          const pts=[];
          for(let i=0;i<=40;i++){
            const f=i/40;
            const tCenter=T/2;
            const tt=f*T;
            const support=Math.abs(tt-tCenter);
            let wv=0;
            if(support<=tau/2){
              wv=0.5+0.5*Math.cos(2*Math.PI*(tt-tCenter)/tau);
            }
            pts.push([xL+(xR-xL)*f, 132 - wv*18]);
          }
          g.path(pts,"#db602a",2);
        } else {
          g.line(xL,114,xR,114,"#db602a",2);
        }
        g.text(xR-4,148,L(winType>=0.5?"Hann":"矩形窗",winType>=0.5?"Hann":"Rect"),"#db602a",16,"right");
        g.text(xL+4,148,"0 s","#243754",16,"left");
        g.text(xR-70,148,L("T="+T.toFixed(1)+" s","T="+T.toFixed(1)+" s"),"#243754",16,"right");

        g.text(14,176,L("幅度谱","Spectrum"),"#192f4b",16,"left");
        const fxL=56, fxR=572, fyT=196, fyB=288;
        g.line(fxL,fyB,fxR,fyB,"#8494ab",2);
        g.line(fxL,fyT,fxL,fyB,"#8494ab",2);
        for(let i=0;i<=4;i++){
          const f=fNyq*i/4;
          const px=fxL+(fxR-fxL)*i/4;
          g.line(px,fyB,px,fyB+4,"#8494ab",2);
          g.text(px,fyB+18,f.toFixed(0),"#243754",16,"center");
        }
        g.text(fxL-6,fyB,"0","#243754",16,"right");
        const ampMax=Math.max(0.01, peakAmp*1.15);
        const yOf=v=> fyB - Math.min(1,Math.max(0,v/ampMax))*(fyB-fyT-4);
        if(mode<0.5){
          const yline=yOf(A*winFactor);
          g.line(fxL,yline,fxR,yline,"#c9d6e8",2,true);
        }
        let p2=null;
        for(let i=0;i<specPts.length;i++){
          const fk=specPts[i][0], ak=specPts[i][1];
          const px=fxL+(fxR-fxL)*(fk/fNyq);
          const py=yOf(ak);
          if(p2) g.line(p2[0],p2[1],px,py,"#008678",2);
          p2=[px,py];
        }
        const markX = Math.min(Math.max(0,(mode<0.5)?f1:firstNull), fNyq);
        const mx=fxL+(fxR-fxL)*markX/fNyq;
        g.line(mx,fyT,mx,fyB,"#db602a",2,true);
        const labelTxt=(mode<0.5?"f₁ = "+f1.toFixed(1):L("首零 = ","Null = ")+firstNull.toFixed(2))+" Hz";
        g.text(215,176,labelTxt,"#db602a",16);
        const xHz=f=>fxL+(fxR-fxL)*Math.min(fNyq,Math.max(0,f))/fNyq;
        const lx1=mode<0.5?xHz(f1-lobeW/2):fxL;
        const lx2=mode<0.5?xHz(f1+lobeW/2):xHz(firstNull);
        g.line(lx1,fyB-4,lx2,fyB-4,"#192f4b",2);
        g.line(fxR,fyT,fxR,fyB,"#854bc7",2,true);
        const widthText=mode<0.5?L("主瓣宽约 ","Lobe ≈ ")+lobeW.toFixed(2):L("单边宽度 ","One-sided width ")+firstNull.toFixed(2);
        g.text(fxR-8,176,widthText+" Hz","#192f4b",16,"right");
      }
    };
  },
  quiz:{
    q:L("某记录 Δt=1/100 s、N=100，则真实分辨力 1/T 与 Nyquist 频率为？要分辨 0.5 Hz 附近两条谱线，最直接的办法是？","A record has Δt=1/100 s and N=100. What are true resolution 1/T and the Nyquist frequency? To resolve two lines near 0.5 Hz, the most direct step is?"),
    options:[
      L("1/T=1 Hz，Nyquist=50 Hz；对信号补零","1/T=1 Hz, Nyquist=50 Hz; zero-pad the signal"),
      L("1/T=1 Hz，Nyquist=50 Hz；加长真实记录 T","1/T=1 Hz, Nyquist=50 Hz; lengthen the actual record T"),
      L("1/T=0.01 Hz，Nyquist=100 Hz；加长记录","1/T=0.01 Hz, Nyquist=100 Hz; lengthen the record"),
      L("1/T=1 Hz，Nyquist=100 Hz；加窗并补零","1/T=1 Hz, Nyquist=100 Hz; window and zero-pad")
    ],
    correct:1,
    why:L("T=NΔt=1 s，故真实分辨力 1/T=1 Hz；f_Nyq=1/(2Δt)=50 Hz。补零只缩小频格格距、加窗只压低旁瓣，都不能提高真实分辨力；要真正分辨 0.5 Hz 附近两条谱线须延长真实记录 T。","T=NΔt=1 s so true resolution 1/T=1 Hz, and f_Nyq=1/(2Δt)=50 Hz. Zero-padding only shrinks the grid spacing and windowing only lowers sidelobes; neither improves true resolution. Truly resolving two lines near 0.5 Hz requires a longer real record T.")
  }
}));

;
register("E.3", L => ({
  question:L("希尔伯特变换如何旋转相位并构成包络？","How does the Hilbert transform rotate phase and build an envelope?"),
  intro:L("把地震记录看成一条摆动波形：希尔伯特变换把每个频率分量旋转 90°，却不改变其振幅。这里用高斯包络的余弦脉冲，转动相位旋钮 θ 与主频 f，观察解析信号 uₐ = u + i·H[u] 的包络与瞬时相位怎样随控制变化。","Think of a seismic trace as an oscillating waveform: the Hilbert transform rotates every frequency component by 90° without changing its amplitude. Using a Gaussian-enveloped cosine pulse, turn the phase knob θ and dominant frequency f to watch the analytic signal uₐ = u + i·H[u], its envelope and instantaneous phase respond."),
  formula:L("uₐ(t) = u(t) + i·H[u](t)，频域因子 −i·sgn(ω)，时域核 −1/(πt)；包络 A = √(u² + H[u]²)","uₐ(t) = u(t) + i·H[u](t), frequency factor −i·sgn(ω), time kernel −1/(πt); envelope A = √(u² + H[u]²)"),
  derivation:L("约定正号傅里叶正变换 U(ω)=∫u(t)e^{+iωt}dt，则 H[u] 的频谱为 −i·sgn(ω)·U(ω)：幅度谱不变、正频相位转 −90°。时域上这是柯西主值卷积 −1/(πt)，故 cos(ωt) 变成 −sin(ωt)。解析信号 uₐ 的实部是原信号、虚部是其希尔伯特变换，模 A 是包络、辐角是瞬时相位。对高斯脉冲 u(t)=e^{−(t/τ)²}cos(2πft)，计算结果与窄带近似比较，H[u]≈−e^{−(t/τ)²}sin(2πft)。取 fτ=2 时，无限长信号的零频幅度与主峰之比约为 2exp[−(πfτ)²]≈1.4×10⁻¹⁷，正负频带的重叠极小。输出 y=u cosθ+H[u] sinθ 在 θ=90° 时为 H[u]，θ=180° 时为 −u。","Adopt the positive-exponent Fourier convention U(ω)=∫u(t)e^{+iωt}dt, so H[u] has spectrum −i·sgn(ω)·U(ω): the magnitude spectrum is unchanged and positive-frequency phase shifts by −90°. In time this is the Cauchy-principal-value convolution with −1/(πt), sending cos(ωt) to −sin(ωt). The analytic signal uₐ has the original as real part and its Hilbert transform as imaginary part; its modulus A is the envelope and its argument the instantaneous phase. For u(t)=e^{−(t/τ)²}cos(2πft), compare the numerical transform with the narrowband approximation H[u]≈−e^{−(t/τ)²}sin(2πft). At fτ=2, the infinite pulse has a DC-to-peak amplitude ratio of about 2exp[−(πfτ)²]≈1.4×10⁻¹⁷, so the two spectral lobes barely overlap. The output y=u cosθ+H[u] sinθ equals H[u] at θ=90° and −u at θ=180°."),
  limits:L("将 601 点记录补零至 M=2048 点，按 −i·sgn(ω) 对应的离散周期核卷积。奇数滞后 n 的核为 −(2/M)cot(πn/M)，偶数滞后为零。直流与奈奎斯特分量置零。误差衡量有限记录数值结果与无限长窄带近似的最大绝对差，受截窗和采样影响。只显示包络 ≥1% 时的相位。","The 601 samples are zero-padded to M=2048. Convolution uses the periodic kernel of −i·sgn(ω), equal to −(2/M)cot(πn/M) for odd lags n and zero for even lags. DC and Nyquist components are zeroed. The maximum absolute difference from the infinite narrowband approximation includes sampling and window effects. Phase is shown where the envelope is at least 1%."),
  steps:[
    L("固定 f=4 Hz。θ=0° 时输出应与输入相同。把 θ 调到 90°，对照数值希尔伯特变换和窄带近似，读出两者的最大绝对差。","Set f = 4 Hz. At θ = 0° the output equals the input. At θ = 90° compare the numerical Hilbert transform to the narrowband approximation and read their maximum absolute difference."),
    L("固定 f=4 Hz，把 θ 调到 180°，输出曲线应逐点等于 −u，能量比仍接近 1，而瞬时相位整体偏 180°。","Keep f=4 Hz, set θ to 180°: the output should equal −u pointwise, the energy ratio stays near 1, while the instantaneous phase shifts overall by 180°."),
    L("保持 θ=90°，将 f 从 2 Hz 提高到 8 Hz。fτ 固定为 2，高频脉冲较窄。比较有限时间窗对宽脉冲和窄脉冲的截断影响。","At θ = 90°, raise f from 2 to 8 Hz. The product fτ stays at 2 as the pulse narrows. Compare the effects of truncating the wide and narrow pulses to the same record length.")
  ],
  notes:[],
  controls:[
    {id:"theta",label:L("相位 θ","Phase θ"),unit:"°",min:0,max:360,step:15,value:0},
    {id:"f",label:L("主频","Dominant freq"),unit:"Hz",min:2,max:8,step:0.5,value:4}
  ],
  presets:[
    {label:L("翻号恒等","Sign flip"),values:{theta:180,f:4}},
    {label:L("数值希尔伯特变换","Numerical Hilbert transform"),values:{theta:90,f:6}}
  ],
  scene:L("希尔伯特变换：脉冲波形、解析包络与瞬时相位示意","Hilbert transform: pulse waveform, analytic envelope and instantaneous phase"),
  plot:L("原信号 u(t) 与相位旋钮作用后的输出波形","Input u(t) and output waveform after the phase knob"),
  animate:false,
  compute({theta,f}, t){
    const N=601, T1=-2.5, T2=2.5, dt=(T2-T1)/(N-1);
    const w0=2*Math.PI*f, th=theta*Math.PI/180;
    const ts=new Array(N), u=new Array(N), H=new Array(N), env=new Array(N), out=new Array(N);
    const tau=2/f;
    // Zero-padded periodic discrete Hilbert transform. The negative sign
    // matches the course's positive-exponent Fourier convention.
    const M=2048, kernel=new Float64Array(N);
    for(let lag=1;lag<N;lag+=2) kernel[lag]=-2/(M*Math.tan(Math.PI*lag/M));
    let maxDiff=0;
    for(let i=0;i<N;i++){
      const tt=T1+i*dt;
      ts[i]=tt;
      const g=Math.exp(-Math.pow(tt/tau,2));
      u[i]=g*Math.cos(w0*tt);
    }
    for(let i=0;i<N;i++){
      let sum=0;
      for(let lag=1;lag<N;lag+=2)
        sum+=kernel[lag]*((u[i-lag]||0)-(u[i+lag]||0));
      H[i]=sum;
      const ref=-Math.exp(-Math.pow(ts[i]/tau,2))*Math.sin(w0*ts[i]);
      maxDiff=Math.max(maxDiff,Math.abs(sum-ref));
      env[i]=Math.hypot(u[i],H[i]);
      out[i]=u[i]*Math.cos(th)+H[i]*Math.sin(th);
    }
    let Ein=0,Eout=0,envMax=0;
    for(let i=0;i<N;i++){
      Ein+=u[i]*u[i]*dt;
      Eout+=out[i]*out[i]*dt;
      if(env[i]>envMax) envMax=env[i];
    }
    const ratio=Ein>1e-12?Eout/Ein:1;

    const inPts=[],outPts=[],envPts=[];
    for(let i=0;i<N;i+=2){
      inPts.push([ts[i],u[i]]);
      outPts.push([ts[i],out[i]]);
      envPts.push([ts[i],env[i]]);
    }
    const metrics=[
      [L("输出/输入能量比","E_out / E_in"),ratio.toFixed(3),""],
      [L("变换最大差值","Max |H − approximation|"),maxDiff.toExponential(2),""],
      [L("相位角度","Phase angle"),theta.toFixed(0),"°"]
    ];
    const phaseDesc = Math.abs(Math.sin(th)) < 1e-6
      ? (Math.abs(Math.cos(th)+1) < 1e-6 ? L("输出 = −u","output = −u") : L("输出 = u","output = u"))
      : (Math.abs(Math.cos(th)) < 1e-6
          ? (Math.sin(th) > 0 ? L("输出 = H[u]","output = H[u]") : L("输出 = −H[u]","output = −H[u]"))
          : L("输出 = u·cosθ + H·sinθ（θ 一般角）","output = u·cosθ + H·sinθ (general θ)"));
    const insight=L(
      "θ="+theta.toFixed(0)+"°、f="+f.toFixed(1)+" Hz、τ=2/f="+tau.toFixed(2)+" s 时能量比 ≈ "+ratio.toFixed(3)+"，变换与窄带近似的最大绝对差为 "+maxDiff.toExponential(2)+"；"+phaseDesc+"。",
      "At θ="+theta.toFixed(0)+"°, f="+f.toFixed(1)+" Hz, τ=2/f="+tau.toFixed(2)+" s the energy ratio is ≈ "+ratio.toFixed(3)+" and the maximum transform difference is "+maxDiff.toExponential(2)+"; "+phaseDesc+"."
    );
    const win=(tt)=>(tt-T1)/(T2-T1);
    return {
      metrics:metrics,
      insight:insight,
      chart:{
        x:L("时间 t (s)","Time t (s)"),
        y:L("振幅 (归一)","Amplitude (normalized)"),
        series:[
          {name:L("原信号 u","Input u"),points:inPts,color:"#2563eb"},
          {name:L("输出 u·cosθ+H·sinθ","Output"),points:outPts,color:"#db602a",dash:true},
          {name:L("包络 A","Envelope A"),points:envPts,color:"#008678"}
        ],
        xlim:[T1,T2],
        ylim:[-1.15,1.15]
      },
      paint(g){
        const xL=40,xR=580,yTop=26,yMid=126,amp=64;
        g.line(xL,yMid,xR,yMid,"#192f4b",2);
        g.line(xL,yTop,xL,yMid+amp+22,"#cbd5e1",1);
        g.text(xR-6,yMid+18,L("时间 →","time →"),"#192f4b",16,"right");
        g.text(xL+2,yMid-amp,L("+1","+1"),"#94a3b8",16,"left");
        g.text(xL+2,yMid+4,"0","#94a3b8",16,"left");
        g.text(xL+2,yMid+amp+8,L("−1","−1"),"#94a3b8",16,"left");
        const ptsU=[],ptsO=[],ptsE=[];
        for(let i=0;i<N;i+=2){
          const x=xL+(xR-xL)*win(ts[i]);
          const yU=yMid-amp*u[i];
          const yO=yMid-amp*out[i];
          const yE=yMid-amp*env[i];
          const yLo=yMid-amp*1.15, yHi=yMid+amp*1.15;
          ptsU.push([x,Math.max(yLo,Math.min(yHi,yU))]);
          ptsO.push([x,Math.max(yLo,Math.min(yHi,yO))]);
          ptsE.push([x,Math.max(yLo,Math.min(yHi,yE))]);
        }
        g.path(ptsU,"#2563eb",2);
        g.path(ptsO,"#db602a",2,"none",true);
        g.path(ptsE,"#008678",2,"none",true);
        g.text(xL+80,208,L("u 蓝","u blue"),"#2563eb",16,"left");
        g.text(xL+210,208,L("输出 橙","output orange"),"#db602a",16,"left");
        g.text(xL+360,208,L("包络 青","envelope teal"),"#008678",16,"left");
        const yPhBase=242,hPh=42;
        g.line(xL,yPhBase,xR,yPhBase,"#cbd5e1",1,true);
        let ptsPh=[],prev=null;
        for(let i=0;i<N;i++){
          const quadrature=H[i]*Math.cos(th)-u[i]*Math.sin(th);
          const ph=Math.atan2(quadrature,out[i]);
          if(env[i]<0.01 || (prev!==null && Math.abs(ph-prev)>Math.PI)){
            if(ptsPh.length>1)g.path(ptsPh,"#854bc7",2);
            ptsPh=[];
          }
          if(env[i]>=0.01)ptsPh.push([xL+(xR-xL)*win(ts[i]),yPhBase-(ph/Math.PI)*(hPh/2)]);
          prev=ph;
        }
        if(ptsPh.length>1)g.path(ptsPh,"#854bc7",2);
        g.text(xL+2,yPhBase-hPh/2,L("+π","+π"),"#854bc7",16,"left");
        g.text(xL+2,yPhBase,"0","#854bc7",16,"left");
        g.text(xL+2,yPhBase+hPh/2,L("−π","−π"),"#854bc7",16,"left");
        g.text(xR-6,300,L("输出相位 · 包络 ≥1%","Output phase · envelope ≥1%"),"#854bc7",16,"right");
        g.text(300,yTop,L("θ="+theta.toFixed(0)+"°  f="+f.toFixed(1)+" Hz  τ=2/f="+tau.toFixed(2)+" s","θ="+theta.toFixed(0)+"°  f="+f.toFixed(1)+" Hz  τ=2/f="+tau.toFixed(2)+" s"),"#192f4b",17,"center");
      }
    };
  },
  quiz:{
    q:L("在正号傅里叶正变换约定下，希尔伯特变换把 cos(ωt) 变为以下哪一个？","Under the positive-exponent Fourier convention, what does the Hilbert transform send cos(ωt) to?"),
    options:[L("−sin(ωt)","−sin(ωt)"),L("+sin(ωt)","+sin(ωt)"),L("−cos(ωt)","−cos(ωt)")],
    correct:0,
    why:L("正号约定下 H 的频谱因子为 −i·sgn(ω)，对正频分量相位转 −90°；时域中 cos(ωt+90°)=−sin(ωt)。因此核为 −1/(πt) 而非 +1/(πt)，两者是相反的符号约定，需明确声明。","With the positive convention, the spectral factor of H is −i·sgn(ω), a −90° phase rotation at positive frequencies; in time, cos(ωt+90°)=−sin(ωt). Hence the kernel is −1/(πt), not +1/(πt) — the two are opposite sign conventions and must be stated explicitly.")
  }
}));

