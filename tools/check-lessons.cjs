// Run from the project root with Node.js and Playwright. Works offline.
const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const local=pathToFileURL(path.resolve('.')+'/').href;
const COURSE=JSON.parse(fs.readFileSync('course/catalog.js','utf8').split('=').slice(1).join('=').trim().replace(/;$/,''));
const labs=fs.readdirSync('.').filter(f=>f==='index.html'||f.endsWith('_lab.html'));
const issues=[];
async function check({id,lang}){
  const get=s=>document.querySelector(s);
  const steps=FirstLook.scripts[id];
  const fail=[],ok=(v,msg)=>{if(!v)fail.push([id,lang,msg]);};
  const slider=get('.fl-range'),click=s=>get(s).click();
  const local=(a,b)=>lang==='zh'?a:b;
  const model=__REG[id](local);
  const art=get('.fl-canvas');
  const cvs=document.createElement('canvas');cvs.width=180;cvs.height=93;
  const ctx=cvs.getContext('2d',{willReadFrequently:true});
  ok(!get('#firstLook').hidden&&steps.length>2,'steps');
  ok(get('.fl-title').innerText===local(...FirstQuestions[id]),'title');
  function record(){
    ctx.clearRect(0,0,180,93);ctx.drawImage(art,0,0,180,93);
    const data=ctx.getImageData(0,0,180,93).data;
    let hash=0,ink=0;
    for(let i=0;i<data.length;i+=4){hash=(hash*31+data[i]+data[i+1]*5+data[i+2]*7+data[i+3]*13)|0;if(data[i+3]>80)ink++;}
    ok(ink>60,'empty diagram');
    return hash;
  }
  const old=Array.from(document.querySelectorAll('.control-range'),c=>c.valueAsNumber);
  let distinct=new Set();
  for(let [i,s] of steps.entries()){
    for (const u of [0,.15,.37,.52,.75,.91]){
      slider.value=(i+u)*1000;
      slider.dispatchEvent(new Event('input'));
      ok(get('.fl-caption').textContent===local(s[3],s[4]),'caption '+i);
      distinct.add(record());
    }
    ok(old.every((v,k)=>v===document.querySelectorAll('.control-range')[k].valueAsNumber),'autofill');
    ok(get('.fl-step[aria-current="true"] .fl-label').textContent===local(s[1],s[2]),'active step');
    ok(document.documentElement.scrollWidth<=innerWidth+1,'width');
  }
  ok(distinct.size>=steps.length*2,'too few animated states '+distinct.size);
  for(let [i,s] of steps.entries()) {
    slider.value=(i+.92)*1000;
    slider.dispatchEvent(new Event('input'));
    click('.fl-try');
    ok(get('#labError').hidden,'lab error at '+i);
    for(const c of model.controls) {
      const val=get('#ctl-'+c.id).valueAsNumber, target=s[0][c.id]??c.value;
      ok(Math.abs(val-target)<1e-7,'input '+c.id+' '+val+' vs '+target);
    }
    ok(Math.abs(get('#scrub').valueAsNumber/1000-(s[0].$t??.25))<.001,'phase');
  }
  return {fail,frames:distinct.size,steps:steps.length};
}
(async()=>{
  const b=await chromium.launch({executablePath:process.env.CHROME,headless:true});
  try{
    const page=await b.newPage({offline:true,viewport:{width:390,height:844}});
    page.setDefaultTimeout(3500);
    page.on('pageerror',e=>issues.push([page.url(),e.message]));
    page.on('requestfailed',r=>issues.push(r.url()));
    const goto=async(file)=>{await page.goto(local+file);};
    const active=async()=>{
      const before=await page.locator('.fl-range').inputValue();
      await page.waitForTimeout(320);
      assert(+await page.locator('.fl-range').inputValue()>+before,'autoplay '+page.url());
      await page.locator('.fl-play').click();
      const stopped=await page.locator('.fl-range').inputValue();
      await page.waitForTimeout(120);
      assert.equal(await page.locator('.fl-range').inputValue(),stopped);
    };
    await goto('course/ch02.html?lang=zh#2.1');await active();
    await page.locator('.fl-large').click();
    assert(await page.locator('.fl-theater[open]').isVisible());
    const box=await page.locator('.fl-canvas').boundingBox();
    await page.mouse.move(box.x+15,box.y+40);
    await page.mouse.down();
    await page.mouse.move(box.x+box.width*.91,box.y+40,{steps:6});
    await page.mouse.up();
    assert(+await page.locator('.fl-range').inputValue()>3500);
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.fl-theater').isVisible(),false);
    await page.locator('.fl-slow').click();
    assert.equal(await page.locator('.fl-slow').innerText(),'0.5×');
    await page.locator('.fl-extra').click();
    await page.locator('.fl-bonus .fl-play').click();
    await page.waitForTimeout(420);
    await page.locator('.fl-bonus .fl-slow').click();
    await page.locator('.fl-close').click();
    for(const f of labs){
      await goto(f);await active();
      assert.equal(await page.locator('html').getAttribute('lang'),'en');
      await page.evaluate(()=>document.documentElement.lang='zh-CN');
      await page.waitForFunction(()=>document.querySelector('.fl-badge')?.textContent.includes('看动画'));
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'wide '+f);
    }
    await page.emulateMedia({reducedMotion:'reduce'});
    let n=0,positions=0,stops=0;
    for(const lang of ['zh','en']) {
      await page.setViewportSize({width:lang==='en'?330:390,height:844});
      for (const ch of COURSE) for(const s of ch.sections){
        const file='course/ch'+(/^\d/.test(ch.id)?ch.id.padStart(2,'0'):ch.id)+'.html?lang='+lang+'#'+s.id;
        await goto(file);
        await page.waitForFunction(id=>document.querySelector('#sectionMeta strong')?.textContent===id,s.id);
        assert.equal(await page.locator('.fl-play').getAttribute('aria-pressed'),'false');
        const r=await page.evaluate(check,{id:s.id,lang});
        issues.push(...r.fail);
        n++; positions+=r.frames;stops+=r.steps;
      }
    }
    console.log({n,positions,stops,issues:issues.length},issues.slice(0,30));
    assert.equal(issues.length,0);
  } finally {await b.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
