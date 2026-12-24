// Meet echte tekstregels. Laat interactieve elementen en hun handlers op hun plaats.
function layout79(host){
 if(!host||host.hidden||!host.clientWidth)return;
 const old=host.querySelector(':scope > .turn79'),index=old?.page||0;
 old?.remove();
 host.querySelectorAll('.away79').forEach(e=>e.classList.remove('away79'));
 const modal=host.id==='modal';
 if(modal&&host.querySelector('#bookPages'))return;
 host.classList.remove('tight79');
 const over=()=>host.scrollHeight>host.clientHeight+2||host.scrollWidth>host.clientWidth+2;
 if(!over())return;
 host.classList.add('tight79');
 if(!over())return;
 const blocks=[];
 function collect(e){
  if(e.hidden||e.id==='modalClose'||e.id==='modalTitle'||!e.getClientRects().length)return;
  if(e.matches('#cards,#actions83,#explain,#decision,.evidence,#denkOptions,#review')&&e.children.length)
   return [...e.children].forEach(collect);
  blocks.push(e)
 }
 ;[...host.children].forEach(collect);
 if(blocks.length<2)return;
 const nav=document.createElement('nav'),pages=[[]];
 nav.className='turn79';nav.setAttribute('aria-label','Bladeren');
 const counter=document.createElement('span');
 counter.setAttribute('aria-live','polite');counter.textContent='1 / 9';
 const back=addButton('‹ Vorige',()=>draw(nav.page-1,true)),next=addButton('Lees verder ›',()=>draw(nav.page+1,true));
 back.className=next.className='tool';nav.append(back,counter,next);host.append(nav);
 blocks.forEach(e=>e.classList.add('away79'));
 for(const el of blocks){
  el.classList.remove('away79');
  if(over()&&pages.at(-1).length){
   pages.at(-1).forEach(e=>e.classList.add('away79'));pages.push([])
  }
  pages.at(-1).push(el)
 }
 function draw(n,focus=false){
  nav.page=Math.max(0,Math.min(n,pages.length-1));
  blocks.forEach(e=>e.classList.toggle('away79',!pages[nav.page].includes(e)));
  counter.textContent=(nav.page+1)+' / '+pages.length;
  back.disabled=!nav.page;next.disabled=nav.page===pages.length-1;host.scrollTop=0;
  if(focus){const el=pages[nav.page][0];if(el.tabIndex<0)el.tabIndex=-1;el.focus({preventScroll:true})}
 }
 draw(index);
 if(pages.length===1)nav.remove()
}
function watch79(){
 const m=$('modal');
 const refresh=()=>{if(!$('overlay').hidden)layout79(m)};
 const observer=new MutationObserver(records=>{
  if(records.some(r=>!r.target.closest?.('.turn79')&&[...r.addedNodes,...r.removedNodes].some(n=>!n.classList?.contains('turn79'))))refresh()
 });
 observer.observe(m,{childList:true,subtree:true});
 m.addEventListener('load',refresh,true);window.addEventListener('resize',refresh)
}
