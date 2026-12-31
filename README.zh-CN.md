# FM_Check — 地震学交互实验室

[![GitHub Pages 在线演示](https://img.shields.io/badge/GitHub_Pages-Live_Demo-0969da?style=flat-square)](https://xcui1997.github.io/FM_Check/?lang=zh)

[English](README.md) | **简体中文** | [源代码](https://github.com/xcui1997/FM_Check) | [在线演示](#在线演示) | [快速上手](#快速上手)

---

**[打开《地震学导论》全书交互课程](course.html?lang=zh)** · [分节教学设计](course/PLAN.zh-CN.md) · [逐节核验记录](course/review.html?lang=zh) · [验收清单](course/acceptance.zh-CN.csv) · [完整变更清单](course/CHANGES.zh-CN.md)

## 先看动画

每节从一个生活中的小问题开始。可以先看[挤压石头](https://xcui1997.github.io/FM_Check/course/ch02.html?lang=zh#2.1)、[方格变形](https://xcui1997.github.io/FM_Check/course/ch02.html?lang=zh#2.2)或[波穿过地层](https://xcui1997.github.io/FM_Check/course/ch04.html?lang=zh#4.2)。轻点画面暂停，左右拖动回看，点步骤按钮单独播放这一段。点倍速按钮可切换到半速。设备开启“减少动态效果”时，动画会停在第一步，等你按播放。5 个专题实验也配有第 9 章的相关动画。

示意图会放大细微的变化。第 2 章的阻尼演示使用独立的弹簧模型。点击“用这一步做实验”可以把当前的设置带入下方的定量实验。[中文图解讲义](course/book-zh.pdf)和[英文图解讲义](course/book-en.pdf)各收录 260 步图解，点击绿色区域或扫码可以播放对应的在线动画。

安装 Playwright、Chromium 和 Python ReportLab 后，运行 `node tools/picture-book.cjs` 可重新生成两本讲义。运行 `node tools/check-lessons.cjs` 可检查动画与传参。可用环境变量 `CHROME` 和 `PY` 指定可执行程序路径。原有的逐节审核记录和验收清单对应定量实验。

直接打开任意页面均默认使用英文。点页首“中文”切换，当前地址和后续课程链接会保留选择。

课程依据 Peter M. Shearer 第二版教材编排，涵盖 11 章、5 个附录和 84 节实验。下载后请保留 `course.html` 与 `course/` 的相对位置，在浏览器打开 `course.html` 即可离线学习。用目录检索关键词，选择实验预设，调节参数并完成自检。手机上可切换示意图和曲线，点“放大”查看细节。轻触曲线或按左右键可读最近采样点，点 CSV 可保存数据与当前参数。学习清单和自检通过分开记录，直接打开本地文件时浏览器可能隔离各页进度。

以下五个专题实验与全书目录互通，适合课堂演示和自学。通过交互图形，可以观察断层几何、地震矩张量和破裂模型如何影响辐射图样、地震图与震源谱。

## 在线演示

| 实验 | 可以探索什么 | 源文件 |
| --- | --- | --- |
| [三维震源机制与赤平投影](https://xcui1997.github.io/FM_Check/?lang=zh) | 旋转断层模型，对比地图和垂直剖面中的沙滩球。 | [HTML](index.html) |
| [第 9.1 节 · 格林函数与地震矩张量](https://xcui1997.github.io/FM_Check/section_9_1_green_s_functions_the_moment_tensor_interactive_lab.html?lang=zh) | 用力偶构建矩张量，观察各项响应如何叠加成地震图。 | [HTML](section_9_1_green_s_functions_the_moment_tensor_interactive_lab.html) |
| [第 9 章 · 震源理论](https://xcui1997.github.io/FM_Check/chapter_9_source_theory_interactive_lab.html?lang=zh) | 探索破裂方向性、震源谱、非双力偶震源、标度律及经验格林函数反褶积。 | [HTML](chapter_9_source_theory_interactive_lab.html) |
| [第 9.4.2、9.5.1 与 9.7 节 · 震级饱和与震源谱](https://xcui1997.github.io/FM_Check/section_9_4_9_7_magnitude_saturation_source_spectra_lab.html?lang=zh) | 随震源规模和震源谱变化，对比体波震级、面波震级和矩震级。 | [HTML](section_9_4_9_7_magnitude_saturation_source_spectra_lab.html) |
| [有限断层反演实验室](https://xcui1997.github.io/FM_Check/finite_fault_inversion_lab.html?lang=zh) | 从单格滑移脉冲出发，用合成波形反推滑移，最后分析委内瑞拉双震。 | [HTML](finite_fault_inversion_lab.html) |

在页首选择 **中文** 或 **English**。通过页首导航进入下一个实验时，页面会保留所选语言。

## 主要功能

### 三维震源机制与赤平投影

- 三个联动视图显示断层错动、`NP1` 与 `NP2` 节面、P/T 轴、下半球地图投影，以及沿可选方位角绘制的 GMT `pscoupe` 风格垂直剖面。
- **解析并绘图**支持走向／倾角／滑动角、USGS 节面字符串、Global CMT 或 USGS 六分量矩张量，以及 P/T 轴方位角与倾伏角。
- 可选择断层预设、拖动角度滑块或启动**慢速自动演示**。**切换共轭节面**会互换两个节面，同时保持远场辐射图样和 P/T 轴。

### 第 9.1 节 · 格林函数与地震矩张量

- 通过图解了解点力脉冲响应、空间导数、双力偶，以及格林函数与震源时间函数的卷积。
- 选择预设、点击矩阵元素或调整六个独立分量，可联动观察力学图、下半球沙滩球和物理诊断。
- 激发脉冲并调整力源间距或台站方位角，可以比较示意波形。合成页显示六个加权基本响应及其总和，可调节离源角和脉冲宽度，并切换竖直、径向或横向分量。

### 第 9 章 · 地震与震源理论

- 对比单侧与双侧破裂、亚剪切与超剪切传播，观察四个方位上的位移脉冲。
- 查看 Brune 震源谱和震级饱和曲线，并在自相似标度模块中改变矩震级、应力降和介质刚度。
- 调整各向同性、双力偶及补偿线性矢量偶极（CLVD）分量，观察沙滩球和 Hudson 震源类型图的变化。
- 使用合成波形演示经验格林函数（EGF）反褶积，观察事件位置偏差、机制差异、噪声及水位正则化对恢复震源脉冲的影响。

### 第 9.4.2、9.5.1 与 9.7 节 · 震级饱和与震源谱

- 双图联动显示远场位移谱和 $m_b$、$M_S$、$M_W$ 曲线，可在 4.0 到 9.5 之间调整 $M_W$，并改变应力降或切换 Brune 与 Boatwright 模型。
- 对比 1 秒、20 秒的测量周期与破裂脉冲宽度，观察固定测量频带如何影响震级饱和。自相似标度页演示 Aki 标度律，以及在应力降固定时，拐角频率如何随地震矩增大而降低。
- 在根据 Shearer 教材表 9.1 编制的震例表中，可载入 1960 年智利、1964 年阿拉斯加、2004 年苏门答腊、2008 年汶川和 1992 年兰德斯地震，查看对应的震级和震源谱。

### [有限断层反演实验室](https://xcui1997.github.io/FM_Check/finite_fault_inversion_lab.html?lang=zh)

- 先在[单格脉冲](https://xcui1997.github.io/FM_Check/finite_fault_inversion_lab.html?lang=zh#single)中调节一个子断层的滑移量、起时和持续时间，再把[三格波形叠加](https://xcui1997.github.io/FM_Check/finite_fault_inversion_lab.html?lang=zh#sum)，观察破裂方向如何影响不同台站的记录。
- 在[反演原理](https://xcui1997.github.io/FM_Check/finite_fault_inversion_lab.html?lang=zh#principles)里，从三个采样点手算三格滑移。只改一个读数，比较三点解与整条波形的最小二乘解。进入[速度与时宽](https://xcui1997.github.io/FM_Check/finite_fault_inversion_lab.html?lang=zh#scan)，逐项核算任一组参数的波形误差。
- [反推三格滑移](https://xcui1997.github.io/FM_Check/finite_fault_inversion_lab.html?lang=zh#invert)，看看为什么多组解能拟合同一条波形。在[噪声与平滑](https://xcui1997.github.io/FM_Check/finite_fault_inversion_lab.html?lang=zh#regularize)中增加后方台站，对照波形拟合误差与滑移误差。
- 最后进入 [2026 年 6 月 24 日委内瑞拉双震案例](https://xcui1997.github.io/FM_Check/finite_fault_inversion_lab.html?lang=zh#fit)，通过六节课比较 282 个子断层上的两组诊断解，并用台站实测波形检验模型预测。全规模联合反演采用存档结果。

## 快速上手

1. **震源机制。** 输入 `210 / 32 / 90` 并点击**解析并绘图**，再点击**切换共轭节面**，观察两个节面互换后辐射图样是否变化。
2. **格林函数。** 在**九个基本力偶与矩张量**页选择**纯走滑断层**，然后调整一个矩张量分量，观察沙滩球如何变化。
3. **震源理论。** 在 **9.4.1 破裂方向性**页选择**单侧破裂**，用**点击发震演示**启动模拟，对比 0° 和 180° 方位的位移脉冲。
4. **震级饱和。** 对比 $M_W = 4.5$ 和 **1960 智利**预设，观察拐角频率相对 1 Hz 和 0.05 Hz 测量频带的位置。
5. **有限断层反演。** 在第一个合成实验中，将滑移量从 1 米调到 2 米。再保持滑移量为 2 米，将持续时间加倍。两次调整后，滑移速率曲线的峰高和曲线下面积分别怎样变化？

## 本地运行

在现代浏览器中直接打开对应的 HTML 文件。有限断层反演实验只需 `finite_fault_inversion_lab.html` 一个文件，可离线运行。其他四个实验请将 [labs.css](labs.css) 和 HTML 文件保存在同一目录。请同时保留同级的 assets/ 文件夹，字体使用系统字体，程序库已打包。震源机制实验（`index.html`）的三维视图使用 WebGL。

GitHub Pages 从 `main` 分支的根目录发布上述 HTML 文件。

## 参考资料与致谢

震源理论相关实验参考 Peter M. Shearer 的《Introduction to Seismology》（第 2 版）第 9 章。波场和合成波形使用简化的教学模型。[教材目录](https://assets.cambridge.org/97805218/82101/toc/9780521882101_toc.pdf)

三维震源机制实验由 xcui1997 与 Gemini 共同设计并构建。[xcui1997 的 GitHub 主页](https://github.com/xcui1997)
