// Each stop is a snapshot of the same experiment students can open below.
window.teach('9.1', [
  [{az:0}, '正对花瓣', 'Face a petal', '橙点是听地面动静的小耳朵。正对蓝花瓣，第一下把线顶高。', 'The orange dot listens to the ground. At the tip of a blue petal, the line jumps up.'],
  [{az:45}, '走到缝里', 'In the gap', '绕到两片花瓣之间。这一个方向上，我们听的那种晃动消失了。', 'Move into the gap between petals. This kind of shaking fades to zero here.'],
  [{az:90}, '换一边听', 'Other side', '再绕到紫花瓣前。同一次地震，这里第一下朝反方向动，线往下弯。', 'Move to the purple petal. The same quake now gives a push the other way. The line dips.']
]);
window.teach('9.2', [
  [{phi:0,rake:-90}, '往下滑', 'Slide down', '想象两块积木贴在一起。橙色那块滑下坡，小球中间是浅蓝色。', 'Picture two blocks touching on a slope. Slide the orange one down. The ball is pale blue inside.'],
  [{phi:0,rake:0}, '横着滑', 'Slide across', '改成沿着裂缝横着擦过去。看小球，橙色的花纹也跟着变。', 'Now slide along the crack, like two books brushing past each other. Watch the orange patches turn.'],
  [{phi:0,rake:90}, '往上滑', 'Slide up', '橙色那块爬上坡。球心变橙了，说明正下方的岩石先被挤了一下。', 'Push the block uphill. The center turns orange. Rock straight below gets squeezed first.']
]);
window.teach('9.3', [
  [{dip:45,rake:90}, '先挤一挤', 'Squeeze', '每个点代表一个方向。看球心附近的橙点，那里两颗小珠子先靠近。', 'Each dot stands for a direction. Near the orange center, two little beads move closer first.'],
  [{dip:45,rake:0}, '找到分界', 'Find the edge', '换个滑动方向。分界线扫过球心，这个方向的第一下挤压变成零。', 'Change the slide. When a dividing line crosses the center, the first squeeze there goes away.'],
  [{dip:45,rake:-90}, '先拉开', 'Pull apart', '再把滑动方向倒过来。球心附近换成蓝点，两颗珠子先分开。', 'Finish reversing the slide. Blue dots now surround the center. The beads move apart first.']
]);
window.teach('9.4', [
  [{phi:0,$t:.99}, '迎面而来', 'Up ahead', '裂缝像拉链一样往右打开。前方的小耳朵听到的几声挤在一起。', 'The fault unzips to the right. Each new sound starts closer to the listener ahead, so they bunch up.'],
  [{phi:90,$t:.99}, '站在旁边', 'At the side', '换到侧面听。后面发出的波几乎没有抄近路，一声一声隔得更开。', 'Listen from the side. Later waves have almost no shortcut, so the taps spread out.'],
  [{phi:180,$t:.99}, '站在后面', 'Behind', '从后面听。越晚发出的波走得越远，第一声和最后一声隔得最久。', 'Listen from behind. Each new wave has farther to go. The taps take the longest to arrive as a group.']
]);
window.teach('9.5', [
  [{a:5,D:.5,$t:.27}, '看小圆片', 'Small patch', '圆片是岩石滑动的地方。像松开拉紧的橡皮筋，蓝条记下放松了多少。', 'The disk marks where rock slipped. Like a stretched rubber band, it relaxes. Blue shows how much.'],
  [{a:10,D:.5,$t:.57}, '圆片长大', 'Bigger patch', '圆片宽一倍，还是只滑那么远。把同样的变化摊开，蓝条就短了一半。', 'Make the disk twice as wide with the same slide. Spread over twice the distance, the blue bar halves.'],
  [{a:10,D:1,$t:.96}, '多滑一点', 'Slide farther', '滑动距离也加倍。蓝条回到了最初的长度，大圆片也能放松一样多。', 'Double the slide too. The blue bar returns to its first length, even on the bigger disk.']
]);
window.teach('9.6', [
  [{eta:.1,$t:.26}, '分蛋糕', 'Share a cake', '把可用的能量分成十块。这里一块跟波跑出去，九块用来撕开岩石。', 'Cut the available energy like a cake. One slice goes into waves. Nine help break the rock.'],
  [{eta:.5,$t:.61}, '一人一半', 'Half each', '让更多能量跟波走。蓝色和绿色现在各拿到一半。', 'Let the waves carry more. The blue waves and the green crack now get half each.'],
  [{eta:.9,$t:.97}, '波带走了', 'Waves win', '现在波拿走九块。数一数，两种颜色合起来还是十块。', 'Now the waves get nine slices. Count both colors together. There are still ten.']
]);
window.teach('9.7', [
  [{mw:4,$t:0}, '在近处', 'Close by', '把小屋放在震源附近。橙色星星发出波，蓝条表示这里能晃得多厉害。', 'Put a house near the orange star where the quake starts. Blue shows how much shaking to expect here.'],
  [{mw:4,$t:.85}, '远处再看', 'Far away', '把小屋搬远。像水波一圈圈散开，同一次地震在远处晃得轻些。', 'Move the house farther away. Waves spread like ripples on a pond, so this quake feels weaker here.'],
  [{mw:7,$t:.85}, '换大地震', 'Bigger quake', '小屋停在原地。换成更大的地震，这么远也会晃得更厉害。', 'Leave the house there. Try a bigger quake. Even this far away, the shaking grows stronger.']
]);
window.teach('9.8', [
  [{N:4}, '切成小格', 'Cut into tiles', '把断层画成方格。中间先滑，两边后滑，像两排小朋友先后拍手。', 'Draw the fault as tiles. The middle slides first, then the edges. Think of two groups clapping.'],
  [{N:12}, '再切细些', 'Smaller tiles', '每格再切小些。每组拍手的时间错开一点，小波开始叠在一起。', 'Use smaller tiles. The claps come closer together, so their little waves start to overlap.'],
  [{N:32}, '听合声', 'One long clap', '再细分同一块断层。许多小波挨得很近，叠起来像一阵长长的掌声。', 'Split the same fault more finely. Many small waves now add up to a long burst of applause.']
]);
window.teach('9.9', [
  [{v:10}, '搓搓手', 'Rub your hands', '轻轻搓搓手，手心会暖。两块岩石沿着缝慢慢擦过，也会发热。', 'Rub your hands together. They warm up. Rocks rubbing along a crack make heat too.'],
  [{v:60}, '搓快一点', 'Rub faster', '箭头变长，两边擦得更快。同样长的时间里，岩石生出更多热。', 'Longer arrows mean faster sliding. The rocks now make more heat in the same time.'],
  [{v:20}, '慢下来', 'Slow down', '再慢下来。摩擦的力没变，每秒滑得少了，热量条也跟着变短。', 'Slow down again. The rubbing force stays the same, but less sliding each second means less heat.']
]);
window.teach('9.10', [
  [{th:0}, '向前听', 'In front', '沿着裂缝跑开的方向听，几下晃动挤成一个又高又窄的波峰。', 'Listen ahead of the moving crack. The pushes bunch together into one tall, narrow bump.'],
  [{th:45}, '安静的角', 'Quiet angle', '绕到斜前方。这里测的那种左右晃动恰好抵消，线变平了。', 'Move diagonally. The sideways pushes we measure cancel here, leaving a flat line.'],
  [{th:90}, '侧面听', 'To the side', '再转到侧面。小耳朵又听到了，这次第一下朝反方向，线往下弯。', 'Listen from the side. The push comes back the other way, so the line bends down.'],
  [{th:180}, '向后听', 'Behind', '绕到后面。后来的波多走了一段路，波峰变宽。地震本身没变。', 'Listen from behind. Later waves travel farther, spreading the bump out. It is still the same quake.']
]);

window.teach('10.1', [
  [{$t:0}, '卡住了', 'Stuck', '试着用弹簧拉一块橡皮。桌面紧紧拽住它，刚开始它还不肯走。', 'Try pulling an eraser with a spring. The tabletop grips the eraser and holds it still.'],
  [{$t:.245}, '拉紧了', 'Stretch', '右边的小手继续拉。橡皮还没动，弹簧越拉越长，蓝条快到红线了。', 'Keep pulling on the right. The eraser stays put, the spring stretches and blue nears the red line.'],
  [{$t:.255}, '滑出去', 'Slip', '拉力够大了，橡皮突然滑一步，弹簧缩短。岩石突然错动就会引起地震。', 'A strong enough pull makes the eraser jump. The spring shortens. A sudden slip of rock causes a quake.'],
  [{$t:.48}, '又卡住了', 'Stuck again', '橡皮又停住了。继续拉，弹簧会怎样？看看蓝条是不是又长起来了。', 'The eraser sticks again. What happens if we keep pulling? See the blue bar grow again.']
]);
window.teach('10.2', [
  [{phi:0}, '推一把', 'A little push', '一处岩石滑过，会推到邻居。看右边的小点，蓝色表示更容易滑动。', 'A slipping rock nudges its neighbors. Find the dot on the right. Blue makes a slide easier there.'],
  [{phi:45}, '转动裂缝', 'Turn the crack', '转动邻居的裂缝。像斜着推抽屉，同样一推，顺着缝的力会变。', 'Turn the nearby crack. Like pushing a drawer at an angle, the same push acts differently along it.'],
  [{phi:90}, '更难滑了', 'Harder to slip', '小点现在落在橙色里，更难滑。颜色只说难易，猜不出哪天会地震。', 'The dot now sits in orange. Sliding is harder here. Colors cannot tell us when a quake will happen.']
]);
window.teach('10.3', [
  [{W:10,lam:.2}, '数十天', 'Ten days', '想象每天都可能掉下一颗小石子。数十天，平常平均能收集两颗。', 'Pretend little quakes drop pebbles into a jar at random. In ten days we expect two on average.'],
  [{W:20,lam:.2}, '多等十天', 'Wait longer', '再多等十天。就算每天掉石子的机会一样，平均也能收集四颗。', 'Wait ten more days. With the same chance each day, we now expect four pebbles on average.'],
  [{W:30,lam:.2}, '小心误报', 'False alarms', '数三十天，平均有六颗。偶尔会碰巧多到响铃，所以响铃也可能是误报。', 'In thirty days we expect six. Sometimes chance alone gives enough for the bell to ring. A false alarm!']
]);
window.teach('10.4', [
  [{a:1,w:5}, '看五年', 'Five years', '橙点是上次地震。绿色框圈出接下来的五年，两根条是两种猜法算出的机会。', 'The dot marks the last quake. Green shows the next five years. Two rules give two chances of a quake.'],
  [{a:20,w:5}, '等得更久', 'Wait longer', '等了更久，再看五年。蓝条像每次重新掷骰子，橙条却会记得等了多久。', 'Wait longer, then look ahead five years. Blue rolls fresh dice. Orange remembers how long we waited.'],
  [{a:20,w:12}, '多看几年', 'Wider window', '把绿色框拉长。两根条都变长了，因为有更多时间等到下一次。', 'Stretch the green window. Both bars grow because there is more time for the next quake to happen.']
]);
window.teach('10.5', [
  [{$t:0}, '刚震完', 'Just after', '大地震刚过去，接着来的小震叫余震。像刚下大雨，雨点挤得很密。', 'Little quakes after a big one are called aftershocks. At first they come thick and fast like rain.'],
  [{$t:1/30}, '一天后', 'One day later', '一天过去了。小点慢慢变稀，接下来同样长的一小时里，余震通常会少些。', 'A day passes. The dots thin out. We expect fewer aftershocks in the same stretch of time.'],
  [{$t:1}, '三十天后', 'One month on', '到第三十天，余震已经少了很多。小点稀了，偶尔还会有。', 'By day thirty, aftershocks are much less frequent. A few can still happen.']
]);

window.teach('11.1', [
  [{zeta:.1,$t:.25}, '合拍了', 'In rhythm', '地面踩准节拍，像每次都推对了秋千。小球相对盒子晃得很大。', 'The ground moves in rhythm, like well-timed pushes on a swing. The ball swings far inside its case.'],
  [{zeta:.5,$t:.75}, '加点阻力', 'Add drag', '像把手伸进水里摇，阻力让晃动变小。看右边的尖峰变矮了。', 'Add drag, like waving a hand under water. The ball moves less. Watch the tall peak shrink.'],
  [{zeta:1,$t:1}, '阻尼变大', 'More drag', '这种减弱晃动的作用叫阻尼。再多加一点，右边的尖峰被抹平了。', 'This calming effect is called damping. Add more and the sharp peak smooths away.']
]);
window.teach('11.2', [
  [{T:6,A:12,C:-10,$t:.2}, '听海浪', 'Hear the sea', '海浪也会让大地轻轻抖。地震仪听到的慢节拍，画成橙色的小山。', 'Ocean waves make the ground tremble gently. The orange hill marks that slow beat.'],
  [{T:6,A:35,C:-10,$t:.46}, '浪变大了', 'Bigger waves', '海浪带来的晃动变强。橙色小山长高，山顶还在原来的位置。', 'The ocean makes stronger tremors. The orange hill grows taller, but its tip stays in place.'],
  [{T:15,A:35,C:-10,$t:.71}, '节拍放慢', 'Slower beat', '每一下隔得更久。橙色山顶往左跑，那边是更慢的节拍。', 'Leave more time between beats. The orange hill slides left to the slower side.'],
  [{T:15,A:35,C:30,$t:.97}, '车开来了', 'Here comes a bus', '车轮也会让地面抖。右边紫色的小山升起来，那是车轮带来的快节拍。', 'Wheels shake the ground too. A purple hill rises on the right for the faster beat of traffic.']
]);
window.teach('11.3', [
  [{delta:0,thickness:50}, '并排出发', 'Side by side', '把同一个晃动拆成两份，像两位小跑手。这里一样快，一起到终点。', 'Split one shake into two parts, like two runners. At the same speed they reach the line together.'],
  [{delta:4,thickness:50}, '一快一慢', 'Fast and slow', '换一块岩石。它让一个方向的晃动传得快一点，蓝色先到，绿色晚一点。', 'Try a rock where one kind of wiggle travels faster. Blue arrives first. Green comes a little later.'],
  [{delta:4,thickness:100}, '路再长些', 'Longer race', '两位跑手的速度都没变，路程加倍。绿色落后的时间也跟着加倍。', 'Keep both speeds the same and double the distance. Green now finishes twice as long after blue.']
]);
window.teach('11.4', [
  [{f:.01,h:.25,$t:.25}, '慢慢摇', 'Slow shake', '轻轻慢摇盒子，小球来得及跟上。它离盒子里的虚线总是很近。', 'Rock the case slowly. The ball keeps up and stays near the dashed line inside the case.'],
  [{f:.05,h:.25,$t:.5}, '对上节拍', 'Match the beat', '摇得刚好合拍，小球离虚线很远。像推秋千，每次都能多晃一点。', 'Shake in rhythm. The ball swings far from the line, like a swing getting a push at just the right time.'],
  [{f:.25,h:.25,$t:.75}, '快速摇', 'Fast shake', '再摇快些。盒子带着虚线上下跑，小球却几乎留在原地。', 'Shake faster. The case carries the dashed line up and down, but the ball stays almost still.']
]);

window.FirstQuestions=Object.assign(window.FirstQuestions||{}, {
  '9.1':['绕个弯，地震的信号就没了？','Can a quake go quiet in one direction?'],
  '9.2':['小球的花纹怎么告诉我石头往哪滑？','How can a ball show which way rocks slide?'],
  '9.3':['哪里先挤，哪里先拉？','Which way does the first push go?'],
  '9.4':['为什么前面听着短，后面听着长？','Why do the taps bunch up in front?'],
  '9.5':['滑得更远，岩石一定松得更多吗？','Does more slip always mean more relief?'],
  '9.6':['地震的能量去哪儿了？','Where does the energy go?'],
  '9.7':['同一次地震，远处也一样晃吗？','Does the same quake feel different far away?'],
  '9.8':['一格一格的小波怎么拼成大波？','How do little waves add up?'],
  '9.9':['石头也能像搓手一样发热吗？','Can rocks warm up like rubbing hands?'],
  '9.10':['换个位置，记录的波会变样吗？','How does the wave change as we move?'],
  '10.1':['一直在拉，为什么突然才滑？','Why does a slow pull cause a sudden slip?'],
  '10.2':['一块岩石滑动，邻居会怎样？','What happens to the rocks next door?'],
  '10.3':['小震多了，就要有大震吗？','Do more small quakes mean a big one is next?'],
  '10.4':['等得越久，下一次就越近吗？','Does waiting longer change the odds?'],
  '10.5':['大震过后，小震会越来越少吗？','Do aftershocks get less frequent?'],
  '11.1':['怎样让小球别晃得太厉害？','How can we calm a bouncing ball?'],
  '11.2':['大地安静时，地震仪能听到什么？','What can we hear between quakes?'],
  '11.3':['一起出发的波怎么会一先一后到？','How can one wave arrive in two parts?'],
  '11.4':['地震仪怎样看见地面在晃？','How can a hanging ball reveal a shake?']
});
