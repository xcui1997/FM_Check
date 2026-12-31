window.FirstQuestions=Object.assign(window.FirstQuestions||{},{
  '2.1':['从两边挤，斜缝为什么也会想滑？','Why can a squeeze make a slanted crack slip?'],
  '2.2':['小方格动了，就一定变形了吗？','If a square moves, does its shape change?'],
  '2.3':['拉开一样远，哪根弹簧更费力？','Which spring is harder to stretch?'],
  '2.4':['量一量，能猜出石头有多硬吗？','Can we tell how stiff a rock is?']
});
window.teach('2.1',[
  [{sxx:-60,syy:0,sxy:0,az:0},'挤一挤','Squeeze','像挤海绵一样，两块板一起往里推。红箭头越长，推得越用力。','Squeeze the rock like a sponge. Both plates push in. A longer red arrow means a stronger push.'],
  [{sxx:-60,syy:0,sxy:0,az:0},'放大一格','Zoom in','盯住黄色小格。把它放大，邻居也在挤它。每一小块面上分到多少力，就是应力的意思。','Zoom in on the gold cell. Its neighbors push on it. Stress tells us how much force each bit of area carries.'],
  [{sxx:-60,syy:0,sxy:0,az:45},'斜着切','Tilt the cut','想象在小格里切一刀。转动黑色切线，蓝箭头告诉你，另一边的岩石怎样推这个切面。','Imagine a cut through the cell. Tilt the dark line. Blue shows the push across that cut.'],
  [{sxx:-60,syy:0,sxy:0,az:45},'分开看','Split the push','蓝箭头能拆成两支。橙色把缝压紧，绿色想让两边错开。摩擦够大时，它们仍然不会滑。','Split blue into two pushes. Orange clamps the crack shut. Green tries to slide it. Friction can hold it still.']
]);
window.teach('2.2',[
  [{wave:0,$t:0},'一起走','Move together','把整块积木推向右边。两个点走得一样远，间距没变。积木换了位置，形状和大小都没变。','Slide the whole block right. Both dots move the same distance. The gap stays the same.'],
  [{wave:0,$t:0.5},'挤一格','Squeeze a cell','波来了。放大中间的一格，两个点越靠越近。格子变窄了，这种大小或形状的变化叫应变。','A wave arrives. Zoom in on one cell. Its dots get closer. We call this change in size or shape strain.'],
  [{wave:0,$t:1},'推着走','Push and pull','看 P 波。挤在一起的地方向右跑，点只在原地附近左右摆，像弹簧一圈圈传递挤压。','Watch the P wave. The squeeze travels right, but each dot just rocks back and forth like a spring coil.'],
  [{wave:1,$t:1},'上下摇','Shake across','换成 S 波。波还往右走，点却上下摆，方格歪了。像抖绳子，手上下动，波往前跑。','Now an S wave. The dots bob up and down and the squares tilt. Like a rope you shake, the wave still travels right.']
]);
window.teach('2.3',[
  [{lam:15,mu:10,exx:0.2,exy:0},'轻轻拉','Tug gently','把岩石想成一根弹簧。按住左边，往右拉一点。虚线标出它原先有多长。','Think of a rock as a spring. Hold the left end and tug the right. The dotted line marks its old length.'],
  [{lam:15,mu:10,exx:0.8,exy:0},'拉得更长','Pull farther','继续往右拉。伸长量变成四倍，红箭头也变成四倍。这里只看弹簧还能弹回去的小变化。','Stretch it four times as far. The red arrow grows four times as long. We only try small, elastic stretches.'],
  [{lam:30,mu:30,exx:0.8,exy:0},'换硬弹簧','Stiffer spring','让下面的弹簧变硬，仍然拉到同一条线。它要更大的力。看哪支红箭头更长。','Make the bottom spring stiffer. Pull both to the same line. Which one needs the longer red arrow?'],
  [{lam:30,mu:30,exx:0.8,exy:0.6},'推歪它','Push sideways','再把顶部往右推，底部往左推。小格子歪了，要维持这个形状，就得沿着表面用力。','Push the top right and the bottom left. The grid tilts. To keep it tilted you need a push along each face.']
]);
window.teach('2.4',[
  [{E:30,nu:0.25,R:0.5,noise:0},'量一量','Measure','从三个方向挤石头。三把小尺分别量出每个方向缩短了多少。图里的变化特意放大了。','Squeeze a rock from three directions. Measure each tiny change in length. We make the changes look bigger here.'],
  [{E:30,nu:0.25,R:0.5,noise:0},'倒着猜','Work backward','知道推得多用力，再看它缩短了多少，就能倒过来猜石头有多硬。金色点和蓝条对上了吗？','If we know the pushes, the changes tell us how stiff the rock is. Do the gold guesses meet the blue bars?'],
  [{E:30,nu:0.25,R:0.5,noise:5},'手抖一下','A shaky ruler','量的时候，尺子歪了一点。蓝条变了，猜出来的硬度也会变。石头本身还是那块石头。','A shaky ruler changes the blue readings. Our guess changes too, even though we have the same rock.'],
  [{E:30,nu:0.25,R:0.25,noise:5},'看裂缝','At the crack','看看石头里的裂缝。橙箭头压住它，绿箭头想推它滑动。把两个方向分开，就能比较谁占上风。','Look at the crack. Orange presses it shut. Green tries to slide it. We compare that push with the grip of friction.']
]);
