register("1.1", L => ({
  question: L("早期仪器节点与合成震中分布图如何对应？","What can a timeline and a map tell us about earthquakes?"),
  intro: L("从1755年里斯本到1960年智利，地震学靠仪器与走时曲线逐步成形。调整年代上限、最小震级与深度筛选，时间轴和合成震中分布图同步变化，并可直接读出P、S到时差来估距离。","Follow four milestones from the 1755 Lisbon earthquake to the 1960 Chile earthquake. Change the end year, magnitude threshold and depth limit to filter a synthetic catalog. Use the difference between S and P arrival times to estimate the distance to the source."),
  formula: L("R = Δt /(1/β − 1/α)，Δt = tS − tP","R = Δt /(1/β − 1/α), Δt = tS − tP"),
  derivation: L("设P波与S波速度分别为α、β（km/s），同一震源距R处先到P后到S，到时差Δt = tS − tP = R(1/β − 1/α)，故R = Δt/(1/β − 1/α)。本节时间轴标注四个史实节点（1755里斯本、1889波茨坦首记远震、1906旧金山、1960智利），震中与统计来自合成事件表，仅由筛选条件决定。拖动年代上限可见1889年后仪器记录才进入统计，右图显示Δt随震源距线性增大。","Let P and S speeds be α and β (km/s). At source distance R the P wave arrives first, so Δt = tS − tP = R(1/β − 1/α) and R = Δt/(1/β − 1/α). The timeline marks four historical anchors (Lisbon 1755, Potsdam's first distant record 1889, San Francisco 1906, Chile 1960); epicenters and counts come from a synthetic event table set only by the filters. Raising the year limit lets post-1889 instrumental records enter the statistics, and the right plot shows Δt growing linearly with distance."),
  limits: L("均匀一维速度模型，忽略地幔折射与三维路径；Δt只给出震源距R，单站无法确定方位，需多台交汇。每个事件单独给定示意震源距，取 β=α/1.73。合成事件仅用于教学统计，非真实目录；震中图为合成坐标示意投影，并非真实经纬度。","Homogeneous 1-D speed model ignoring mantle refraction and 3-D paths; Δt gives only the distance R, so one station cannot fix azimuth and multiple stations are needed. Each event has its own illustrative source distance. We use β=α/1.73. Synthetic events are for teaching statistics only, not a real catalog; the epicenter map is a synthetic-coordinate sketch, not real longitude/latitude."),
  steps: [
    L("把年代上限设为1900、最小震级5.5、深度上限700 km，确认时间轴只亮1755与1889两节点且按年递增，1906不亮。","Set year limit 1900, magnitude floor 5.5, depth cap 700 km; confirm only 1755 and 1889 light up in increasing order, not 1906."),
    L("固定年代上限2000，把深度上限从700降到70 km，记录保留事件数与浅源比例的变化，验证筛选只依赖阈值。","Keep year limit 2000 and lower the depth cap from 700 to 70 km; record how kept-event count and shallow fraction change, confirming filtering depends only on thresholds."),
    L("用滑块给出的P波速度α，计算P波穿越600 km所需秒数（600/α）并与面板秒数比对，误差应在取整范围内。","With slider P speed α, compute 600/α seconds for a P wave to cross 600 km and compare with the panel value; agreement should be within rounding.")
  ],
  notes: [],
  controls: [
    { id: "ylim", label: L("年代上限","Year limit"), unit: "yr", min: 1700, max: 2000, step: 10, value: 2000 },
    { id: "mag", label: L("最小震级","Min magnitude"), unit: "", min: 5, max: 8, step: 0.1, value: 5.5 },
    { id: "dep", label: L("深度上限","Depth cap"), unit: "km", min: 70, max: 700, step: 10, value: 700 },
    { id: "vp", label: L("P波速度","P speed"), unit: "km/s", min: 5, max: 8, step: 0.1, value: 6.5 }
  ],
  presets: [
    { label: L("仪器时代","Instrumental era"), values: { ylim: 1900, mag: 5.5, dep: 700, vp: 6.5 } },
    { label: L("中浅源大震","Large events ≤300 km"), values: { ylim: 2000, mag: 7.0, dep: 300, vp: 7.2 } }
  ],
  scene: L("时间轴与合成震中分布图","Timeline and synthetic epicenter map"),
  plot: L("Δt 随示意震源距变化","Δt versus schematic source distance"),
  animate: true,
  compute({ ylim, mag, dep, vp }, t) {
    const alpha = vp;
    const beta = vp / 1.73;
    const marks = [
      { y: 1755, x: 9, p: 39, name: L("里斯本","Lisbon") },
      { y: 1889, x: 51, p: 50, name: L("波茨坦","Potsdam") },
      { y: 1906, x: 122, p: 38, name: L("旧金山","San Francisco") },
      { y: 1960, x: 73, p: 38, name: L("智利","Chile") }
    ];
    const lit = marks.filter(m => m.y <= ylim).sort((a, b) => a.y - b.y);
    const ev = [
      { y: 1755, r: 35, m: 8.5, d: 10, x: 9, p: 39 },
      { y: 1857, r: 108, m: 7.9, d: 60, x: 110, p: 35 },
      { y: 1889, r: 205, m: 6.0, d: 15, x: 51, p: 50 },
      { y: 1906, r: 172, m: 7.8, d: 20, x: 122, p: 38 },
      { y: 1923, r: 80, m: 7.9, d: 25, x: 139, p: 42 },
      { y: 1952, r: 268, m: 8.0, d: 120, x: 155, p: 22 },
      { y: 1960, r: 158, m: 9.5, d: 35, x: 73, p: 38 },
      { y: 1964, r: 345, m: 9.2, d: 25, x: 149, p: 60 },
      { y: 1970, r: 414, m: 7.6, d: 250, x: 128, p: 44 },
      { y: 1985, r: 386, m: 8.0, d: 25, x: 102, p: 33 },
      { y: 1994, r: 539, m: 7.0, d: 450, x: 127, p: 45 },
      { y: 1995, r: 483, m: 8.0, d: 30, x: 159, p: 59 }
    ];
    const kept = ev.filter(e => e.y <= ylim && e.m >= mag && e.d <= dep);
    const shallow = kept.filter(e => e.d <= 70).length;
    const frac = kept.length ? (100 * shallow / kept.length).toFixed(0) + "%" : "—";
    const diam = 600;
    const ps = diam / alpha;
    const ss = diam / beta;
    const k = 1 / beta - 1 / alpha;
    const pts = [];
    for (let i = 0; i <= 60; i++) {
      const R = diam * i / 60;
      pts.push([R, R * k]);
    }
    const scatter = kept.map(e => [e.r, e.r * k]);
    const sweep = Math.min(1, Math.max(0,t));
    const yrNote = lit.length ? `，最早 ${lit[0].y} 年` : "，尚无史实节点";
    const deltaAtDiam = diam * k;
    return {
      metrics: [
        [L("保留事件","Kept events"), String(kept.length), L("个","events")],
        [L("浅源比例","Shallow fraction"), frac, ""],
        [L("P波横穿600 km","P crossing 600 km"), ps.toFixed(0), "s"]
      ],
      insight: L(
        `年代上限 ${ylim}  年，时间轴点亮 ${lit.length} 个史实节点${yrNote}；筛选后合成事件 ${kept.length} 个，浅源占 ${frac}；P波横穿600 km约 ${ps.toFixed(0)} s，S波约 ${ss.toFixed(0)} s；600 km处Δt约 ${deltaAtDiam.toFixed(0)} s。`,
        `With year limit ${ylim} the timeline lights ${lit.length} historical nodes${lit.length ? " (earliest " + lit[0].y + ")" : ""}; ${kept.length} synthetic events pass the magnitude and depth filters, ${frac} shallow; P crosses 600 km in about ${ps.toFixed(0)} s and S in about ${ss.toFixed(0)} s; Δt at 600 km is about ${deltaAtDiam.toFixed(0)} s.`
      ),
      chart: {
        x: L("示意震源距 (km)","Schematic source distance (km)"),
        y: L("Δt = tS − tP (s)","Δt = tS − tP (s)"),
        xlim: [0, diam],
        ylim: [0, Math.max(1, diam * k * 1.05)],
        series: [
          { name: L("理论时差","Theory"), points: pts, color: "#2563eb" },
          { name: L("保留事件","Kept events"), points: scatter, color: "#db602a", dots: true }
        ],
        markers: [{ x: diam, y: deltaAtDiam, label: L("600 km","600 km") }]
      },
      paint(g) {
        g.rect(0, 0, 600, 320, "#edf4ff", "none", 0);
        const x0 = 60, x1 = 556, ty = 82;
        g.line(x0, ty, x1, ty, "#192f4b", 3);
        g.arrow(x1, ty, x1 + 12, ty, "#192f4b", 3);
        g.text(x0 - 35, 39, L("年代 (yr)","Year (yr)"), "#192f4b", 17, "left");
        const yr0 = 1700, yr1 = 2000;
        const tx = y => x0 + (y - yr0) * (x1 - x0) / (yr1 - yr0);
        for (let y = 1700; y <= 2000; y += 50) {
          const xx = tx(y);
          g.line(xx, ty - 6, xx, ty + 6, "#192f4b", 2);
          g.text(xx, ty + 24, String(y), "#243754", 16);
        }
        const cx = tx(Math.max(yr0, Math.min(yr1, ylim)));
        g.line(cx, ty - 78, cx, ty + 40, "#db602a", 2, true);
        for (const m of marks) {
          const xx = tx(m.y);
          const on = m.y <= ylim;
          const col = on ? "#2563eb" : "#b9c6d6";
          g.line(xx, ty, xx, ty - 30, col, 2, !on);
          g.circle(xx, ty, 6, col, "#192f4b", 2);
          if (on) {
            const lx = xx + (m.y === 1889 ? -58 : m.y === 1906 ? 0 : m.y === 1960 ? 34 : 0);
            g.line(xx, ty - 30, lx, ty - 36, col, 2);
            g.text(lx, ty - 46, String(m.y), col, 16);
            g.text(lx, ty - 66, m.name, "#192f4b", 16);
          }
        }
        const mx = 60, my = 152, mw = 480, mh = 132;
        g.rect(mx, my, mw, mh, "#f0f5f9", "#192f4b", 2);
        for (let i = 1; i < 4; i++) {
          const yy = my + mh * i / 4;
          g.line(mx, yy, mx + mw, yy, "#c7d4e2", 2, true);
        }
        for (let i = 1; i < 6; i++) {
          const xx = mx + mw * i / 6;
          g.line(xx, my, xx, my + mh, "#c7d4e2", 2, true);
        }
        g.text(mx, my - 12, L("合成震中分布","Synthetic epicenters"), "#192f4b", 17, "left");
        for (const e of kept) {
          const px = mx + (e.x / 180) * mw;
          const py = my + (e.p / 90) * mh;
          const r = 4 + (e.m - 5) * 2;
          const col = e.d <= 70 ? "#db602a" : (e.d <= 300 ? "#008678" : "#854bc7");
          g.circle(px, py, r, col, "#192f4b", 2);
        }
        if (kept.length) {
          const hi = kept[Math.min(kept.length-1,Math.floor(sweep * kept.length))];
          const px = mx + (hi.x / 180) * mw;
          const py = my + (hi.p / 90) * mh;
          g.circle(px, py, 10 + 5 * Math.abs(Math.sin(sweep * Math.PI)), "none", "#2563eb", 3);
          const ly = py < my + 30 ? py + 22 : py - 22;
          g.text(px, ly, `M${hi.m.toFixed(1)}`, "#2563eb", 16);
        }
        const legend=[
          [40, "#db602a", L("浅源 ≤70 km","Shallow ≤70 km")],
          [222,"#008678", L("中源 70–300 km","Mid 70–300 km")],
          [413,"#854bc7", L("深源 >300 km","Deep >300 km")]
        ];
        for (const [x, color, name] of legend) {
          g.circle(x,304,5,color,"#192f4b",1);
          g.text(x+12,304,name,"#243754",16,"left");
        }
      }
    };
  },
  quiz: {
    q: L("某台记录到 S−P 时差 40 s，取 α=6.4 km/s、β=3.5 km/s，估算震源距 R（km，保留整数）。","A station records S−P = 40 s with α=6.4 km/s and β=3.5 km/s; estimate R (km, integer)."),
    options: [L("约 210 km","About 210 km"), L("约 309 km","About 309 km"), L("约 410 km","About 410 km")],
    correct: 1,
    why: L("1/β − 1/α = 1/3.5 − 1/6.4 ≈ 0.285714 − 0.156250 = 0.129464 s/km，R = 40/0.129464 ≈ 309 km，故B正确。注意Δt只给距离，方位仍需多台交汇。","1/β − 1/α = 1/3.5 − 1/6.4 ≈ 0.285714 − 0.156250 = 0.129464 s/km, so R = 40/0.129464 ≈ 309 km, option B. Note Δt gives only distance; azimuth needs several stations.")
  }
}));

;
register("1.2", L => ({
  question:L("双程走时如何给出界面深度与分层厚度？","How can two-way travel times reveal depth and layer thickness?"),
  intro:L("本页为垂直反射测深的自拟练习。垂直反射测深中，脉冲从地表传到界面再返回，记录双程走时 t，则深度 h=vt/2。若穿越多层，每层单程走时为 hᵢ/vᵢ，总双程走时 t=2Σ(hᵢ/vᵢ)，不能用算术平均速度。拖动走时与噪声，对照真值检验反演误差。","In a uniform layer, a pulse travels to a reflector and back in time t, so depth is vt/2. For a stack of layers, add the two-way times 2hᵢ/vᵢ. Compare the depth from a single assumed velocity with the depth in the layered model."),
  formula:L("h = v t/2 ， t = 2 Σ(hᵢ/vᵢ)","h = v t/2 , t = 2 Σ(hᵢ/vᵢ)"),
  derivation:L("垂直入射时射线沿原路返回，走时 t=2h/v，故 h=vt/2，其中 v 单位为 km/s、t 为 s、h 为 km。分层时每层单程走时为 hᵢ/vᵢ，总双程走时 t=2Σ(hᵢ/vᵢ)；因此不能用各层速度的算术平均。本实验在 2、5 km 深处改变层速，依次为 2、3、4 km/s，第三层向下延伸。无偏双程走时 2、4、6.5 s 分别对应 2、5、10 km 深处的反射点。改变参考速度、走时与噪声，用 h=vt/2 反演深度并比较真值，验证双程因子与量纲。","For vertical incidence, the ray returns along its path, so t=2h/v and h=vt/2, with v in km/s, t in s, h in km. For layers, each contributes hᵢ/vᵢ one-way, so total two-way time t=2Σ(hᵢ/vᵢ); arithmetic averaging is wrong. Speeds are 2, 3 and 4 km/s, with boundaries at 2 and 5 km and the third layer extending downwards. Unbiased times of 2, 4 and 6.5 s correspond to reflector depths of 2, 5 and 10 km. Vary reference velocity, time, and noise to invert depth via h=vt/2 and compare, verifying the two-way factor and units."),
  limits:L("假设界面水平、介质各向同性、垂直入射且忽略多次波与绕射；倾斜界面需偏移校正，强横向变化或大角度入射时垂直假设失效。速度精度直接决定深度精度，噪声过大时反演不稳定。","Assumes horizontal interfaces, isotropic medium, vertical incidence, ignoring multiples and diffraction. Dipping interfaces need migration; strong lateral variation or large-angle incidence breaks the vertical assumption. Velocity accuracy sets depth accuracy; large noise destabilizes inversion."),
  steps:[
    L("将正偏设为零，设参考速度 v=3.0 km/s，拖走时 t 到 2.4 s，深度应显示约 3.6 km（h=vt/2）；再调 t 到 6.5 s，深度约 9.75 km，与三层真值总厚 10 km 对比，理解分层速度非平均。","Set zero bias and reference velocity v=3.0 km/s and drag t to 2.4 s; depth should read ≈3.6 km (h=vt/2). Move t to 6.5 s for ≈9.75 km, compare with true total 10 km to see that layered speed is not the average."),
    L("取 t=6.5 s、v=3.0 km/s。无拾取偏差时得到 9.750 km，相对真深度 10 km 的模型误差为 −0.250 km。将拾取正偏改为 30 ms，深度增加 0.045 km。两误差在此例中部分抵消。","Set t = 6.5 s and v = 3.0 km/s. With zero picking bias, the estimate is 9.750 km for a true depth of 10 km, a model error of −0.250 km. Add a 30 ms picking bias. The estimate increases by 0.045 km, partially canceling the model error in this example."),
    L("改变参考速度 v：设为 2.0 km/s 再读取 t=6.5 s 时的反演深度，确认 h 与 v 成正比；再设 v=4.0 km/s 对比，所有结果应在控件范围内。","Change reference velocity v: set 2.0 km/s and read the depth at t=6.5 s, confirming h scales with v; then set v=4.0 km/s. All results remain within control ranges.")
  ],
  notes:[],
  controls:[
    {id:"t", label:L("双程走时","Two-way time"), unit:"s", min:0.5, max:10.0, step:0.05, value:6.5},
    {id:"v", label:L("参考速度","Reference velocity"), unit:"km/s", min:2.0, max:5.0, step:0.1, value:3.0},
    {id:"noise", label:L("正偏噪声","Positive bias"), unit:"ms", min:0, max:50, step:1, value:0}
  ],
  presets:[
    {label:L("三层真值无噪声","True layers, no noise"), values:{t:6.5, v:3.0, noise:0}},
    {label:L("浅部校核","Shallow check"), values:{t:2.4, v:3.0, noise:0}},
    {label:L("高噪低速反演","Noisy low-velocity"), values:{t:6.5, v:2.0, noise:30}}
  ],
  scene:L("垂直反射测深与分层穿越示意","Vertical reflection sounding and layered crossing"),
  plot:L("深度与双程走时关系及反演界面","Depth vs. two-way time and inverted interface"),
  animate:false,
  compute({t, v, noise}, tPhase) {
    const vRef = Math.min(5.0, Math.max(2.0, v));
    const tClean = Math.min(10.05, Math.max(0.5, t));
    const noiseMs = Math.min(50, Math.max(0, noise));
    const noiseSec = noiseMs / 1000;
    
    // Invert the cumulative two-way time, continuing the basal velocity below 5 km.
    const depthAt = s => Math.min(2,s) + 1.5*Math.max(0,Math.min(4,s)-2) + 2*Math.max(0,s-4);
    const trueTime = tClean;
    const trueTotal = depthAt(tClean);

    // 噪声明确定义为正向拾取偏差：tObserved = tClean + noiseMs/1000
    const tObserved = tClean + noiseSec;
    const hInverted = vRef * tObserved / 2;
    
    const hFromTrue = vRef * tClean / 2;
    const errVsTrue = Math.abs(hInverted - trueTotal);
    const signed = n => (n>0?"+":"") + n.toFixed(3);
    const modelError = signed(hFromTrue - trueTotal);
    const pickingError = signed(vRef * noiseSec / 2);
    
    const pts = [];
    for (let i = 0; i <= 60; i++) {
      const tt = 0.5 + (10.05 - 0.5) * i / 60;
      pts.push([tt, vRef * tt / 2]);
    }
    
    const markers = [
      {x: trueTime, y: trueTotal, label: L("真值","Truth")},
      {x: tObserved, y: hInverted, label: L("反演","Inverted")}
    ];
    

    
    return {
      metrics: [
        [L("反演深度","Inverted depth"), hInverted.toFixed(3), "km"],
        [L("分层深度","Layered depth"), trueTotal.toFixed(3), "km"],
        [L("绝对偏差","Absolute error"), errVsTrue.toFixed(3), "km"],
        [L("含噪走时","Noisy time"), tObserved.toFixed(3), "s"]
      ],
      insight:L(`以分层深度 ${trueTotal.toFixed(3)} km 为基准，恒速模型给出 ${hFromTrue.toFixed(3)} km。模型误差 ${modelError} km，拾取偏差 ${pickingError} km，合计 ${signed(hInverted - trueTotal)} km。`, `The layered depth is ${trueTotal.toFixed(3)} km. The constant-speed estimate before picking bias is ${hFromTrue.toFixed(3)} km. Model error (${modelError} km) and picking bias (${pickingError} km) give a signed error of ${signed(hInverted - trueTotal)} km.`),
      chart: {
        x: L("双程走时 (s)","Two-way time (s)"),
        y: L("深度 (km)","Depth (km)"),
        series: [
          {name: L("h=vt/2","h=vt/2"), points: pts, color: "#2563eb"},
          {name: L("分层模型","Layered model"), points: [0.5,2,4,10.05].map(s=>[s,depthAt(s)]), color: "#008678"}
        ],
        markers: markers
      },
      paint(g) {
        const depthMax = Math.max(10, hInverted, trueTotal)*1.06;
        const y = h => 63+220*h/depthMax;
        const ys=[0,2,5,depthMax];
        for(let i=0;i<3;i++){
          const a=y(ys[i]), b=y(ys[i+1]);
          g.rect(124,a,362,b-a,["#e1effe","#c4dff7","#aecdee"][i],"#8fb0d8",1);
          g.text(506,(a+b)/2,(i+2)+" km/s","#192f4b",16,"left");
          g.text(102,a,ys[i]+" km","#192f4b",16,"right");
        }
        g.line(124,y(0),486,y(0),"#192f4b",2);
        g.line(124,y(trueTotal),486,y(trueTotal),"#008678",3);
        g.line(124,y(hInverted),486,y(hInverted),"#2563eb",2,true);
        g.arrow(262,y(0)-6,262,y(trueTotal),"#a8431b",2);
        g.arrow(282,y(trueTotal),282,y(0)-6,"#a8431b",2);
        g.text(25,24,L("分层深度 ","Layered depth ")+trueTotal.toFixed(3)+" km","#008678",17,"left");
        g.text(574,24,L("反演深度 ","Inverted depth ")+hInverted.toFixed(3)+" km","#2563eb",17,"right");
        g.text(300,302,L("含偏差走时 ","Biased time ")+tObserved.toFixed(3)+" s     ·     Δh = "+errVsTrue.toFixed(3)+" km","#192f4b",16);
      }
    };
  },
  quiz: {
    q: L("三层介质厚度为 2、3、5 km，速度分别为 2、3、4 km/s。垂直反射双程走时是多少？若误用平均速度 3 km/s，得到的深度是多少 km？","Three layers are 2, 3, 5 km thick with speeds 2, 3, 4 km/s. What is the true two-way time? Using the average speed 3 km/s, what depth would you get?"),
    options: [
      L("6.5 s；9.75 km","6.5 s; 9.75 km"),
      L("6.5 s；10.0 km","6.5 s; 10.0 km"),
      L("5.0 s；7.5 km","5.0 s; 7.5 km")
    ],
    correct: 0,
    why: L("各层单程走时为 2/2=1 s、3/3=1 s、5/4=1.25 s，总和 3.25 s，双程走时 6.5 s。若误用平均速度 3 km/s，则 h=3×6.5/2=9.75 km，比真值 10 km 少 0.25 km。","One-way times are 2/2=1 s, 3/3=1 s, 5/4=1.25 s; total 3.25 s, so two-way time is 6.5 s. With average speed 3 km/s, h=3×6.5/2=9.75 km, 0.25 km less than the true 10 km.")
  }
}));

