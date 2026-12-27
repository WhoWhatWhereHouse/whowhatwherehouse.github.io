(() => {
 const section=document.querySelector('.prints');
 const tabs=[...section.querySelectorAll('.choices button')];
 const panels=[...section.querySelectorAll('article')];
 tabs.forEach((tab,i)=>tab.addEventListener('click',()=>{
  tabs.forEach((item,j)=>{
   item.setAttribute('aria-pressed',i===j);
   panels[j].hidden=i!==j;
   if(i!==j)panels[j].querySelector('video').pause();
  });
 }));
 const lightbox=document.createElement('dialog');
 lightbox.className='gallery';
 lightbox.setAttribute('aria-label','Project photos');
 lightbox.innerHTML='<figure><button class="close" aria-label="Close">×</button><img alt=""><figcaption><button aria-label="Previous photo">←</button><span aria-live="polite"></span><button aria-label="Next photo">→</button></figcaption></figure>';
 document.body.append(lightbox);
 const photo=lightbox.querySelector('img');
 const [close,prev,next]=lightbox.querySelectorAll('button');
 let items=[],current=0;
 function show(n) {
  current=(n+items.length)%items.length;
  const selected=items[current];
  photo.src=selected.dataset.full || selected.src;
  photo.alt=selected.alt;
  lightbox.querySelector('span').textContent=(current+1)+' / '+items.length+' · '+selected.alt;
 }
 panels.forEach(panel=>{
  const video=panel.querySelector('video');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)video.loop=false;
  panel.querySelectorAll('.filmstrip button:not(figcaption button)').forEach((button,i)=>button.onclick=()=>{
   video.pause();
   items=[...panel.querySelectorAll('.filmstrip img')];
   show(i);
   lightbox.showModal();
  });
 });
 close.onclick=()=>lightbox.close();
 prev.onclick=()=>show(current-1);
 next.onclick=()=>show(current+1);
 lightbox.onclick=e=>{if(e.target===lightbox)lightbox.close()};
 lightbox.onkeydown=e=>{
  if(e.key==='ArrowLeft')prev.click();
  if(e.key==='ArrowRight')next.click();
 };
})();

const stack=document.querySelector('.tour-stack');
if(stack){
 const roll=stack.querySelector('.tour-roll');
 const slides=Array.from(roll.children);
 const [previous,next]=stack.querySelectorAll('figcaption button');
 const label=stack.querySelector('.caption');
 const counter=stack.querySelector('small');
 let current=0;
 function select(i){
  current=i;
  label.textContent=slides[i].dataset.caption;
  counter.textContent=(i+1)+' / '+slides.length;
  slides.forEach((slide,j)=>slide.tabIndex=i===j?0:-1);
 }
 function move(step,focus=false){
  const i=(current+step+slides.length)%slides.length;
  roll.scrollLeft=i*roll.clientWidth;
  select(i);
  if(focus)slides[i].focus({preventScroll:true});
 }
 roll.addEventListener('scroll',()=>{
  const i=Math.max(0,Math.min(slides.length-1,Math.round(roll.scrollLeft/roll.clientWidth)));
  if(i!==current)select(i);
 },{passive:true});
 previous.onclick=()=>move(-1);
 next.onclick=()=>move(1);
 stack.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();
  move(e.key==='ArrowRight'?1:-1,roll.contains(e.target));
 };
 select(0);
}
