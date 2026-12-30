register("A.1", L => ({
  question:L("PREM 径向剖面如何随半径变化？","How do seismic speeds and density change with radius in PREM?"),
  intro:L("把地球想成一颗洋葱：PREM 用同心球壳给出纵波速度、横波速度和密度。从地心沿半径向外，可以看到地壳、地幔、液态外核与固态内核在特定半径的跳变，并检验采样间距是否会模糊这些界面。","Think of the Earth as an onion: PREM lists P-wave speed, S-wave speed and density on concentric shells. Walking outward from the centre, we see where crust, mantle, liquid outer core and solid inner core jump, and test whether sampling spacing blurs those interfaces."),
  formula:"v(r) = v_i + (v_{i+1} − v_i)(r − r_i)/(r_{i+1} − r_i),  Δv = v⁻ − v⁺",
  derivation:L("本页对 PREM 表格抽样值分层做线性插值，近似 v_P(r)、v_S(r)、ρ(r)，r 为距地心半径（km）。界面处速度由外侧值 v⁺ 跳到内侧值 v⁻，跳变量 Δv = v⁻ − v⁺（内侧−外侧），两侧必须分层取值，不能跨界面插值。本节按半径等距采样重建剖面：采样区间数 N ≈ 6371/Δr，界面位置最大偏差约为 Δr/2，随 Δr 减小而减小。","This lab approximates the tabulated PREM profiles of v_P(r), v_S(r), ρ(r) as piecewise-linear functions of radius r (km from the centre). At an interface the speed steps from outer v⁺ to inner v⁻, with Δv = v⁻ − v⁺ (inner minus outer), and the two sides must be read from separate layers, never interpolated across the jump. This section rebuilds the profiles with uniform radial sampling: N ≈ 6371/Δr, and the maximum interface-position bias is about Δr/2, shrinking as Δr decreases."),
  limits:L("采用 PREM 各向同性近似，忽略地壳横向不均匀与衰减；液态外核和 0–3 km 海层 v_S = 0，这是物理事实而非缺测。采样过粗会抹平 24.4 km 处的莫霍面与 3 km 海层；显示半径 R 仅影响图窗范围，不改变物理模型。","Uses PREM's isotropic approximation, ignoring crustal lateral heterogeneity and attenuation. The liquid outer core and 0–3 km ocean layer force v_S = 0, a physical fact rather than missing data. Coarse sampling smears the Moho at depth 24.4 km and the 3 km ocean layer; the display radius R only sets the plot window and does not alter the model."),
  steps:[
L("把 Δr 设为 20 km，沿半径读数：3480 km 处 v_S 由下地幔 7.26 km/s 骤降到外核 0；1221.5 km 处 v_P 由外核 10.36 km/s 升到内核 11.03 km/s；三条曲线在同一界面跳变。","Set Δr to 20 km and read along radius: at 3480 km v_S drops from 7.26 km/s in the lower mantle to 0 in the outer core; at 1221.5 km v_P rises from 10.36 km/s in the outer core to 11.03 km/s in the inner core; jump positions align across all three profiles."),
L("将 Δr 从 20 km 逐步降到 2 km，比较 3480 km 与 1221.5 km 跳变位置偏差上限：应从约 10 km 降到约 1 km；同时 5701 km 处 v_P 向内由外侧 10.27 升至 10.75 逐步显形。","Reduce Δr stepwise from 20 km to 2 km and compare jump locations at 3480 km and 1221.5 km: the bias bound should fall from about 10 km to about 1 km; meanwhile at 5701 km v_P rises inward from the outer 10.27 to 10.75 and comes into view."),
  ],
  notes:[],
  controls:[
    {id:"dr",label:L("离散间距","Spacing"),unit:"km",min:2,max:20,step:1,value:10},
    {id:"R",label:L("显示半径","Display radius"),unit:"km",min:1222,max:6371,step:1,value:6371}
  ],
  presets:[
    {label:L("粗采样","Coarse"),values:{dr:20,R:6371}},
    {label:L("精细采样","Fine"),values:{dr:2,R:6371}}
  ],
  scene:L("PREM 同心球壳分层示意","PREM concentric shell layering"),
  plot:L("v_P、v_S、ρ 随半径剖面","v_P, v_S, ρ radial profiles"),
  animate:false,
  compute({dr,R}, t){
    // PREM 各向同性近似，半径 6371 km；[r km, vP km/s, vS km/s, rho g/cm³]
    // 教材表 A.1 精简子集，界面两侧分别列出，禁止跨界面插值。
    const anchors=[
      [6371, 1.45, 0.00, 1.02],
      [6368, 1.45, 0.00, 1.02],
      [6368, 5.80, 3.20, 2.60],
      [6356, 5.80, 3.20, 2.60],
      [6356, 6.80, 3.90, 2.90],
      [6346.6, 6.80, 3.90, 2.90],
      [6346.6, 8.11, 4.49, 3.38],
      [6151, 7.99, 4.42, 3.36],
      [6151, 8.56, 4.64, 3.44],
      [5971, 8.91, 4.77, 3.54],
      [5971, 9.13, 4.93, 3.72],
      [5701, 10.27, 5.57, 3.99],
      [5701, 10.75, 5.95, 4.38],
      [4800, 12.29, 6.73, 4.90],
      [3630, 13.68, 7.27, 5.49],
      [3480, 13.72, 7.26, 5.57],
      [3480, 8.06, 0.00, 9.90],
      [2400, 9.48, 0.00, 11.29],
      [1221.5, 10.36, 0.00, 12.17],
      [1221.5, 11.03, 3.50, 12.76],
      [0, 11.26, 3.67, 13.09]
    ];
    // 地心向外排序（anchors 已按 r 降序，反转即升序）
    const seed = anchors.slice().reverse();

    function interpAt(r){
      if(r <= seed[0][0]) return seed[0].slice(1);
      if(r >= seed[seed.length-1][0]) return seed[seed.length-1].slice(1);
      for(let i=0;i<seed.length-1;i++){
        const a=seed[i], b=seed[i+1];
        if(r>=a[0] && r<=b[0]){
          const span=b[0]-a[0];
          if(span<=0) return a.slice(1);
          const f=(r-a[0])/span;
          return [
            a[1]+(b[1]-a[1])*f,
            a[2]+(b[2]-a[2])*f,
            a[3]+(b[3]-a[3])*f
          ];
        }
      }
      return seed[seed.length-1].slice(1);
    }

    const CMB=3480, ICB=1221.5;
    // 采样数由 dr 决定，确保 Δr=2 km 可达
    const N=Math.max(2, Math.round(6371/Math.max(dr,1)));
    const samples=[];
    for(let i=0;i<=N;i++){
      const r=6371*i/N;
      const [vP,vS,rho]=interpAt(r);
      samples.push([r,vP,vS,rho]);
    }
    const step=6371/N;
    const bias=step/2;
    const biasPct=100*bias/CMB;

    // 界面两侧真实取值（微偏移取侧，避免跨界面插值）
    const mantleBase=interpAt(CMB+1.0);
    const ocTop=interpAt(CMB-1.0);
    const ocBase=interpAt(ICB+1.0);
    const icTop=interpAt(ICB-1.0);
    const jumpCMBvS=ocTop[1]-mantleBase[1];
    const jumpCMBvP=ocTop[0]-mantleBase[0];
    const jumpICBvP=icTop[0]-ocBase[0];
    const jumpICBvS=icTop[1]-ocBase[1];

    return {
      metrics:[
        [L("实际采样间距","Sampling step"),step.toFixed(1),"km"],
        [L("CMB v_S 跳变","v_S jump at CMB"),jumpCMBvS.toFixed(2),"km/s"],
        [L("ICB v_P 跳变","v_P jump at ICB"),jumpICBvP.toFixed(2),"km/s"]
      ],
      insight:L("Δr = "+dr+" km 时实际间距约 "+step.toFixed(1)+" km，界面位置偏差上限约 "+bias.toFixed(1)+" km（占 CMB 半径 "+biasPct.toFixed(2)+"%）。CMB 处 v_S 由下地幔 "+mantleBase[1].toFixed(2)+" km/s 降至外核 "+ocTop[1].toFixed(2)+" km/s；ICB 处 v_P 由外核 "+ocBase[0].toFixed(2)+" km/s 升至内核 "+icTop[0].toFixed(2)+" km/s；ICB 处 v_S 由 0 升至 "+icTop[1].toFixed(2)+" km/s。","At Δr = "+dr+" km the actual step is about "+step.toFixed(1)+" km, giving an interface bias bound of about "+bias.toFixed(1)+" km ("+biasPct.toFixed(2)+"% of the CMB radius). At the CMB v_S falls from "+mantleBase[1].toFixed(2)+" km/s in the lower mantle to "+ocTop[1].toFixed(2)+" km/s in the outer core; at the ICB v_P rises from "+ocBase[0].toFixed(2)+" km/s to "+icTop[0].toFixed(2)+" km/s, and v_S rises from 0 to "+icTop[1].toFixed(2)+" km/s."),
      chart:{
        x:L("半径 (km)","Radius (km)"),
        y:L("速度 (km/s) / 密度 (g/cm³)","Speed (km/s) / Density (g/cm³)"),
        xlim:[0,R],
        ylim:[0,14],
        series:[
          {name:L("v_P","v_P"),color:"#2563eb",points:samples.map(s=>[s[0],s[1]])},
          {name:L("v_S","v_S"),color:"#db602a",points:samples.map(s=>[s[0],s[2]])},
          {name:L("ρ","ρ"),color:"#008678",points:samples.map(s=>[s[0],s[3]])}
        ],
        markers:[
          {x:CMB, y:mantleBase[1], label:"CMB"},
          {x:ICB, y:icTop[0], label:"ICB"}
        ].filter(pt=>pt.x<=R)
      },
      paint(g){
        const cx=150, cy=160, Rmax=130;
        const sc=(r)=>Rmax*(r/6371);
        // 分层球壳
        g.circle(cx,cy,sc(6371),"#edf4ff","#192f4b",2);
        g.circle(cx,cy,sc(6368),"#dbe9f7","#9db2c9",1);
        g.circle(cx,cy,sc(6346.6),"#e3edf7","#9db2c9",1);
        g.circle(cx,cy,sc(3480),"#fef3e8","#008678",2);
        g.circle(cx,cy,sc(1221.5),"#f0e8fb","#854bc7",2);
        g.circle(cx,cy,4,"#2563eb","#2563eb",1);
        const active=sc(R);
        g.line(cx,cy,cx+active,cy,"#db602a",2);
        g.circle(cx+active,cy,4,"#db602a");
        g.text(cx,19,L("显示半径 ","Radius ")+R+" km","#db602a",16);
        g.text(309,32,L("层位 · 半径 (km)","Layer · radius (km)"),"#192f4b",17,"left");
        const labels=[
          [L("海水","Ocean"),"6368 – 6371","#2563eb"],
          [L("地壳","Crust"),"6346.6 – 6368","#51657c"],
          [L("地幔","Mantle"),"3480 – 6346.6","#192f4b"],
          [L("外核","Outer core"),"1221.5 – 3480","#008678"],
          [L("内核","Inner core"),"0 – 1221.5","#854bc7"]
        ];
        labels.forEach(([name,range,col],i)=>{
          const y=65+i*30;
          g.text(309,y,name,col,16,"left");
          g.text(573,y,range,col,16,"right");
        });
        g.line(309,208,574,208,"#d3dfe9",1);
        g.text(309,234,"Δr ≈ "+step.toFixed(1)+" km","#db602a",16,"left");
        g.text(309,262,L("全剖面采样点 ","Profile samples ")+(N+1),"#243754",16,"left");
        g.text(309,285,L("核幔界面 ±40 km","CMB ±40 km"),"#008678",16,"left");
        g.line(449,285,578,285,"#8394ad",1);
        for(const [radius] of samples){
          if(Math.abs(radius-CMB)<=40)g.circle(513.5+(radius-CMB)*129/80,285,1.55,"#008678");
        }
        g.line(513.5,276,513.5,294,"#db602a",2);
      }
    };
  },
  quiz:{
    q:L("在 PREM 中，ICB（1221.5 km）处 v_S 是否跳变？数值如何？","At the ICB (1221.5 km) in PREM, does v_S jump, and to what value?"),
    options:[
      L("不跳变，v_S 保持为 0","No jump, v_S stays 0"),
      L("跳变，从 0 升至约 3.50 km/s","Jumps from 0 to about 3.50 km/s"),
      L("跳变，从 3.50 降至 0 km/s","Jumps from 3.50 to 0 km/s")
    ],
    correct:1,
    why:L("ICB 是液态外核与固态内核的分界。外核 v_S = 0；进入内核后出现剪切刚度，PREM 表值在 1221.5 km 处 v_S 跳至 3.50 km/s，因此答案是从 0 升至约 3.50 km/s。","The ICB separates the liquid outer core from the solid inner core. The outer core has v_S = 0; upon entering the inner core shear rigidity appears, and PREM lists v_S = 3.50 km/s at 1221.5 km, so it jumps from 0 to about 3.50 km/s.")
  }
}));

