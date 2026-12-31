// Reuse the chapter animation as a gentle introduction to the full-size labs.
(() => {
  const root=document.querySelector('[data-lesson]');
  const id=root.dataset.lesson;
  let lesson, last;
  function render(){
    const zh=document.documentElement.lang.startsWith('zh');
    if (last===zh) return;
    last=zh;
    const L=(a,b)=>zh?a:b;
    const position=lesson?.position||0,auto=lesson?.running??true;
    lesson?.destroy();
    lesson=FirstLook.mount(root,{id,model:{controls:[]},L,auto,position,extra(foot,create,pause){
      const a=create('a','more',foot,L('本节实验 ','Section ')+id+' ↗');
      a.href='course/ch09.html?lang='+(zh?'zh':'en')+'#'+id;
      const button=create('button','try',foot,L('进入专题实验 ↓','Jump to full lab ↓'));
      button.onclick=()=>{
        pause();
        const top=document.querySelector('main').getBoundingClientRect().top;
        const head=document.querySelector('header');
        window.scrollBy(0,top-(['sticky','fixed'].includes(getComputedStyle(head).position)?head.offsetHeight:0)-8);
      };
    }});
  }
  new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  render();
})();
