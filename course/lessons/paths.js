// Watch the paths, listen for echoes, and follow the moving ground.
// Every frame gives values for the chapter's original model.
window.teach('5.1', [
  [{v1:3}, '两条路', 'Two routes', '蓝线走地面，橙线绕到地下。它们同时到绿点。绕远路怎么还能打平？', 'Blue goes straight. Orange dips underground. They tie at the green dot. How can that be?'],
  [{v1:5}, '地下快车', 'Fast lane', '橙线在地下跑得更快了。看上面的数字，两条路打平的距离变短了。', 'Orange gets a faster lane below. The distance at the top gets smaller. It ties sooner.'],
  [{v1:7}, '谁先到', 'Who wins?', '再给地下加点速。要是把终点放到绿点更远处，橙线就能先到了。', 'The deep lane gets faster still. Beyond the green dot, orange wins the race.']
]);

window.teach('5.2', [
  [{h:0.4,sig:0}, '抄近道', 'A shallow dip', '沿蓝线走一遍。先往下，沿着快车道跑，再回到地面。', 'Trace the blue path. Go down a little, zip along the fast layer, then come back up.'],
  [{h:1.2,sig:0}, '往下挖', 'Dig deeper', '快车道埋得更深了。蓝线要多花时间上下跑，得跑更远才追得上橙线。', 'Bury the fast lane deeper. Blue spends longer going down and up, so it needs more room to catch orange.'],
  [{h:2,sig:0}, '猜深度', 'Guess the depth', '看蓝线两头多长！知道波跑多快，就能用它多花的时间猜出这层有多厚。', 'Look at the long blue ends. If we know the speeds, the extra travel time tells us how deep the lane is.']
]);

window.teach('5.3', [
  [{p:0.28,eps:0.002}, '第一道门', 'One gate', '把紫线当作尺子。它在蓝条里，却在橙条外，所以波只能穿过第一层。', 'Use purple as a ruler. It fits inside blue but misses orange. Only one layer lets the wave in.'],
  [{p:0.19,eps:0.002}, '再开一扇', 'Two gates', '让波朝下走得更直一点。紫线移进橙条，波也能穿过第二层了。', 'Aim the wave more straight down. Purple moves inside the orange bar. Now two layers let it through.'],
  [{p:0.09,eps:0.002}, '到底啦', 'All three', '紫线连最短的绿条也进去了。紫点到达底部，表示波能穿过三层。', 'Purple fits even in the shortest bar. The bottom dot means the wave can cross all three layers.']
]);

window.teach('5.4', [
  [{eps:0.08,smooth:0}, '看表猜速', 'Read the clock', '只看终点的秒表，能猜到两段各跑多快吗？左图蓝线之间的点都说得通。', 'One stopwatch times two laps. How fast was each lap? Any dot between the blue lines could fit.'],
  [{eps:0.005,smooth:0}, '看得更准', 'Better timing', '秒表准了，蓝线靠拢了。沿细带走一走，可能的答案还是有很多。', 'A better clock brings the blue lines closer. You can still pick many spots along that thin strip.'],
  [{eps:0.005,smooth:1}, '加个猜想', 'Make a guess', '假设两段跑得一样快，橙点就移动了。它离黑点还有距离，猜想也会出错。', 'Guess that the two speeds match. Orange moves away from the dark dot. Our guess can be wrong.']
]);

window.teach('5.5', [
  [{ds:0,noise:0,lambda:0}, '两段一样', 'A tie', '波要穿过两层。每层用 0.8 秒，两段合起来是 1.6 秒。', 'A wave crosses two layers. It takes 0.8 seconds in each one. That makes 1.6 seconds in all.'],
  [{ds:0.1,noise:0,lambda:0}, '互相抵消', 'Give and take', '上面慢了 0.1 秒，下面快了 0.1 秒。终点的秒表还是 1.6 秒！', 'The top takes 0.1 seconds more. The bottom takes 0.1 seconds less. The clock still says 1.6!'],
  [{ds:0.2,noise:0,lambda:0}, '中途计时', 'Halfway clock', '现在上层用了整整 1 秒。看中间的绿点，在这里也计时，就能分清两段了。', 'Now the top takes a whole second. A second clock at the green dot lets us time each part separately.']
]);

window.teach('5.6', [
  [{nz:2,lam:0.1}, '地下棋盘', 'Hidden tiles', '地下藏着一块快、一块慢的格子。沿绿线计时，猜猜波在哪些格子里慢了。', 'Some tiles slow a wave down. Others speed it up. Time trips along the green lines to find the slow tiles.'],
  [{nz:3,lam:0.1}, '找线索', 'Count clues', '格子变小了。穿过同一格的绿线越多，里面的紫圈就越大。', 'Now the tiles are smaller. Look for big purple rings. They mark tiles crossed by more paths.'],
  [{nz:4,lam:0.1}, '拼出花纹', 'Spot the pattern', '看看相邻格子里的数。正数表示波慢了一点，负数表示快了一点，像棋盘一样交替。', 'Read two tiles side by side. Positive means slower, negative means faster. Can you spot the checkerboard?']
]);

window.teach('5.7', [
  [{cov:90}, '听声音', 'Listen', '想象绿点是小耳朵，都挤在一边。右边的紫圈又细又长，沿长边很难猜准声音从哪来。', 'Green ears listen from one side. The long purple oval shows where the source is hard to pin down.'],
  [{cov:200}, '散开些', 'Spread out', '让耳朵散开，从更多方向听。看右边的紫圈，长短两边没差那么多了。', 'Spread the ears out. They hear from more directions. The purple oval looks rounder.'],
  [{cov:360}, '围成一圈', 'All around', '耳朵围成一圈，紫圈也变圆了。现在向哪边猜位置都差不多准。', 'Put ears all around the quake. Purple turns round. The guess is equally good in all directions.']
]);

window.teach('5.8', [
  [{h2:10}, '三条跑道', 'Three lanes', '三个深度有三条跑道。看下方彩条，绿、蓝、橙依次表示哪条路的波先到。', 'Three layers race. Read from left to right. Green, blue and orange show which path gets there first.'],
  [{h2:22}, '加厚中层', 'More to cross', '中间那层厚了。要去最底层就得多跑一段，橙线的起点往右移。', 'Thicken the middle layer. It takes longer to go all the way down. Orange now starts farther right.'],
  [{h2:36}, '找换色处', 'Find the bend', '蓝线赢得更久了。看看蓝变橙的位置，就有了猜中间层厚度的线索。', 'Blue wins for longer. The change from blue to orange helps us work out the middle layer’s thickness.']
]);

window.teach('6.1', [
  [{phi:90,$t:0}, '瞧小球', 'Watch one bead', '波向右跑。盯住中间的橙球，它在最右边停了一瞬。看看橙球两边的小蓝球。', 'The wave moves right. The orange bead pauses on the right. Notice the blue beads next to it.'],
  [{phi:90,$t:0.25}, '挤或拉', 'Push or pull', '小球穿过原位时跑得最快。身边的间距也变得最多。看两条能量条一起长高。', 'The bead races through its starting spot. The spacing changes most there too. Both energy bars grow.'],
  [{phi:90,$t:0.5}, '一起变', 'Together', '小球到了另一头，又停了一瞬。两条都降到零。这列行进的波，运动和变形总是各分一半能量。', 'At the other end the bead pauses again. In this traveling wave, motion and stretch share energy equally.']
]);

window.teach('6.2', [
  [{r:10}, '向外传', 'Spread out', '想象从地下拍一下手。波向四面八方传开，像一个越吹越大的球。', 'Imagine a clap underground. A wave spreads in all directions like a growing balloon.'],
  [{r:20}, '两倍远', 'Twice as far', '距离变成两倍。相同的能量摊在四倍大的球面上，右边的波峰只剩一半高。', 'Twice as far away, the same energy covers four times the area. The wiggle is half as tall.'],
  [{r:40}, '四倍远', 'Four times', '再走远一倍。能量摊得更开，波峰只有最初的四分之一高。', 'Double the distance again. The energy spreads out. The wiggle is a quarter of its first height.']
]);

window.teach('6.3', [
  [{ang:15}, '一分为二', 'A fork', '蓝色的波撞到分界线。有一点能量弹回去，大部分穿过去。看两条彩色路。', 'Blue hits the boundary. A little energy bounces back. Most passes through. Follow the two colored paths.'],
  [{ang:42}, '贴着走', 'Skim along', '斜着撞过去。下层跑得快，穿过去的波转了个弯，几乎贴着分界线走。', 'Aim at a slant. Waves go faster below, so the lower path bends and nearly skims the boundary.'],
  [{ang:62}, '全弹回', 'Bounce back', '再斜一点。能量全弹回来了，下面只在靠近分界线的地方跟着摇。', 'Tilt more. All the energy bounces back. A little wiggle still hugs the boundary below.']
]);

window.teach('6.4', [
  [{$t:0.15}, '往下跑', 'Dive', '看蓝点往下跑。地下越深跑得越快，路也慢慢弯了。', 'Follow the blue dot down. The wave goes faster deeper down, and the path starts to bend.'],
  [{$t:0.5}, '转个弯', 'Turn', '蓝点走到最低处。现在它朝旁边走，接着要往上弯。记住下面蓝线的山峰。', 'At the bottom the dot moves sideways, ready to turn up. Remember the peak of the blue wiggle.'],
  [{$t:1}, '换了形', 'A new shape', '拐弯以后看橙线。蓝线在正中间是山峰，橙线却穿过中线。小波的节拍变了。', 'Look at orange after the turn. Where blue has a peak, orange crosses the middle line. The beat shifted.']
]);

window.teach('6.5', [
  [{f:0.4}, '轻轻推', 'Little pushes', '想象推秋千。地下的摇动像一下一下地推，节拍没对上，地面只摆一点。', 'Think of pushing a swing. Shakes from below are little pushes. At this beat the surface barely sways.'],
  [{f:1.25}, '正合拍', 'In step', '现在推得正合拍。每一下都帮上了忙，地面摆得特别大。这叫共振。', 'Now each push comes at just the right time. The ground swings much farther. That is resonance.'],
  [{f:2.5}, '推太快', 'Too quick', '推得更快了，却错过刚才的好节拍，地面的摆动又小了。', 'The pushes come faster now. They miss that helpful beat, and the surface sways less again.']
]);

window.teach('6.6', [
  [{L:50,Q:300}, '两种声音', 'Two notes', '蓝线起伏慢，橙线起伏快。先让它们走一小段，看看两排波峰有多高。', 'Blue wiggles slowly. Orange wiggles quickly. After a short trip, compare the heights of the two rows.'],
  [{L:240,Q:300}, '谁先变小', 'Which fades?', '两种波一起往远处走，岩石吸收了一些能量。橙色的小快波矮得更快。', 'Rock takes up some energy along the way. Look how much faster the quick orange wiggles shrink.'],
  [{L:650,Q:300}, '剩下什么', 'What is left?', '再远一点，快波快看不见了。慢波还在，所以远处收到的波常常更平滑。', 'Far away, the quick wiggles nearly disappear. The slow ones remain, so the wave often looks smoother.']
]);

window.teach('6.7', [
  [{v1:3,v2:3,r1:2.7,Q:300}, '一样的路', 'Same material', '两层一样。蓝点穿过去，找不到弹回来的回声。', 'The two layers match. Watch blue pass through. Can you find an echo?'],
  [{v1:3,v2:7,r1:2.7,Q:300}, '碰到不同', 'A change', '让下面那层跑得更快。两层不一样了，现在有个橙色回声弹回来。', 'Make waves faster in the lower layer. The layers differ now. An orange echo bounces back.'],
  [{v1:3,v2:7,r1:2.7,Q:10}, '路上变弱', 'Fade away', '两层的差别没变。但路上损失更多，右边的波越走越小。这和弹回来是两件事。', 'Keep the same boundary. More energy is lost on the way. The wiggle on the right fades faster.']
]);

window.teach('7.1', [
  [{$t:0.25}, '敲一下', 'Tap', '轻轻敲一下地面。蓝点带着振动向下跑，旁边的秒表开始计时。', 'Tap the ground. The blue dot takes the shake down into the rock. Start the clock.'],
  [{$t:0.5}, '碰到岩层', 'Hit a layer', '到下一层啦！一小部分波弹了回来，像对着山谷喊一声有了回声。', 'At the next layer, a little of the wave bounces back. Think of an echo in a valley.'],
  [{$t:0.999}, '听回声', 'Hear an echo', '回声到地面了。秒表记下去和回两段时间。猜深度时，只用其中的一半。', 'The echo is back. The clock counted the trip down and up. Use half that time to find the depth.']
]);

window.teach('7.2', [
  [{vt:4}, '差一点', 'Out of step', '想象九个人一起拍手。猜的波速太快，给远处的回声扣掉的时间不够，蓝点排歪了。', 'Think of nine people clapping. Guess too fast and far echoes are still late. Blue dots lean right.'],
  [{vt:2}, '挪过头', 'Too far', '这回猜得太慢了。远处的蓝点往左挪过了头，又拍不齐了。', 'Now the guess is too slow. The far dots slide too far left. The claps still miss each other.'],
  [{vt:2.5}, '拍齐啦', 'In step', '猜对了！蓝点排成一列。把这些回声加起来，像同时拍手一样响亮。', 'Right speed! The dots line up. Add the echoes together and they sound like one big clap.']
]);

window.teach('7.3', [
  [{d:40,f:20,snr:40}, '两声敲击', 'Two taps', '两道短线代表两个回声。每个回声都拖着小尾巴。数数下面有几个山峰。', 'Each mark stands for an echo. Each echo has a little tail. Count the peaks below.'],
  [{d:10,f:20,snr:40}, '挤在一起', 'Too close', '把两声敲击靠近。尾巴叠在一起，下面看起来像只有一个山峰。', 'Move the two taps closer. Their wiggles overlap. Now the two peaks look like one.'],
  [{d:10,f:60,snr:40}, '换短声音', 'Shorter taps', '敲击时间不动，换成更短的波。尾巴短了，又能分出两座山峰啦。', 'Keep the marks still but use shorter wiggles. Now you can see both peaks again.']
]);

window.teach('7.4', [
  [{vm:1.6}, '猜得慢', 'Too slow', '地下藏了一颗石子。用回声时间画圆弧，猜的波速太慢，弧就够不到石子。', 'A pebble is hidden underground. Draw arcs from echo times. Guess too slow and the arcs fall short.'],
  [{vm:2.4}, '猜得快', 'Too fast', '猜得太快，圆弧又画大了。它们越过石子，也没能一起碰头。', 'Guess too fast and the arcs grow too big. They go past the pebble and miss each other there.'],
  [{vm:2}, '找到啦', 'In focus', '这次速度正好。所有圆弧都穿过同一点，石子就藏在那里。', 'This speed fits. All the arcs pass through the same spot. That is where the pebble is hiding.']
]);

window.teach('7.5', [
  [{st:0,no:0}, '排队到达', 'In order', '近处先听到回声，远处后听到。看这些蓝点，它们弯成一条小坡。', 'The nearest listener hears the echo first. Farther ones hear it later. The blue dots make a little slope.'],
  [{st:80,no:0}, '一起迟到', 'All late', '假如每个回声都晚到同样久，整排蓝点就一起往下移，彼此的间隔没变。', 'Make every echo equally late. All the dots slide down together. The gaps between them stay the same.'],
  [{st:0,no:0}, '一起挪回', 'Slide back', '把多等的时间一起扣掉。蓝点又回到原来的路线上了。', 'Take the extra wait off every clock. The dots are back on their old path.']
]);

window.teach('7.6', [
  [{H:20}, '快慢两路', 'Two speeds', '波碰到地壳底部，一部分变成慢波。地面先收到快的蓝波，再收到慢的橙波。', 'At the base of the crust, part of the wave changes into a slower kind. Blue arrives first, then orange.'],
  [{H:35}, '多跑一段', 'More to cross', '地壳变厚了。两种波要跑更久，快慢的差距也拉大了。看右边的两个点。', 'More crust to cross. The slower wave falls farther behind. Watch the two dots on the right.'],
  [{H:55}, '听出厚度', 'Time the gap', '两点隔得更远了。知道波速和方向，用这段等待时间就能猜出地壳有多厚。', 'The dots are farther apart. If we know speeds and direction, the wait tells us how thick the crust is.']
]);

window.teach('7.7', [
  [{ap:0.5}, '挤在一起', 'Close together', '地下的小点把波送向地面。接收器挤在一起，听到的回声差不多同时到。', 'A buried dot scatters waves to the surface. Huddled listeners hear them at nearly the same time.'],
  [{ap:1.5}, '分头去听', 'Spread out', '把接收器拉开。越靠边的接收器离小点越远，听到得越晚。', 'Spread the listeners out. The ones at the ends are farther from the dot, so their echoes come later.'],
  [{ap:2.8}, '倒着找', 'Trace back', '按每条路的用时倒着找。来自不同方向的线索在同一点碰头，这里的信号就加在一起了。', 'Trace each trip backward using its time. Clues from many directions meet and add up at the buried dot.']
]);

window.teach('7.8', [
  [{xs:0.5,st:0}, '近处听', 'Listen nearby', '一边敲，一边听。近处的路只比直上直下长一点，回声到达时间很接近。', 'Listen nearby. The slanted trip is only a little longer than the straight one. The echoes come close.'],
  [{xs:2.5,st:0}, '远处听', 'Farther away', '把两头分开，斜着走的路长了。比较两次用时，就能猜到岩层的波速和深度。', 'Pull the ends apart. The slanted path grows longer. Compare the two times to find speed and depth.'],
  [{xs:2.5,st:60}, '慢了几拍', 'An extra wait', '给两个钟都多加一点时间，路却没变。算深度前，要把多加的时间扣掉。', 'Add a wait to both clocks. The paths stay the same. Take off the wait before finding depth.']
]);

window.teach('8.1', [
  [{f:0.01}, '慢慢摆', 'Slow sway', '看左边这串小珠子。它们代表不同深度的岩石。慢慢左右摆，深处也跟着动。', 'Each bead stands for rock at a different depth. At a slow beat even the deep beads sway sideways.'],
  [{f:0.03}, '加快节拍', 'Faster beat', '节拍加快，下面的小珠子摆得小了。这列波的摇动越来越集中在上层。', 'Speed up the beat. The deep beads move less. More of the shaking stays near the top.'],
  [{f:0.1}, '看浅层', 'Near the top', '上层像一条慢车道。摇动主要留在这里，右边的波速也更接近上层的速度。', 'The top is a slow lane. When most shaking stays there, the wave travels closer to that slower speed.']
]);

window.teach('8.2', [
  [{z:0}, '看小石子', 'One pebble', '波往右跑。盯住地面上的橙点，它绕着小圈转，转一圈又回到原处。', 'The wave travels right. Watch the orange pebble at the surface. It goes around a loop and comes back.'],
  [{z:0.15}, '往下看', 'Look below', '换看浅层的一点。看右边放大的脚印，左右走得少了，圈变得又高又瘦。', 'Pick a point just below. Its trail on the right is tall and thin. It moves less from side to side.'],
  [{z:1}, '藏得更深', 'Deeper still', '再往深处看。小圈缩小了。这里的岩石感到的摇动比地面轻多了。', 'Look much deeper. The loop shrinks. The rock down here feels much less shaking than at the surface.']
]);

window.teach('8.3', [
  [{B:0.1,D:100,s:2}, '一起出发', 'Set out', '把一个短波包想成几位一起起跑的小朋友。刚出发，它们几乎同时到。', 'Think of a short burst as runners setting off together. After a short trip they finish almost together.'],
  [{B:0.1,D:2000,s:2}, '拉开一点', 'Spread out', '不同节拍的小波跑得有快有慢。路长了，它们到达的时间就慢慢分开。', 'Waves with different beats run at different speeds here. A longer trip spreads their arrival times apart.'],
  [{B:0.1,D:5000,s:2}, '拖成长串', 'A longer burst', '看下方的蓝色小山变宽了。原来短短的一声，到了远处听起来就拖长了。', 'See the blue hill widen below? A sound that began as a short burst lasts longer far away.']
]);

window.teach('8.4', [
  [{delta:45}, '绕地球', 'Two ways', '从地球顶上的点出发，向两边跑。蓝线走短路，橙线要绕地球一大圈。', 'Start at the top of Earth. Go both ways. Blue takes a short path. Orange goes almost all the way around.'],
  [{delta:105}, '终点挪开', 'Move the finish', '把绿色终点挪远。蓝线变长，橙线却变短了。看看两个用时怎么变。', 'Move the green finish farther away. Blue grows longer while orange gets shorter. Compare their times.'],
  [{delta:170}, '快打平了', 'Nearly tied', '快到地球另一面了。两条路都快是半圈，所以两列波几乎同时到。', 'The finish is almost opposite the start. Both paths cover nearly half a circle. The waves almost tie.']
]);

window.teach('8.5', [
  [{d:95,n:0}, '数节拍', 'Count beats', '两个小钟跟着波转圈。波从第一个钟跑到第二个钟，花了四分之一圈的时间。', 'Two clocks keep the wave’s beat. The trip between them takes a quarter turn of the hand.'],
  [{d:475,n:0}, '少数一圈', 'Miss a turn', '把两个钟拉远。指针看起来又只差四分之一圈。猜猜中间有没有多转一整圈？', 'Move the clocks farther apart. The hands still look a quarter turn apart. Could a whole turn be hiding?'],
  [{d:475,n:1}, '补上整圈', 'Add it back', '看下面的路。补上一整圈，才是波真正花的时间，一圈又四分之一圈。', 'Trace the path below. Count the missing full turn too. The wave really took one and a quarter turns.']
]);

window.teach('8.6', [
  [{l:5}, '一颗球', 'A ball', '想象地球像铃铛一样振动。看圆边有的地方鼓起来，旁边却缩进去。', 'Imagine Earth ringing like a bell. Some parts of the rim bulge out while their neighbors move in.'],
  [{l:8}, '找静点', 'Still spots', '看看小黑点。两边一鼓一缩，黑点却留在原地。现在这样的点更多了。', 'Watch the dark dots. Both sides move but each dot stays put. Now there are more of these still spots.'],
  [{l:12}, '挤得更密', 'More ripples', '小波挤得更密了。波速一样时，每段越短，摆动的节拍就越快。', 'The ripples fit more closely together. At the same wave speed, shorter ripples mean a quicker beat.']
]);

window.teach('8.7', [
  [{h:14}, '搭积木', 'Build a layer', '用积木搭一层地下世界。右边黑点是测到的速度，蓝线是按积木厚度猜的速度。', 'Build an underground layer. Dark dots show measured speeds. The blue line is our guess from the blocks.'],
  [{h:50}, '加厚试试', 'Make it thick', '把上层加厚。右边蓝线的弯弯跟着往右挪，这次挪过头了。', 'Thicken the top layer. The bend in the blue line moves to the right. This time it goes too far.'],
  [{h:40}, '找个合适', 'Find a fit', '撤掉一点积木。蓝线靠近黑点了！这说明这个厚度能解释我们看到的速度。', 'Remove a few blocks. The blue line nears the dots. This thickness can explain the speeds we saw.']
]);

window.FirstQuestions=Object.assign(window.FirstQuestions||{},{
  '5.1':['绕远路也能赢吗？','Can the longer path win?'],
  '5.2':['地下快车道埋得有多深？','How deep is the fast lane?'],
  '5.3':['波能穿过几层岩石？','How many layers let the wave through?'],
  '5.4':['一只秒表够用吗？','Is one stopwatch enough?'],
  '5.5':['一样的用时，跑法也一样吗？','Same total time, same speeds?'],
  '5.6':['看不见地下，怎么拼出花纹？','Can we map hidden tiles with sound?'],
  '5.7':['站在哪里更容易找到声音？','Where should we listen for a sound?'],
  '5.8':['谁能第一个跑到终点？','Which underground path wins the race?'],
  '6.1':['波经过时，岩石在做什么？','What does rock do as a wave passes?'],
  '6.2':['为什么远处摇得轻？','Why is shaking weaker far away?'],
  '6.3':['撞到下一层，波会去哪儿？','Where does a wave go at a boundary?'],
  '6.4':['波往地下跑，还能自己转弯吗？','Can a wave turn around underground?'],
  '6.5':['地面也能荡秋千吗？','Can the ground sway like a swing?'],
  '6.6':['走远了，哪种波先变小？','Which wiggles fade first?'],
  '6.7':['弹回来和慢慢变弱有什么不同？','What makes an echo? What makes it fade?'],
  '7.1':['听回声能知道岩层多深吗？','Can an echo tell us how deep a layer is?'],
  '7.2':['怎么让回声一起拍手？','Can we get all the echoes to clap together?'],
  '7.3':['明明敲了两下，怎么只听到一声？','Two taps but only one sound?'],
  '7.4':['能用回声找到地下的小石子吗？','Can echoes find a hidden pebble?'],
  '7.5':['大家一起迟到，会发生什么？','What if every echo is late?'],
  '7.6':['快慢两声能告诉我们什么？','What can a fast wave and a slow wave tell us?'],
  '7.7':['从不同地方听，能找到同一点吗？','Can many listeners find the same spot?'],
  '7.8':['为什么要在近处和远处各听一次？','Why listen both near and far?'],
  '8.1':['哪种摇动更贴近地面？','Which wiggles stay near the surface?'],
  '8.2':['波往前跑，地上的小石子呢？','Does a pebble travel with the wave?'],
  '8.3':['短短一声，怎么拖长了？','Why does a short sound stretch out?'],
  '8.4':['沿地球两边跑，谁先到？','Which way around Earth is quicker?'],
  '8.5':['看着指针，能数清转了几圈吗？','Can a clock hand hide a whole turn?'],
  '8.6':['地球像铃铛，哪里不会动？','Where does a ringing Earth stay still?'],
  '8.7':['能用波速猜出岩层多厚吗？','Can wave speeds tell us how thick a layer is?']
});
