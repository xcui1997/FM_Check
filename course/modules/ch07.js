register("7.1", L => ({
  question:L("水平界面的反射波何时到达？","When does a flat interface return its echo?"),
  intro:L("在地面同一点放下震源和检波器，就是零炮检距观测。地下有一层厚度 h、速度 v 的岩层，底面反射一次脉冲；滑块改变 h、v、R，观察单道上尖峰的到时 t0 与正负幅度，并与双程走时公式对照。","Put the source and receiver at the same surface point: that is zero offset. A layer of thickness h and velocity v reflects a pulse from its base; sliders change h, v and R while you watch the spike's arrival t0 and its signed amplitude against the two-way traveltime formula."),
  formula:L("t0 = 2h/v，单程 h/v，R = (Z2−Z1)/(Z2+Z1)，Z = ρv","t0 = 2h/v, one way h/v, R = (Z2−Z1)/(Z2+Z1), Z = ρv"),
  derivation:L("脉冲沿垂向以速度 v 下行，穿过厚度 h 用 h/v；界面处声阻抗 Z=ρv 突变，法向入射时振幅按反射系数 R=(Z2−Z1)/(Z2+Z1) 折返，负 R 表示反相；回程再用 h/v，故双程到时 t0=2h/v，h 用 km、v 用 km/s 时 t0 为 s。右图在时间轴上画 t0 处的尖峰（纵轴为相对振幅，幅度等于 R），左侧剖面里波前按真实速度下行到 h 深度再上行，扫描线按时间推进，可与 t0 对齐验证。","The pulse travels straight down at speed v, taking h/v through thickness h; at the interface the impedance Z=ρv jumps and, at normal incidence, the reflected amplitude fraction is R=(Z2−Z1)/(Z2+Z1), with negative R meaning a polarity flip; the return adds h/v, so t0=2h/v (h in km, v in km/s gives seconds). The right plot draws a spike at t0 whose signed relative amplitude equals R; in the left section the wavefront moves down to depth h and back at true speed while a clock-driven sweep line advances, so you can compare it with t0."),
  limits:L("R 采用垂直入射声压约定，沿固定轴的位移反射系数符号相反。假设单层均匀、界面水平、脉冲法向入射，忽略多次波、几何扩散、吸收与薄层调谐；此时 t0=2h/v 且时间剖面仅在一维上对应深度，不能直接当深度剖面。R 是法向入射的精确 Zoeppritz 结果，|R|<1；滑块范围 ±0.2 只是中等对比的示例，强对比或倾斜界面须用更完整理论。","R uses normal-incidence pressure polarity. Displacement along a fixed axis has the opposite sign. Assumes one homogeneous layer, a flat interface, normal incidence, and neglects multiples, spreading, absorption and tuning; then t0=2h/v and the time section maps to depth only through the known velocity — it is not a depth section. R is the exact normal-incidence Zoeppritz value with |R|<1; the ±0.2 slider range is just a moderate-contrast example, while strong contrasts or dipping interfaces need fuller theory."),
  steps:[L("设 h=0.5 km、v=3 km/s，读右图确认尖峰在 t0=0.333 s 处，误差小于 1%。","Set h=0.5 km and v=3 km/s; confirm on the plot that the spike sits at t0=0.333 s within 1%."),L("把 h 加倍到 1.0 km，到时是否翻倍到 0.667 s？再把 v 从 3 加到 6 km/s，到时是否减半回 0.333 s？","Double h to 1.0 km: does t0 double to 0.667 s? Then raise v from 3 to 6 km/s: does it halve back to 0.333 s?"),L("固定 h=0.5 km、v=3 km/s，把 R 从 0 调到 +0.2 再到 −0.2：到时不动，尖峰由无到正峰再到负峰，验证极性随阻抗反差翻转。","Hold h=0.5 km and v=3 km/s, sweep R from 0 to +0.2 to −0.2: t0 stays put while the spike goes from flat to positive peak to negative peak, confirming polarity flips with impedance contrast.")],
  notes:[],
  controls:[
    {id:"h",label:L("层厚","Thickness"),unit:"km",min:0.1,max:2,step:0.1,value:0.5},
    {id:"v",label:L("层速度","Velocity"),unit:"km/s",min:1.5,max:6,step:0.1,value:3},
    {id:"R",label:L("反射系数","Reflection coeff."),unit:"",min:-0.2,max:0.2,step:0.01,value:0.1}
  ],
  presets:[
    {label:L("薄快速层","Thin fast layer"),values:{h:0.3,v:5,R:0.15}},
    {label:L("厚慢速层","Thick slow layer"),values:{h:1.5,v:2,R:-0.12}}
  ],
  scene:L("零炮检距剖面：波前往返与单道尖峰","Zero-offset section: round trip and single-trace spike"),
  plot:L("单道尖峰（横轴到时，纵轴相对振幅）","Single-trace spike (time vs relative amplitude)"),
  animate:true,
  compute({h, v, R}, t) {
    const t0 = 2 * h / v;
    const tOne = h / v;
    const tMax = Math.max(1.0, t0 * 1.35);
    const amp = R;
    const ph = t - Math.floor(t);            // 0..1 循环相位
    const clock = ph * t0;                   // 一个周期内从 0 走到 t0（s）
    const down = clock <= tOne;              // 是否在下行
    const trav = down ? clock : (t0 - clock); // 已走单程时间
    const travFrac = Math.max(0, Math.min(1, trav / tOne)); // 0..1 深度比例
    const dt = t0 * 0.02;                    // 未用到，仅占位说明
    return {
      metrics:[
        [L("双程到时","Two-way time"), t0.toFixed(3), "s"],
        [L("单程时间","One-way time"), tOne.toFixed(3), "s"],
        [L("反射系数","Reflection coeff."), amp.toFixed(2), ""]
      ],
      insight:L(`h=${h.toFixed(1)} km、v=${v.toFixed(1)} km/s 时 t0=2h/v=${t0.toFixed(3)} s、单程 ${tOne.toFixed(3)} s；R=${amp.toFixed(2)} 决定尖峰的符号与相对幅度。`,"For h=" + h.toFixed(1) + " km and v=" + v.toFixed(1) + " km/s, t0=2h/v=" + t0.toFixed(3) + " s and one way is " + tOne.toFixed(3) + " s; R=" + amp.toFixed(2) + " sets spike sign and relative amplitude."),
      chart:{
        x:L("双程到时 (s)","Two-way time (s)"),
        y:L("相对振幅","Relative amplitude"),
        xlim:[0, tMax],
        ylim:[-0.25, 0.25],
        series:[
          {name:L("单道","Trace"), color:"#2563eb", dots:false, points:[[0, 0], [Math.max(0, t0 - tMax * 0.012), 0], [t0, amp], [Math.min(tMax, t0 + tMax * 0.012), 0], [tMax, 0]]},
          {name:L("到时参考","Arrival ref."), color:"#db602a", dash:true, points:[[t0, -0.22], [t0, 0.22]]}
        ],
        markers:[{x:t0, y:amp, label:"t0=" + t0.toFixed(3) + " s"}]
      },
      paint(g) {
        const xL = 60, xR = 540, midX = 300;
        const surfY = 60, baseY = 268;                 // 剖面上下边界
        const D = baseY - surfY;                        // 可用深度像素
        const hpx = D * (h / 2);                        // h 上限 2 km 映射到底界
        const ifaceY = surfY + hpx;
        // 背景介质与地层
        g.rect(xL, surfY, xR - xL, D, "#f0f5f9", "#192f4b", 2);
        g.line(xL, surfY, xR, surfY, "#192f4b", 3);
        g.line(xL, ifaceY, xR, ifaceY, "#008678", 3);
        // 界面与厚度标注（分散放置，不相叠）
        g.text(xL + 12, ifaceY > 238 ? ifaceY - 16 : ifaceY + 18, L("反射界面","Reflector"), "#008678", 16, "left");
        g.line(midX + 96, surfY, midX + 96, ifaceY, "#192f4b", 2, true);
        g.text(midX + 104, surfY + hpx / 2, "h=" + h.toFixed(1) + " km", "#192f4b", 16, "left");
        // 震源/检波器
        g.rect(midX - 24, surfY - 24, 48, 22, "#edf4ff", "#2563eb", 2);
        g.text(midX, surfY - 38, L("震源/检波器","S/R"), "#2563eb", 16);
        // 波前位置（按真实单程时间比例，往返）
        const waveY = surfY + hpx * travFrac;
        g.circle(midX, waveY, 6, "#854bc7", "none", 2);
        // 下行 / 上行方向箭头（不穿过标签）
        const arrowLen=Math.min(23,hpx);
        const yStart=Math.max(surfY,Math.min(ifaceY-arrowLen,waveY-arrowLen/2));
        if (down) {
          g.arrow(midX-18,yStart,midX-18,yStart+arrowLen,"#2563eb",2);
        } else {
          g.arrow(midX+18,yStart+arrowLen,midX+18,yStart,"#db602a",2);
        }
        // 反射系数条（固定位置，避免与剖面重叠）
        const bx = 430, bw = 110, by = 33, bh = 14;
        g.rect(bx, by, bw, bh, "#edf4ff", "#192f4b", 2);
        g.line(bx + bw / 2, by - 3, bx + bw / 2, by + bh + 3, "#192f4b", 2);
        const w = (Math.abs(R) / 0.2) * (bw / 2);
        if (R > 0) g.rect(bx + bw / 2, by, w, bh, "#008678", "none");
        else if (R < 0) g.rect(bx + bw / 2 - w, by, w, bh, "#db602a", "none");
        g.text(bx + bw / 2, by - 14, "R=" + R.toFixed(2), "#192f4b", 16);
        // 底部时间轴（与波前时钟同步）
        const tx0 = 60, tx1 = 480, ty = 296;
        g.line(tx0, ty, tx1, ty, "#192f4b", 2);
        g.arrow(tx1, ty, tx1 + 10, ty, "#192f4b", 2);
        g.text(tx0 + 6, ty - 14, "0", "#192f4b", 16);
        g.text(tx1 - 4, ty - 14, "t0=" + t0.toFixed(3) + " s", "#192f4b", 16, "right");
        const xNow = tx0 + (tx1 - tx0) * (clock / t0);
        g.line(xNow, ty - 8, xNow, ty + 8, "#db602a", 3);
        g.circle(xNow, ty, 5, "#db602a", "none", 2);
        // 右端到时刻度
        g.text(xR - 6, ty - 14, L("回程结束","return"), "#008678", 16, "right");
      }
    };
  },
  quiz:{
    q:L("若 t0=0.5 s、v=4 km/s，层厚 h 为多少 km？","If t0=0.5 s and v=4 km/s, what is h in km?"),
    options:[L("1.0 km","1.0 km"),L("2.0 km","2.0 km"),L("4.0 km","4.0 km")],
    correct:0,
    why:L("由 t0=2h/v 得 h=t0·v/2=0.5×4/2=1.0 km；两道单程各 0.25 s 相加即双程 0.5 s。","From t0=2h/v, h=t0·v/2=0.5×4/2=1.0 km; two one-way legs of 0.25 s each sum to 0.5 s.")
  }
}));

;
register("7.2", L => ({
  question:L("怎样选取动校正速度使叠加振幅最大？","How do we choose NMO velocity to maximize stack amplitude?"),
  intro:L("把同一反射点、不同炮检距的记录排成道集，反射同相轴呈双曲线。选对速度做动校正后各道拉平并相干叠加；速度偏差会让同相轴弯曲，叠加振幅随之下降。","Records sharing one reflection point but different offsets form a gather whose event is hyperbolic. Correcting with the right velocity flattens the traces for coherent stacking; a wrong velocity leaves curvature and reduces stack amplitude."),
  formula:L("t(x) = √(t0² + x²/v²)，t0 = 2h/v，Δt = t(x) − t0","t(x) = √(t0² + x²/v²), t0 = 2h/v, Δt = t(x) − t0"),
  derivation:L("设单层水平介质厚 h、纵波速度 v，炮检距 x 的反射走时是双曲线 t(x)。t0=2h/v 是零炮检距走时，Δt=t(x)−t0 是必须扣除的动校正量。本实验先按试探速度拉伸各道，再求和得到叠加振幅 S(vt)；当试探速度等于真实 v 时同相轴最平、S 最大，据此检验速度选取与判据。","For a single horizontal layer of thickness h and velocity v, the reflection traveltime at offset x is a hyperbola t(x). t0=2h/v is the zero-offset time and Δt=t(x)−t0 is the NMO correction to remove. The experiment stretches traces with a trial velocity and sums them into S(vt); when the trial velocity equals the true v the event is flattest and S is largest, which tests velocity picking and the criterion."),
  limits:L("假设单层水平均匀、射线按均匀速度传播、忽略多次波与噪声；动校正基于精确双曲线公式，不要求小炮检距近似，但低速或大偏移导致拉伸时会降低叠加质量。","Assumes a single horizontal uniform layer, constant-velocity rays, no multiples or noise; the correction uses the exact hyperbolic formula without requiring small offsets, though low velocities or large offsets cause stretch and degrade stacking quality."),
  steps:[
    L("取 v = 2.5 km/s、h = 0.5 km，观察 x 从 0 增到 2 km 时动校正量增长，x = 2 km 处 Δt 约为 0.494 s。","Set v = 2.5 km/s, h = 0.5 km; watch Δt grow as x goes from 0 to 2 km, reaching about 0.494 s at x = 2 km."),
    L("把试探速度调到 1.5 km/s 和 4 km/s，对比同相轴弯曲方向与叠加振幅，确认极大值出现在 v ≈ 2.5 km/s 附近、误差小于 2%。","Set the trial velocity to 1.5 km/s and 4 km/s, compare event curvature and stack amplitude, and confirm the peak sits near v ≈ 2.5 km/s within 2%.")
  ],
  notes:[],
  controls:[
    {id:"x",label:L("炮检距","Offset"),unit:"km",min:0,max:3,step:0.1,value:2},
    {id:"v",label:L("层速度","Velocity"),unit:"km/s",min:1.5,max:4,step:0.1,value:2.5},
    {id:"h",label:L("层厚","Thickness"),unit:"km",min:0.2,max:1,step:0.05,value:0.5},
    {id:"vt",label:L("试探速度","Trial velocity"),unit:"km/s",min:1.5,max:4,step:0.01,value:2.5}
  ],
  presets:[
    {label:L("基准核对","Benchmark"),values:{x:2,v:2.5,h:0.5,vt:2.5}},
    {label:L("低速层","Slow layer"),values:{x:3,v:1.8,h:0.4,vt:1.8}},
    {label:L("试探偏差","Trial miss"),values:{x:2.5,v:2.5,h:0.5,vt:3.2}}
  ],
  scene:L("共中点道集与动校正同相轴","Common midpoint gather and NMO-corrected event"),
  plot:L("叠加振幅随试探速度变化","Stack amplitude versus trial velocity"),
  animate:false,
  compute({x,v,h,vt}, t) {
    const t0 = 2*h/v;
    const tx = Math.sqrt(t0*t0 + x*x/(v*v));
    const dtNMO = tx - t0;
    const N = 9, xmax = 3;
    const offsets = [];
    for (let i=0;i<N;i++) offsets.push(xmax*i/(N-1));
    const wig = (tt, tc) => {
      const s = (tt - tc)/0.035;
      return (1 - 2*s*s)*Math.exp(-s*s);
    };
    const tOf = (off, vel) => {
      const tz = t0;
      return Math.sqrt(tz*tz + off*off/(vel*vel));
    };
    // 叠加振幅：各道按试探速度校正到真实 t0(真实速度=2h/v) 处的相干叠加
    const stackAt = (vTry) => {
      let sum = 0;
      for (let i=0;i<N;i++){
        const off = offsets[i];
        sum += wig(tOf(off, v), tOf(off, vTry));
      }
      return sum/N;
    };
    const series = [];
    const nV = 126; // 1.5 to 4, step 0.02
    let best = -1e9, bestV = v;
    for (let j=0;j<nV;j++){
      const vTry = 1.5 + (4-1.5)*j/(nV-1);
      const sv = stackAt(vTry);
      series.push([vTry, sv]);
      if (sv > best){ best = sv; bestV = vTry; }
    }
    const errPct = 100*Math.abs(bestV - v)/v;
    const sumCur = stackAt(vt);
    // 校正后拟合误差：当前试探速度下的动态校正误差
    const residual = tOf(x, v) - tOf(x, vt);
    const metrics = [
      [L("零炮检距走时","Zero-offset time"), t0.toFixed(3), "s"],
      [L("动校正量","NMO shift"), dtNMO.toFixed(3), "s"],
      [L("峰值速度","Peak velocity"), bestV.toFixed(2), "km/s"],
      [L("当前叠加振幅","Current stack"), sumCur.toFixed(3), ""]
    ];
    const insight = L(
      `在 x=${x.toFixed(1)} km、vt=${vt.toFixed(2)} km/s 时校正后残差 Δt=${residual.toFixed(3)} s；叠加振幅峰值在 ${bestV.toFixed(2)} km/s，与真实速度偏差约 ${errPct.toFixed(1)}%。当前 vt 下叠加振幅 ${sumCur.toFixed(2)}，${Math.abs(vt-v)<0.03 ? "接近峰值" : "偏离峰值"}。`,
      `At x=${x.toFixed(1)} km, vt=${vt.toFixed(2)} km/s, residual Δt=${residual.toFixed(3)} s; stack peaks at ${bestV.toFixed(2)} km/s, about ${errPct.toFixed(1)}% from the true velocity. Current stack is ${sumCur.toFixed(2)}, ${Math.abs(vt-v)<0.03 ? "near peak" : "off peak"}.`
    );
    return {
      metrics,
      insight,
      chart:{
        x:L("试探速度 (km/s)","Trial velocity (km/s)"),
        y:L("叠加振幅","Stack amplitude"),
        series:[{name:L("叠加道","Stack"),points:series,dots:false}],
        markers:[
          {x:bestV,y:best,label:L("峰值","Peak")},
          {x:vt,y:sumCur,label:L("当前","Now")}
        ],
        xlim:[1.5,4]
      },
      paint(g){
        const x0=66, x1=566, y0=62, y1=286;
        g.rect(18,16,564,288,"#f0f5f9");
        const N=9, xmax=3;
        // 坐标轴
        g.line(x0, y0, x0, y1, "#192f4b", 2);
        g.text(x0-10, y0-16, L("时间","Time"), "#192f4b", 16, "right");
        g.line(x0, y1, x1, y1, "#192f4b", 2);
        g.text(x1, y1+18, L("炮检距","Offset"), "#192f4b", 16, "right");
        const tmaxDisp = tOf(xmax,v)*1.3;
        const tminDisp=Math.min(0,t0+tOf(xmax,v)-tOf(xmax,vt)-0.05);
        const yMap = tt => y1 - (tt-tminDisp)/(tmaxDisp-tminDisp)*(y1-y0);
        if(tminDisp<0){
          g.line(x0,yMap(0),x1,yMap(0),"#72839b",1,true);
          g.text(x0-6,yMap(0),"0 s","#192f4b",15,"right");
        }
        const X = off => x0 + (off/xmax)*(x1-x0);
        // 未校正双曲线（真实速度）
        const ptsRaw = [];
        for (let k=0;k<=60;k++){
          const off = xmax*k/60;
          ptsRaw.push([X(off), yMap(tOf(off, v))]);
        }
        g.path(ptsRaw, "#2563eb", 2, "none");
        // 用当前试探速度校正后的同相轴
        const ptsCorr = [];
        for (let k=0;k<=60;k++){
          const off = xmax*k/60;
          const shifted = t0 + (tOf(off, v) - tOf(off, vt));
          ptsCorr.push([X(off), yMap(shifted)]);
        }
        g.path(ptsCorr, "#db602a", 2, "none", true);
        // 道线与拾取点
        for (let i=0;i<N;i++){
          const off = xmax*i/(N-1);
          const cx = X(off);
          g.line(cx, y0, cx, y1, "#c8d4e3", 2, true);
          g.circle(cx, yMap(tOf(off, v)), 4, "#2563eb");
          const shiftedPt = t0 + (tOf(off, v) - tOf(off, vt));
          g.circle(cx, yMap(shiftedPt), 3, "#db602a");
        }
        // 所选炮检距道与当前校正后位置
        const px = X(x);
        g.line(px, y0, px, y1, "#008678", 2, true);
        g.circle(px, yMap(tx), 6, "#854bc7");
        const shiftedSel = t0 + (tOf(x, v) - tOf(x, vt));
        g.circle(px, yMap(shiftedSel), 5, "#db602a");
        // 标注
        g.text(x0+12, y0+14, L(`真实 v=${v.toFixed(1)} km/s`,"true v="+v.toFixed(1)+" km/s"), "#192f4b", 16, "left");
        g.text(x0+12, y0+36, L(`试探 vt=${vt.toFixed(2)} km/s`,"trial vt="+vt.toFixed(2)+" km/s"), "#192f4b", 16, "left");
        g.text(x0+12, y0+58, L(`t0=${t0.toFixed(2)} s`,"t0="+t0.toFixed(2)+" s"), "#192f4b", 16, "left");
        g.text(x1-12, y0+14, L("校正后","Corrected"), "#db602a", 16, "right");
        g.text(x1-12, y0+36, L("未校正","Raw"), "#2563eb", 16, "right");
      }
    };
  },
  quiz:{
    q:L("单层 v=2.5 km/s、h=0.5 km，炮检距 x=2 km 时动校正量 Δt 约为多少？","For one layer with v=2.5 km/s, h=0.5 km, at offset x=2 km, the NMO shift Δt is about?"),
    options:[L("0.494 s","0.494 s"),L("0.106 s","0.106 s"),L("0.400 s","0.400 s")],
    correct:0,
    why:L("t0=2×0.5/2.5=0.4 s；x²/v²=4/6.25=0.64，t(x)=√(0.16+0.64)=√0.8≈0.8944 s，故 Δt=t−t0≈0.494 s；0.106 s 对应明显更小的炮检距，0.400 s 是 t0 本身而非校正量。","t0=2×0.5/2.5=0.4 s; x²/v²=0.64, t(x)=√0.8≈0.894 s, so Δt≈0.494 s. 0.106 s would need a much smaller offset, and 0.400 s is t0 itself, not the correction.")
  }
}));

;
register("7.3", L => ({
  question:L("有限源子波如何限制反射分辨？","How does a finite source wavelet limit reflector resolution?"),
  intro:L("实际地震记录的每个反射都是震源子波与地层反射系数的褶积，子波越长，相邻反射越容易叠在一起。本节把子波主频、阻尼、层间距和信噪比做成滑块，观察褶积剖面与反褶积后的分辨率变化。","In real seismograms each reflection is the convolution of the source wavelet with the reflectivity series; longer wavelets merge adjacent reflections. Here we set wavelet frequency, damping, reflector spacing and SNR to observe convolution and deconvolution resolution."),
  formula:L("s(t) = w(t) ∗ r(t)，H(ω) = W*(ω)/(|W(ω)|² + ε)","s(t) = w(t) * r(t), H(ω) = W*(ω)/(|W(ω)|² + ε)"),
  derivation:L("震源激发的子波 w(t)（单位 Pa）沿时间轴传播，遇到地层后按反射系数 r(t)（无量纲）加权重叠，记录即两者褶积 s(t)=w∗r，频域为 S(ω)=W(ω)R(ω)。维纳反褶积用 H(ω)=W*(ω)/(|W(ω)|²+ε) 作近似逆滤波。本实验取零延迟 Ricker 子波 w(t)=(1−2u²)e^(−u²)，u=πfτ，τ 为有符号时差；r(t) 为间距 d 的两个单位脉冲；用 n=512 点 FFT 做位反转与逆变换除以512的准确离散褶积、反褶积。","A source wavelet w(t) (Pa) travels and is convolved with reflectivity r(t) (dimensionless), giving s(t). In frequency domain S(ω)=W(ω)R(ω). Wiener deconvolution uses approximate inverse H(ω)=W*(ω)/(|W(ω)|²+ε). We use a zero-lag Ricker wavelet w(t)=(1−2u²)e^(−u²) with u=πfτ, signed lag τ; r(t) has two unit spikes separated by d; an n=512 FFT with bit-reversal and inverse scaling by 512 performs accurate discrete convolution and deconvolution."),
  limits:L("本模型采用一维水平层、垂直入射、已知 Ricker 子波、三频确定性噪声和 1 ms 采样，忽略多次波和几何扩散。半高宽只描述单个子波。对两条道分别在已知反射时刻前后半个半高宽内寻找正峰，两峰须位于中点两侧。分离度取谷底相对较小峰的下降比例，限制在 0 到 1 之间。谷深至少 5% 才标为双峰。这是教学判据，噪声和旁瓣可引起误判，缺失的频率也无法恢复。","This normal-incidence model uses horizontal layers, a known Ricker wavelet, deterministic three-tone noise and 1 ms samples. It omits multiples and geometric spreading. FWHM measures one wavelet. On each trace, look for a positive peak within half a FWHM of each known reflection, on opposite sides of the midpoint. The separation index is the dip between them relative to the smaller peak, clipped to [0, 1]. A dip of at least 5% counts as a double peak. Noise and side lobes can fool this teaching rule. Missing frequencies cannot be recovered."),
  steps:[
    L("取 f=30 Hz、d=25 ms、α=0.1 和 SNR=30 dB，比较原始道与反褶积道的峰间谷深。","Set f = 30 Hz, d = 25 ms, α = 0.1 and SNR = 30 dB. Compare the dip between peaks on the raw and deconvolved traces."),
    L("将 d 减至 10 ms。比较 100、105、110 ms 处原始道的振幅。为什么 d 大于单个子波半高宽时仍可能只出现一个峰？","Reduce d to 10 ms. Compare the raw amplitudes at 100, 105 and 110 ms. Why can the raw trace still show one peak when d exceeds the FWHM of one wavelet?"),
    L("恢复 d=25 ms、f=30 Hz。将 SNR 从 30 dB 降到 5 dB，再略增 α，对照带限误差和分离度，观察噪声抑制与分辨率的权衡。","Restore d = 25 ms and f = 30 Hz. Lower SNR from 30 to 5 dB, then increase α slightly. Compare the band-limited error and separation index to assess the trade-off between noise suppression and resolution.")
  ],
  notes:[],
  controls:[
    {id:"f",label:L("子波主频","Wavelet frequency"),unit:"Hz",min:10,max:60,step:1,value:30},
    {id:"a",label:L("阻尼","Damping"),unit:"",min:0,max:0.5,step:0.05,value:0.1},
    {id:"d",label:L("层间距","Reflector spacing"),unit:"ms",min:5,max:50,step:1,value:25},
    {id:"snr",label:L("信噪比","SNR"),unit:"dB",min:5,max:40,step:1,value:30}
  ],
  presets:[
    {label:L("近邻反射","Closely spaced"),values:{f:30,a:0.1,d:10,snr:30}},
    {label:L("高分辨率","High resolution"),values:{f:45,a:0.05,d:15,snr:35}},
    {label:L("低分辨强噪声","Low-res noisy"),values:{f:15,a:0.35,d:45,snr:10}}
  ],
  scene:L("褶积与反褶积波形示意","Convolution and deconvolution waveforms"),
  plot:L("原始与反褶积剖面及分辨率","Raw vs deconvolved sections and resolution"),
  animate:false,
  compute({f,a,d,snr}, t){
    const dt=0.001, n=512, t0=0.100;
    const i1=Math.round(0.100/dt);
    const i2=Math.round((t0+d/1000)/dt);
    const half=n>>1;

    const w=new Float64Array(n);
    for(let i=0;i<n;i++){
      const tau=(i-half)*dt;
      const u=Math.PI*f*tau;
      const u2=u*u;
      w[i]=(1-2*u2)*Math.exp(-u2);
    }
    let wmax=0;
    for(let i=0;i<n;i++) wmax=Math.max(wmax,Math.abs(w[i]));
    if(wmax<1e-12) wmax=1;
    for(let i=0;i<n;i++) w[i]/=wmax;

    const r=new Float64Array(n);
    r[i1]=1;
    r[i2]=1;

    const s=new Float64Array(n);
    for(let i=0;i<n;i++){
      const k1=(i-i1+half+n)%n;
      const k2=(i-i2+half+n)%n;
      s[i]=w[k1]+w[k2];
    }

    let sigRms=0;
    for(let i=0;i<n;i++) sigRms+=s[i]*s[i];
    sigRms=Math.sqrt(sigRms/n);
    const noiseAmp=sigRms*Math.pow(10,-snr/20)/0.5554890628627658;
    const noise=new Float64Array(n);
    for(let i=0;i<n;i++){
      const x=i*0.173;
      noise[i]=noiseAmp*(0.6*Math.sin(37*x+1.3)+0.4*Math.sin(113*x+0.7)+0.3*Math.cos(197*x+2.1));
    }
    const yRaw=new Float64Array(n);
    for(let i=0;i<n;i++) yRaw[i]=s[i]+noise[i];

    const wr=new Float64Array(n),wi=new Float64Array(n);
    const yr=new Float64Array(n),yi=new Float64Array(n);
    for(let i=0;i<n;i++){
      wr[i]=w[(i+half)%n]; wi[i]=0;
      yr[i]=yRaw[i]; yi[i]=0;
    }

    const fft=(re,im,invert)=>{
      for(let i=1,j=0;i<n;i++){
        let bit=n>>1;
        while(j>=bit){ j-=bit; bit>>=1; }
        j+=bit;
        if(i<j){
          let tr=re[i]; re[i]=re[j]; re[j]=tr;
          tr=im[i]; im[i]=im[j]; im[j]=tr;
        }
      }
      for(let len=2;len<=n;len<<=1){
        const ang=2*Math.PI/len*(invert?1:-1);
        const wrr=Math.cos(ang),wii=Math.sin(ang);
        for(let j=0;j<n;j+=len){
          let cpr=1,cpi=0;
          for(let k=0;k<(len>>1);k++){
            const idx=j+k+(len>>1);
            const vR=re[idx]*cpr-im[idx]*cpi;
            const vI=re[idx]*cpi+im[idx]*cpr;
            const uR=re[j+k],uI=im[j+k];
            re[j+k]=uR+vR; im[j+k]=uI+vI;
            re[idx]=uR-vR; im[idx]=uI-vI;
            const npr=cpr*wrr-cpi*wii;
            cpi=cpr*wii+cpi*wrr;
            cpr=npr;
          }
        }
      }
      if(invert){
        for(let i=0;i<n;i++){ re[i]/=n; im[i]/=n; }
      }
    };
    fft(wr,wi,false);
    fft(yr,yi,false);

    let wMax2=0;
    for(let m=0;m<n;m++){
      const m2=wr[m]*wr[m]+wi[m]*wi[m];
      if(m2>wMax2) wMax2=m2;
    }
    const eps=(a*a+1e-6)*wMax2;

    const xr=new Float64Array(n),xi=new Float64Array(n);
    for(let m=0;m<n;m++){
      const m2=wr[m]*wr[m]+wi[m]*wi[m]+eps;
      const Hr=wr[m]/m2;
      const Hi=-wi[m]/m2;
      xr[m]=yr[m]*Hr-yi[m]*Hi;
      xi[m]=yr[m]*Hi+yi[m]*Hr;
    }
    fft(xr,xi,true);

    // Interpolate the two half-height crossings of the symmetric source.
    let j=half+1;
    while(j<n && w[j]>0.5) j++;
    const halfWidth=j-1-half+(w[j-1]-0.5)/(w[j-1]-w[j]);
    const fwhmMs=2*halfWidth*dt*1000;
    const separationOf=trace=>{
      const mid=(i1+i2)/2;
      function peak(c,side){
        let k=-1;
        for(let i=Math.ceil(c-halfWidth);i<=Math.floor(c+halfWidth);i++){
          if((i-mid)*side<=0 || trace[i]<=0) continue;
          if(trace[i]>trace[i-1] && trace[i]>=trace[i+1] && (k<0 || trace[i]>trace[k])) k=i;
        }
        return k;
      }
      const p=peak(i1,-1), q=peak(i2,1);
      if(p<0 || q<0 || q-p<2) return 0;
      let valley=Infinity;
      for(let i=p+1;i<q;i++) valley=Math.min(valley,trace[i]);
      return Math.max(0,Math.min(1,1-valley/Math.min(trace[p],trace[q])));
    };
    const rawSep=separationOf(yRaw), separation=separationOf(xr);
    const status=v=>v>=0.05?L("双峰","two peaks"):L("未分开","unresolved");

    let err=0,normTot=0;
    const clean = Float64Array.from(s), cleanI=new Float64Array(n);
    fft(clean,cleanI,false);
    for(let m=0;m<n;m++){
      const m2=wr[m]*wr[m]+wi[m]*wi[m]+eps;
      const a=clean[m],b=cleanI[m];
      clean[m]=(a*wr[m]+b*wi[m])/m2;
      cleanI[m]=(b*wr[m]-a*wi[m])/m2;
    }
    fft(clean,cleanI,true);
    for(let i=0;i<n;i++){
      err+=(xr[i]-clean[i])**2;
      normTot+=clean[i]**2;
    }
    const recoverErr=Math.sqrt(err/Math.max(1e-9,normTot))*100;

    const step=1;
    const rawPts=[],invPts=[];
    const iStart=Math.max(0,Math.round((t0-0.05)/dt));
    const iEnd=Math.min(n-1,i2+Math.round(0.05/dt));
    for(let i=iStart;i<=iEnd;i+=step){
      const tt=i*dt*1000;
      rawPts.push([tt,yRaw[i]]);
      invPts.push([tt,xr[i]]);
    }

    const yMax=Math.max(1.1,...rawPts.map(p=>Math.abs(p[1])*1.12),...invPts.map(p=>Math.abs(p[1])*1.12));
    const metrics=[
      [L("子波半高宽","Wavelet FWHM"),fwhmMs.toFixed(2),"ms"],
      [L("原始道","Raw trace"),status(rawSep),""],
      [L("反褶积道","Deconvolved trace"),status(separation),""],
      [L("带限相对误差","Band-limited error"),recoverErr.toFixed(1),"%"]
    ];
    const insight=L(
      `反射相隔 ${d} ms。原始道${status(rawSep)}（分离度 ${rawSep.toFixed(3)}），反褶积道${status(separation)}（${separation.toFixed(3)}）。判据为两个正峰之间的振幅至少比较小峰低 5%。相对于同一阻尼下无噪声反褶积结果，全道 L² 误差约 ${recoverErr.toFixed(1)}%。`,
      `At ${d} ms spacing, the raw trace is classified as ${status(rawSep)} (separation ${rawSep.toFixed(3)}) and the deconvolved trace as ${status(separation)} (${separation.toFixed(3)}). The dip must reach at least 5% of the smaller positive peak. The full-trace L² error is ${recoverErr.toFixed(1)}% relative to noise-free deconvolution with the same damping.`
    );

    return {
      metrics,
      insight,
      chart:{
        x:L("双程时间 (ms)","Two-way time (ms)"),
        y:L("振幅（归一化）","Amplitude (normalized)"),
        series:[
          {name:L("原始剖面","Raw"),points:rawPts,color:"#2563eb"},
          {name:L("反褶积","Deconvolved"),points:invPts,color:"#db602a"}
        ],
        markers:[
          {x:100,y:yRaw[i1],label:L("原始 t₁","Raw t₁")},
          {x:100+d,y:yRaw[i2],label:L("原始 t₂","Raw t₂")}
        ],
        xlim:[50,150+d],
        ylim:[-yMax,yMax]
      },
      paint(g){
        g.rect(0,0,600,320,"#ffffff");

        g.rect(20,18,180,100,"#edf4ff");
        g.text(110,34,L("子波 w(t)","Wavelet w(t)"),"#192f4b",16);
        const bx=28,by=44,bwt=164,bh=58;
        g.line(bx,by+bh/2,bx+bwt,by+bh/2,"#c0cbd8",2);
        const wpts=[];
        const wStep=1;
        for(let i=0;i<n;i+=wStep){
          const px=bx+(i/(n-1))*bwt;
          const py=by+bh/2-w[i]*bh*0.4;
          wpts.push([px,py]);
        }
        g.path(wpts,"#2563eb",2.5,"none");

        g.rect(20,128,180,42,"#edf4ff");
        g.text(110,142,L("反射系数 r(t)","Reflectivity r(t)"),"#192f4b",16);
        const rx1=bx+(i1/(n-1))*bwt;
        const rx2=bx+(i2/(n-1))*bwt;
        g.line(rx1,156,rx1,164,"#854bc7",3);
        g.line(rx2,156,rx2,164,"#854bc7",3);

        g.rect(20,180,180,122,"#f0f5f9","#c0cbd8",2);
        g.text(110,196,L("层状模型","Layered model"),"#192f4b",16);
        const yA=224, yB=yA+Math.max(14,Math.round(d/50*56));
        g.line(116,yA,192,yA,"#db602a",2);
        g.line(116,yB,192,yB,"#854bc7",2);
        g.text(30,yA-5,L("界面 1","Top"),"#b74d20",16,"left");
        g.text(30,yB+5,L("界面 2","Base"),"#7941bd",16,"left");

        const px0=220,pw=360;
        g.rect(px0,18,pw,110,"#edf4ff");
        g.text(px0+pw/2,32,L("原始 + 噪声","Raw + noise"),"#192f4b",16);
        let ymax=1e-6;
        for(let i=iStart;i<=iEnd;i++) ymax=Math.max(ymax,Math.abs(yRaw[i]));
        const yp=[];
        const pStep=Math.max(1,Math.floor((iEnd-iStart)/140));
        for(let i=iStart;i<=iEnd;i+=pStep){
          const px=px0+((i-iStart)/(iEnd-iStart))*pw;
          yp.push([px,83-yRaw[i]/ymax*39]);
        }
        g.path(yp,"#2563eb",2,"none");

        g.rect(px0,138,pw,116,"#fff3ea");
        g.text(px0+pw/2,152,L("维纳反褶积","Wiener deconvolution"),"#192f4b",16);
        let xmax=1e-6;
        for(let i=iStart;i<=iEnd;i++) xmax=Math.max(xmax,Math.abs(xr[i]));
        const xp=[];
        for(let i=iStart;i<=iEnd;i+=pStep){
          const px=px0+((i-iStart)/(iEnd-iStart))*pw;
          xp.push([px,206-xr[i]/xmax*39]);
        }
        g.path(xp,"#db602a",2,"none");

        const lx1=px0+((i1-iStart)/(iEnd-iStart))*pw;
        const lx2=px0+((i2-iStart)/(iEnd-iStart))*pw;
        g.line(lx1,165,lx1,246,"#854bc7",2,true);
        g.line(lx2,165,lx2,246,"#854bc7",2,true);

        g.text(px0+pw/2,272,L(`分离度 · 原始 ${rawSep.toFixed(2)} → 反褶积 ${separation.toFixed(2)}`,"Separation · raw "+rawSep.toFixed(2)+" → inverse "+separation.toFixed(2)),"#008678",16);
      }
    };
  },
  quiz:{
    q:L("两个反射的时差略大于单个 Ricker 子波半高宽时，怎样判断当前道上能否看到双峰？","If the reflection spacing slightly exceeds the FWHM of a single Ricker wavelet, how can you tell whether a trace shows two peaks?"),
    options:[L("在该道上检查两个正峰及其间的谷深","Check the two positive maxima and the dip between them on that trace"),L("时差大于半高宽就一定有双峰","Any spacing greater than the FWHM guarantees two peaks"),L("只需查看阻尼参数","Read the damping parameter alone")],
    correct:0,
    why:L("半高宽描述单个子波。两个子波叠加后仍可能在中点形成单峰，噪声和滤波也会改变峰形。应分别检查原始道和反褶积道。","FWHM describes one wavelet. Two overlapping wavelets can still produce a single central maximum. Noise and filtering also reshape peaks, so inspect the raw and deconvolved traces separately.")
  }
}));

;
register("7.4", L => ({
  question:L("偏移如何把绕射双曲线收敛为真实绕射点？","How does migration focus a diffraction hyperbola back to its source?"),
  intro:L("地下点绕射体在零炮检距剖面上铺成双曲线，掩盖真实位置。调深度、偏移速度与孔径，观察沿双曲线叠回顶点时同相叠加的聚焦效果，以及错速造成的散焦。","A buried point diffractor spreads into a hyperbola on a zero-offset section. Vary depth, migration velocity and aperture to see how stacking along the hyperbola focuses energy at its apex, and how velocity error defocuses it."),
  formula:L("t(x) = √[(2z/v)² + (2x/v)²] = 2√(z² + x²)/v","t(x) = √[(2z/v)² + (2x/v)²] = 2√(z² + x²)/v"),
  derivation:L("绕射点位于水平坐标 x=0、深度 z，零炮检距双程到时 t0=2z/v。偏移距 x 处检波器的全程斜距为 2√(z²+x²)，故到时 t(x)=2√(z²+x²)/v，双曲线顶点在 t0、翼部渐近斜率 2/v。偏移沿该轨迹把子波叠加到真实中心 x=0，使用错误速度 vm 时轨迹曲率改变，子波不同相、峰值降低并产生散焦。","A diffractor at horizontal position x=0 and depth z has zero-offset two-way time t0 = 2z/v. The full slant path to a receiver at offset x is 2√(z²+x²), giving t(x)=2√(z²+x²)/v: a hyperbola with apex t0 and asymptotic wing slope 2/v. Migration sums wavelets along this curve back to the true center x=0. With the wrong velocity vm, the curve's curvature changes, wavelets add out of phase, and the peak weakens and defocuses."),
  limits:L("假设常速、零炮检距记录与点绕射体；横向变速、多次波、有限带宽与陡倾界面会使双曲线拖尾、归位不完全，需更大偏移孔径。偏移叠加时，速度误差使同相轴散焦，不能精确归位。","Assumes constant velocity, zero-offset data and a point diffractor. Lateral velocity variation, multiples, finite bandwidth and steep dips leave tails or incomplete focusing, requiring larger aperture. When stacking migration, velocity error destroys phase alignment and defocuses the image."),
  steps:[
    L("设 z=0.8 km、真实速度 v=2 km/s，偏移速度 vm 也取 2 km/s，核对顶点 t0=0.8 s；孔径 a=3 km 时翼部到时约 3.10 s，可见翼部明显拉长。","Set z=0.8 km, v=2 km/s and vm=2 km/s; check apex t0=0.8 s. At aperture 3 km the wing arrival is about 3.10 s, showing clear stretch."),
    L("固定 z=1.0 km、v=2 km/s，把 vm 从 1.5 升到 4 km/s：正确 vm=2 时叠加峰值最大，错速使峰值降低、散焦变宽，验证速度对偏移聚焦的关键作用。","Fix z=1.0 km, v=2 km/s, raise vm from 1.5 to 4 km/s: the stack peak is maximized at the correct vm=2; wrong velocities reduce the peak and broaden the focus, verifying the role of velocity in migration."),
    L("调孔径 a=0.5 与 3 km 并保持 vm=v：此时各道相位对齐，聚焦质量恒为1.000，孔径不改变峰值；孔径主要改变成像横向分辨率与旁瓣，小孔径会使绕射尾巴残留、横向变宽。","Compare aperture a=0.5 and 3 km with vm=v: phases align at every trace, so focus quality stays 1.000 and aperture does not change the peak; aperture mainly changes lateral resolution and side lobes—small aperture leaves diffraction tails and widens the image.")],
  notes:[
    L("惠更斯原理把波前每一点看作次级子波源，下一时刻波前是这些子波的公切包络。点绕射体向四周辐射球面波，零炮检距剖面沿双曲线采样；偏移就是把这些散开的子波沿等时轨迹重新聚回真实点，等价于波场向下延拓。","Huygens’ principle treats each wavefront point as a secondary source; the next wavefront is the common tangent envelope of these wavelets. A point diffractor radiates spherical waves sampled along a hyperbola on zero-offset sections; migration regathers these scattered wavelets back to the true point, equivalent to downward continuation."),
    L("双曲线 t=2√(z²+x²)/v 的顶点 t0=2z/v 直接给深度，翼部斜率随 x 增大趋近 2/v，曲率随深度减小：浅点弯得厉害、深点平缓。偏移速度过大时，所沿叠加轨迹曲率偏小、双曲线变浅，子波在真实顶点附近不同相叠加，形成散焦。","The hyperbola t=2√(z²+x²)/v has apex t0=2z/v for depth; its wings approach slope 2/v, and curvature decreases with depth: shallow diffractors bend sharply, deep ones flatten. Too large a migration velocity flattens the stack trajectory, causing wavelets near the true apex to add out of phase and defocus."),
    L("孔径决定参与叠加的翼部范围：孔径越大，聚焦越尖锐、陡倾构造归位越好，但过多噪声和多次波也被收进来。频率-波数偏移在波数域相移回传波场，速度快但对横向变速敏感。本实验用候选点沿整条双曲线、按真实往返时提取子波的叠加峰值来衡量聚焦质量。","Aperture controls how much of the flank contributes to the stack: larger aperture sharpens focusing and restores steep events, but admits noise and multiples. Frequency-wavenumber migration phase-shifts the wavefield in the wavenumber domain, fast but sensitive to lateral velocity. Here, focus quality is measured by stacking wavelets extracted along the full hyperbola at the correct two-way times.")],
  controls:[
    {id:"z",label:L("绕射点深度","Diffractor depth"),unit:"km",min:0.2,max:1.5,step:0.05,value:0.8},
    {id:"v",label:L("真实速度","True velocity"),unit:"km/s",min:1.5,max:4,step:0.1,value:2},
    {id:"vm",label:L("偏移速度","Migration velocity"),unit:"km/s",min:1.5,max:4,step:0.1,value:2},
    {id:"a",label:L("偏移孔径","Aperture"),unit:"km",min:0.5,max:3,step:0.1,value:2}
  ],
  presets:[
    {label:L("正确聚焦","Correct focus"),values:{z:0.8,v:2,vm:2,a:2}},
    {label:L("速度偏高散焦","High-velocity defocus"),values:{z:1.0,v:2,vm:3,a:2.5}},
    {label:L("深部宽孔径","Deep wide aperture"),values:{z:1.4,v:3,vm:3,a:3}}
  ],
  scene:L("偏移速度叠加聚焦示意","Migration velocity stack focusing"),
  plot:L("零炮检距绕射与偏移轨迹","Zero-offset diffraction and migration paths"),
  animate:true,
  compute({z,v,vm,a},t){
    const t0 = 2*z/v;
    const amax = Math.max(0.1,a);
    const n = 100;
    const pts = [];
    for(let i=0;i<=n;i++){
      const x = -amax + 2*amax*i/n;
      pts.push([x, 2*Math.sqrt(z*z + x*x)/v]);
    }
    const wingArr = pts[n][1];
    const nw = 121;
    const ricker=dt=>{
      const w=(Math.PI*8*dt)**2;
      return (1-2*w)*Math.exp(-w);
    };
    let stackAmp = 0;
    for(let k=0;k<nw;k++){
      const xk = -amax + 2*amax*k/(nw-1);
      const tmig = 2*Math.sqrt(z*z + xk*xk)/vm;
      const ttrue = 2*Math.sqrt(z*z + xk*xk)/v;
      const w = ricker(tmig-ttrue);
      stackAmp += w;
    }
    const focusRatio = Math.abs(stackAmp / nw);
    const t0m = 2*z/vm;
    const depthFromVm = vm * t0 / 2;
    const depthErr = depthFromVm - z;
        return {
      metrics:[
        [L("真实顶点 t0","True apex t0"),t0.toFixed(2),"s"],
        [L("翼部最大到时","Wing max time"),wingArr.toFixed(2),"s"],
        [L("聚焦质量","Focus quality"),focusRatio.toFixed(3),""]
      ],
      insight:L("z="+z.toFixed(2)+" km、真实 v="+v.toFixed(1)+" km/s，偏移速度 vm="+vm.toFixed(1)+" km/s，孔径 "+amax.toFixed(1)+" km。聚焦质量取沿试算轨迹的 8 Hz 雷克子波平均振幅绝对值，正确速度时为 1.000；当前聚焦质量 "+focusRatio.toFixed(3)+"，表观深度偏差 "+(Math.abs(depthErr)<5e-4?"0.000":(depthErr>=0?"+":"")+depthErr.toFixed(3))+" km。","z="+z.toFixed(2)+" km, true v="+v.toFixed(1)+" km/s, vm="+vm.toFixed(1)+" km/s, aperture "+amax.toFixed(1)+" km. Correct velocity gives focus quality ≈1.000; current focus quality "+focusRatio.toFixed(3)+" with apparent depth error "+(Math.abs(depthErr)<5e-4?"0.000":(depthErr>=0?"+":"")+depthErr.toFixed(3))+" km."),
      chart:{
        x:L("水平偏移 x (km)","Horizontal offset x (km)"),
        y:L("双程到时 t (s)","Two-way time t (s)"),
        series:[
          {name:L("真实双曲线","True hyperbola"),points:pts,color:"#2563eb"},
          {name:L("偏移轨迹","Migration curve"),points:(()=>{const q=[];for(let i=0;i<=n;i++){const x=-amax+2*amax*i/n;q.push([x,2*Math.sqrt(z*z+x*x)/vm]);}return q;})(),color:"#008678",dash:true},
        ],
        markers:[{x:0,y:t0,label:L("真实 t0","True t0")}],
        xlim:[-amax-0.1,amax+0.1],
        ylim:[0,Math.max(wingArr*1.08,t0m*1.1,2*Math.sqrt(z*z+amax*amax)/vm*1.08,0.6)]
      },
      paint(g){
        const X0=70,X1=560,Y0=270,Y1=40;
        const amaxL=Math.max(0.1,a);
        const t0L=2*z/v;
        const wingL=2*Math.sqrt(z*z+amaxL*amaxL)/v;
        const t0mig=2*z/vm;
        const sx=(X1-X0)/(2*amaxL+0.2);
        const wingMigL=2*Math.sqrt(z*z+amaxL*amaxL)/vm;
        const sy=(Y0-Y1)/(Math.max(wingL*1.08,t0mig*1.1,wingMigL*1.08,0.6));
        g.line(X0,Y0,X1,Y0,"#192f4b",2);
        g.line(X0,Y0,X0,Y1,"#192f4b",2);
        g.text(X0+4,Y0+18,L("x (km)","x (km)"),"#192f4b",16,"left");
        g.text(X0-2,Y1-2,L("t (s)","t (s)"),"#192f4b",16,"left");
        const ox=300, oy=Y0;
        const hyp=[];
        for(let i=0;i<=80;i++){
          const xf=-amaxL+2*amaxL*i/80;
          const tf=2*Math.sqrt(z*z+xf*xf)/v;
          hyp.push([ox+xf*sx,oy-tf*sy]);
        }
        g.path(hyp,"#2563eb",2,false,false);
        const hypm=[];
        for(let i=0;i<=80;i++){
          const xf=-amaxL+2*amaxL*i/80;
          const tf=2*Math.sqrt(z*z+xf*xf)/vm;
          hypm.push([ox+xf*sx,oy-tf*sy]);
        }
        g.path(hypm,"#008678",2,false,true);
        const apx=ox, apy=oy-t0L*sy;
        g.circle(apx,apy,5,"#db602a","#db602a",2);
        g.text(apx+8,apy-8,L("真实 t0","t0 true"),"#db602a",16,"left");
        const apm=oy-t0mig*sy;
        g.circle(apx,apm,4,"#854bc7","#854bc7",2);
        g.text(apx+8,apm+16,L("vm 视顶点","vm apex"),"#854bc7",16,"left");
        const phase=0.5+0.5*Math.sin(2*Math.PI*(t-0.25));
        for(let i=0;i<=10;i++){
          const frac=i/10;
          const xf=-amaxL+2*amaxL*frac;
          const ttrue=2*Math.sqrt(z*z+xf*xf)/v;
          const tmig=2*Math.sqrt(z*z+xf*xf)/vm;
          const dt=Math.abs(ttrue-tmig);
          const amp=Math.abs(ricker(dt));
          const px=ox+xf*sx, py=oy-ttrue*sy;
          const rad=2+5*amp*(0.6+0.4*phase);
          g.circle(px,py,rad,"rgba(37,99,235,0.10)","#2563eb",2);
        }
        g.line(ox-amaxL*sx,oy+12,ox+amaxL*sx,oy+12,"#854bc7",2,true);
        g.text(ox,oy+26,L("孔径 a","aperture a"),"#854bc7",16,"center");
        g.text(60,50,L("蓝: 真实  青虚: 偏移轨迹  橙: 顶点  紫: 视顶点","blue: true  teal dash: vm  orange: apex  purple: vm apex"),"#243754",16,"left");
      }
    };
  },
  quiz:{
    q:L("点绕射体深度 z=0.8 km、真实速度 v=2 km/s，偏移速度 vm=2 km/s、孔径 a=3 km。翼部最大偏移距处双程到时约多少？","A point diffractor at z=0.8 km has v=2 km/s, vm=2 km/s and aperture a=3 km. What is the approximate two-way time at the maximum offset?"),
    options:[L("3.10 s","3.10 s"),L("1.55 s","1.55 s"),L("0.80 s","0.80 s")],
    correct:0,
    why:L("t=2√(z²+x²)/v=2×√(0.64+9)/2=√9.64≈3.105 s；其他选项误用了单程时间或只取顶点 t0。","t=2√(z²+x²)/v=2×√(0.64+9)/2=√9.64≈3.105 s; the others wrongly use one-way time or only the apex t0.")
  }
}));

;
register("7.5", L => ({
  question:L("静校正如何改变速度谱峰位？","How does a static shift move the velocity-spectrum peak?"),
  intro:L("近地表低速层使各道整体延迟若干毫秒，反射同相轴在时间轴上平移；恒定整体延迟不改变道间相对时差。这里用相似系数沿速度扫描合成数据，观察延迟如何降低并偏移谱峰，以及校正后如何回到真实速度。","Near-surface low-velocity layers delay whole traces by milliseconds, shifting reflections in time; a uniform delay leaves intertrace moveout unchanged. We synthesize data and scan semblance over velocity to see how delay lowers and shifts the peak, and how correction restores the true velocity."),
  formula:"t(x)=√(t0²+x²/v²),  S(v)=Σ_w(Σ_i u_i)²/(N Σ_wΣ_i u_i²)",
  derivation:L("各道到时为 √(t₀²+x²/v²)+δ。未校正时用观测截距 t₀+δ 构造试算双曲线，校正后扣除 δ 并用 t₀。取试算到时附近相同的短窗计算相似系数 S。即使所有道平移相同，平方后的走时仍多出随偏移变化的交叉项，未校正的速度谱峰可能偏移。","Arrivals follow √(t₀²+x²/v²)+δ. The uncorrected scan fits a hyperbola using observed intercept t₀+δ. Remove δ and use t₀ for the corrected scan. Semblance uses equal short windows around trial arrivals. Even a uniform delay adds an offset-dependent cross term in squared time, so the uncorrected peak can shift."),
  limits:L("单一水平反射界面，真速度 2.5 km/s，t₀=0.35 s。采用固定合成扰动、0.02 km/s 扫描步长和局部平移，不模拟动校正拉伸。","One horizontal reflector, speed 2.5 km/s and t₀=0.35 s. The scan uses fixed synthetic perturbations, 0.02 km/s steps and local shifts, ignoring NMO stretch."),
  steps:[
    L("设延迟和噪声均为零，观察两条曲线在 2.50 km/s 同时达到 1。","With no delay or noise, verify both scans reach 1 at 2.50 km/s."),
    L("加 40 ms 统一延迟，比较校正前后峰位。逐步增加噪声，观察峰高变化。","Add 40 ms to every trace. Compare both peak velocities, then increase noise to examine peak heights.")
  ],
  notes:[L("统一延迟保持道间相对时差。若已知原始 t₀ 并显式拟合常量平移，则无噪声时仍可恢复真速度。","A common delay preserves relative lags. With known original t₀ and a separately modelled time shift, noise-free data still recover the true velocity.")],
  controls:[
    {id:"v",label:L("扫描速度","Scan velocity"),unit:"km/s",min:1.8,max:3.4,step:0.05,value:2.5},
    {id:"st",label:L("静校正延迟","Static delay"),unit:"ms",min:0,max:80,step:5,value:0},
    {id:"n",label:L("道数","Trace count"),unit:"",min:8,max:48,step:4,value:24},
    {id:"no",label:L("噪声水平","Noise level"),unit:"",min:0,max:20,step:1,value:4}
  ],
  presets:[
    {label:L("无静校正","No statics"),values:{v:2.5,st:0,n:24,no:0}},
    {label:L("40 ms 静校正","40 ms statics"),values:{v:2.8,st:40,n:24,no:6}}
  ],
  scene:L("同相轴对齐与相似系数扫描示意","Event alignment and semblance scan"),
  plot:L("相似系数随扫描速度变化","Semblance versus scan velocity"),
  animate:false,
  compute({v,st,n,no},t){
    const VT=2.5, T0=0.35, DT=0.004, NT=180, F0=25;
    const delta=(i)=>st/1000;
    const amp=no*0.02;
    const traces=[];
    for(let i=0;i<n;i++){
      const x=2*i/(n-1);
      const tarr=Math.sqrt(T0*T0+x*x/(VT*VT));
      const g=[];
      const ph=i*7.31+1.7;
      for(let j=0;j<NT;j++){
        const tt=j*DT;
        const d=tt-tarr;
        const w=Math.exp(-(d*d)/(2*0.0004))*Math.cos(2*Math.PI*F0*d);
        const nz=amp*(Math.sin(tt*811+ph)*0.6+Math.cos(tt*517+ph*0.37)*0.4);
        g.push(w+nz);
      }
      traces.push(g);
    }
    function semb(vel,uncorrected=false){
      const win=12, wc=Math.round(T0/DT);
      const jStart=wc-win, jEnd=wc+win+1;
      const offset=uncorrected?st/1000:0;
      let sumOverWindow=0, sumEnergy=0;
      for(let j=jStart;j<jEnd;j++){
        let s=0, e=0;
        for(let i=0;i<n;i++){
          const x=2*i/(n-1);
          const tau=Math.sqrt((T0+offset)**2+x*x/(vel*vel));
          const dtau=tau-Math.sqrt(T0*T0+x*x/(VT*VT))-offset;
          const d=(j-wc)*DT+dtau;
          const val=Math.exp(-d*d/.0008)*Math.cos(2*Math.PI*F0*d)+amp*Math.sin(i*7.31+j*1.72);
          s+=val;
          e+=val*val;
        }
        sumOverWindow+=s*s;
        sumEnergy+=e;
      }
      return sumEnergy>1e-12 ? sumOverWindow/(n*sumEnergy) : 0;
    }
    const ptsS=[],ptsBefore=[];
    let peakV=1.8, peakS=-1;
    for(let vv=1.8;vv<=3.4001;vv+=0.02){
      const s=semb(vv);
      ptsBefore.push([+vv.toFixed(3),+semb(vv,true).toFixed(4)]);
      ptsS.push([+vv.toFixed(3), +s.toFixed(4)]);
      if(s>peakS){peakS=s;peakV=vv;}
    }
    const [vBefore,sBefore]=ptsBefore.reduce((a,b)=>a[1]>=b[1]?a:b);
    const ssCur=semb(v);
    const errPct=Math.abs(peakV-VT)/VT*100;
    const i0=0, i1=Math.min(1,n-1);
    function corr(a,b,off){
      let c=0, na=0, nb=0;
      const w1=Math.round((T0-0.04)/DT), w2=Math.round((T0+0.04)/DT);
      for(let j=w1;j<w2;j++){
        const k=j+off;
        if(k>=0&&k<NT){ c+=a[j]*b[k]; na+=a[j]*a[j]; nb+=b[k]*b[k]; }
      }
      return na*nb>1e-12 ? c/Math.sqrt(na*nb) : 0;
    }
    const kShift=0;
    let best=-2, bestOff=0;
    for(let k=-30;k<=30;k++){
      const cc=corr(traces[i0],traces[i1],kShift+k);
      if(cc>best){best=cc;bestOff=kShift+k;}
    }
    const lagMs=Math.abs(bestOff)*DT*1000;
    const metrics=[
      [L("校正后峰速","Corrected peak"), peakV.toFixed(2), "km/s"],
      [L("校正前峰速","Raw peak"), vBefore.toFixed(2), "km/s"],
      [L("道间时差","Intertrace lag"), lagMs.toFixed(1), "ms"]
    ];
    const corrNote=L("校正前 "+vBefore.toFixed(2)+" km/s (S="+sBefore.toFixed(2)+")，校正后","Before "+vBefore.toFixed(2)+" km/s (S="+sBefore.toFixed(2)+"), after correction");
    const insight=L(
      `${corrNote}：相似系数在 ${peakV.toFixed(2)} km/s 处取极大值 ${peakS.toFixed(2)}，相对真速度 2.5 km/s 的误差 ${errPct.toFixed(1)}%，首两道时差约 ${lagMs.toFixed(1)} ms。所选速度 ${v.toFixed(2)} km/s 处 S=${ssCur.toFixed(2)}。`,
      `${corrNote}: semblance peaks at ${peakV.toFixed(2)} km/s with value ${peakS.toFixed(2)}, an error of ${errPct.toFixed(1)}% from the true 2.5 km/s, and the first-pair lag is about ${lagMs.toFixed(1)} ms. At the selected velocity ${v.toFixed(2)} km/s, S=${ssCur.toFixed(2)}.`
    );
    return {
      metrics,
      insight,
      chart:{
        x:L("扫描速度 (km/s)","Scan velocity (km/s)"),
        y:L("相似系数","Semblance"),
        xlim:[1.8,3.4],ylim:[0,1],
        series:[{name:L("校正后","Corrected"),points:ptsS,color:"#008678"},{name:L("校正前","Uncorrected"),points:ptsBefore,color:"#db602a",dash:true}],
        markers:[{x:+peakV.toFixed(2),y:+peakS.toFixed(3),label:L("峰","Peak")}]
      },
      paint(g){
        const Lp=32, Rp=576, W=Rp-Lp;
        const top1=30, bot1=140;
        const top2=188, bot2=296;
        g.text(Lp,22,L("校正前","Before statics"),"#192f4b",16,"left");
        g.text(Lp,180,L("校正后","After statics"),"#192f4b",16,"left");
        g.rect(Lp,top1,W,10,"#edf4ff","none");
        g.rect(Lp,top2,W,10,"#edf4ff","none");
        const nx=Math.min(n,48);
        const spacing=W/(nx-1);
        const xs=(i)=>Lp+ i*spacing;
        const ymap=(tt,top,bot)=>{
          const tmin=0.24, tmax=1.00;
          return top+(tt-tmin)/(tmax-tmin)*(bot-top);
        };
        for(let i=0;i<n;i++){
          const x=2*i/(n-1);
          const tarr=Math.sqrt(T0*T0+x*x/(VT*VT));
          const y1=ymap(tarr+delta(i),top1,bot1);
          g.line(xs(i), bot1, xs(i), y1, "#db602a", 2);
          g.circle(xs(i), y1, 2.5, "#db602a", "none");
          const y2=ymap(tarr,top2,bot2);
          g.line(xs(i), bot2, xs(i), y2, "#008678", 2);
          g.circle(xs(i), y2, 2.5, "#008678", "none");
        }
        if(st>0.5){
          g.text(Rp-4,top1+16,L("延迟 "+st.toFixed(0)+" ms","delay "+st.toFixed(0)+" ms"),"#db602a",16,"right");
        } else {
          g.text(Rp-4,top1+16,L("无延迟","no delay"),"#008678",16,"right");
        }
        g.text(Rp-4,top2+16,"δ = 0 ms","#008678",16,"right");
      }
    };
  },
  quiz:{
    q:L("噪声为零，各道延迟 40 ms。用观测截距 t₀+δ 扫描未经校正的道集，谱峰相对真速度 2.5 km/s 会怎样？","With no noise and a common 40 ms delay, how does the peak change if the raw scan uses observed intercept t₀+δ?"),
    options:[
      L("偏向较低速度","Shifts toward lower velocity"),
      L("偏向较高速度","Shifts toward higher velocity"),
      L("恒定为 2.5 km/s","Stays exactly at 2.5 km/s")
    ],
    correct:0,
    why:L("t_obs²(x)−t_obs²(0)=x²/v²+2δ[t(x)−t₀]。正延迟令右侧增大，按 x²/v_fit² 拟合得到偏低的速度。扣除延迟后可恢复真速度。","t_obs²(x)−t_obs²(0)=x²/v²+2δ[t(x)−t₀]. Positive delay increases this difference, so fitting x²/v_fit² gives a lower speed. Removing the delay restores the true speed.")
  }
}));

;
register("7.6", L => ({
  question:L("Ps 转换波到时怎样约束地壳厚度与波速比？","How does the Ps arrival time constrain crustal thickness and Vp/Vs?"),
  intro:L("远震 P 波斜入射到地壳底部，在 Moho 面转换出 S 波上行到台站，形成径向接收函数上的 Ps 正峰。测出 Ps 与直达 P 的到时差，并配合慢度 p，可反推地壳厚度 H 和波速比 κ；读图时看 Ps 峰位如何随 H 与 κ 移动。","A teleseismic P wave arriving obliquely converts to S at the Moho and travels up to the station, giving a positive Ps peak on the radial receiver function. Measuring the Ps–P delay together with slowness p lets us invert crustal thickness H and Vp/Vs κ; watch how the Ps peak shifts with H and κ."),
  formula:L("t_Ps = H·[√(κ²/v_P² − p²) − √(1/v_P² − p²)]，η = √(1/v² − p²)","t_Ps = H·[√(κ²/v_P² − p²) − √(1/v_P² − p²)], η = √(1/v² − p²)"),
  derivation:L("远震 P 波以水平慢度 p 入射，在深度 H 的 Moho 面转为 S 波。层内 P、S 垂直慢度分别为 η_P=√(1/v_P²−p²)、η_S=√(1/v_S²−p²)，相对直达 P 的延迟 t_Ps=H(η_S−η_P)。用 κ=v_P/v_S 消去 v_S，固定 v_P=6.3 km/s 得公式。本节据此生成径向接收函数并把 Ps 峰位画在波形上，再用两个慢度的到时检验能否解耦厚度与波速比。多次波按照常规符号约定：Ps 和 PpPs 峰为正，PpSs+PsPs 复合峰为负。","A teleseismic P wave enters with horizontal slowness p and converts to S at the Moho at depth H. The in-layer vertical slownesses of P and S are η_P=√(1/v_P²−p²) and η_S=√(1/v_S²−p²); the delay relative to direct P is t_Ps=H(η_S−η_P). Eliminating v_S via κ=v_P/v_S with v_P fixed at 6.3 km/s yields the formula. Here it builds the radial receiver function, places the Ps peak, and tests whether two-slowness delays separate thickness from Vp/Vs. Multiples follow the usual sign convention: Ps and PpPs peaks are positive, while the PpSs+PsPs composite peak is negative."),
  limits:L("假设单层均匀地壳、平 Moho、固定 v_P=6.3 km/s，仅示意主要转换与多次波，振幅非定量；Ps 峰可辨识并与 PpPs 分离。p<1/Vp，壳薄或 κ 小使 Ps 更靠近 P，灵敏度下降；p 趋近 1/Vp 时 P 波垂直慢度先趋近零，公式失效，真实倾斜 Moho 与速度梯度会使结果偏离。真实数据需要正则化反褶积。","Assumes a single homogeneous crust, flat Moho, with v_P fixed at 6.3 km/s, only illustrating the main conversions and multiples; amplitudes are not quantitative. The Ps peak is identifiable and separated from PpPs. Since p<1/Vp, a thin crust or small κ moves Ps closer to direct P and reduces resolution; as p approaches 1/Vp, the P vertical slowness vanishes first and the formula fails; dipping Moho and velocity gradients bias the result. Real data require regularized deconvolution."),
  steps:[L("保持 κ=1.75、p=0.06 s/km，把 H 从 35 km 调到 55 km，记录 Ps 峰位由约 4.35 s 增至约 6.83 s，确认延迟与 H 成正比。","Keep κ=1.75, p=0.06 s/km and raise H from 35 to 55 km; record the Ps peak moving from about 4.35 s to 6.83 s, confirming t_Ps scales with H."),
        L("固定 H=35 km，比较 p=0.04 与 0.08 s/km 的 Ps 到时差，验证慢度增大时延迟由约 4.25 s 增至约 4.51 s，说明单独一个 t_Ps 无法定出 H 与 κ。","Fix H=35 km and compare p=0.04 vs 0.08 s/km; verify the Ps delay increases from about 4.25 s to 4.51 s as slowness rises, showing a single t_Ps cannot separate H from κ."),
        L("读取面板的反演 H 与 κ，与滑块设定对照，先检查无噪声是否自洽，再把拾取误差调至 100 ms，查看 H 和 κ 的线性化标准差。","Read the inverted H and κ from the panel, compare with the slider settings, and check consistency with no noise. Raise pick error to 100 ms and examine the linearized standard deviations of H and κ.")],
  notes:[],
  controls:[{id:"H",label:L("地壳厚度","Crustal thickness"),unit:"km",min:20,max:60,step:1,value:35},
            {id:"k",label:L("波速比","Vp/Vs ratio"),unit:"",min:1.6,max:2.0,step:0.01,value:1.75},
            {id:"p",label:L("入射慢度","Ray slowness"),unit:"s/km",min:0.04,max:0.08,step:0.005,value:0.06},
            {id:"a",label:L("转换系数","Conversion amplitude"),unit:"",min:0.05,max:0.35,step:0.01,value:0.18},
            {id:"pick",label:L("拾取误差 σ","Pick error σ"),unit:"ms",min:0,max:200,step:10,value:0}],
  presets:[{label:L("典型大陆地壳","Typical continent"),values:{H:35,k:1.75,p:0.06,a:0.18,pick:0}},
           {label:L("厚地壳高波速比","Thick crust, high ratio"),values:{H:55,k:1.85,p:0.06,a:0.22,pick:0}},
           {label:L("薄地壳低波速比","Thin crust, low ratio"),values:{H:24,k:1.65,p:0.07,a:0.14,pick:0}}],
  scene:L("Moho 转换与上行射线","Moho conversion and upgoing ray"),
  plot:L("径向接收函数与多次波","Radial receiver function and multiples"),
  animate:true,
  compute({H,k,p,a,pick=0}, t){
    const vP=6.3;
    const qP=Math.sqrt(Math.max(1e-12,1/(vP*vP)-p*p));
    const qS=Math.sqrt(Math.max(1e-12,k*k/(vP*vP)-p*p));
    const tPs=H*(qS-qP);
    const tPpPs=H*(qS+qP);
    const tPsPs=H*(2*qS);
    const ampPs=a*3.0;
    const ampPpPs=Math.abs(a)*1.2*Math.exp(-0.04*tPpPs);
    const ampPsPs=-Math.abs(a)*0.6*Math.exp(-0.03*tPsPs);
    const w=0.35;
    const tmax=Math.max(10,tPsPs+3.5);
    const ylimMin=-Math.max(0.9,Math.abs(ampPsPs)*1.6);
    const N=400;
    const sampVal=(x)=>{
      let y=0;
      y+=1.0*Math.exp(-0.5*(x/w)*(x/w));
      y+=ampPs*Math.exp(-0.5*((x-tPs)/(w*0.85))**2);
      y+=ampPpPs*Math.exp(-0.5*((x-tPpPs)/(w*1.4))**2);
      y+=ampPsPs*Math.exp(-0.5*((x-tPsPs)/(w*1.5))**2);
      return y;
    };
    const pts=[];
    for(let i=0;i<=N;i++){const x=tmax*i/N;pts.push([x,sampVal(x)]);}
    const p2=Math.min(0.085,p+0.004);
    const tPs2=H*(Math.sqrt(Math.max(1e-12,k*k/(vP*vP)-p2*p2))-Math.sqrt(Math.max(1e-12,1/(vP*vP)-p2*p2)));
    const tPpPs2=H*(Math.sqrt(Math.max(1e-12,k*k/(vP*vP)-p2*p2))+Math.sqrt(Math.max(1e-12,1/(vP*vP)-p2*p2)));
    const fGeom=(Hi,ki,pp)=>Hi*(Math.sqrt(Math.max(1e-12,ki*ki/(vP*vP)-pp*pp))-Math.sqrt(Math.max(1e-12,1/(vP*vP)-pp*pp)));
    const fGeom2=(Hi,ki,pp)=>Hi*(Math.sqrt(Math.max(1e-12,ki*ki/(vP*vP)-pp*pp))+Math.sqrt(Math.max(1e-12,1/(vP*vP)-pp*pp)));
    const sigma=pick/1000;
    let Hi=30, ki=1.8, stdH=0, stdK=0;
    for(let it=0;it<30;it++){
      const f1=fGeom(Hi,ki,p), f2=fGeom(Hi,ki,p2);
      const g1=fGeom2(Hi,ki,p), g2=fGeom2(Hi,ki,p2);
      const r1=f1-tPs-0.67*sigma, r2=f2-tPs2-1.18*sigma;
      const r3=g1-tPpPs+1.21*sigma, r4=g2-tPpPs2-0.84*sigma;
      const dH=1e-4, dk=1e-4;
      const a11=(fGeom(Hi+dH,ki,p)-f1)/dH, a12=(fGeom(Hi,ki+dk,p)-f1)/dk;
      const a21=(fGeom(Hi+dH,ki,p2)-f2)/dH, a22=(fGeom(Hi,ki+dk,p2)-f2)/dk;
      const b11=(fGeom2(Hi+dH,ki,p)-g1)/dH, b12=(fGeom2(Hi,ki+dk,p)-g1)/dk;
      const b21=(fGeom2(Hi+dH,ki,p2)-g2)/dH, b22=(fGeom2(Hi,ki+dk,p2)-g2)/dk;
      const A=a11*a11+a21*a21+b11*b11+b21*b21;
      const B=a11*a12+a21*a22+b11*b12+b21*b22, C=B;
      const D=a12*a12+a22*a22+b12*b12+b22*b22;
      const det=A*D-B*C;
      if(Math.abs(det)<1e-12) break;
      const R1=a11*r1+a21*r2+b11*r3+b21*r4, R2=a12*r1+a22*r2+b12*r3+b22*r4;
      stdH=sigma*Math.sqrt(D/det); stdK=sigma*Math.sqrt(A/det);
      const dHi=-(D*R1-B*R2)/det;
      const dki=-(-C*R1+A*R2)/det;
      Hi=Math.max(15,Math.min(70,Hi+dHi));
      ki=Math.max(1.5,Math.min(2.1,ki+dki));
    }
    const errH=Math.abs(Hi-H), errK=Math.abs(ki-k);
    return {
      metrics:[[L("Ps 到时","Ps delay"),tPs.toFixed(2),"s"],
               [L("PpPs 到时","PpPs delay"),tPpPs.toFixed(2),"s"],
               [L("反演 H/κ","Inverted H/κ"),Hi.toFixed(1)+" / "+ki.toFixed(3),"km/−"]],
      insight:L(`两组慢度下分别拟合 Ps 与 PpPs 的四个到时。波形保持理想，仅拾取值加入固定扰动。H 偏差 ${errH.toFixed(2)} km，κ 偏差 ${errK.toFixed(3)}。假定拾取独立等精度，线性化 1σ 分别为 ${stdH.toFixed(2)} km、${stdK.toFixed(3)}。零误差仅检验公式自洽。`,`Fit four independent Ps and PpPs picks at two slownesses. Fixed perturbations affect picks only, leaving the trace ideal. Absolute errors in H and κ are ${errH.toFixed(2)} km and ${errK.toFixed(3)}. Linearized 1σ estimates for independent equal-variance picks are ${stdH.toFixed(2)} km and ${stdK.toFixed(3)}. Zero noise tests consistency only.`),
      chart:{x:L("时间 (s)","Time (s)"),y:L("振幅 (归一)","Amplitude (norm.)"),
             series:[{name:L("径向接收函数","Radial RF"),points:pts,color:"#2563eb",dots:false}],
             markers:[{x:tPs,y:sampVal(tPs),label:L("Ps","Ps")},{x:tPpPs,y:sampVal(tPpPs),label:L("PpPs","PpPs")},{x:tPsPs,y:sampVal(tPsPs),label:L("PpSs+PsPs","PpSs+PsPs")}],
             xlim:[0,tmax],ylim:[ylimMin,1.4]},
      paint(g){
        const x0=70, top=42, bot=286;
        const xMoho=top+(H/60)*(bot-top-42);
        g.rect(x0-26,top-14,530,(bot-top)+34,"#f0f5f9");
        g.rect(x0-20,top,504,xMoho-top,"#edf4ff","#2563eb",2);
        g.line(x0-20,xMoho,x0+484,xMoho,"#db602a",3);
        g.text(x0+332,xMoho-19,L("Moho 面","Moho"),"#db602a",16,"center");
        g.line(x0-20,top,x0+484,top,"#192f4b",3);
        const sx=x0+190, sy=top;
        g.rect(sx-12,sy-24,24,24,"#008678","#192f4b",2);
        g.text(sx,sy-30,L("台站","Station"),"#192f4b",16,"center");
        const convX=sx-(xMoho-top)*p/qS, convY=xMoho;
        const incY=xMoho+36, incX=convX-(incY-xMoho)*p/qP;
        g.arrow(incX,incY,convX,convY,"#854bc7",2);
        g.arrow(convX,convY,sx,sy,"#2563eb",3);
        g.circle(convX,convY,7,"#db602a","#192f4b",2);
        g.text(convX+18,convY-14,L("P→S","P→S"),"#db602a",16,"left");
        g.text(x0+18,bot-10,L("入射 P 波","Incident P"),"#854bc7",16,"left");
        g.arrow(sx-(incY-top)*p/qP,incY,sx,sy,"#008678",2);
        const frac=((t%1)+1)%1;
        let dx,dy;
        if(frac<0.35){
          const u=frac/0.35;
          dx=(incX)+(convX-(incX))*u;
          dy=(incY)+(convY-(incY))*u;
        } else {
          const u=(frac-0.35)/0.65;
          dx=convX+(sx-convX)*u;
          dy=convY+(sy-convY)*u;
        }
        g.circle(dx,dy,6,"#192f4b","none",0);
        const hLine=x0+470;
        g.line(hLine,top,hLine,xMoho,"#192f4b",2,true);
        g.line(hLine-8,top,hLine+8,top,"#192f4b",2);
        g.line(hLine-8,xMoho,hLine+8,xMoho,"#192f4b",2);
        g.text(hLine-10,(top+xMoho)/2,"H="+H.toFixed(0)+" km","#192f4b",16,"right");
        g.text(x0+252,bot+14,L("p = "+p.toFixed(3)+" s/km","slowness p = "+p.toFixed(3)+" s/km"),"#192f4b",16,"center");
      }
    };
  },
  quiz:{q:L("若地壳实际偏厚而波速比偏小，仅凭一个慢度的 Ps 到时可能误判为哪种组合？","If the true crust is thicker and Vp/Vs is smaller, what might a single-slowness Ps delay mimic?"),
        options:[L("更薄地壳与更大波速比","Thinner crust with larger Vp/Vs"),
                 L("更薄地壳与更小波速比","Thinner crust with smaller Vp/Vs"),
                 L("厚度与波速比都无法改变到时","Neither H nor κ can change the delay")],
        correct:0,
        why:L("t_Ps 随 H 增大而增大，也随 κ 增大而增大；H 偏厚与 κ 偏小可互补抵销得到相近到时。因此必须结合多个慢度或多次波信息联合约束，才能分离 H 与 κ。","t_Ps grows with H and also with κ; a thicker H and a smaller κ can partially cancel to yield similar delays. Multiple slownesses or multiples are needed to separate H from κ.")}
}));

;
register("7.7", L => ({
  question:L("基尔霍夫叠加怎样把绕射波聚焦成像？","How does Kirchhoff stacking focus diffraction into an image?"),
  intro:L("地下一个绕射点在道集上留下一支双曲线。沿源—成像点—接收站走时把各道振幅取样相加，相位对齐处能量增强，形成亮点。改变孔径、权函数与采样步长，可观察聚焦质量与假象。","A subsurface diffractor leaves a hyperbola on the gather. We sample traces at source–image–receiver travel times and sum: aligned phases add into a bright spot. Aperture, weights and time step reveal focus quality and artifacts."),
  formula:"I(x,z) = Σ w(ξ)·u(ξ, t(ξ,x,z))/Σ w(ξ),  t = (√((x−xₛ)²+z²) + √((x−ξ)²+z²))/v",
  derivation:L("由波动方程格林定理，空间波场可由边界面上的格林函数与法向导数积分重构，即基尔霍夫积分。对道集把每个成像点 (x,z) 的源—成像点—接收站走时 t 处振幅加权相加得偏移像 I；此处令源点在 xₛ=0，接收站横向位置 ξ∈[−A,A]，A 为孔径，v 为常速。绕射点处各道同相相加出现峰值，偏离处相位错开相互抵消。验证方式：把 v 乘以 2 时双曲线走时整体减半、峰值位置不变；固定炮点几何下接收道走时为 (z₀+√(xᵣ²+z₀²))/v，顶点 2z₀/v。","By Green's theorem, the field is rebuilt from boundary values of the Green function and its normal derivative—the Kirchhoff integral. For a gather, at image point (x,z) we sum weighted trace amplitudes at the travel time t from source xₛ=0 to image to receiver ξ∈[−A,A], where A is aperture and v is constant velocity. At the diffractor traces add in phase into a peak; elsewhere they cancel. Check: doubling v halves all travel times and keeps the peak position. For this fixed shot at xₛ=0, receiver travel time is (z₀+√(xᵣ²+z₀²))/v, apex 2z₀/v."),
  limits:L("假设常速均匀介质、单次绕射，忽略几何扩散、倾角因子与导数项，因此是简化绕射叠加成像，不是真实振幅解；横向速度剧烈变化、孔径不足或 dt 粗到与主周期可比时会产生弧状假象与相位误差。","Assumes constant uniform velocity and a single diffraction, ignoring geometric spreading, obliquity and derivative terms, so this is simplified diffraction-stack imaging, not a true-amplitude solution; strong lateral velocity contrast, small aperture, or dt comparable to the wavelet period produces arc artifacts and phase error."),
  steps:[
    L("固定 v=2.5 km/s、z=1.2 km（顶点走时 0.96 s），把孔径由 0.5 km 增至 3 km，看偏移亮点变锐、聚焦比上升，并核对双曲线两翼。","Fix v=2.5 km/s, z=1.2 km (apex 0.96 s); raise aperture 0.5→3 km, watch the migrated spot sharpen and the focus ratio rise while checking the hyperbola wings."),
    L("改用余弦权（ap=3 km），再把 dt 从 4 ms 调到 1 ms，比较旁瓣与采样相位误差的变化。","Switch to cosine weights (ap=3 km), then tighten dt from 4 ms to 1 ms, comparing sidelobes and sampling phase error."),
    L("把 v 从 1.5 调到 4 km/s：确认顶点走时从 1.6 s 缩短到 0.6 s，且亮点横向位置不变。","Sweep v from 1.5 to 4 km/s: confirm apex time drops 1.6 s→0.6 s as 1/v while the spot stays laterally fixed.")
  ],
  notes:[
    L("7.7.1 应用中，固定炮点位于 xₛ=0，深度 z₀=1.2 km、速度 2.5 km/s 的绕射点：顶点走时 (z₀+z₀)/v = 0.96 s；偏移 1 km 的接收道走时为 (1.2+√(1²+1.2²))/2.5 ≈ 1.10 s，时差随偏移按双曲规律增大，偏移须沿此曲线取样。","In 7.7.1, fixed shot at xₛ=0, diffractor at z₀=1.2 km, 2.5 km/s: apex (z₀+z₀)/v = 0.96 s; receiver at 1 km offset has (1.2+√(1²+1.2²))/2.5 ≈ 1.10 s; lag grows hyperbolically with offset, which is why migration samples along it."),
    L("7.7.2 编程中，偏移是双层循环：外层遍历成像网格点 (x,z)，内层遍历接收道，先按走时在每道插值取振幅并乘权，本例取最近样本并除以权重总和；网格步长与孔径决定计算量和精度。","In 7.7.2, migration is a double loop: outer over image-grid nodes (x,z), inner over traces, interpolating each trace at the travel time, weighting, summing and normalizing by the sum of weights (nearest samples here); grid step and aperture set cost and precision."),
    L("7.7.3 偏移中，沿双曲线取振幅相加即绕射叠加：孔径太小能量散成弧、外侧道不参与；孔径够大且余弦权衰减时旁瓣被压低，而方波窗会在波包外留下横向假象。","In 7.7.3, summing along the hyperbola is diffraction stacking: too small an aperture smears into an arc; with a large enough aperture and cosine taper sidelobes drop, while a boxcar window leaves lateral artifacts outside the wavelet.")
  ],
  controls:[
    {id:"ap",label:L("孔径","Aperture"),unit:"km",min:0.5,max:3.0,step:0.1,value:2.0},
    {id:"v",label:L("速度","Velocity"),unit:"km/s",min:1.5,max:4.0,step:0.05,value:2.5},
    {id:"dt",label:L("走时采样","Time step"),unit:"ms",min:1,max:4,step:0.5,value:2.0},
    {id:"wtype",label:L("权函数","Weight"),unit:"",min:0,max:2,step:1,value:0}
  ],
  presets:[
    {label:L("窄孔径","Narrow aperture"),values:{ap:1.0,v:2.5,dt:2.0,wtype:0}},
    {label:L("宽孔径余弦权","Wide cosine"),values:{ap:3.0,v:2.5,dt:2.0,wtype:1}},
    {label:L("高速细采样","Fast fine dt"),values:{ap:2.0,v:4.0,dt:1.0,wtype:2}},
    {label:L("低速粗采样","Slow coarse dt"),values:{ap:2.0,v:1.5,dt:4.0,wtype:0}}
  ],
  scene:L("绕射点合成道集与偏移聚焦","Diffractor gather and migrated focus"),
  plot:L("固定炮点绕射走时","Fixed-shot diffraction times"),
  animate:false,
  compute({ap,v,dt,wtype}, t){
    const z0=1.2, xs=0;
    const half=ap;
    const ntr=81;
    const rec=[];
    for(let i=0;i<ntr;i++) rec.push(-half+2*half*i/(ntr-1));
    const tstep=dt*0.001;
    // 固定炮点几何：源在 x=0,z=0，反射点/绕射点在 (0,z0)
    // 单程：源到绕射点 z0/v; 绕射点到接收站 hypot(xr,z0)/v
    const tOf=(xr)=>(z0+Math.hypot(xr,z0))/v;
    const weight=(xr)=>{
      const r=Math.abs(xr)/Math.max(half,1e-6);
      if(r>1.0001) return 0;
      if(wtype<0.5) return 1;
      if(wtype<1.5) return Math.cos(0.5*Math.PI*r);
      return 0.5+0.5*Math.cos(Math.PI*r);
    };
    const f0=30;
    const traces=[];
    for(let i=0;i<ntr;i++) traces.push([rec[i],tOf(rec[i])]);
    
    // 成像剖面：像点横坐标覆盖 [-1.5,1.5]，成像深度固定 z0
    // Ricker子波: u(t) = (1 - 2π²f0²t²)exp(-π²f0²t²)
    const prof=[];
    const profX=[];
    for(let k=-150;k<=150;k++){
      const ximg=0.01*k;
      let n2=0,d2=0;
      for(let i=0;i<ntr;i++){
        const xr=rec[i], w=weight(xr); if(w<=0) continue;
        // 走时 = 源到成像点 + 成像点到接收站
        const tr=(Math.sqrt((ximg-xs)*(ximg-xs)+z0*z0)+Math.hypot(ximg-xr,z0))/v;
        const q=Math.round(tr/tstep)*tstep;
        const tau=q-tOf(xr);
        const s=(1-2*Math.PI*Math.PI*f0*f0*tau*tau)*Math.exp(-Math.PI*Math.PI*f0*f0*tau*tau);
        n2+=w*s; d2+=w;
      }
      const val=(d2>0)?(n2/d2):0;
      prof.push(val); profX.push(ximg);
    }
    
    let peak=0, side=0, ipk=0;
    for(let k=0;k<prof.length;k++){
      if(Math.abs(prof[k])>Math.abs(prof[ipk])) ipk=k;
    }
    peak=Math.abs(prof[ipk]);
    for(let k=0;k<prof.length;k++){
      const inMain=Math.abs(profX[k]-profX[ipk])<0.12;
      if(!inMain) side=Math.max(side,Math.abs(prof[k]));
    }
    const ratio=(side>1e-9)?peak/side:99;
    
    // 最外道相位误差
    const ter=tOf(half);
    const qerr=Math.abs(Math.round(ter/tstep)*tstep-ter);
    const tApex=2*z0/v;
    // 最外道残余幅度：实际道在量化时刻 q 的 Ricker 振幅与峰值时刻振幅之比
    const tauOut=qerr;
    const ampLoss=Math.abs((1-2*Math.PI*Math.PI*f0*f0*tauOut*tauOut)*Math.exp(-Math.PI*Math.PI*f0*f0*tauOut*tauOut));
    const metrics=[
      [L("顶点走时","Apex time"),tApex.toFixed(3),"s"],
      [L("最外道相位误差","Outer phase error"),(qerr*1000).toFixed(1),"ms"],
      [L("聚焦比(相对)","Focus ratio (rel.)"),ratio.toFixed(1),""]
    ];
    const wname=L("方波窗","boxcar");
    const wn2=L("余弦锥","cosine taper");
    const wn3=L("汉宁窗","Hann");
    const wlabel=wtype<0.5?wname:(wtype<1.5?wn2:wn3);
    const insight=L(`孔径 ±${half.toFixed(1)} km、${wlabel}、v=${v.toFixed(2)} km/s：顶点走时 ${tApex.toFixed(3)} s，最外道采样相位误差 ${(qerr*1000).toFixed(1)} ms（残留幅度 ${ampLoss.toFixed(2)}），峰值与 ±0.12 km 窗外最大绝对振幅之比约 ${ratio.toFixed(1)}。该指标随孔径、权窗和取样共同变化，不保证单调。`,
      `Aperture ±${half.toFixed(1)} km, ${wlabel}, v=${v.toFixed(2)} km/s: apex ${tApex.toFixed(3)} s, outer-trace phase error ${(qerr*1000).toFixed(1)} ms (residual amplitude ${ampLoss.toFixed(2)}), peak divided by maximum absolute amplitude outside ±0.12 km is ${ratio.toFixed(1)}. Aperture, taper and sampling jointly affect this ratio, which need not be monotonic.`);
    return {
      metrics,
      insight,
      chart:{
        x:L("接收站横向位置 (km)","Receiver offset (km)"),
        y:L("走时 (s)","Travel time (s)"),
        series:[{name:L("绕射双曲线","Diffraction hyperbola"),points:traces.map(p=>[p[0],p[1]]),dots:true}],
        markers:[{x:0,y:tApex,label:L("顶点","Apex")}],
        xlim:[-3.2,3.2], 
        ylim:[0, (z0+Math.hypot(3.2,z0))/v+0.2]
      },
      paint(g){
        const W=600,H=320;
        g.rect(0,0,W,H,"#ffffff");
        
        // 左图：道集双曲线
        const Lx0=40,Lx1=330,Ly0=44,Ly1=266;
        g.rect(Lx0,Ly0,Lx1-Lx0,Ly1-Ly0,"#edf4ff","#2563eb",2);
        g.text(Lx0+(Lx1-Lx0)/2,Ly0-16,L("道集双曲线","Gather hyperbola"),"#192f4b",18);
        const maxT=(z0+Math.hypot(3.2,z0))/v;
        const ymaxT=maxT*1.08;
        const kmHalf=3.2;
        const mapX=(km)=>Lx0+(km+kmHalf)/(2*kmHalf)*(Lx1-Lx0);
        const mapT=(s)=>Ly0+(s/ymaxT)*(Ly1-Ly0);
        const pts=[];
        for(let i=0;i<ntr;i++) pts.push([mapX(rec[i]),mapT(tOf(rec[i]))]);
        g.path(pts,"#db602a",3,false,false);
        g.circle(mapX(0),mapT(tApex),6,"#2563eb");
        g.text(mapX(0)+30,mapT(tApex),L("顶点","Apex"),"#192f4b",16,"left");
        for(let i=0;i<ntr;i+=8) g.circle(mapX(rec[i]),Ly1-8,3,"#008678");
        const ay=Ly1-22;
        g.line(mapX(-half),ay,mapX(half),ay,"#008678",2,true);
        g.text(mapX(0),ay-13,L("孔径","Aperture"),"#008678",16);
        g.text(Lx1-8,Ly1-6,L("x (km)","x (km)"),"#192f4b",15,"right");
        g.text(Lx0+8,Ly0+6,L("t (s)","t (s)"),"#192f4b",15,"left");
        
        // 右图：偏移聚焦剖面
        const Rx0=370,Rx1=584,Ry0=44,Ry1=266;
        g.rect(Rx0,Ry0,Rx1-Rx0,Ry1-Ry0,"#f0f5f9","#008678",2);
        g.text((Rx0+Rx1)/2,Ry0-16,L("偏移聚焦","Migration focus"),"#192f4b",18);
        const midY=(Ry0+Ry1)/2, halfH=80;
        const px=(km)=>Rx0+(km+1.5)/3.0*(Rx1-Rx0);
        const scale=Math.max(peak,0.2);
        const py=(a)=>midY - (a/scale)*halfH;
        const ppts=prof.map((val,k)=>[px(profX[k]),Math.max(Ry0+4,Math.min(Ry1-4,py(val)))]);
        g.path(ppts,"#854bc7",3,false,false);
        g.line(Rx0,midY,Rx1,midY,"#192f4b",1,true);
        g.line(px(0),Ry0+4,px(0),Ry1-4,"#db602a",2,true);
        g.text(px(0)+22,Ry0+14,L("成像点 x=0","Image x=0"),"#db602a",16,"left");
        g.text((Rx0+Rx1)/2,Ry1+18,L("横向偏移 (km)","Lateral offset (km)"),"#192f4b",16);
        g.text(Rx1-6,Ry1-6,L("x","x"),"#192f4b",15,"right");
        g.text(Rx0+8,Ry0+6,L("A","A"),"#192f4b",15,"left");
      }
    };
  },
  quiz:{
    q:L("某绕射点位于深度 1.5 km，速度 3.0 km/s，固定炮点在原点。若孔径从 1 km 增到 3 km，偏移结果最可能出现什么变化？","A diffractor at 1.5 km depth, V=3.0 km/s, fixed shot at origin. If aperture grows from 1 to 3 km, what most likely changes in migration?"),
    options:[L("顶点走时明显变小","Apex time decreases sharply"),
      L("横向聚焦变锐、旁瓣可能增强","Lateral focus sharpens, sidelobes may strengthen"),
      L("双曲线两翼消失","The hyperbola wings vanish")],
    correct:1,
    why:L("顶点走时只取决于深度与速度（2×1.5/3=1.0 s），与孔径无关；增大孔径纳入更多偏移道，主瓣变锐，但若权函数不衰减（方波窗）旁瓣随之增强。","Apex time depends only on depth and velocity (2×1.5/3=1.0 s), independent of aperture; larger aperture recruits more offset traces, sharpening the main lobe, but without taper (boxcar) sidelobes also grow.")
  }
}));

;
register("7.8", L => ({
  question:L("如何由双曲线反演层速度并做偏移定位？","How can we estimate layer velocity and depth from a reflection hyperbola?"),
  intro:L("水平界面反射的 t–x 曲线是以零偏移双程走时 t0 为顶点的双曲线。用 t²−x² 直线的斜率可解出上覆层速度 v，再由 z=v·t0/2 定深度。本实验用未扣除与扣除静校正的两个偏移点拟合对比，展示静校正不改变曲率、却会干扰速度与深度反算。","A reflection from a flat interface gives a hyperbola with apex at the zero-offset two-way time t0. The slope of t² versus x² yields the overlying velocity v, and z=v·t0/2 gives the depth. This lab compares two-point fits with and without removing the static shift, showing that a static translates the curve without changing curvature but biases velocity and depth if ignored."),
  formula:L("t²=t0²+x²/v²，z=v·t0/2","t²=t0²+x²/v², z=v·t0/2"),
  derivation:L("设单层均速 v（km/s）、界面水平、层厚 h（km），零偏移双程走时 t0=2h/v（s）。偏移 x（km）处双程走时 t(x)=√(t0²+x²/v²)。把各道平方后，t² 对 x² 为直线，斜率即 1/v²，故由两个偏移点的走时可反解 v；再用 z=v·t0/2 得深度。静校正 δt 使全部道同向时移，改变顶点截距而不改变曲率；若不做静校正直接拟合两点，会把 δt 误并入速度与深度误差。","For a single constant layer v (km/s) with a flat interface at thickness h (km), the zero-offset two-way time is t0=2h/v (s), and the traveltime at offset x (km) is t(x)=√(t0²+x²/v²). Squaring gives t² linear in x² with slope 1/v², so two offset picks invert v; then z=v·t0/2 gives depth. A static shift δt moves all traces equally in time—it changes the apex intercept but not the curvature. Fitting two points without removing δt folds the static into velocity and depth errors."),
  limits:L("要求单层均速、界面水平、无多次波与速度梯度。对单层水平常速模型，t²=t0²+x²/v² 对任意炮检距精确成立，不存在偏移上限失效；实际资料缺少这种理想条件时（倾斜界面、横向变速、多次波），反演才会出现偏差。静校正未扣除时整条双曲线整体平移、曲率不变，需先扣除静校正再做 t²−x² 反演，否则截距读偏、深度估算出错。","Requires one constant layer, a flat interface, no multiples or velocity gradient. For this single constant-velocity flat-layer model, t²=t0²+x²/v² is exact at any offset—there is no large-offset breakdown; biases arise only when real data violate the ideal assumptions (dip, lateral velocity variation, multiples). An unremoved static translates the whole hyperbola while leaving its curvature unchanged, so remove the static before t²−x² inversion, or the intercept—and hence the depth estimate—is biased."),
  steps:[
    L("设层厚 h=0.6 km、速度 v=2.5 km/s、最大偏移 xmax=2.0 km、静校正 δt=0 ms：读取两个偏移点 x=0 与 x=xmax 的实测走时，由 t² 对 x² 的斜率 1/v² 反算 v，再算 z=v·t0/2。未扣除静校正时 δt=0，反算结果应等于真值。","Set h=0.6 km, v=2.5 km/s, max offset xmax=2.0 km, static δt=0 ms: read the observed traveltimes at x=0 and x=xmax, use the slope 1/v² of t² versus x² to recover v, then compute z=v·t0/2. With δt=0 the fit returns the true values."),
    L("保持同样模型，把静校正 δt 滑到 40 ms：仍然用 x=0 与 x=xmax 两点直接拟合，观察反演的 v 和 z 如何偏离真值；再先扣除 δt 后拟合，结果恢复。对比两次拟合的差异。","Keep the same model and slide the static to δt=40 ms: fit the same two points without removing δt and watch the inverted v and z deviate from truth; then subtract δt before fitting and the result recovers. Compare the two fits."),
    L("调整 v 与 h：v=2.0 km/s、h=0.8 km 时用 δt=30 ms 重复上述对比。验证：去静校正后反演的 v 不再依赖于 δt。","Change v=2.0 km/s, h=0.8 km, and δt=30 ms, repeating the comparison. Confirm that after static removal the inverted v no longer depends on δt.")
  ],
  notes:[],
  controls:[
    {id:"h",label:L("界面深度","Depth"),unit:"km",min:0.4,max:0.8,step:0.05,value:0.6},
    {id:"v",label:L("层速度","Layer velocity"),unit:"km/s",min:2.0,max:3.0,step:0.1,value:2.5},
    {id:"xs",label:L("偏移距","Offset"),unit:"km",min:0.5,max:2.5,step:0.25,value:2.0},
    {id:"st",label:L("静校正","Static shift"),unit:"ms",min:0,max:60,step:5,value:20}
  ],
  presets:[
    {label:L("无静校正","No static"),values:{h:0.6,v:2.5,xs:2.0,st:0}},
    {label:L("中等静校正","Moderate static"),values:{h:0.6,v:2.5,xs:2.0,st:40}},
    {label:L("标准模型","Standard model"),values:{h:0.8,v:2.0,xs:2.0,st:30}}
  ],
  scene:L("CMP 道集与两点拟合示意","CMP gather with two-point fit"),
  plot:L("偏移时距曲线与反演速度对比","Offset traveltime and inverted velocity comparison"),
  animate:false,
  compute({h,v,xs,st},t){
    const t0 = 2*h/v;
    const dt = st/1000;
    const tObs = x => dt + Math.sqrt(t0*t0 + x*x/(v*v));
    const vFromTwoPoints = (xa, xb) => {
      const ta = tObs(xa) - dt;
      const tb = tObs(xb) - dt;
      const den = tb*tb - ta*ta;
      if (den <= 1e-12) return v;
      const num = xb*xb - xa*xa;
      return Math.sqrt(num/den);
    };
    const x1 = 0;
    const x2 = Math.max(0.5, Math.min(xs, 2.5));
    const v_noRemoval = (() => {
      const ta = tObs(x1);
      const tb = tObs(x2);
      const den = tb*tb - ta*ta;
      if (den <= 1e-12) return v;
      return Math.sqrt((x2*x2 - x1*x1)/den);
    })();
    const v_removed = vFromTwoPoints(x1, x2);
    const depth_noRemoval = v_noRemoval * tObs(0) / 2;
    const depth_removed = v_removed * (tObs(0) - dt) / 2;
    const depth_true = h;
    const verr_noRemoval = Math.abs(v_noRemoval - v)/v*100;
    const verr_removed = Math.abs(v_removed - v)/v*100;
    const seqObs = Array.from({length:41}, (_,i) => {
      const x = -xs/3 + (i/40)*(4*xs/3);
      return [x, tObs(x)];
    });
    const seqTrue = Array.from({length:41}, (_,i) => {
      const x = -xs/3 + (i/40)*(4*xs/3);
      return [x, Math.sqrt(t0*t0 + x*x/(v*v))];
    });
    const mm = [
      [L("零偏移走时 t0","Zero-offset t0"), (t0+dt).toFixed(3), "s"],
      [L("未扣除 v","No-removal v"), v_noRemoval.toFixed(3), "km/s"],
      [L("扣除后 v","Removed v"), v_removed.toFixed(3), "km/s"]
    ];
    const ins = L("在 x="+x2.toFixed(2)+" km 偏移下，未扣除 "+st+" ms 静校正直接两点拟合得 v="+v_noRemoval.toFixed(3)+" km/s（偏差 "+verr_noRemoval.toFixed(1)+"%），深度 "+depth_noRemoval.toFixed(3)+" km；扣除后 v="+v_removed.toFixed(3)+" km/s（偏差 "+verr_removed.toFixed(1)+"%），深度 "+depth_removed.toFixed(3)+" km。真深度 "+depth_true.toFixed(2)+" km。静校正平移整条曲线、不改曲率，必须先去静校正再反演。","At x="+x2.toFixed(2)+" km offset, fitting two points without removing the "+st+" ms static gives v="+v_noRemoval.toFixed(3)+" km/s (bias "+verr_noRemoval.toFixed(1)+"%), depth "+depth_noRemoval.toFixed(3)+" km; after removal v="+v_removed.toFixed(3)+" km/s (bias "+verr_removed.toFixed(1)+"%), depth "+depth_removed.toFixed(3)+" km. True depth "+depth_true.toFixed(2)+" km. The static translates the whole curve without changing curvature—remove it before inversion.");
    const ttop = t0 + dt;
    const tbot = Math.max(tObs(xs), tObs(0));
    return {
      metrics:mm,
      insight:ins,
      chart:{
        x:L("偏移 x (km)","Offset x (km)"),
        y:L("双程走时 t (s)","Two-way time t (s)"),
        xlim:[-xs/3, xs*1.1],
        ylim:[Math.max(0,t0*0.85), tbot*1.06],
        series:[
          {name:L("含静校正实测","Static-shifted observed"), points:seqObs, dots:true},
          {name:L("静校正后真曲线","True after static removal"), points:seqTrue, dash:true}
        ],
        markers:[
          {x:0, y:t0+dt, label:"t0+δt"},
          {x:x2, y:tObs(x2), label:L("远端","far")}
        ]
      },
      paint(g){
        g.rect(12,14,576,292,"#f0f5f9","#edf4ff",1);
        g.text(24,32,L("道集 t−x（实线=实测，虚线=去静校正）","Gather t−x (solid=observed, dash=static removed)"),"#192f4b",17,"left");
        g.line(50,60,50,270,"#192f4b",2);
        g.line(50,270,300,270,"#192f4b",2);
        g.text(175,290,L("偏移 (km)","Offset (km)"),"#192f4b",16,"center");
        const xmax = Math.max(xs,0.5);
        const ymin = Math.max(0,t0*0.85);
        const ymax = tbot*1.12;
        const X = a => 50 + (a/xmax)*250;
        const Y = q => 270 - ((q-ymin)/(ymax-ymin))*200;
        for(let i=0;i<=10;i++){
          const xa = i/10*xs;
          const tv = tObs(xa);
          g.line(X(xa),Y(tv)-12,X(xa),Y(tv)+12,"#2563eb",2);
        }
        g.path(Array.from({length:25},(_,i)=>[X(i/24*xs),Y(tObs(i/24*xs))]),"#db602a",2);
        g.path(Array.from({length:25},(_,i)=>[X(i/24*xs),Y(Math.sqrt(t0*t0+(i/24*xs)*(i/24*xs)/(v*v)))]),"#008678",2,false,true);
        const left=352,right=556, yMin=t0*t0*0.94, yMax=tObs(x2)**2*1.06;
        const yy=q=>264-158*(q*q-yMin)/(yMax-yMin);
        g.line(left,90,left,270,"#192f4b",2);
        g.line(left,270,right+16,270,"#192f4b",2);
        g.text(left,68,"t² (s²)","#192f4b",16,"left");
        g.text(right,290,"x² (km²)","#192f4b",16,"right");
        g.text(right,68,"v = "+v_noRemoval.toFixed(3),"#db602a",16,"right");
        g.text(right,91,"v = "+v_removed.toFixed(3),"#008678",16,"right");
        for(const [offset,color] of [[0,"#db602a"],[dt,"#008678"]]){
          const ya=yy(tObs(0)-offset),yb=yy(tObs(x2)-offset);
          g.line(left,ya,right,yb,color,2,offset>0);
          g.circle(left,ya,4,color);
          g.circle(right,yb,4,color);
        }
      }
    };
  },
  quiz:{
    q:L("某水平反射层在 x=0 与 x=2 km 的双程走时分别为 0.40 s 与 0.50 s，求层速度与深度（两位小数）。","A flat reflector gives two-way times 0.40 s at x=0 and 0.50 s at x=2 km; find velocity and depth (two decimals)."),
    options:[
      L("v=3.33 km/s，z=0.67 km","v=3.33 km/s, z=0.67 km"),
      L("v=6.67 km/s，z=1.33 km","v=6.67 km/s, z=1.33 km"),
      L("v=2.50 km/s，z=0.50 km","v=2.50 km/s, z=0.50 km")
    ],
    correct:1,
    why:L("由 t²=t0²+x²/v²，取 t0=0.40 s、t=0.50 s、x=2 km（全距），得 x²/v²=0.25−0.16=0.09，故 v²=4/0.09≈44.44，v≈6.67 km/s；深度 z=v·t0/2=6.67×0.40/2≈1.33 km。注意这里 x=2 km 是全距，速度分母为 t²−t0²=0.09 s²，不能与半距混淆。","From t²=t0²+x²/v² with t0=0.40 s, t=0.50 s, x=2 km (full offset): x²/v²=0.25−0.16=0.09, so v²=4/0.09≈44.44, v≈6.67 km/s; z=v·t0/2=6.67×0.40/2≈1.33 km. Here x=2 km is the full offset, and the velocity denominator is t²−t0²=0.09 s²; do not confuse with half-offset.")
  }
}));

