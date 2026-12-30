register("11.1", L => ({
  question:L("地震仪的频率响应怎样决定记录波形？","How does a seismograph’s frequency response shape a waveform?"),
  intro:L("把地震仪想成一个挂了重物的弹簧：地面晃动时重物滞后，仪器按自己的固有频率和阻尼放大或压低不同频率的振动。调节这两个参数，看它如何把同一地面运动变成不同波形，再用去卷积把真值算回来。","Think of a seismograph as a mass on a spring: when the ground shakes, the mass lags, and the instrument amplifies or suppresses frequencies according to its natural frequency and damping. Adjust them, watch one ground motion turn into different records, then deconvolve to recover the truth."),
  formula:L("|Z| = r²/√[(1−r²)²+(2ζr)²]，r=ω/ω₀；φ = −atan2(2ζr, 1−r²)","|Z| = r²/√[(1−r²)²+(2ζr)²],  r=ω/ω₀,  φ = −atan2(2ζr, 1−r²)"),
  derivation:L("设地面位移 u(t)，摆锤相对位移 z 满足 z̈ + 2ζω₀ż + ω₀²z = −ü。对简谐地面运动 u=e^{iωt}，得复数频率响应 Z(ω)=ω²/(ω₀²−ω²+i2ζω₀ω)，其模为 |Z|，相位为 −atan2(2ζr, 1−r²)。ω、ω₀ 为角频率(rad/s)，ζ 为阻尼比(无量纲)。实验把合成位移或速度信号经传递函数滤波，再用 1/Z 去卷积恢复并计算相对误差。","Let ground displacement be u(t); the mass's relative displacement z obeys z̈ + 2ζω₀ż + ω₀²z = −ü. For harmonic ground motion u=e^{iωt}, the complex frequency response is Z(ω)=ω²/(ω₀²−ω²+i2ζω₀ω), with magnitude |Z| and phase −atan2(2ζr, 1−r²). ω and ω₀ are angular frequencies (rad/s), ζ is the dimensionless damping ratio. This section applies that transfer function to a synthetic displacement or velocity signal, then deconvolves with 1/Z to recover ground motion and compute relative error."),
  limits:L("线性、单自由度、常参数，且地面运动足够小使仪器保持线性；ζ 必须为正，ζ→0 时共振处发散。ζ≥1/√2 时幅频单调上升、无有限峰值。实际地震仪还有电磁反馈、数字化和传感器下限；采样率不足时去卷积因混叠失真，零频分量不可恢复。速度模式响应为速度比 ż/u̇。","Linear single-degree-of-freedom with constant parameters and small enough ground motion for the instrument to stay linear; ζ must be positive, and the response diverges at resonance as ζ→0. For ζ≥1/√2 the amplitude curve rises monotonically without a finite peak. Real seismographs add electromagnetic feedback, digitization and sensor limits; insufficient sampling makes deconvolution fail through aliasing, and the zero-frequency component cannot be recovered. Velocity mode uses the ground-velocity ratio ż/u̇ (the first time derivative); this demo approximates it by differentiating the displacement record and applying the same response filter."),
  steps:[
    L("固定 ω₀≈6.3 rad/s、ζ=0.71，读 ω=ω₀ 处幅频比，应约为 1/(2×0.71)≈0.70；再改成 ζ=0.2，看峰值如何变高变尖，ω=ω₀ 处约为 2.5。","Set ω₀≈6.3 rad/s and ζ=0.71, read the curve at ω=ω₀; it should be about 1/(2×0.71)≈0.70. Then set ζ=0.2 and watch the peak grow taller and sharper, about 2.5 at ω=ω₀."),
    L("切换输入为速度并观察采样率变化：本段固定 256 点，采样率改变会同时改变合成信号的时长与频谱截断，因此误差随 fs 的变化不必单调；这是已采样信号的无噪声正反演，共用同一响应。未模拟采样前的混叠，直流和奈奎斯特频点均省略。","Switch the input to velocity and change the sample rate: with the record length fixed at 256 points, changing fs also changes the synthetic signal's duration and spectral truncation, so the error need not vary monotonically; the noise-free forward and inverse transforms use the same response on sampled data. Aliasing during acquisition is outside this model. DC and the Nyquist bin are omitted.")
  ],
  notes:[
    L("现代地震仪把摆锤运动经电磁换能变为电压，再用 24 位模数转换器以 100–200 样点/秒记录。固有频率决定通带下缘，阻尼决定共振峰的锐度：ζ≈0.707 时幅频曲线最平坦，适合宽频带观测；ζ 偏小时通带边缘出现明显过冲。采样率必须高于通带最高频率的两倍以上，否则混叠会污染去卷积结果。","Modern seismographs convert mass motion into voltage via electromagnetic transduction, then digitize it with 24-bit converters at 100–200 samples/s. The natural frequency sets the lower edge of the passband and damping sets the sharpness of the resonant peak: ζ≈0.707 gives the flattest amplitude curve, suited to broadband recording; small ζ causes overshoot near the passband edge. Sampling must exceed twice the top passband frequency or aliasing corrupts deconvolution.")
  ],
  controls:[
    {id:"w0",label:L("固有角频率","Natural frequency"),unit:"rad/s",min:1,max:20,step:0.1,value:6.3},
    {id:"zeta",label:L("阻尼比","Damping ratio"),unit:"",min:0.05,max:2,step:0.01,value:0.71},
    {id:"fs",label:L("采样率","Sample rate"),unit:"Hz",min:10,max:200,step:10,value:100},
    {id:"mode",label:L("响应模式（0位移 1速度）","Response mode (0 disp 1 vel)"),unit:"",min:0,max:1,step:1,value:1}
  ],
  presets:[
    {label:L("宽带平直","Broadband flat"),values:{w0:6.3,zeta:0.71,fs:100,mode:1}},
    {label:L("低阻尼共振","Low damping"),values:{w0:10,zeta:0.2,fs:100,mode:1}},
    {label:L("位移模式","Displacement mode"),values:{w0:6.3,zeta:0.71,fs:100,mode:0}}
  ],
  scene:L("弹簧-质量地震仪与响应示意","Spring-mass seismograph and response"),
  plot:L("幅频 |Z(ω)| 与相频 φ/π","Amplitude |Z(ω)| and phase φ/π"),
  animate:true,
  compute({w0,zeta,fs,mode}, t){
    const W0=Math.max(1,Math.min(20,w0));
    const zv=Math.max(0.05,Math.min(2,zeta));
    const fsV=Math.max(10,Math.min(200,fs));
    const amp=(w)=>{
      const r=w/W0;
      const den=Math.sqrt(Math.pow(1-r*r,2)+Math.pow(2*zv*r,2));
      return den>1e-12 ? r*r/den : 0;
    };
    const phase=(w)=>{
      const r=w/W0;
      return -Math.atan2(2*zv*r, 1-r*r);
    };
    const n=180, wmin=0.1*W0, wmax=Math.min(200,20*W0);
    const ptsA=[],ptsP=[];
    const logw=(i)=>wmin*Math.pow(wmax/wmin,i/n);
    for(let i=0;i<=n;i++){
      const w=logw(i);
      ptsA.push([w,amp(w)]);
      ptsP.push([w,phase(w)/Math.PI]);
    }
    const resAmp=amp(W0);
    let peakFreq=W0, best=amp(W0);
    if(zv<Math.SQRT1_2){
      const rp=1/Math.sqrt(Math.max(1e-6,1-2*zv*zv));
      peakFreq=rp*W0;
      best=amp(peakFreq);
    }
    const N=256, dt=1/fsV, T=N*dt;
    const fMaxNyq=0.45*fsV;
    const f_sig=Math.min(0.6*W0/(2*Math.PI), fMaxNyq, 0.45*fsV);
    const omega_sig=2*Math.PI*Math.max(f_sig,1e-3);
    const t0=0.35*T, sigma=0.08*T;
    const gdisp=new Array(N);
    for(let k=0;k<N;k++){
      const tt=k*dt;
      const env=Math.exp(-0.5*Math.pow((tt-t0)/sigma,2));
      gdisp[k]=env*Math.sin(omega_sig*(tt-t0));
    }
    const gvel=new Array(N);
    for(let k=0;k<N;k++){
      const a=gdisp[Math.max(0,k-1)], b=gdisp[Math.min(N-1,k+1)];
      gvel[k]=(b-a)/(2*dt);
    }
    const input = mode<0.5 ? gdisp : gvel;
    const H=(w)=>{
      const r=w/W0;
      const dr=1-r*r, di=2*zv*r;
      const dm=dr*dr+di*di;
      if(dm<1e-14) return {re:0,im:0};
      const num=r*r;
      return {re:num*dr/dm, im:-num*di/dm};
    };
    const applyResp=(arr,inv)=>{
      const out=new Array(N).fill(0);
      const M=Math.floor(N/2);
      for(let m=1;m<M;m++){
        const w=2*Math.PI*m/T;
        let re=0,im=0;
        for(let k=0;k<N;k++){
          const ang=-w*k*dt;
          re+=arr[k]*Math.cos(ang);
          im+=arr[k]*Math.sin(ang);
        }
        const h=H(w);
        const hm=h.re*h.re+h.im*h.im;
        let Hr=0,Hi=0;
        if(hm>1e-9){
          if(inv){Hr=h.re/hm; Hi=-h.im/hm;}else{Hr=h.re;Hi=h.im;}
        }
        const yr=re*Hr-im*Hi, yi=re*Hi+im*Hr;
        const coef=2/N;
        for(let k=0;k<N;k++){
          const ang=w*k*dt;
          out[k]+=coef*(yr*Math.cos(ang)-yi*Math.sin(ang));
        }
      }
      return out;
    };
    const recorded=applyResp(input,false);
    const recovered=applyResp(recorded,true);
    let numE=0,denE=0;
    for(let k=0;k<N;k++){
      numE+=Math.pow(recovered[k]-input[k],2);
      denE+=Math.pow(input[k],2);
    }
    const relErr=denE>0?Math.sqrt(numE/denE)*100:0;
    const animPhase=t*2*Math.PI;
    const rm=0.5*(1+0.5*Math.sin(animPhase));
    const wMark=wmin*Math.pow(wmax/wmin,rm);
    const modeName= mode<0.5?L("位移","displacement"):L("速度","velocity");
    const msgMonotone = zv>=Math.SQRT1_2 ? L("幅频单调上升","amplitude rises monotonically") : L("幅频有峰值","amplitude has a peak");
    const peakInfo = zv<Math.SQRT1_2 ? L(`峰值频率 ${peakFreq.toFixed(1)} rad/s、峰值 ${best.toFixed(2)}`,`peak at ${peakFreq.toFixed(1)} rad/s, value ${best.toFixed(2)}`) : L(`无有限峰值`,`no finite peak`);
    return {
      metrics:[
        [L("ω=ω₀处 |Z|","|Z| at ω=ω₀"),resAmp.toFixed(3),""],
        [L("峰值频率","Peak frequency"),zv<Math.SQRT1_2?peakFreq.toFixed(1):L("无","none"),zv<Math.SQRT1_2?"rad/s":""],
        [L("恢复误差","Recovery error"),relErr.toFixed(2),"%"]
      ],
      insight:L(`${msgMonotone}；${peakInfo}。在${modeName}模式下、采样率 ${fsV.toFixed(0)} Hz 时，去卷积恢复的相对误差约 ${relErr.toFixed(2)}%；ω₀=${W0.toFixed(1)} rad/s、ζ=${zv.toFixed(2)} 时 ω=ω₀ 处幅频比约 ${resAmp.toFixed(3)}。`,`${msgMonotone}; ${peakInfo}. In ${modeName} mode at ${fsV.toFixed(0)} Hz sample rate, deconvolution recovery error is about ${relErr.toFixed(2)}%; with ω₀=${W0.toFixed(1)} rad/s and ζ=${zv.toFixed(2)}, the amplitude ratio at ω=ω₀ is about ${resAmp.toFixed(3)}.`),
      chart:{
        x:L("角频率 ω (rad/s)","Angular frequency ω (rad/s)"),
        y:L("|Z(ω)| 与 φ/π","|Z(ω)| and φ/π"),
        logX:true,
        logY:false,
        series:[
          {name:L("幅频 |Z|","Amp |Z|"),points:ptsA,color:"#2563eb"},
          {name:L("相频 φ/π","Phase φ/π"),points:ptsP,color:"#db602a",dash:true}
        ],
        markers:[
          {x:W0,y:resAmp,label:"ω₀"},
          {x:wMark,y:amp(wMark),label:"ω"}
        ]
      },
      paint(g){
        const W=600,H=320;
        g.rect(0,0,W,H,"#f0f5f9","none");
        const gy=90;
        g.line(20,gy,307,gy,"#192f4b",2);
        const baseA=12, baseX=300;
        const basePts=[];
        for(let x=20;x<=307;x+=8){
          const y=gy+baseA*Math.sin((x-baseX)/40+animPhase);
          basePts.push([x,y]);
        }
        g.path(basePts,"#2563eb",2);
        g.text(28,gy-28,L("地面运动","Ground motion"),"#2563eb",16,"left");
        const cx=160, topY=40, massY=150;
        g.line(cx,topY,cx,massY,"#192f4b",2);
        const sp=[];
        const segs=8;
        for(let i=0;i<=segs;i++){
          const y=topY+i*(massY-topY)/segs;
          const dx=(i%2===0?0:12)*(i>0&&i<segs?1:0);
          sp.push([cx+dx,y]);
        }
        g.path(sp,"#854bc7",2);
        g.circle(cx,massY+22,20,"#edf4ff","#854bc7",2);
        g.text(cx,massY+22,"m","#854bc7",16);
        g.text(cx,topY-16,L("固定端","Fixed"),"#192f4b",16);
        g.text(cx,massY+62,L("相对位移 z","Relative z"),"#854bc7",16);
        const px0=360, px1=575, py0=45, py1=185;
        g.line(px0,py1,px1,py1,"#192f4b",2);
        g.line(px0,py0,px0,py1,"#192f4b",2);
        const maxAmp=Math.max(best,resAmp,1);
        const rp=[];
        for(let i=0;i<=n;i++){
          const w=logw(i);
          const a=amp(w);
          rp.push([px0+(px1-px0)*i/n, py1-(py1-py0)*Math.min(1,a/maxAmp)]);
        }
        g.path(rp,"#008678",2);
        const ratio=Math.log(wMark/wmin)/Math.log(wmax/wmin);
        const xm=px0+(px1-px0)*Math.max(0,Math.min(1,ratio));
        const ym=py1-(py1-py0)*Math.min(1,amp(wMark)/maxAmp);
        g.circle(xm,ym,5,"#db602a","#db602a",2);
        g.text(px0,py0-8,"|Z(ω)|","#192f4b",16,"left");
        g.text((px0+px1)/2,py1+22,L("ω/ω₀","ω/ω₀"),"#192f4b",16);
        const sy=270, sx0=30, sx1=575;
        g.line(sx0,sy,sx1,sy,"#9fb3c8",1);
        let maxRec=1e-9;
        for(let k=0;k<N;k++) maxRec=Math.max(maxRec,Math.abs(recorded[k]));
        const sp2=[];
        for(let k=0;k<N;k++){
          const x=sx0+(sx1-sx0)*k/(N-1);
          const y=sy-26*recorded[k]/maxRec;
          sp2.push([x,y]);
        }
        g.path(sp2,"#db602a",2);
        g.text(sx0,sy+22,L("记录波形","Record"),"#db602a",16,"left");
      }
    };
  },
  quiz:{
    q:L("ω₀=10 rad/s、ζ=0.5 的地震仪，在 ω=ω₀ 处的幅频比 |Z| 约为多少？","For a seismograph with ω₀=10 rad/s and ζ=0.5, what is |Z| at ω=ω₀?"),
    options:[L("约 1.0","about 1.0"),L("约 10.0","about 10.0"),L("约 2.5","about 2.5")],
    correct:0,
    why:L("在 ω=ω₀ 时 r=1，分母 √[0+(2ζ)²]=2ζ，分子 r²=1，故 |Z|=1/(2ζ)=1/(2×0.5)=1.0。","At ω=ω₀, r=1, denominator √[0+(2ζ)²]=2ζ, numerator r²=1, so |Z|=1/(2ζ)=1/(2×0.5)=1.0.")
  }
}));

;
register("11.2", L => ({
  question:L("地球噪声谱由哪些源主导？","Which sources dominate Earth’s seismic noise spectrum?"),
  intro:L("把地震仪放在安静山洞和城市里，记录到的噪声差别很大。这里合成四类噪声并叠加教学高/低噪声包络，用对数频率、分贝纵轴的功率谱密度图读出微震峰位置与显示增益的影响。","A seismometer in a quiet cave vs. a city records very different noise. We synthesize four noise classes, overlay teaching high/low envelopes, and read the microseism peak and gain effect on a PSD plot with logarithmic frequency and dB amplitude."),
  formula:L("PSD(f) = 10·log₁₀( Φ(f) / [1 (m/s²)²/Hz] )","PSD(f) = 10·log₁₀( Φ(f) / [1 (m/s²)²/Hz] )"),
  derivation:L("加速度噪声谱密度 Φ(f) 的单位是 (m/s²)²/Hz，取其以 1 (m/s²)²/Hz 为参考的 10 倍对数得 dB 值；振幅谱则用 20·log₁₀。合成谱含人为噪声（1 Hz 以上按 C 调节）、海洋微震（对数频率上的高斯峰，中心周期 T、相对峰值 A）、大气长周期（低频斜坡）与平坦白噪底 W；微震峰定义在 -160+A dB 处以保证与其他分量可比，按线性功率叠加后给出合成谱。显示增益 G 同时平移合成谱和两条包络，PSD_out = PSD_in + G。比较物理加速度谱时须扣除 G。在合成谱上限定 4–25 s 周期带内搜索最大值并换算周期；本实验步骤 1 的 6 s 峰在高信噪比示例中，要求误差小于 5%；若白噪底抬高淹没微震峰，则报告峰被淹没，谱峰与白噪底的差为峰底差，不称真实 SNR。","Acceleration PSD Φ(f) in (m/s²)²/Hz; dB is 10·log₁₀(Φ/1 (m/s²)²/Hz), while amplitude spectra use 20·log₁₀. The synthetic spectrum sums cultural noise (offset C above 1 Hz), oceanic microseism (Gaussian in log-f, period T, relative peak A), atmospheric long-period slope, and flat floor W; the microseism peak is defined at -160+A dB so it stays comparable with other components, then linear-power superposition gives the synthetic spectrum. Display gain G shifts the synthetic spectrum and both envelopes together, PSD_out = PSD_in + G. Subtract G to recover the physical ground PSD. We search the maximum within the 4–25 s period band and convert to period; for the high-SNR 6 s example in Step 1, the error must stay below 5%; if the white floor rise drowns the microseism, the peak is reported as submerged. The peak-to-floor difference is not a true SNR."),
  limits:L("模型为教学简化谱，未含仪器响应、场地传递函数与真实台站数据；高/低包络为教学示意近似，仅用于比较相对高低，不可作为绝对场地评价。双频微震峰典型周期 5–8 s，单频峰 10–20 s；高斯峰宽为示意，不代表全频段真实谱形。","Simplified teaching spectra omit instrument response, site transfer functions, and real data; the high/low envelopes are illustrative approximations only for relative comparison, not absolute site assessment. Double-frequency microseism peaks are typically 5–8 s; single-frequency 10–20 s. The Gaussian width is illustrative, not a full-band real spectrum shape."),
  steps:[
    L("设微震周期 6 s、相对峰振幅 20 dB、增益 0 dB、白噪底 -160 dB，在图上读出合成谱峰频率并换算周期，验证与 6 s 相对误差小于 5%。","Set microseism period 6 s, relative peak 20 dB, gain 0 dB, white floor -160 dB; read the synthetic peak frequency from the plot, convert to period, and check <5% error vs. 6 s."),
    L("对比预设：把增益从 0 dB 调到 20 dB，观察整条合成谱整体上移约 20 dB 而峰位不动，峰底差保持不变。","Compare presets: move gain 0→20 dB; the whole synthetic curve shifts up ~20 dB while the peak position stays fixed, and the peak-to-floor difference stays unchanged."),
    L("把白噪底从 -180 dB 提到 -140 dB，观察微震峰逐渐被抬高的大地噪声淹没；当峰底差小于约 10 dB 时说明峰已不明显。","Raise the white floor from -180 to -140 dB; the microseism peak is gradually drowned by the elevated ground noise; when the peak-to-floor difference falls below ~10 dB the peak is no longer clear."),
    L("用预设“单频微震”和“双频微震”比较：前者设定周期 14 s，后者 6 s，确认单频峰位于 10–20 s 带、双频峰位于 5–8 s 带。","Use the 'Single-frequency' and 'Double-frequency' presets: 14 s vs. 6 s; confirm the single-frequency peak lies in 10–20 s and the double-frequency peak in 5–8 s.")
  ],
  notes:[],
  controls:[
    {id:"T",label:L("微震中心周期","Microseism period"),unit:"s",min:5,max:20,step:0.5,value:8},
    {id:"A",label:L("微震相对峰","Microseism relative peak"),unit:"dB",min:0,max:40,step:1,value:20},
    {id:"C",label:L("人为噪声增量","Cultural noise offset"),unit:"dB",min:-10,max:30,step:1,value:0},
    {id:"G",label:L("显示增益","Display gain"),unit:"dB",min:-10,max:30,step:1,value:0},
    {id:"W",label:L("白噪声底","White floor"),unit:"dB",min:-180,max:-140,step:1,value:-160}
  ],
  presets:[
    {label:L("安静山洞","Quiet cave"),values:{T:7,A:10,G:0,W:-172,C:-10}},
    {label:L("城市台站","Urban station"),values:{T:6,A:20,G:0,W:-150,C:20}},
    {label:L("单频微震","Single-frequency"),values:{T:14,A:18,G:0,W:-165,C:0}},
    {label:L("双频微震","Double-frequency"),values:{T:6,A:22,G:0,W:-160,C:0}}
  ],
  scene:L("噪声源与谱峰机制示意","Noise sources and spectral peak mechanism"),
  plot:L("加速度功率谱密度与包络模型","Acceleration PSD vs. envelope models"),
  animate:true,
  compute({T,A,G,W,C=0}, t) {
    const fPeak = 1 / T;
    const sigmaLF = 0.30;
    const LOGF = Math.log10;
    const pow10 = x => Math.pow(10, x / 10);
    const toDb = x => 10 * LOGF(Math.max(x, 1e-40));
    const envelope = (f) => {
      const lf = LOGF(f);
      if (lf < -2) return -177 + 12 * (lf + 2);
      if (lf < -1) return -177;
      if (lf < 0)  return -177 + 35 * (lf + 1);
      return -142 + 3 * lf;
    };
    const envelopeHigh = (f) => {
      const lf = LOGF(f);
      if (lf < -2) return -142 + 18 * (lf + 2);
      if (lf < -1) return -142 + 35 * (lf + 2);
      if (lf < 0)  return -107 + 8 * (lf + 1);
      return -99 + 3 * lf;
    };
    const microDb = A - 160;
    const synthDb = (f) => {
      const lf = LOGF(f);
      const cultDb = f > 1 ? -175 + C + 28 * LOGF(f) : -400;
      const mDb = microDb - 4.343 * Math.pow((lf - LOGF(fPeak)) / sigmaLF, 2);
      const atmDb = f < 0.08 ? -185 - 55 * (lf + 1.0969) : -400;
      const lin = pow10(cultDb) + pow10(mDb) + pow10(atmDb) + pow10(W);
      return toDb(lin);
    };
    const fs = [];
    const nLog = 800;
    const fmin = 0.01, fmax = 20;
    for (let i = 0; i <= nLog; i++) {
      fs.push(Math.pow(10, LOGF(fmin) + (LOGF(fmax) - LOGF(fmin)) * i / nLog));
    }
    const synthDbG = f => synthDb(f) + G;
    const synthPts = fs.map(f => [f, synthDbG(f)]);
    const envHighPts = fs.map(f => [f, envelopeHigh(f) + G]);
    const envLowPts = fs.map(f => [f, envelope(f) + G]);
    const bandLo = 1 / 25, bandHi = 1 / 4;
    let pkF = -1, pkVal = -1e9, pkI = -1;
    for (let i = 0; i < fs.length; i++) {
      const f = fs[i];
      if (f < bandLo || f > bandHi) continue;
      const v = synthDbG(f);
      if (v > pkVal) { pkVal = v; pkF = f; pkI = i; }
    }
    if (pkI > 0 && pkI < fs.length - 1) {
      const x0 = LOGF(fs[pkI - 1]), x1 = LOGF(fs[pkI]), x2 = LOGF(fs[pkI + 1]);
      const y0 = synthDbG(fs[pkI - 1]), y1 = pkVal, y2 = synthDbG(fs[pkI + 1]);
      const d = (y0 - 2 * y1 + y2);
      if (Math.abs(d) > 1e-9) {
        const dx = 0.5 * (y0 - y2) / d;
        if (dx > -1 && dx < 1) {
          pkF = Math.pow(10, x1 + dx * (x2 - x1));
          pkVal = y1 - 0.25 * (y0 - y2) * dx;
        }
      }
    }
    const measuredT = 1 / pkF;
    const errPct = Math.abs(measuredT - T) / T * 100;
    const whiteDb = W + G;
    const peakFloorDiff = pkVal - whiteDb;
    const submerged = peakFloorDiff < 10;
    const pulse = 0.5 + 0.5 * Math.sin(t * Math.PI * 2);
    let ymin = 1e9, ymax = -1e9;
    for (const s of [synthPts, envHighPts, envLowPts]) {
      for (const p of s) { if (p[1] < ymin) ymin = p[1]; if (p[1] > ymax) ymax = p[1]; }
    }
    const pad = 8;
    const chart = {
      x:L("频率 (Hz)","Frequency (Hz)"),
      y:L("显示谱 PSD + G (dB)","Display PSD + G (dB)"),
      logX:true, logY:false,
      xlim:[0.01, 20], ylim:[Math.min(-196,Math.floor(ymin - pad)), Math.max(-68,Math.ceil(ymax + pad))],
      series:[
        {name:L("合成谱","Synthetic"),points:synthPts,color:"#2563eb"},
        {name:L("教学高包络","High envelope"),points:envHighPts,color:"#db602a",dash:true},
        {name:L("教学低包络","Low envelope"),points:envLowPts,color:"#008678",dash:true}
      ],
      markers:[
        {x:pkF, y:pkVal, label:"P"},
        {x:0.1, y:envelope(0.1) + G, label:"L"}
      ]
    };
    const paint = (g) => {
      g.rect(18, 18, 564, 284, "#f0f5f9");
      const axisY = 262;
      g.line(38, axisY, 572, axisY, "#192f4b", 2);
      const xOfF = f => 58 + (LOGF(f) - LOGF(0.01)) / (LOGF(20) - LOGF(0.01)) * 492;
      const cx = xOfF(pkF);
      const amp = 26 + (A / 40) * 54;
      const humpPts = [];
      for (let i = 0; i <= 64; i++) {
        const u = (i - 32) / 26;
        const xx = cx + u * 76;
        const yy = axisY - amp * Math.exp(-u * u * 2.2) - pulse * 5;
        humpPts.push([xx, yy]);
      }
      g.path(humpPts, "#db602a", 3);
      g.text(cx, axisY - amp - 22, L("微震","Microseism"), "#db602a", 16);
      const cultX0 = xOfF(1);
      const cultPts = [];
      for (let i = 0; i <= 26; i++) {
        const xx = cultX0 + i * (550-cultX0)/26;
        const yy = axisY - 10 - i * 3.0 * (0.55 + 0.45 * Math.min(1, Math.max(0, (C + 10) / 40)));
        cultPts.push([xx, yy]);
      }
      g.path(cultPts, "#854bc7", 3);
      g.text(Math.min(500, cultX0 + 170), 132, L("人为噪声","Cultural"), "#854bc7", 16);
      const atmPts = [];
      for (let i = 0; i <= 22; i++) {
        const xx = 50 + i * 6.5;
        const yy = axisY - 8 - i * 2.6;
        atmPts.push([xx, yy]);
      }
      g.path(atmPts, "#008678", 3);
      g.text(108, 158, L("大气","Atmos."), "#008678", 16);
      const wY = axisY - Math.min(118, Math.max(10, (W + 180) * 1.0));
      g.line(38, wY, 572, wY, "#2563eb", 2, true);
      g.text(428, wY - 14, L("白噪底","White floor"), "#2563eb", 16);
      const gx = 72, gy = 46;
      const glen = G * 4.2;
      if(glen) g.arrow(gx, gy, gx + glen, gy, "#192f4b", 2);
      g.text(gx, gy - 12, "G=" + G + " dB", "#192f4b", 16, "left");
      g.path([[cx, axisY], [cx - 8, axisY - 14], [cx + 8, axisY - 14]], "#db602a", 2, "#db602a");
      g.text(cx, axisY + 20, "f=" + pkF.toFixed(3) + " Hz", "#192f4b", 16);
      g.text(cx, axisY + 42, "T=" + measuredT.toFixed(1) + " s", "#192f4b", 16);
    };
    return {
      metrics:[
        [L("峰值周期","Peak period"), measuredT.toFixed(2), "s"],
        [L("峰值频率","Peak freq"), pkF.toFixed(3), "Hz"],
        [L("峰底差","Peak-floor diff"), peakFloorDiff.toFixed(1), "dB"]
      ],
      insight: submerged ?
        L("白噪底抬高后微震峰被淹没，峰底差仅 " + peakFloorDiff.toFixed(1) + " dB；设定 T=" + T.toFixed(1) + " s，但搜索带内已无明显峰。","White floor rise has submerged the microseism; peak-floor diff is only " + peakFloorDiff.toFixed(1) + " dB; set T=" + T.toFixed(1) + " s, but no clear peak remains in the band.") :
        L("合成谱峰在 " + pkF.toFixed(3) + " Hz（" + measuredT.toFixed(1) + " s），相对设定 T=" + T.toFixed(1) + " s 误差 " + errPct.toFixed(1) + "%；增益 " + G + " dB 使整谱平移、峰位不变；峰底差 " + peakFloorDiff.toFixed(1) + " dB。","Synthetic peak at " + pkF.toFixed(3) + " Hz (" + measuredT.toFixed(1) + " s), " + errPct.toFixed(1) + "% off the set T=" + T.toFixed(1) + " s; gain " + G + " dB shifts the whole spectrum without moving the peak; peak-floor diff " + peakFloorDiff.toFixed(1) + " dB."),
      chart,
      paint
    };
  },
  quiz:{
    q:L("一台站微震双频峰周期约 6 s，其频率约多少？若设定周期与读出误差需不超过5%，允许的读出周期范围是多少？","A station has a double-frequency microseism peak near 6 s. What is its frequency, and which measured periods are within 5% of 6 s?"),
    options:[
      L("0.167 Hz，周期允许 5.7–6.3 s","0.167 Hz, allowed 5.7–6.3 s"),
      L("0.167 Hz，周期允许 5.4–6.6 s","0.167 Hz, allowed 5.4–6.6 s"),
      L("0.125 Hz，周期允许 5.7–6.3 s","0.125 Hz, allowed 5.7–6.3 s")
    ],
    correct:0,
    why:L("f=1/6≈0.167 Hz；5% 相对误差要求 |T_读−T|≤0.05×6=0.3 s，即 5.7–6.3 s。","f=1/6≈0.167 Hz; 5% relative error requires |T_read−T|≤0.05×6=0.3 s, i.e. 5.7–6.3 s.")
  }
}));

;
register("11.3", L => ({
  question:L("各向异性如何让横波分裂？","How does anisotropy split shear waves?"),
  intro:L("横波进入各向异性层后沿快慢两个正交轴以不同速度传播，两个分量时间上错开，地表记录的偏振随之改变。本实验用合成波形展示分裂机制，并用网格搜索正演拟合观测恢复快波方向与延迟时间。","A shear wave entering an anisotropic layer travels faster along one orthogonal axis than the other, so the two components arrive at different times and the recorded polarization changes. Here synthetic waveforms illustrate the mechanism, and a grid search forward-models the observed radial and transverse components to recover fast direction and delay."),
  formula:L("Δt = L(1/β慢 − 1/β快) ≈ δ·L/β","Δt = L(1/βslow − 1/βfast) ≈ δ·L/β"),
  derivation:L("横波进入正交各向异性层后分解为沿快轴与慢轴的线偏振分量，相对速度差δ使两者穿过厚度L后积累时间延迟Δt≈δL/β（弱各向异性近似）。地表两水平分量是这两个分量按方位投影后的叠加；入射偏振与快轴夹角决定振幅分配。δ=0时两分量同速同相位，切向能量为零，分裂不可辨识；入射偏振沿任一主轴时同样只有单分量。快速轴φ从北顺时针计量，φ与φ+180°等价。本节由δ、φ、L生成合成波形，再对观测径向与切向分量做平方残差最小化反演φ与Δt。","A shear wave entering an orthogonally anisotropic layer splits into linear components along fast and slow axes; their relative velocity difference δ accumulates delay Δt≈δL/β over thickness L (weak-anisotropy approximation). The two horizontal records are projections of these components, and the angle between incident polarization and fast axis sets the amplitude split. At δ=0 both components share speed and phase, so transverse energy vanishes and splitting is unidentifiable; the same happens when incident polarization follows either principal axis. Fast axis φ is measured clockwise from north, and φ and φ+180° are equivalent. Synthetic waveforms are built from δ, φ and L, then φ and Δt are recovered by grid search minimizing the squared residual between modeled and observed radial and transverse components."),
  limits:L("假定单层、均匀、正交各向异性，垂直入射的横波，弱各向异性一阶近似|δ|≲5%，忽略界面耦合、倾斜轴与频率依赖。δ为自定义快慢相对速度差，非Thomsen参数δ。实际地球为多层，轴可能倾斜，各向异性可能很强，需完整弹性波处理。","Assumes a single homogeneous orthogonally anisotropic layer, normal-incidence shear waves, weak-anisotropy first-order approximation |δ| ≲ 5%, ignoring interface coupling, tilted axes and frequency dependence. δ here is a custom fast–slow relative velocity difference, not the Thomsen δ. Real Earth is multilayer with possibly tilted axes and strong anisotropy, requiring full elastic treatment."),
  steps:[
    L("设δ=4%、φ=30°、L=100 km，读出延迟Δt≈0.89 s与切向能量占比（φ自北顺时针量取，初始径向偏振指北，切向指东），再与网格反演给出的φ、Δt比较，两者应落在网格步长内。","Set δ=4%, φ=30°, L=100 km; take north as radial and east as transverse, measure φ clockwise from north, and read delay Δt≈0.89 s and transverse energy fraction, then compare with grid-inverted φ and Δt, which should fall within the grid step."),
    L("把δ调到0并保持φ=30°，切向能量应趋近零，反演φ不再确定，Δt趋于0——验证各向同性时分裂不可辨识。","Set δ to 0 while keeping φ=30°: transverse energy should approach zero, inverted φ becomes undetermined and Δt tends to 0, confirming splitting is unidentifiable in an isotropic medium."),
    L("把φ设为0°（偏振平行快轴）再设为90°（平行慢轴），观察切向能量仍接近零，说明偏振沿主轴时单分量无法辨析分裂。","Set φ to 0° (polarization parallel to fast axis) then 90° (along slow axis) and note transverse energy stays near zero: when polarization follows a principal axis, one component cannot reveal splitting.")
  ],
  notes:[
    L("界面处慢度面可以是椭球形状，斯涅尔定律要求切向慢度连续，射线方向因此偏离波前法向。通过计算不同入射方向可看到射线偏折与波前几何的对应关系，这是各向异性界面斯涅尔定律的直接体现。","At an interface the slowness surface can be ellipsoidal; Snell's law keeps tangential slowness continuous, so the ray departs from the wavefront normal. Computing different incidence directions shows the ray deflection matching the wavefront geometry, a direct consequence of Snell's law at an anisotropic interface."),
    L("弱各向异性近似下速度随方位按cos2θ变化。Thomsen参数ε、γ刻画纵波与横波的方位变化；本节δ为自定义快慢相对速度差Δβ/β，是求取分裂延迟所需的关键量，数值上与Thomsen δ不同。","In the weak-anisotropy approximation velocity varies with azimuth as cos2θ. Thomsen parameters ε and γ describe P-wave and shear directional variation; δ in this section is a custom fast–slow relative velocity difference Δβ/β, the key quantity for splitting delay, numerically distinct from the Thomsen δ."),
    L("横波分裂延迟Δt正比于层厚与快慢速度差。快慢分量错开后脉冲偏振轨迹可复杂，不必是椭圆；δ=0时退化为直线段，分裂不可辨识。切向能量占比定义为ET/(ET+ER)，是度量分裂程度的无量纲量。","Shear-wave splitting delay Δt scales with layer thickness times the fast–slow velocity difference. Once offset, the pulse polarization trajectory can be intricate and need not be elliptical; at δ=0 it collapses to a line segment and splitting is unidentifiable. Transverse energy fraction is defined as ET/(ET+ER), a dimensionless measure of splitting."),
    L("六方对称介质的慢度面近似绕对称轴旋转的椭球。转动φ相当于绕观测轴转动慢度面，由射线与波前的几何关系即可得到分裂延迟随方位的依赖；本节计算中转动φ不改变Δt，对称轴不一定是快轴，需由具体矿物弹性常数决定。","A hexagonally symmetric medium has a slowness surface nearly a rotationally symmetric ellipsoid about the symmetry axis. Changing φ rotates that surface about the observation axis, and ray–wavefront geometry gives the azimuthal dependence of splitting delay; in this computation changing φ does not alter Δt, and the symmetry axis need not be the fast axis, which depends on mineral elastic constants."),
    L("各向异性可能主要来自矿物晶格优选排列、定向裂隙与分层结构。定向裂隙常在特定条件下使快轴平行裂隙走向，晶格优选常在流动条件下使快轴平行流动方向，两类机制给出相同数值却对应不同地质含义，解读φ时必须结合岩石学与构造背景。","Anisotropy may mainly come from lattice preferred orientation, aligned cracks and layering. Aligned cracks often put the fast axis along crack strike under specific conditions, while lattice preferred orientation often puts it along flow under deformation; the two mechanisms give the same numbers but different geological meaning, so interpretation of φ must combine petrology and tectonic context."),
    L("地球内部各向异性见于上地幔（橄榄石晶格优选，快轴近水平）、D″层（后钙钛矿）与内核（六方铁，快轴近极轴）。这些区域的层厚与δ量级差别很大，直接影响Δt的可分辨范围。","Earth's anisotropy appears in the upper mantle (olivine lattice preferred orientation, near-horizontal fast axis), the D″ layer (post-perovskite) and the inner core (hexagonal iron, near-polar fast axis). Layer thickness and δ magnitude differ greatly among these regions, directly affecting the resolvable range of Δt.")
  ],
  controls:[
    {id:"delta",label:L("各向异性强度δ","Anisotropy δ"),unit:"%",min:0,max:5,step:0.5,value:4},
    {id:"phi",label:L("快波方向φ","Fast direction φ"),unit:"°",min:0,max:180,step:2,value:30},
    {id:"thickness",label:L("层厚L","Layer thickness L"),unit:"km",min:10,max:200,step:5,value:100}
  ],
  presets:[
    {label:L("上地幔弱分裂","Weak upper mantle"),values:{delta:3,phi:20,thickness:80}},
    {label:L("强各向异性层","Strong anisotropic layer"),values:{delta:4,phi:120,thickness:160}}
  ],
  scene:L("横波分裂与粒子运动","Shear-wave splitting and particle motion"),
  plot:L("径向与切向合成波形","Radial and transverse synthetics"),
  animate:false,
  compute({delta,phi,thickness}, t){
    const beta=4.5;
    const d=delta/100;
    const dt=d*thickness/beta;
    const phiRad=phi*Math.PI/180;
    const T=2.0, n=201;
    const w0=2*Math.PI/T;
    function gauss(x,mu,s){const z=(x-mu)/s;return Math.exp(-0.5*z*z);}
    function synth(phiDeg,dtVal){
      const ph=phiDeg*Math.PI/180;
      const c=Math.cos(ph), s=Math.sin(ph);
      const rad=[], tr=[], tim=[];
      for(let i=0;i<n;i++){
        const ti=-1+4.5*i/(n-1);
        const fast=gauss(ti,0.4,0.35)*Math.sin(w0*(ti-0.4));
        const slow=gauss(ti,0.4+dtVal,0.35)*Math.sin(w0*(ti-0.4-dtVal));
        rad.push(fast*c*c + slow*s*s);
        tr.push((fast - slow)*s*c);
        tim.push(ti);
      }
      return {rad,tr,tim};
    }
    const obs=synth(phi,dt);
    const Etrans=obs.tr.reduce((a,v)=>a+v*v,0);
    const Erad=obs.rad.reduce((a,v)=>a+v*v,0);
    const norm=Etrans/(Etrans+Erad+1e-18);
    // Use only the full control range to bound the search, independently of the injected delay.
    // With Δ = slow − fast the residual model is (s² Δ, −sc Δ). Its squared
    // norm and two data inner products suffice to evaluate every azimuth.
    function invert(){
      let best={phi:0,dtt:0,val:Infinity};
      const fast = synth(0,0).rad;
      const angles = Array.from({length:90},(_,i)=>{
        const a=i*Math.PI/90, s=Math.sin(a);
        return {phi:2*i, ss:s*s, sc:s*Math.cos(a)};
      });
      function test(dv) {
        let A=0,B=0,C=0;
        for(let i=0;i<n;i++) {
          const t=obs.tim[i]-dv-0.4;
          const diff=gauss(t,0,0.35)*Math.sin(w0*t)-fast[i];
          A+=diff*diff;
          B+=diff*(obs.rad[i]-fast[i]);
          C+=diff*obs.tr[i];
        }
        for (const {phi,ss,sc} of angles) {
          const chi=ss*(A-2*B)+2*sc*C;
          if(chi<best.val) best={phi,dtt:dv,val:chi};
        }
      }
      for(let i=0;i<=225;i++) test(i/100);
      const center=best.dtt;
      for(let k=-10;k<=10;k++) if(center+k/1000>=0) test(center+k/1000);
      const fine=best.dtt;
      for(let k=-10;k<=10;k++) if(fine+k/10000>=0) test(fine+k/10000);
      return best;
    }
    let best;
    const alignMain=Math.min(Math.abs(Math.sin(phiRad)),Math.abs(Math.cos(phiRad)))<1e-9;
    const degenerate=Math.abs(d)<1e-9 || alignMain;
    if(degenerate){
      best={phi:NaN,dtt:0,val:0};
    } else {
      best=invert();
    }
    const phiFit=(best.phi%180+180)%180;
    const dtFit=best.dtt;
    function paint(g){
      const cx=200, cy=168, R=88;
      g.rect(14,14,572,292,"#f0f5f9","none");
      g.text(cx,32,L("偏振轨迹","Polarization"),"#192f4b",17,"center");
      g.circle(cx,cy,R,"#ffffff","#192f4b",2);
      g.line(cx-R,cy,cx+R,cy,"#192f4b",2);
      g.line(cx,cy-R,cx,cy+R,"#192f4b",2);
      g.text(cx,cy-R-12,"N","#192f4b",16,"center");
      g.text(cx+R+13,cy,"E","#192f4b",16,"center");
      const c=Math.cos(phiRad), s=Math.sin(phiRad);
      const fx=cx+s*R*0.92, fy=cy-c*R*0.92;
      const sx=cx+c*R*0.92, sy=cy+s*R*0.92;
      g.arrow(cx,cy,fx,fy,"#2563eb",2);
      g.arrow(cx,cy,sx,sy,"#008678",2);
      g.text(fx+10,fy-8,"F","#2563eb",16,"left");
      g.text(sx+10,sy+12,"S","#008678",16,"left");
      const K=122;
      let prev=null;
      for(let i=0;i<n;i++){
        const af=obs.rad[i], as=obs.tr[i];
        const px=cx+as*K;
        const py=cy-af*K;
        if(prev){ g.line(prev[0],prev[1],px,py,"#854bc7",2); }
        prev=[px,py];
      }
      const lx=318;
      g.text(lx,64,L("延迟 Δt","Delay Δt"),"#192f4b",16,"left");
      g.text(lx,88,dt.toFixed(2)+" s","#db602a",18,"left");
      g.text(lx,124,L("切向能量占比","Transverse fraction"),"#192f4b",16,"left");
      g.text(lx,148,norm.toFixed(3),"#854bc7",18,"left");
      g.text(lx,184,L("网格反演 φ","Grid-inverted φ"),"#192f4b",16,"left");
      g.text(lx,208,(degenerate?L("不确定","undetermined"):(phiFit%180).toFixed(0)+"°"),"#008678",18,"left");
      g.text(lx,244,L("网格反演 Δt","Grid-inverted Δt"),"#192f4b",16,"left");
      g.text(lx,268,(degenerate?L("不可辨识","Unresolved"):dtFit.toFixed(2)+" s"),"#008678",18,"left");
      if(degenerate){
        g.text(cx,cy+R+44,Math.abs(d)<1e-9?L("δ=0：无分裂","δ=0: no splitting"):L("偏振沿主轴：不可辨识","Polarization on principal axis: unidentifiable"),"#db602a",16,"center");
      }
    }
    const insight=degenerate
      ? (Math.abs(d)<1e-9 ? L("δ="+delta.toFixed(1)+"% 近似各向同性：切向能量占比≈0，Δt≈0，反演φ无确定解，说明单层各向同性时分裂不可辨识。","At δ="+delta.toFixed(1)+"% the medium is nearly isotropic: transverse energy fraction ≈0, Δt≈0, and inverted φ is undetermined, so splitting is unidentifiable.") : L("偏振沿 φ="+phi+"° 的任一主轴：切向能量占比≈0，Δt≈"+dt.toFixed(2)+" s 但单分量无法辨析快慢，反演φ不可辨识。","Polarization along a principal axis at φ="+phi+"°: transverse energy fraction ≈0 and Δt≈"+dt.toFixed(2)+" s, but a single component cannot resolve fast/slow, so inverted φ is unidentifiable."))
      : L("δ="+delta.toFixed(1)+"%、φ="+phi+"°、L="+thickness+" km：正演Δt≈"+dt.toFixed(2)+" s，切向能量占比≈"+norm.toFixed(3)+"，网格反演得φ≈"+phiFit.toFixed(1)+"°、Δt≈"+dtFit.toFixed(2)+" s；φ与φ+180°等价。","At δ="+delta.toFixed(1)+"%, φ="+phi+"°, L="+thickness+" km: forward Δt≈"+dt.toFixed(2)+" s, transverse energy fraction ≈"+norm.toFixed(3)+"; grid search recovers φ≈"+phiFit.toFixed(1)+"° and Δt≈"+dtFit.toFixed(2)+" s; φ and φ+180° are equivalent.");
    const chart={
      x:L("时间 (s)","Time (s)"),
      y:L("归一化振幅","Normalized amplitude"),
      xlim:[-1,3.5],
      ylim:[-1.2,1.2],
      series:[
        {name:L("径向 Q","Radial Q"),points:obs.tim.map((tv,i)=>[tv,obs.rad[i]]),color:"#2563eb"},
        {name:L("切向 U","Transverse U"),points:obs.tim.map((tv,i)=>[tv,obs.tr[i]]),color:"#db602a",dash:true}
      ],
      markers:[{x:0.4,y:1,label:"F"},{x:0.4+dt,y:1,label:"S"}]
    };
    const metrics=[
      [L("正演延迟Δt","Forward delay Δt"),dt.toFixed(2),"s"],
      [L("切向能量占比","Transverse fraction"),norm.toFixed(3),""],
      [L("反演φ","Inverted φ"),degenerate?L("不确定","undetermined"):phiFit.toFixed(0),"°"]
    ];
    return {metrics,insight,chart,paint};
  },
  quiz:{
    q:L("若某层δ=4%、L=100 km、β=4.5 km/s，横波分裂延迟Δt约为多少？","With δ=4%, L=100 km and β=4.5 km/s, shear-wave splitting delay Δt is about?"),
    options:[L("0.11 s","0.11 s"),L("0.89 s","0.89 s"),L("2.0 s","2.0 s")],
    correct:1,
    why:L("Δt=δL/β=0.04×100/4.5≈0.889 s，这是快慢波到达时间差，可通过网格搜索最小化观测与模型两分量的平方残差反演得到。","Δt=δL/β=0.04×100/4.5≈0.889 s, the fast–slow arrival offset recoverable by grid search minimizing the squared residual between observed and modeled two-component waveforms.")
  }
}));

;
register("11.4", L => ({
  question: L("地震仪固有周期如何影响记录？","How does a seismometer’s natural period affect its recording?"),
  intro: L("长周期地震仪像有阻尼的摆。输入地面位移 x₀ 或地面加速度 a₀，仪器记录的相对位移 x 随频率变化。改变固有周期 T₀、阻尼 h 和输入频率 f，观察响应比值。","A long-period seismometer behaves as a damped pendulum. For input ground displacement x₀ or acceleration a₀, the recorded relative displacement x varies with frequency. Change natural period T₀, damping h, and input frequency f to explore the response ratios."),
  formula: L("r=fT₀；x/x₀=r²/√[(1−r²)²+(2hr)²]；x/a₀=1/(ω₀²√[(1−r²)²+(2hr)²])，单位 s²","r=fT₀; x/x₀=r²/√[(1−r²)²+(2hr)²]; x/a₀=1/(ω₀²√[(1−r²)²+(2hr)²]), unit s²"),
  derivation: L("地震仪相对位移 x 满足 m(d²x/dt²+2hω₀dx/dt+ω₀²x)=−m(d²x₀/dt²)。设地面位移 x₀=A exp(iωt)，稳态解给出 |x/x₀|=r²/√[(1−r²)²+(2hr)²]。地面加速度 a₀=−ω²x₀，代入得 |x/a₀|=(1/ω₀²)/√[(1−r²)²+(2hr)²]，量纲为 s²。当 f=0.05 Hz、T₀=20 s、h=0.7 时，r=1，两比值分别为 1/(2h)=0.7143 和 1/(2hω₀²)=7.237 s²。","The relative displacement x follows m(d²x/dt²+2hω₀dx/dt+ω₀²x)=−m(d²x₀/dt²). For ground displacement x₀=A exp(iωt), the steady-state solution gives |x/x₀|=r²/√[(1−r²)²+(2hr)²]. Ground acceleration a₀=−ω²x₀, so |x/a₀|=(1/ω₀²)/√[(1−r²)²+(2hr)²] in s². At f=0.05 Hz, T₀=20 s, h=0.7, r=1 and the ratios are 0.7143 and 7.237 s²."),
  limits: L("假设线性单自由度机械系统、地面运动为稳态正弦波。低频近似 r≪1 时，相对位移与地面加速度成正比；高频 r≫1 时质量近惯性静止，相对位移与地面位移反相、幅比趋近 1。频率过高时机械结构与寄生共振需另计。","Assumes a linear single-degree-of-freedom mechanical system and steady-state sinusoidal ground motion. At r≪1 the relative displacement is proportional to ground acceleration; at r≫1 the mass is nearly inertial and its relative displacement is anti-phase with ground displacement, with amplitude ratio approaching 1. At very high frequencies, mechanical structure and parasitic resonances require separate treatment."),
  steps: [
    L("设 T₀=20 s、h=0.7、f=0.05 Hz，读取位移比与加速度比，验证分别约为 0.7143 与 7.237 s²。","Set T₀=20 s, h=0.7, f=0.05 Hz. Read the displacement and acceleration ratios; verify approximately 0.7143 and 7.237 s²."),
    L("保持 T₀=20 s 与 f=0.05 Hz，将阻尼从 0.7 降至 0.2，此时 r=1 处固有频率附近的位移比从 0.714 上升至约 2.5。","Keep T₀=20 s and f=0.05 Hz, reduce h from 0.7 to 0.2. The displacement ratio at r=1, near the natural frequency, rises from about 0.714 to 2.5."),
    L("保持 h=0.7，扫描 f 从 0.01 到 0.5 Hz，找出位移比接近 1（r≥2）且加速度比随 r 增大迅速下降的频率段。","Keep h=0.7, scan f from 0.01 to 0.5 Hz to find the band where the displacement ratio approaches 1 (r≥2) and the acceleration ratio drops rapidly with r.")
  ],
  notes: [],
  controls: [
    {id:"T0", label:L("固有周期","Natural period"), unit:"s", min:2, max:50, step:1, value:20},
    {id:"h", label:L("阻尼","Damping"), unit:"", min:0.05, max:2, step:0.05, value:0.7},
    {id:"f", label:L("输入频率","Input frequency"), unit:"Hz", min:0.001, max:1, step:0.001, value:0.05}
  ],
  presets: [
    {label:L("教材算例 T₀=20s","Textbook T₀=20s"), values:{T0:20, h:0.7, f:0.05}},
    {label:L("低阻尼固有频率处","Low damping near natural"), values:{T0:20, h:0.2, f:0.05}},
    {label:L("高频惯性段","High-frequency inertial"), values:{T0:20, h:0.7, f:0.5}}
  ],
  scene: L("地面输入与摆体相对位移","Ground input and relative mass motion"),
  plot: L("响应比随频率比 r 的变化","Response ratio vs frequency ratio r"),
  animate: true,
  compute({T0, h, f}, t) {
    const w0 = 2 * Math.PI / T0;
    const r = f * T0;
    const denom = Math.sqrt(Math.pow(1 - r * r, 2) + Math.pow(2 * h * r, 2));
    const dispRatio = (r * r) / denom;
    const accelRatio = (1 / (w0 * w0)) / denom;
    const phase = Math.atan2(2 * h * r, 1 - r * r);
    
    const N = 480;
    const rMaxPlot = Math.max(2.5, Math.min(52.5, r * 1.2));
    const rMinPlot = 0.001;
    const pointsDisp = [];
    const pointsAccel = [];
    const grid = Array.from({length:N+1},(_,i)=>rMinPlot+(rMaxPlot-rMinPlot)*(i/N)**2);
    grid.push(1,r);
    if(h<Math.SQRT1_2){
      const peak=Math.sqrt(1-2*h*h);
      grid.push(peak);
      if(1/peak<rMaxPlot) grid.push(1/peak);
    }
    for (const rr of grid.sort((a,b)=>a-b)) {
      const d = Math.sqrt(Math.pow(1 - rr * rr, 2) + Math.pow(2 * h * rr, 2));
      pointsDisp.push([rr, (rr * rr) / d]);
      pointsAccel.push([rr, 1 / d]);
    }
    
    let insightText;
    if (r < 0.3) {
      insightText = L("低频段 r=" + r.toFixed(3) + "≪1：位移比 " + (dispRatio<0.001?dispRatio.toExponential(2):dispRatio.toFixed(4)) + "，加速度比 " + accelRatio.toFixed(4) + " s²，趋近常数 1/ω₀²=" + (1/(w0*w0)).toFixed(3) + " s²。","Low-frequency r=" + r.toFixed(3) + "≪1: displacement ratio " + (dispRatio<0.001?dispRatio.toExponential(2):dispRatio.toFixed(4)) + ", acceleration ratio " + accelRatio.toFixed(4) + " s², approaching constant 1/ω₀²=" + (1/(w0*w0)).toFixed(3) + " s².");
    } else if (r >= 0.3 && r <= 3) {
      const nearRes = r >= 0.7 && r <= 1.5;
      insightText = L("中间频段 r=" + r.toFixed(3) + "：位移比 " + (dispRatio<0.001?dispRatio.toExponential(2):dispRatio.toFixed(4)) + "，加速度比 " + accelRatio.toFixed(4) + " s²" + (nearRes ? "，接近固有频率时响应增强。" : "。"), "Mid-frequency r=" + r.toFixed(3) + ": displacement ratio " + (dispRatio<0.001?dispRatio.toExponential(2):dispRatio.toFixed(4)) + ", acceleration ratio " + accelRatio.toFixed(4) + " s²" + (nearRes ? "; response is enhanced near the natural frequency." : "."));
    } else {
      insightText = L("高频段 r=" + r.toFixed(3) + "≫1：位移比 " + (dispRatio<0.001?dispRatio.toExponential(2):dispRatio.toFixed(4)) + " 趋近 1，加速度比 " + accelRatio.toFixed(4) + " s² 趋近 0，质量近惯性静止。","High-frequency r=" + r.toFixed(3) + "≫1: displacement ratio " + (dispRatio<0.001?dispRatio.toExponential(2):dispRatio.toFixed(4)) + " approaches 1, acceleration ratio " + accelRatio.toFixed(4) + " s² approaches 0, mass is nearly inertial.");
    }
    
    const yMaxDisp = Math.max(1.2, ...pointsDisp.map(p => p[1]));
    
    const yMax = Math.max(1.2, Math.ceil(Math.max(yMaxDisp, ...pointsAccel.map(p => p[1])) * 1.15));
    
    return {
      metrics: [
        [L("频率比 r = fT₀","Ratio r = fT₀"), r.toFixed(3), ""],
        [L("位移比 x/x₀","Displacement ratio x/x₀"), (dispRatio<0.001?dispRatio.toExponential(2):dispRatio.toFixed(4)), ""],
        [L("加速度比 x/a₀","Acceleration ratio x/a₀"), accelRatio.toFixed(4), "s²"]
      ],
      insight: insightText,
      chart: {
        x: L("频率比 r = fT₀","Frequency ratio r = fT₀"),
        y: L("响应比值","Response ratio"),
        xlim: [0, rMaxPlot],
        ylim: [0, yMax],
        series: [
          {name:L("位移比 x/x₀","Displacement ratio x/x₀"), points:pointsDisp, color:"#2563eb", dots:false},
          {name:L("加速度比 ω₀²|x/a₀| (无量纲)","Acceleration ratio ω₀²|x/a₀| (dimensionless)"), points:pointsAccel, color:"#db602a", dots:false}
        ],
        markers: [
          {x: r, y: dispRatio, label: "x/x₀"},
          {x: r, y: accelRatio * w0 * w0, label: "ω₀²|x/a₀|"}
        ]
      },
      paint(g) {
        const cx = 300, cy = 148;
        const ampScale = 87 / Math.max(1,dispRatio);
        const yGround = cy - ampScale*Math.sin(2*Math.PI*t);
        const yMass = cy - ampScale*dispRatio*Math.sin(2*Math.PI*t-phase);
        const columns = [
          [144,yGround,ampScale,"#008678",L("地面输入 x₀","Ground input x₀")],
          [454,yMass,ampScale*dispRatio,"#2563eb",L("相对位移 x","Relative motion x")]
        ];
        g.line(41,cy,559,cy,"#9fb2cc",1,true);
        for(const [x,y,a,color,title] of columns){
          g.text(x,25,title,color,17,"center");
          g.line(x,cy-a,x,cy+a,color,2);
          for(const h of [-a,a]) g.line(x-22,cy+h,x+22,cy+h,color,2);
          g.circle(x,y,12,color,"#ffffff",2);
        }
        g.text(cx,98,"h="+h.toFixed(2),"#192f4b",16,"center");
        g.text(cx,125,L("相位滞后 ","Phase lag ")+(phase*180/Math.PI).toFixed(1)+"°","#854bc7",16,"center");
        g.text(144,270,"T₀="+T0+" s","#192f4b",16);
        g.text(454,270,"f="+f.toFixed(3)+" Hz","#192f4b",16);
        g.text(cx, 298, L("r=" + r.toFixed(3) + "  |x/x₀|=" + (dispRatio<0.001?dispRatio.toExponential(2):dispRatio.toFixed(2)), "r=" + r.toFixed(3) + "  |x/x₀|=" + (dispRatio<0.001?dispRatio.toExponential(2):dispRatio.toFixed(2))), "#192f4b", 16);
      }
    };
  },
  quiz: {
    q: L("T₀=20 s、h=0.7、f=0.05 Hz 时，位移比与加速度比约为多少？","For T₀=20 s, h=0.7, f=0.05 Hz, what are the displacement and acceleration ratios?"),
    options: [
      L("位移比 1.0，加速度比 1.0 s²","Displacement ratio 1.0, acceleration ratio 1.0 s²"),
      L("位移比 0.714，加速度比 7.24 s²","Displacement ratio 0.714, acceleration ratio 7.24 s²"),
      L("位移比 0.1，加速度比 0.01 s²","Displacement ratio 0.1, acceleration ratio 0.01 s²")
    ],
    correct: 1,
    why: L("r=fT₀=0.05×20=1，ω₀=2π/20=0.314 rad/s。分母 √[(1−1²)²+(2×0.7×1)²]=1.4，故位移比 r²/1.4=0.7143，加速度比 1/(0.314²×1.4)=7.237 s²。","r=fT₀=0.05×20=1, ω₀=2π/20=0.314 rad/s. Denominator √[(1−1²)²+(2×0.7×1)²]=1.4, so displacement ratio r²/1.4=0.7143 and acceleration ratio 1/(0.314²×1.4)=7.237 s².")
  }
}));

