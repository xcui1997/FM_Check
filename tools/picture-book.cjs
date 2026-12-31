// From the repository root: PY=python3 CHROME=/path/to/chrome node tools/picture-book.cjs
// Requires Playwright and Python ReportLab. All artwork comes from the lesson renderer.
const fs=require('node:fs'),{execFileSync}=require('node:child_process');
const {chromium}=require('playwright');
const publicBase='https://xcui1997.github.io/FM_Check/';
const qrCode=String.raw`
import json,sys
from reportlab.graphics.barcode import qr
out={}
for url in json.load(sys.stdin):
    q=qr.QrCodeWidget(url,barLevel='M').qr
    q.make()
    n=q.getModuleCount()
    d=''.join(f'M{x+4} {y+4}h1v1h-1z' for y in range(n) for x in range(n) if q.isDark(y,x))
    out[url]=f'<svg viewBox="0 0 {n+8} {n+8}" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><path fill="#102e46" d="{d}"/></svg>'
print(json.dumps(out))
`;
const style=`
@page {size:760px 1030px;margin:0}
*{box-sizing:border-box}
body {margin:0;color:#153753;font:18px/1.42 -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,"PingFang SC","Microsoft YaHei",sans-serif}
h1,h2,h3,p,figure {margin:0}
a {text-decoration:none;color:inherit}
article {position:relative;width:760px;height:1029px;break-after:page;padding:34px 40px 26px;display:flex;flex-direction:column}
article:last-child{break-after:auto}
header,.foot,.link,.topic {display:flex;align-items:center;justify-content:space-between;gap:16px}
header {font-weight:660;font-size:16px;color:#176a65;border-bottom:2px solid #9acfc7;padding-bottom:13px}
header b {font-size:16px;color:#00675f}
header span {margin-left:auto;font-size:15px;color:#607387}
h1 {font-size:52px;line-height:1.1;letter-spacing:-1.6px;margin:26px 0 15px}
h2 {font-size:32px;line-height:1.14;letter-spacing:-.8px;margin:22px 0 10px}
h3 {font-size:21px;line-height:1.3;display:flex;align-items:center;gap:10px;margin-bottom:7px}
h3 b {display:inline-flex;align-items:center;justify-content:center;font-size:16px;font-variant-numeric:tabular-nums;width:29px;height:29px;border-radius:100%;background:#05776b;color:white}
p {color:#213f58;text-wrap:pretty}
.group {flex:1;display:grid;align-content:stretch;margin:7px 0 15px}
figure {display:grid;grid-template-columns:337px 1fr;column-gap:22px;align-items:center;border-bottom:1px solid #d2e0e8}
.group.four figure {grid-template-columns:313px 1fr;margin:0;column-gap:20px}
figure:last-child {border-bottom:none}
canvas {border-radius:12px;width:100%;background:linear-gradient(#f0f8ff,#f4fcfa)}
figcaption p {font-size:18px;line-height:1.46}
:lang(zh) figcaption p{font-size:20px;line-height:1.53}
.group.four p {font-size:17px}
:lang(zh) .group.four p {font-size:19px}
.foot {padding:10px 15px 10px 23px;background:#edf7f6;border-radius:16px}
.foot .link {flex:1;min-width:0}
.foot strong {display:block;font-size:21px;color:#006a61;margin-bottom:4px}
.foot span {font-size:15px;color:#3b596d}
.foot svg {width:96px;height:96px;display:block;background:white;border-radius:5px;flex:none}
.foot .back {border-left:1px solid #bdd9d6;padding-left:16px;color:#145693;font-size:16px;font-weight:670}
.cover {background:linear-gradient(147deg,#e6f6f4,white 65%)}
.cover .hero {background:white;border-radius:22px;border:1px solid #d3e6e6;padding:14px;margin:25px 0 24px}
.hero canvas {display:block}
.hero b {display:block;margin:11px auto 0;text-align:center;color:#116562}
.cover .descriptor {font-size:23px}
.cover p {font-size:19px}
.cover .foot {margin-top:auto}
nav {display:grid;grid-template-rows:repeat(16,1fr);flex:1;margin:18px 0 12px}
.topic {display:flex;border-bottom:1px solid #d9e5ed;break-inside:avoid;font-size:18px}
.topic b {font-size:17px;color:#087264;min-width:33px}
.topic strong {flex:1;font-weight:600}
.topic small {font-size:15px;font-weight:500;color:#547184}
.intro {font-size:17px;color:#49657c}
.note {font-size:16px;color:#47667a;line-height:1.5}
`;
function build({language,codes,base}){
  const zh=language==='zh', L=(a,b)=>zh?a:b;
  const title=L('地震学图解入门','Seismology in pictures');
  const home=base+'course.html?lang='+language;
  document.title=title;
  document.documentElement.lang=language;
  const add=(parent,tag,cls,text)=>{
    const e=document.createElement(tag);
    if(cls)e.className=cls;
    if(text)e.textContent=text;
    parent.appendChild(e);return e;
  };
  let page=0,stopCount=0;
  function sheet(tag,section,cls=''){
    const a=add(document.body,'article',cls);
    a.id='page-'+(++page);
    const head=add(a,'header');
    add(head,'b','',tag);
    add(head,'div','',section);
    add(head,'span','',String(page).padStart(2,'0')+' / 86');
    return a;
  }
  function bar(a,url,title,help,toc=true){
    const foot=add(a,'div','foot'),link=add(foot,'a','link');link.href=url;
    const label=add(link,'div');add(label,'strong','',title);add(label,'span','',help);
    link.insertAdjacentHTML('beforeend',codes[url]);
    if(toc)add(foot,'a','back',L('目录 ↑','Index ↑')).href='#page-2';
  }
  function art(box,id,i){
    const canvas=add(box,'canvas');canvas.width=900;canvas.height=465;
    FirstLook.still(canvas,id,window.__REG[id](L),L,i,1);
  }
  const cover=sheet(L('地震学交互实验室','Seismology Lab'),L('动画配套讲义','Animation companion'),'cover');
  add(cover,'h1','',title);
  add(cover,'p','descriptor',L('11 章 · 5 个附录 · 84 个小问题','11 chapters, 5 appendices, 84 little questions'));
  const hero=add(cover,'div','hero');
  art(hero,'2.1',3);
  add(hero,'b','',L('一个推力，怎么同时压紧裂缝又让它想滑？  →  第 5 页','How can one push both clamp and slide a crack?  →  Page 5'));
  add(cover,'p','',L('先看图，用手指沿着箭头走。翻到下一步之前，猜猜哪里会动。点每页下方的绿色区域，或用另一台设备扫码，就能慢放动画，亲手做实验。','Follow an arrow with your finger. Before the next picture, guess what will move. Tap the green box on any lesson page, or scan its code on a second device, to play the animation and try the lab.'));
  bar(cover,home,L('打开动画目录 →','Open the animated course →'),L('手机上轻点这里，纸上用相机扫码。','Tap on a phone or scan the code in print.'),false);
  const index=sheet(title,L('目录','Contents'));
  add(index,'h2','',L('今天想看什么？','What would you like to explore?'));
  add(index,'p','intro',L('点章节名就能跳到那一章。图中的运动和形变常常经过放大。','Tap a chapter to jump to it. Motions and changes in shape are often exaggerated.'));
  const nav=add(index,'nav');
  for (const chapter of COURSE){
    const first=page+1;
    const row=add(nav,'a','topic');row.href='#page-'+first;
    add(row,'b','',chapter.id);add(row,'strong','',chapter[language]);
    add(row,'small','',L('第 '+first+' 页','Page '+first));
    for(const s of chapter.sections) {
      const a=sheet(s.id,s[language]);
      add(a,'h2','',L(...FirstQuestions[s.id]));
      const steps=FirstLook.scripts[s.id];
      const group=add(a,'div','group '+(steps.length===4?'four':'three'));
      steps.forEach((step,i)=>{
        const fig=add(group,'figure');
        art(fig,s.id,i);stopCount++;
        const box=add(fig,'figcaption'),h=add(box,'h3');
        add(h,'b','',String(i+1));add(h,'span','',L(step[1],step[2]));
        add(box,'p','',L(step[3],step[4]));
      });
      const filename='ch'+(isNaN(chapter.id)?chapter.id:chapter.id.padStart(2,'0'))+'.html';
      const url=base+'course/'+filename+'?lang='+language+'#'+s.id;
      bar(a,url,L('播放 '+s.id+' 的动画 →','Play animation '+s.id+' →'),
        L('轻点或扫码看每一步 · 教材第 '+s.page+' 页','Tap or scan for the step-by-step lab · Textbook p. '+s.page));
    }
  }
  add(index,'p','note',L('配合 Peter M. Shearer《Introduction to Seismology》第 2 版使用。每节下方的教材页码指向原书。图解和动画是为入门学习制作的示意模型。','Companion to Peter M. Shearer, Introduction to Seismology, 2nd edition. Textbook page references point to that edition. The drawings and animations are simplified teaching models.'));
  const issues=[];
  for(const a of document.querySelectorAll('article')){
    if(a.scrollHeight>a.clientHeight+1)issues.push(a.id);
    for(const fig of a.querySelectorAll('figure')) {
      const r=fig.getBoundingClientRect();
      for(const child of fig.children) {
        const c=child.getBoundingClientRect();
        if(c.bottom>r.bottom+.5||c.right>r.right+.5||c.top<r.top-.5||child.scrollWidth>child.clientWidth+2)
          issues.push([a.id,c.height,r.height]);
      }
    }
    const foot=a.querySelector('.foot');
    if(foot && foot.getBoundingClientRect().bottom>a.getBoundingClientRect().bottom-18)issues.push(a.id+' footer');
  }
  return {page,stopCount,issues};
}
(async()=>{
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROME});
  try {
    const page=await browser.newPage({offline:true});
    const files=['catalog','lessons/player',...['foundations','forces','paths','sources'].flatMap(x=>['lessons/'+x,'lessons/'+x+'-art']),...fs.readdirSync('course/modules').filter(f=>f.endsWith('.js')).map(f=>'modules/'+f.slice(0,-3))];
    for(const language of ['zh','en']){
      await page.goto('about:blank');
      await page.addStyleTag({content:style});
      await page.evaluate(()=>{window.__REG={};window.register=(id,model)=>window.__REG[id]=model;});
      for(const n of files)await page.addScriptTag({path:'course/'+n+'.js'});
      const urls=await page.evaluate(([base,lang])=>[base+'course.html?lang='+lang,...COURSE.flatMap(c=>c.sections.map(s=>base+'course/ch'+(isNaN(c.id)?c.id:c.id.padStart(2,'0'))+'.html?lang='+lang+'#'+s.id))],[publicBase,language]);
      const codes=JSON.parse(execFileSync(process.env.PY||'python3',['-c',qrCode],{input:JSON.stringify(urls),maxBuffer:20e6}));
      const r=await page.evaluate(build,{language,codes,base:publicBase});
      console.log(language,r);
      if(r.issues.length||r.page!==86)throw Error('Check page layout');
      await page.pdf({path:'course/book-'+language+'.pdf',printBackground:true,preferCSSPageSize:true,tagged:true,outline:true});
    }
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
