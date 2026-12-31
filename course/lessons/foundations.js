// Each stop describes the change leading to it. Values are in the lab's own units.
window.teach('1.1', [
  [{ylim:1800,dep:700},'第一盏灯','First light','看上面的年代尺，里斯本亮了。下面的小圆点是练习用的地震。','Find Lisbon on the timeline. Each dot below stands for a quake in our pretend catalog.'],
  [{ylim:2000,dep:700},'往后走','Move forward','让日历往后翻。越过一个年份，地图就能添上那一年发生的地震。','Turn the calendar forward. More dots appear as we reach the years when those quakes happened.'],
  [{ylim:2000,dep:70},'只看浅处','Look near ground','只留下离地面不超过 70 公里的地震，看看哪些颜色消失了。','Keep only quakes within 70 km of the surface. Which colors disappear?']
]);

window.teach('1.2', [
  [{t:2,v:2},'听回声','An echo','顺着箭头走一趟。回声花了两秒，往下只用了一秒，另一秒在回来。','Follow the arrows down and back. Of the two seconds we waited, just one was spent going down.'],
  [{t:4,v:2},'钻得更深','Go deeper','第二层里声音跑得快。绿线到了 5 公里，按慢速度猜的蓝线没跟上。','Sound travels faster in the next layer. The green line reaches 5 km. Our slow-speed guess falls short.'],
  [{t:4,v:2.5},'让线重合','Match the lines','回声还是四秒。把估计的速度调快一点，蓝线就追上了绿线。','Keep the same four-second echo. Raise the speed in our guess until the blue line meets the green one.']
]);

window.teach('3.1', [
  [{$t:0},'提起绳子','Lift a string','想象捏住绳子中间，轻轻提起一个小山包。松手会怎样？','Imagine lifting the middle of a string into a little hill. What happens when you let go?'],
  [{$t:0.25},'松手','Let go','小山包一分为二，一个往左，一个往右。每个都只有原来一半高。','The hill splits in two. Each little hill is half as tall and heads a different way.'],
  [{$t:1},'追着看','Follow both','盯住最初提起来的地方。两个小山包越走越远，中间又平了。','Watch the spot you lifted. It flattens out as the two hills travel away from each other.']
]);

window.teach('3.2', [
  [{dx:50,dt:2},'少量小点','A few dots','想用几个点画一条弯弯的波。点离得远，连起来就像折纸。','Try drawing a wave by joining a few dots. Far apart, they give the wave sharp corners.'],
  [{dx:15,dt:2},'多加些点','Add dots','把点排得密一些，每两个邻居之间的短线就能更贴近弯弯的波。','Pack the dots closer together. The short lines between neighbors can follow the bend more closely.'],
  [{dx:15,dt:6},'步子太大','Too big a step','每次计算跨的时间太长，波能跳过邻居。橙色提醒我们这样算不可靠。','Wait too long between updates and a wave can skip a neighbor. Orange warns us the calculation can fail.']
]);

window.teach('3.3', [
  [{A:1,B:0,th:0,$t:0},'挤一挤','Squeeze','想象推一下长弹簧。波往右走，蓝箭头沿着弹簧指向左或右。','Imagine pushing one end of a spring. The wave goes right. Blue arrows point along the spring.'],
  [{A:1,B:1,th:0,$t:0.5},'抖一抖','Add a shake','再像抖绳子那样上下摇。橙箭头上下指，和蓝箭头成直角。','Now add an up-and-down shake like a wave on a rope. Orange arrows point across the blue ones.'],
  [{A:0,B:1,th:0,$t:1},'单看横波','Just the shake','停下推挤，只留抖动。看橙色的波往右传，每个点却只上下动。','Take away the push. The orange wave travels right while each little spot moves up and down.']
]);

window.teach('3.4', [
  [{$t:0},'认准两点','Find two dots','橙点是浪尖，绿点是材料里的一小颗粒。猜一猜谁会走得更远？','Orange marks a wave crest. Green marks one tiny bit of material. Which will travel farther?'],
  [{$t:0.5},'分头走','Split apart','橙色浪尖往右走，绿色小点却往左退。仔细看，绿色沿着箭头来回动。','The orange crest goes right while the green dot moves left. Watch the green dot slide along the arrow.'],
  [{$t:1},'回到原处','Back again','一轮结束，绿点回到起点。橙点正好往前走了相邻两个浪尖的间距。','Green returns to its start. Orange has moved ahead by the gap between two neighboring crests.']
]);

window.teach('3.5', [
  [{theta:0,psi:0,$t:0},'朝上走','Going up','波朝上走。橙色小点能上下动，绿色小点能左右动，像十字路口的两条路。','The wave heads up. Orange can move up and down. Green can move side to side, like crossing streets.'],
  [{theta:60,psi:0,$t:0.25},'一起转','Turn together','让波斜着走。两条小路也一起转，始终像直角尺的两条边。','Tilt the direction of travel. Both tracks turn together and stay at right angles.'],
  [{theta:60,psi:90,$t:0.5},'朝你摇','Toward you','把横向的摇动转到朝你和远离你的方向。绿线缩短，紫条变长。','Turn the sideways shake toward and away from you. The green track shrinks and the purple bar grows.']
]);

window.teach('3.6', [
  [{$t:0.1},'吹气球','A growing ball','想象气球越吹越大。蓝圈是球面的一圈，紫点是听声音的小耳朵。','Imagine a balloon growing. Blue shows a slice of the growing wave. Purple marks a listener.'],
  [{$t:0.5},'碰到耳朵','At the listener','蓝圈碰到紫点。留意小图的中间，波的推拉在这里换了方向。','The ring reaches the purple dot. At the middle of the little trace, the push changes to a pull.'],
  [{$t:1},'摊得更开','Spread out','球越大，能量摊得越开。看右边的柱子，离得十倍远，摇动只有十分之一大。','The wave spreads over more space. Compare the bars. Ten times farther away, the shake is a tenth as big.']
]);

window.teach('3.7', [
  [{nlam:4},'四点画波','Four dots','只用四个点画最短的波。绿点落在虚线右边，电脑算出的波峰来晚了。','Use just four dots per short wave. The green dot sits to the right of the line. The peak arrives late.'],
  [{nlam:8},'加一倍点','Twice as many','多放一倍的点。下面的橙色小点往蓝线靠，说明电脑算出的速度更接近真实速度。','Double the dots. The orange dots below creep up toward blue as the speed estimate improves.'],
  [{nlam:24},'对齐了吗','Lined up?','现在看看上面三颗点。它们越排成一列，三种办法算出的到达时间就越接近。','Compare the three dots at the top. When they line up, all three methods agree on the arrival time.']
]);

window.teach('3.8', [
  [{f:10,dx:20},'数一数','Count the dots','数数绿线上有几个蓝点。这条波从头到尾占了十五个小格。','Count the blue dots along the green curve. This wave fits across fifteen little grid spaces.'],
  [{f:20,dx:20},'波变短','Shorter waves','让波抖得更快，波长就减半了。格子没变，能放进一个波里的点却少了。','Shake twice as fast and each wave is half as long. With the same grid, fewer dots fit on one wave.'],
  [{f:20,dx:10},'格子变小','Smaller cells','把格子边长减半，点又够用了。看看内存条，装下这么多小格要花更多空间。','Halve the grid spacing to get the dots back. Watch the memory bar grow as we store more cells.']
]);

window.teach('3.9', [
  [{dx:30,dt:0.002,$t:0},'摆好格子','Lay a grid','把每个小点当成接力队员。队员离得太远，很短的波就容易漏掉。','Imagine each dot passing a message to its neighbors. With wide gaps we can miss short waves.'],
  [{dx:10,dt:0.002,$t:0.5},'跑太快','Too far at once','把点排密，时间却没缩短。一次就能跑过一格，下面的橙条发出警告。','Move the dots closer but wait just as long. The wave can cross a whole cell in one step. See the warning?'],
  [{dx:10,dt:0.0005,$t:1},'勤传消息','Pass it sooner','更频繁地更新每个点。下方的条缩短变绿，波每一步只走一小段。','Update the dots more often. The bar shrinks and turns green as the wave takes smaller steps.']
]);

window.teach('3.10', [
  [{$t:0,x:400},'发个信号','Send a pulse','左边发出一声轻响。盯住小圆圈，它会沿蓝线钻进地下。','Make a tap on the left. Follow the little circle as it heads underground along the blue path.'],
  [{$t:0.5,x:400},'碰到界面','Bounce','小圆圈碰到两层岩石的分界。像皮球碰到地板，一部分波弹了回来。','The pulse reaches a change in rock. Part of it bounces back like a ball hitting the floor.'],
  [{$t:1,x:400},'听到回声','Catch the echo','右边的耳朵听到了回声。量出整条折线的长度，再除以用时，就知道波跑多快。','The receiver hears the echo. Divide the length of both legs together by the time to find the speed.']
]);

window.teach('4.1', [
  [{v1:5,v2:5,D:18},'一样快','Same speed','两层里跑得一样快，波就走直线。看小球在哪里穿过分界线。','The wave moves just as fast in both layers. Follow the straight path and find the crossing point.'],
  [{v1:5,v2:8,D:18},'下面快','Fast below','像穿过沙滩去跑道。下面跑得快，波会早点进跑道，在那里多走一段。','Think of crossing sand to reach a fast track. The wave gets onto the faster track sooner.'],
  [{v1:5,v2:3,D:18},'下面慢','Slow below','换成下面慢，拐弯的地方往右移。这样波在慢的一层少走一点，能早点到。','Slow the lower layer. The bend moves right so the wave spends less of its trip in slow rock.']
]);

window.teach('4.2', [
  [{p:0.05,b:0,N:4},'向下发射','Aim down','把地下想成三层蛋糕。小球几乎直着往下，碰到底再弹回地面，离起点很近。','Imagine a cake with three layers. Aim nearly straight down. The bounce comes back near the start.'],
  [{p:0.22,b:0,N:4},'斜着出发','Tilt the path','斜着出发。每进一层，波都跑得更快，路也更平。看最下面一层横着走了多远。','Aim at a slant. Each deeper layer is faster, so the path leans farther sideways. Look at the bottom.'],
  [{p:0.22,b:0.8,N:4},'一点点弯','Bend gently','现在速度一点点变快，紫色的路也一点点弯。只用四段蓝线能把弯路画准吗？','Now speed grows little by little. The purple path curves gently. Can four blue sticks trace each side?'],
  [{p:0.22,b:0.8,N:48},'细分薄层','Shorter sticks','把每根长棒换成许多短棒，蓝色折线就贴近紫色弧线。看它们回到地面的地方。','Trade long sticks for many short ones. Compare where the blue path and the purple curve reach the top.']
]);

window.teach('4.3', [
  [{p:0.02},'找个点','Find a dot','想象让一把尺子轻轻贴着弯弯的小山坡。红点就是尺子碰到山坡的地方。','Imagine resting a ruler against a curved hillside. The red dot marks where they touch.'],
  [{p:0.1},'滚动尺子','Tilt the ruler','把尺子翘高，红点向右走。向左看，尺子碰到竖线的地方反而降低了。','Tilt the ruler. The red dot moves right, but the left end slides down the upright line.'],
  [{p:0.15},'比两种高','Two heights','红点的高度是波用了多久。沿尺子退到左边，剩下的高度就是截距时间。','The red dot shows travel time. Follow the ruler left. The height left on the upright is intercept time.']
]);

window.teach('4.4', [
  [{h:8},'从浅处回','Shallow path','先看浅处掉头的波。它回到地面时，还够不着远处的小旗子。','Follow the wave that turns back near the top. It lands short of the little flag.'],
  [{h:12},'从深处回','Deep path','另一条路穿过慢层，在更深处掉头。它落得太远，小旗子正好夹在两边之间。','A deeper path crosses the slow layer and comes back too far away. The flag is in the gap.'],
  [{h:15},'听见回声','An echo arrives','还有一条路！波碰到慢层底面就弹回来，正好能到小旗子。','There is another way. A wave can bounce off the bottom of the slow layer and reach the flag.']
]);

window.teach('4.5', [
  [{p:0.05},'拼时间条','Build a bar','波出发又返回。下面整根彩条的长度表示这趟路用了多久。','Follow the wave down and back. The whole colored bar shows how long the trip took.'],
  [{p:0.1},'分成两块','Two pieces','蓝块和横着走的距离有关，绿块是剩下的时间。把两块拼起来，刚好到终点。','Blue depends on the sideways distance. Green is the time left over. Together they reach the finish.'],
  [{p:0.14},'拉开距离','Farther apart','把出发方向调得更斜。蓝块变长，绿块缩短。它们合起来还是整个来回的时间。','Tilt the path farther. Blue grows and green shrinks. They still add up to the full travel time.']
]);

window.teach('4.6', [
  [{D:30,$t:0.2},'挨得近','Close together','想象地球是一个处处跑得一样快的球。两个点挨得近，直线只穿过浅浅一层。','Imagine a ball where waves travel equally fast everywhere. A short straight trip stays near the surface.'],
  [{D:100,$t:0.55},'离得远','Farther away','把接收点沿着地球表面挪远，直线就会钻进更深的地方。','Slide the listener around the outside. The straight path now cuts deeper into the ball.'],
  [{D:180,$t:1},'正对面','Opposite sides','两个点到了地球两端。这条直路最长，刚好穿过地心。','Put the listener directly opposite the start. The longest straight trip goes right through the center.']
]);

window.teach('4.7', [
  [{z:100,R:2000,g:0},'摊平果皮','Unroll a peel','想象剥下一片弯弯的橙子皮，把它铺平。看左右两幅图里的同一层。','Imagine peeling a curved strip off an orange and laying it flat. Find the same layer in both pictures.'],
  [{z:350,R:2000,g:0},'往里看','Look deeper','越往里，圆圈越小。把它们都铺得一样宽时，深处要拉得更多。','Deeper rings are smaller. Stretching them all to the same width takes more pulling near the center.'],
  [{z:600,R:2000,g:0},'一起到','Finish together','摊平后这层变厚了。也让波跑得更快，左右两颗小球就能同时到达。','Flattening makes this layer thicker. Speed up the wave to match and both dots arrive together.']
]);

window.teach('4.8', [
  [{dv:0,w:100,theta:26},'画条旧路','First path','先让三层都一样快。记住小球弹回来落在哪里，虚线会帮我们记住这条路。','Start with equal speeds. Where does the bounce land? The dashed line will remember this path.'],
  [{dv:-10,w:100,theta:26},'经过慢层','A slow patch','中间像一片软沙，波跑慢了，走得更直立。它回来得晚，落点也近一些。','Slow the middle layer like soft sand. The path gets steeper. The echo arrives later and closer.'],
  [{dv:10,w:100,theta:26},'经过快层','A fast patch','让中间变成快车道。波在这里走得更平，落点更远，却更早回来。','Make the middle a fast lane. The wave travels more sideways and lands farther away, yet returns sooner.']
]);

window.teach('4.9', [
  [{X:30},'近路','A short trip','离得近时，先看贴着地表走的蓝线。这条浅浅的路叫 Pg。','For a nearby listener, follow the blue line along the top. We call this shallow route Pg.'],
  [{X:80},'下层快道','Lower lane','拉开距离，波还能钻下去，沿第一条分界线跑一段，再钻回来。这条路叫 Pb。','Move farther apart. A wave can dip down, run along the first boundary and come back up. That is Pb.'],
  [{X:240},'更深快道','Deep fast lane','再远一点，就能走更深的快道 Pn。看它绕了远路，为什么还能先到？','Farther away, the wave can take a deeper fast lane called Pn. How can a longer route win the race?']
]);

window.teach('4.10', [
  [{delta:30},'听两声','Two arrivals','同一场地震像发出两声招呼。先到的是快的 P 波，后到的是慢的 S 波。','One quake sends two greetings. The faster P wave arrives first, then the slower S wave.'],
  [{delta:60},'挪远耳朵','Move away','把耳朵挪远。两列波还在用原来的速度跑，快的就能多领先一段。','Move the listener farther away. The speeds stay the same, so the faster wave builds a bigger lead.'],
  [{delta:90},'量间隔','Measure the gap','看看下面的两团波。它们隔得越开，就说明这次跑的路越长。','Look at the two wiggles below. In this model a bigger gap between them tells us the trip was longer.']
]);

window.teach('4.11', [
  [{h1:6,h2:10,zs:0},'三条路','Three routes','看三条去同一个地方的路。蓝路在上面，橙路和绿路要先钻到地下。','Follow three paths to one listener. Blue stays on top. Orange and green head underground.'],
  [{h1:15,h2:10,zs:0},'加厚上层','Thicker top','把上面一层加厚，橙路和绿路都要多走一段。看哪两只钟的读数变大了。','Thicken the top layer. Both orange and green must travel farther. Which two clocks change?'],
  [{h1:15,h2:22,zs:0},'只加中层','Thicker middle','这次只加厚中间一层，只有绿路的钟变了。这样就能从时间猜是哪一层变厚了。','Thicken only the middle. Just the green clock changes. The times give away which layer grew.']
]);

window.teach('A.1', [
  [{R:6200},'剥开地球','Peel Earth','把地球想成分层的水果。小点在结实的地幔里，推挤和横摇都能传开。','Imagine cutting a fruit into layers. In the solid mantle both pushes and sideways shakes can travel.'],
  [{R:3700},'快到边界','Near the core','往里走，靠近橙色的外核。留意表示横摇的橙点，它还能往前走吗？','Move inward toward the orange outer core. Can the orange sideways shake keep going?'],
  [{R:2200},'进入液体','Into liquid','外核像液体，横摇的 S 波过不去。推挤的 P 波还能在里面走。','The outer core is liquid. It cannot carry a sideways S wave. A squeezing P wave can travel through.']
]);

window.teach('B.1', [
  [{h:0.4,s:0},'画个小框','A little box','想象框里有风往外吹。看小箭头，哪两边吹出去得更多？','Imagine wind blowing out of a box. Look at the arrows. Which pair of sides lets more wind out?'],
  [{h:1,s:0},'放大盒子','Grow the box','让盒子长大，装进来的空间更多，穿过盒子表面向外吹的风也更多。','Grow the box. It holds more space inside, and more wind flows out through its faces.'],
  [{h:1,s:1},'歪着吹','Tilt the wind','风斜着吹了。看对角线，框里的小方块被拉斜，两种转动刚好抵消。','Tilt the wind. Watch the little square stretch on a diagonal. The two twisting effects cancel.']
]);

window.teach('B.2', [
  [{A:2,dphi:0,$t:0},'同向拉','Pull together','把两个一样长的箭头首尾接起来。朝同一边拉，走出的距离就有两倍远。','Join two equal arrows tip to tail. Point both the same way and you travel twice as far.'],
  [{A:2,dphi:1.57,$t:0},'拐个弯','Turn a corner','让第二支箭头转个直角。绿线从起点连到终点，比刚才短了。','Give the second arrow a square turn. The green line from start to finish gets shorter.'],
  [{A:2,dphi:3.14,$t:0},'往回拉','Pull back','第二支箭头往回指，终点几乎回到起点。两列波这样相遇，摇动就几乎消失了。','Point the second arrow back. We almost reach the start again. Two waves like this nearly cancel out.']
]);

window.teach('C.1', [
  [{a:0,ang:0},'水面涟漪','Ripples','像石子掉进水里。每隔一样长的时间画一个圈，速度一样时，圈的间距也一样。','Imagine a pebble in a pond. Draw a ring every second. Equal speeds leave equal gaps.'],
  [{a:30,ang:0},'右边变慢','Slow right side','让右边跑得慢些。一样的时间走得短，右边的圈就挤在一起。','Slow the right side. Each step covers less ground there, so the rings bunch closer together.'],
  [{a:30,ang:90},'换个方向','Turn the patch','把慢的一边转到上面。现在看密密的圈在哪里，就能猜出哪边慢。','Move the slow side to the top. Find the narrow gaps and you can tell where the wave travels slowly.']
]);

window.teach('D.1', [
  [{p:0},'笔直向下','Straight down','下面跑得快。让波正对着地面往下走，它一路加速，方向却没变。','The wave speeds up as it goes deeper. Aim straight down and the path stays straight.'],
  [{p:0.16},'斜着往下','At a slant','换成斜着走。越往下，路越平，这一次仍然穿过了底边。','Aim at a slant. The path gets flatter as it goes deeper, but still crosses the bottom.'],
  [{p:0.25},'自己掉头','A smooth turn','再斜一点，波还没碰到底，路就已经弯到水平了。它从这里掉头往上走。','Tilt it farther. The path levels out before it hits the bottom and turns back up on its own.']
]);

window.teach('E.1', [
  [{N:1,tau:0},'只看一点','One at a time','把小窗沿蓝线移动。一次只看一个点，下面画出来的绿线就照着蓝线走。','Slide a window along blue. Read one dot at a time and the green line below copies the blue line.'],
  [{N:9,tau:0},'大家平分','Share a peak','这次把窗里九个点的高度平均分。高的让一点给邻居，尖尖的山顶就变矮变宽。','Average nine heights in the window. Tall dots share with neighbors, so the peak gets lower and wider.'],
  [{N:9,tau:0.2},'晚点出现','Wait a bit','把每个结果都晚一点画。整条绿线向右挪，山包的形状却没变。','Draw every answer a little later. The green line shifts right and keeps its shape.']
]);

window.teach('E.2', [
  [{T:0.5},'听一小段','A quick listen','只听一小段嗡嗡声，想猜每秒抖几次。下面宽宽的山包说明好几个答案听着都像。','Listen to a short buzz. How many shakes each second? A wide hump means several guesses sound close.'],
  [{T:1},'多听一会','Listen longer','多听一会儿，就数到更多次来回。下面的山包变窄，能猜得更准了。','Listen longer and count more shakes. The hump below narrows as the answer gets clearer.'],
  [{T:3},'找准节拍','Find the beat','现在找最高的地方。它对着数字 5，说明这个声音每秒来回抖五次。','Find the tallest point. It sits above 5, telling us the buzz shakes five times each second.']
]);

window.teach('E.3', [
  [{theta:0},'画个外套','Draw an outline','给蓝色的波套上一件绿色外套。外套宽的地方，里面的波就摇得更厉害。','Draw a green outline around the blue wiggle. Where the outline is widest, the shake is strongest.'],
  [{theta:90},'错开一点','Quarter turn','把里面的波转四分之一圈，正中间的山顶挪开了。绿色外套还是原来的样子。','Turn the wiggle a quarter cycle. Its middle peak moves aside while the green outline stays put.'],
  [{theta:180},'上下颠倒','Upside down','到半圈时，中间的山顶变成山谷。外套没变，摇动的大小也没变。','After half a turn the middle hill becomes a valley. Same green outline, same strength.']
]);

window.FirstQuestions = Object.assign(window.FirstQuestions || {}, {
  '1.1':['地图上的点怎么变多了？','Why do more dots appear on the map?'],
  '1.2':['听回声能知道地下有多深吗？','Can an echo tell us how deep a rock is?'],
  '3.1':['松开绳子，山包跑哪儿去了？','Where does the hump on a string go?'],
  '3.2':['几个小点能画圆滑的波吗？','Can a few dots make a smooth wave?'],
  '3.3':['推弹簧和抖绳子有啥不同？','Push a spring or shake a rope?'],
  '3.4':['波走远了，小点也跟着走吗？','Does a dot travel with the wave?'],
  '3.5':['波斜着走，小点怎么摇？','Which way does a tiny dot shake?'],
  '3.6':['离得远，为什么摇得轻？','Why is the shake weaker farther away?'],
  '3.7':['电脑里的波怎么迟到了？','Why is the wave on the computer late?'],
  '3.8':['一条波能装下几个点？','How many dots fit on one wave?'],
  '3.9':['波会跳过小伙伴吗？','Can a wave skip a neighbor?'],
  '3.10':['探地下的回声去哪里了？','Where does the echo bounce?'],
  '4.1':['波为什么拐弯？','Why does a wave bend?'],
  '4.2':['地下有好几层，波怎么走？','How does a wave cross layers of rock?'],
  '4.3':['小尺子翘起来，哪头会往下？','Which end of the ruler slides down?'],
  '4.4':['两条路都没到，怎么还有回声？','Can an echo reach the gap?'],
  '4.5':['两块积木能拼出时间吗？','Can two blocks tell us the travel time?'],
  '4.6':['波能直直穿过地心吗？','Can a wave go through the center of Earth?'],
  '4.7':['把地球铺平，波会迟到吗？','If we flatten Earth, will the wave be late?'],
  '4.8':['地下有一条快车道会怎样？','What if there is a fast lane underground?'],
  '4.9':['绕远路也能先到吗？','Can a longer path win the race?'],
  '4.10':['同一场地震，怎么听到两声？','Why does one quake send two greetings?'],
  '4.11':['看钟能猜出哪一层变厚了吗？','Can clocks tell which layer got thicker?'],
  'A.1':['地球里面有哪种波过不去？','Which wave stops at the liquid core?'],
  'B.1':['一个盒子能装下多少风？','How much wind flows out of a box?'],
  'B.2':['两个人一起拉，怎么拉不动？','Can two pulls cancel each other?'],
  'C.1':['看水波能猜出哪边慢吗？','Can ripples tell us which side is slower?'],
  'D.1':['没碰到底，怎么就回头了？','Can a wave turn without hitting the bottom?'],
  'E.1':['怎样把尖尖的山包变圆？','How can we smooth a sharp peak?'],
  'E.2':['多听一会儿能听得更准吗？','Does listening longer help us hear the beat?'],
  'E.3':['山包翻个面，外套还合身吗？','Will an upside-down wave fit its outline?']
});
