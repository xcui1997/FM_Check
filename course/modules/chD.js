register("D.1", L => ({
  question:L("线性梯度层射线追踪如何核对？","How can we check ray tracing in a layer with a linear velocity gradient?"),
  intro:L("把地震射线放进厚度 h、速度随深度线性变化的单层。改变水平慢度 p 可看射线在层内折返、顶部折返或穿透整层。右侧曲线给出截距时间 τ(p)，并核对 p=0 与零梯度解析值。","Put a seismic ray in a single layer of thickness h whose velocity varies linearly with depth. Changing horizontal slowness p reveals turning inside the layer, turning at the top, or penetration. The right panel shows intercept time τ(p), and p=0 or zero-gradient analytic values are checked."),
  formula:L("v(z)=v₁+(v₂−v₁)z/h;  X=p∫dz/√(1/v²(z)−p²),  T=∫dz/(v²(z)√(1/v²(z)−p²))","v(z)=v₁+(v₂−v₁)z/h;  X=p∫dz/√(1/v²(z)−p²),  T=∫dz/(v²(z)√(1/v²(z)−p²))"),
  derivation:L("设层内速度 v(z)=v₁+(v₂−v₁)z/h 线性变化，水平慢度 p 为常数。垂直慢度 q=√(v⁻²−p²)，单程水平距离 X=p∫dz/q、走时 T=∫v⁻²dz/q，积分上限取首次 p·v=1 或层底。p≥1/v₁ 时射线在顶部折返（状态 0）；h=0 返回状态 −1；p≥1/v₂ 时层内折返（状态 2），Xh、Th 为单程积分值本身；否则穿透（状态 1）。p=0 时 T=h·ln(v₂/v₁)/(v₂−v₁)，零梯度时用解析极限。","Assume velocity v(z)=v₁+(v₂−v₁)z/h linear in depth and horizontal slowness p constant. Vertical slowness is q=√(v⁻²−p²); the one-way range X=p∫dz/q and travel time T=∫v⁻²dz/q, integrated up to the first depth where p·v=1 or the layer bottom. If p≥1/v₁ the ray turns at the top (status 0); h=0 returns status −1; p≥1/v₂ turns inside the layer (status 2) with Xh, Th being the one-way integrals; otherwise it penetrates (status 1). For p=0 use T=h·ln(v₂/v₁)/(v₂−v₁), and zero gradient requires analytic limits."),
  limits:L("假设单层内速度随深度线性、无横向变化、射线为体波、忽略衰减与曲率。p<min(1/v₁,1/v₂) 时穿透；1/v₂≤p<1/v₁时层内回折状态 2；p≥1/v₁ 时顶部折返（状态 0）；匀速层 p 从下方趋近 1/v 时 X、T 发散，等号处按状态 0 处理；零厚度层单独返回 −1，零梯度与 p=0 必须用解析极限。","Assumes linear depth velocity, no lateral change, body-wave ray, no attenuation or curvature. Penetrates when p<min(1/v₁,1/v₂); turns inside (status 2) when 1/v₂≤p<1/v₁; p≥1/v₁ turns at top (status 0); uniform layer limit p→1/v from below diverges, equality treated as status 0. Zero thickness returns −1; zero gradient and p=0 require analytic limits."),
  steps:[L("固定 h=20 km、v₁=3 km/s、v₂=5 km/s，把 p 从 0.15 增到 0.25 s/km，记录 X、T、τ 与状态 1→2 的转变。","At h=20 km, v₁=3 km/s, v₂=5 km/s, raise p from 0.15 to 0.25 s/km; record X, T, τ and the status change 1→2."),L("置 p=0 核对 T=h·ln(v₂/v₁)/(v₂−v₁)=20·ln(5/3)/(5−3)≈5.108 s；令 v₁=v₂ 观察零梯度解析 X=p h/√(v⁻²−p²)。","Set p=0 and verify T=h·ln(v₂/v₁)/(v₂−v₁)=20·ln(5/3)/(5−3)≈5.108 s; set v₁=v₂ to see zero-gradient value X=p h/√(v⁻²−p²).")],
  notes:[],
  controls:[
    {id:"p",label:L("水平慢度","Horizontal slowness"),unit:"s/km",min:0,max:0.50,step:0.01,value:0.20},
    {id:"h",label:L("层厚","Layer thickness"),unit:"km",min:1,max:40,step:1,value:20},
    {id:"v1",label:L("顶部速度","Top velocity"),unit:"km/s",min:2,max:8,step:0.1,value:3.0},
    {id:"v2",label:L("底部速度","Bottom velocity"),unit:"km/s",min:1.5,max:7.5,step:0.1,value:5.0}
  ],
  presets:[
    {label:L("穿透","Penetrating"),values:{p:0.15,h:20,v1:3.0,v2:5.0}},
    {label:L("层内折返","Turning inside"),values:{p:0.25,h:25,v1:3.0,v2:5.0}},
    {label:L("顶部折返","Top turning"),values:{p:0.40,h:15,v1:3.0,v2:5.0}}
  ],
  scene:L("线性速度层射线路径","Ray path in linear-velocity layer"),
  plot:L("截距时间 τ(p)","Intercept time τ(p)"),
  animate:true,
  compute({p,h,v1,v2},t){
    const vTop=v1, vBot=v2;
    const pTop=1/vTop, pBot=1/vBot;
    let X=0,T=0,turnZ=null,status=1;
    let Xh=0,Th=0;

    // 零厚度特殊状态
    if(h===0){ status=-1; X=0; T=0; turnZ=null; }

    // 零梯度解析
    else if(Math.abs(vTop-vBot)<1e-12){
      const v=vTop;
      if(p===0){
        X=0; T=h/v; status=1;
      } else if(p<1/v-1e-12){
        const q=Math.sqrt(1/(v*v)-p*p);
        X=p*h/q; T=h/(v*v*q); status=1;
      } else if(Math.abs(p-1/v)<=1e-12){
        X=0; T=0; status=0; turnZ=0;
      } else {
        status=0; X=0; T=0; turnZ=0;
      }
    }

    // p≥1/v1 时在顶部折返，须先于 p=0 及非零梯度分支判断
    else if(p>=pTop){
      status=0; X=0; T=0; turnZ=0;
    }

    // p=0 解析
    else if(p===0){
      X=0;
      T=h*Math.log(vBot/vTop)/(vBot-vTop);
      status=1;
      turnZ=null;
    }

    // 非零梯度，0<p<1/v1
    else {
      const gp=(vBot-vTop)/h;
      const turn=(p>=pBot);
      const ve=turn?1/p:vBot;
      const c1=Math.sqrt(1-(p*vTop)*(p*vTop));
      const ce=turn?0:Math.sqrt(1-(p*ve)*(p*ve));
      X=(c1-ce)/(gp*p);
      T=Math.log(ve*(1+c1)/(vTop*(1+ce)))/gp;
      status=turn?2:1;
      turnZ=turn?h*(ve-vTop)/(vBot-vTop):null;
      Xh=X;
      Th=T;
    }

    const Xdisp=isFinite(X)?X:Number.POSITIVE_INFINITY;
    const Tdisp=isFinite(T)?T:Number.POSITIVE_INFINITY;
    const tau=isFinite(T)&&isFinite(X)?(T-p*X):Number.POSITIVE_INFINITY;

    const stTxt = status===-1?L("零厚度","zero thickness"):status===2?L("层内折返","turns inside"):status===0?L("顶部折返","turns at top"):L("穿透","penetrates");

    // Single-leg τ includes transmission and partial legs ending at a turn.
    function intercept(pp){
      if(!h||pp>=pTop)return 0;
      if(!pp)return vTop===vBot?h/vTop:h*Math.log(vBot/vTop)/(vBot-vTop);
      if(vTop===vBot)return h*Math.sqrt(pTop*pTop-pp*pp);
      const end=Math.min(vBot,1/pp);
      const a=Math.sqrt(Math.max(0,1-(pp*vTop)**2));
      const b=pp>=pBot?0:Math.sqrt(Math.max(0,1-(pp*end)**2));
      return h*(Math.log(end*(1+a)/(vTop*(1+b)))-a+b)/(vBot-vTop);
    }
    const nodes=Array.from({length:141},(_,i)=>pTop*i/140);
    const chartPoints=[...new Set(nodes.concat([Math.min(pTop,pBot),p]))].sort((a,b)=>a-b).map(pp=>[pp,intercept(pp)]);

    return{
      metrics:[
        [L("单程水平距离 X","One-way offset X"),isFinite(X)?X.toFixed(3):"∞","km"],
        [L("单程走时 T","One-way time T"),isFinite(T)?T.toFixed(3):"∞","s"],
        [L("状态","Status"),String(status)+" ("+stTxt+")",""]
      ],
      insight:L(
        "以下为单程量，折返路线的往返量需乘 2。p="+p.toFixed(2)+" s/km 时，X="+(isFinite(X)?X.toFixed(2):"∞")+" km，T="+(isFinite(T)?T.toFixed(2):"∞")+" s，τ="+(isFinite(tau)?tau.toFixed(2):"∞")+" s；射线"+stTxt+"。",
        "Values are one way. Double them for a full turning path. At p="+p.toFixed(2)+" s/km, X="+(isFinite(X)?X.toFixed(2):"∞")+" km, T="+(isFinite(T)?T.toFixed(2):"∞")+" s, τ="+(isFinite(tau)?tau.toFixed(2):"∞")+" s; the ray "+stTxt+"."
      ),
      chart:{
        x:L("水平慢度 p (s/km)","Horizontal slowness p (s/km)"),
        y:L("单程 τ (s)","One-way τ (s)"),
        series:[
          {name:L("τ(p)","τ(p)"),points:chartPoints}],
        markers:[{x:p,y:tau,label:"τ"}]
      },
      paint(g){
        g.rect(0,0,600,320,"#ffffff");
        const x0=70,y0=40,w=440,hh=220;
        g.rect(x0,y0,w,hh,"#f0f5f9","#2563eb",2);
        g.text(x0-12,y0,L("顶","Top"),"#192f4b",16,"left");
        g.text(x0-12,y0+hh,L("底","Bot"),"#192f4b",16,"left");

        const span=(status===2?2:1)*X;
        const xScale=Math.min(hh/Math.max(h,1), (w-32)/Math.max(span,1e-9));
        const midX=x0+(w-span*xScale)/2;
        let pts=[];

        if(status===-1){
          pts=[[midX,y0+hh/2]];
        } else if(status===0){
          pts=[[midX,y0]];
        } else {
          pts=[[midX,y0]];
          const zEnd=turnZ===null?h:turnZ;
          for(let i=1;i<=120;i++){
            const z=zEnd*(1-(1-i/120)**2);
            const v=vTop+(vBot-vTop)*z/h;
            const a=Math.sqrt(Math.max(0,1-(p*vTop)**2));
            const b=Math.sqrt(Math.max(0,1-(p*v)**2));
            const x=i===120?X:p*z*(v+vTop)/(a+b);
            pts.push([midX+x*xScale,y0+z/h*hh]);
          }
          if(status===2 && turnZ!==null && pts.length>1){
            const last=pts[pts.length-1];
            const sym=[];
            for(let i=pts.length-1;i>=0;i--){
              sym.push([2*last[0]-pts[i][0], pts[i][1]]);
            }
            pts=pts.concat(sym);
          }
        }



        if(pts.length>1){
          g.path(pts, status===0?"#db602a":(status===2?"#db602a":"#2563eb"), 3);
        }

        if(status===2 && turnZ!==null && turnZ<h){
          const yTurn=y0+(Math.min(Math.max(turnZ,0),h)/h)*hh;
          g.line(x0,yTurn,x0+w,yTurn,"#008678",2,true);
          g.text(x0+w-90,yTurn-14,L("折返面","Turning"),"#008678",16,"left");
        }

        if(status===0){
          g.circle(midX,y0,7,"#db602a","#ffffff",2);
          g.text(midX+14,y0+20,L("顶部折返","top turn"),"#db602a",16,"left");
        }

        if(pts.length>1 && isFinite(t)){
          const idx=Math.min(Math.max(0,Math.floor(t*(pts.length-1))),pts.length-1);
          g.circle(pts[idx][0],pts[idx][1],7,"#854bc7","#ffffff",2);
        }

        g.text(300,20,L("LAYERXT 状态码 ","LAYERXT status ")+status+"  "+stTxt,"#192f4b",17);
      }
    };
  },
  quiz:{
    q:L("速度线性层 h=20 km、v₁=3 km/s、v₂=5 km/s，p=0 时垂直走时约为多少？","In a linear-velocity layer h=20 km, v₁=3 km/s, v₂=5 km/s, what is the vertical travel time at p=0?"),
    options:[L("4.28 s","4.28 s"),L("5.11 s","5.11 s"),L("6.00 s","6.00 s")],
    correct:1,
    why:L("p=0 时 X=0，解析式 T=h·ln(v₂/v₁)/(v₂−v₁)=20·ln(5/3)/(5−3)=20·0.5108256/2≈5.108 s，约 5.11 s。","At p=0, X=0 and T=h·ln(v₂/v₁)/(v₂−v₁)=20·ln(5/3)/(5−3)=20·0.5108256/2≈5.108 s, about 5.11 s.")
  }
}));

