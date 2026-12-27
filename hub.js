const page = document.body.dataset.page;
const address = 'thugshells@gmail.com';
function instagram(label='',handle='whowhatwherehouse',name='Who What Wherehouse'){
 return `<a class="instagram" href="https://www.instagram.com/${handle}/" target="_blank" rel="noopener" aria-label="${label || name+' on Instagram'}">
 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.7"/><circle cx="17.75" cy="6.25" r="1.3" fill="currentColor" stroke="none"/></svg>${label}</a>`;
}
const brand = `<a class="brand" href="what.html" aria-label="Who What Wherehouse home">
<img src="media/eye.svg" alt="">
<span>Who What<br>Wherehouse</span></a>`;
document.querySelector('header').innerHTML = brand+`
<nav aria-label="Main">${['who','what','where'].map(name=>`<a href="${name}.html" ${name===page?'aria-current="page"':''}>${name}</a>`).join('')}<a class="wear" href="https://maximusmakes.com/" title="Wear the Wherehouse · Maximus Makes" target="_blank" rel="noopener">WEAR<span aria-hidden="true">↗</span></a></nav>
<div class="contact-links">${instagram()}${page==='where'?'<a class="party-link" href="#builder">Book a party <b></b></a>':'<button data-brief="General project">Start a project <b></b></button>'}</div>`;
document.querySelector('footer').innerHTML = brand+`<a href="mailto:${address}">${address}</a>${instagram("@whowhatwherehouse")}<span>Santa Cruz, CA &nbsp; / &nbsp; Invite only</span>`;
const updates=document.querySelector('.pop-up-links');
if(updates){
 updates.insertAdjacentHTML('afterbegin',instagram('Follow on Instagram'));
 updates.querySelector('.text').href='mailto:'+address+'?subject='+encodeURIComponent('Please let me know about the next pop-up');
}
const prompts={
 'General project':'What would you like to make together?',
 'Print order':'Tell us the garment, quantity, sizes and date you need them.',
 'Custom build':'What are you dreaming up? What should it do, and when do you need it?',
 'Pop-up or private event':'Tell us about your guests, the venue and any surprises you have in mind.',
 'Livestream consulting':'What are you streaming and where do you need help?',
 'Collaboration':'Tell us a little about yourself and your idea.'
};
const swagTopic='Custom party swag';
const swagDrafts=new Map();
if(document.getElementById('swag'))prompts[swagTopic]='When do you need the merch? Any sizes, colors or other details?';
document.body.insertAdjacentHTML('beforeend',`
<dialog class="brief" aria-labelledby="title">
<button class="close" aria-label="Close">×</button>
<form>
  <div class="kicker">Who What Wherehouse</div><h2 id="title">Start a project</h2>
  <label>Project<select name="topic">${Object.keys(prompts).map(topic=>`<option>${topic}</option>`).join('')}</select></label>
  <label class="method" hidden>Print method<select name="method"><option>Help me choose</option><option>Screen printing</option><option>Sublimation</option><option>Cut vinyl</option></select></label>
  <div class="event-fields" hidden>
    <p class="selection"></p>
    <div class="when"><label>Event date<input type="date" name="when"></label><label>Guests<input type="number" min="1" name="guests" placeholder="Approx."></label></div>
    <label>City or venue<input name="city" maxlength="100" placeholder="Where should we bring the party?"></label>
  </div>
  <div class="swag-summary" hidden>
    <output name="swag"></output>
    <a href="#swag">Edit swag</a>
    <button type="button">Remove from request</button>
  </div>
  <label><span>Your idea</span><textarea name="idea" maxlength="900" rows="4"></textarea></label>
  <button type="submit">Open email draft <b></b></button>
  <p>Review your draft and attach artwork in your email app. You can also write to <a href="mailto:${address}">${address}</a>.</p>
</form></dialog>`);
const dialog=document.querySelector('dialog.brief');
const form=dialog.querySelector('form');
const {topic,idea,method}=form.elements;
const eventFields=form.querySelector('.event-fields');
const eventTopic='Pop-up or private event';
const drafts=new Map();
const swagSummary=form.querySelector('.swag-summary');
swagSummary.querySelector('a').onclick=()=>dialog.close();
swagSummary.querySelector('button').onclick=()=>{
 swagDrafts.delete(topic.value);
 choose(topic.value);
 idea.focus();
};
function partySelection(){
 const preset=document.querySelector('[data-party][aria-pressed=true]');
 if(!preset)return '';
 const gear=Array.from(document.querySelectorAll('[data-gear][aria-checked=true]'),b=>b.querySelector('span').firstChild.textContent);
 return preset.textContent+' · '+(gear.join(', ')||'Let’s plan it together');
}
let active;
function choose(value){
 if(active)drafts.set(active,idea.value);
 active=topic.value=value;
 dialog.querySelector('h2').textContent=value===eventTopic?'Plan your party':value===swagTopic?'Party swag':value==='Custom build'?'Pitch your idea':'Start a project';
 eventFields.hidden=value!==eventTopic;
 for(const input of eventFields.querySelectorAll('input'))input.disabled=eventFields.hidden;
 const summary=eventFields.querySelector('.selection');
 summary.textContent=partySelection();
 summary.hidden=!summary.textContent;
 const apparelOff=value===eventTopic && !document.querySelector('[data-gear="apparel"][aria-checked="true"]');
 form.elements.swag.value=apparelOff?'':swagDrafts.get(value)||'';
 swagSummary.hidden=!form.elements.swag.value;
 idea.previousElementSibling.textContent=swagSummary.hidden?'Your idea':'Anything else?';
 method.parentElement.hidden=value!=='Print order';
 if(value==='Print order')method.value=document.querySelector('details[open] summary')?.textContent||'Help me choose';
 idea.placeholder=prompts[value];
 idea.value=drafts.get(value)||'';
}
topic.onchange=()=>choose(topic.value);
function openBrief(value,swag){
 if(swag)swagDrafts.set(value,swag);
 choose(value);
 dialog.showModal();
 dialog.scrollTop=0;
}
document.querySelectorAll('[data-brief]').forEach(button=>button.onclick=()=>openBrief(button.dataset.brief));
dialog.querySelector('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
form.onsubmit=e=>{
 e.preventDefault();
 const subject=topic.value==='Print order' ? 'Print order / '+method.value : topic.value;
 const lines=[];
 if(topic.value===eventTopic){
  lines.push(partySelection());
  for(const [field,title] of [['when','Date'],['guests','Guests'],['city','Location']]){
   const value=form.elements[field].value.trim();
   if(value)lines.push(title+' — '+value);
  }
 }
 if(!swagSummary.hidden)lines.push(form.elements.swag.value);
 const body=['Hi Who What Wherehouse,',lines.filter(Boolean).join('\n'),idea.value.trim()||'I’d love to talk about this project.'].filter(Boolean).join('\n\n');
 location.href='mailto:'+address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
};
document.querySelectorAll('b').forEach(node=>{
 node.setAttribute('aria-hidden','true');
 node.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 20 20 4M5 4h15v15"/></svg>';
});

if(page==='what'){
 const garage=document.querySelector('.garage');
 const door=garage.querySelector('.door');
 const rack=garage.querySelector('#shirts');
 const status=garage.querySelector('[role="status"]');
 const shut=garage.querySelector('.shut');
 const methods=[...document.querySelectorAll('#print details')];
 const shirts=[...rack.querySelectorAll('button')];
 const labels=methods.map(method=>method.querySelector('summary').textContent);
 function highlight(){
  const chosen=methods.findIndex(d=>d.open);
  shirts.forEach((shirt,i)=>shirt.setAttribute('aria-pressed',String(i===chosen)));
  status.textContent=!garage.classList.contains('open')?'Tap the door to explore the shop.':
    chosen<0?'Pick a shirt.':'Pick a shirt · '+labels[chosen];
 }
 function setDoor(open){
  garage.classList.toggle('open',open);
  door.setAttribute('aria-expanded',String(open));
  door.inert=open;
  rack.inert=!open;
  shut.hidden=!open;
  highlight();
 }
 door.onclick=()=>{
  setDoor(true);
  (shirts.find(shirt=>shirt.getAttribute('aria-pressed')==='true')||shirts[0]).focus({preventScroll:true});
 };
 shut.onclick=()=>{setDoor(false);door.focus({preventScroll:true})};
 shirts.forEach((shirt,i)=>{
  shirt.onclick=()=>{
   methods[i].open=true;
   methods.forEach((d,j)=>{if(i!==j)d.open=false});
   highlight();
  };
 });
 methods.forEach(d=>d.ontoggle=()=>{
  if(d.open && !garage.classList.contains('open') && document.activeElement===d.querySelector('summary'))setDoor(true);
  highlight();
 });
}

if (page==='what') {
 const photos=[
  ['max-squeegee','Max at the wash station'],
  ['max-printing','Max pulling golden ink across the screen'],
  ['max-press','Max at the press with the Coach Shella design'],
  ['gold-shirt','Coach Shella 2026 in gold on black'],
  ['purple-print','A purple print under the shop lights'],
  ['pink-screen','Max and a hot pink print in progress'],
  ['twitch','Checking the TwitchCon tees'],
  ['moon','Moon phases on the screen'],
  ['max-type','Max and the finished print'],
  ['ink','A close look at the Thug Shells screen']
 ];
 document.body.insertAdjacentHTML('beforeend',`
 <dialog class="gallery" aria-label="Shop photos">
  <figure><button class="close" aria-label="Close gallery">×</button>
   <img alt="">
   <figcaption><button aria-label="Previous photo">←</button><span aria-live="polite"></span><button aria-label="Next photo">→</button></figcaption>
  </figure>
 </dialog>`);
 const gallery=document.querySelector('.gallery');
 const [exit,prev,next]=gallery.querySelectorAll('button');
 const image=gallery.querySelector('img');
 let index=0;
 function showPhoto(number){
  index=(number+photos.length)%photos.length;
  const [name,caption]=photos[index];
  image.src='media/'+name+'.webp';
  image.alt=caption;
  gallery.querySelector('span').textContent=(index+1)+' / '+photos.length+' · '+caption;
 }
 document.querySelector('.gallery-launch').onclick=()=>{showPhoto(0);gallery.showModal()};
 exit.onclick=()=>gallery.close();
 gallery.onclick=e=>{if(e.target===gallery)gallery.close()};
 prev.onclick=()=>showPhoto(index-1);
 next.onclick=()=>showPhoto(index+1);
 gallery.onkeydown=e=>{
  if(e.key==='ArrowLeft')prev.click();
  if(e.key==='ArrowRight')next.click();
 };
}

const reel=document.querySelector('.reel');
if (reel) {
 const movie=reel.querySelector('video');
 document.querySelector('.watch').onclick=()=>{
  reel.showModal();
  movie.currentTime=0;
  movie.play().catch(()=>{ /* native controls remain available */ });
 };
 reel.querySelector('.close').onclick=()=>reel.close();
 reel.onclick=e=>{if(e.target===reel)reel.close()};
 reel.onclose=()=>movie.pause();
}
// Fetch posters near the viewport, including panels that start hidden.
const posterObserver = new IntersectionObserver(entries=>{
 for(const {target, isIntersecting} of entries){
  if(!isIntersecting)continue;
  target.poster=target.dataset.poster;
  posterObserver.unobserve(target);
 }
},{rootMargin:'320px 0px'});
document.querySelectorAll('video[data-poster]').forEach(v=>posterObserver.observe(v));

const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.motion').forEach(frame=>{
 const movie=frame.querySelector('video');
 const control=frame.querySelector('button');
 let requested=!reduceMotion.matches && !navigator.connection?.saveData;
 let visible=false;
 function update(){
  control.setAttribute('aria-label',(movie.paused?'Play':'Pause')+' background video');
  control.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="'+(movie.paused?'M6 3 21 12 6 21Z':'M5 3H10V21H5ZM14 3H19V21H14Z')+'"/></svg>';
 }
 function sync(){
  if(visible && requested && !document.hidden)movie.play().catch(update);
  else movie.pause();
 }
 movie.onplay=movie.onpause=update;
 update();
 control.onclick=()=>{requested=movie.paused;sync()};
 new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;sync();
 }).observe(frame);
 document.addEventListener('visibilitychange',sync);
 reduceMotion.addEventListener('change',()=>{requested=!reduceMotion.matches && !navigator.connection?.saveData;sync()});
});

// Pull the squeegee down to compare the real mesh and the finished shirt.
const proof=document.querySelector('.proof');
if(proof){
 const slider=proof.querySelector('input');
 const again=proof.querySelector('.print-again');
 const hint=proof.querySelector('#instruction');
 function reveal(){
  const progress=slider.valueAsNumber;
  proof.style.setProperty('--pulled',progress+'%');
  proof.classList.toggle('done',progress===100);
  slider.setAttribute('aria-valuetext',progress+'% printed');
  hint.textContent=progress===100?'Gold on black.':'Drag down to reveal the shirt.';
  again.hidden=progress!==100;
 }
 function reset(){
  slider.value=26;
  reveal();
  slider.focus({preventScroll:true});
 }
 document.querySelectorAll('.eye-trigger,.try-proof').forEach(button=>button.onclick=()=>{
  proof.showModal();
  reset();
 });
 proof.querySelector('.close').onclick=()=>proof.close();
 proof.onclick=e=>{
  if(e.target!==proof)return;
  const r=proof.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)proof.close();
 };
 slider.oninput=reveal;
 slider.onpointerup=()=>{
  if(slider.valueAsNumber>=94){
   slider.value=100;
   reveal();
  }
 };
 again.onclick=reset;
}

// The poster reveals Instagram. WHO also offers each artist’s website.
const artists={
 shells:['Thug Shells','thugshells.com','thugshells'],
 max:['Maximus Makes','maximusmakes.com','maximus_makes']
};
document.querySelectorAll('[data-person]').forEach(slot=>{
 const id=slot.dataset.person;
 const [name,website,handle]=artists[id];
 const poster=!!slot.closest('.duo');
 const label=poster?name+' on Instagram':name+' website and Instagram';
 const mark=poster?'<svg viewBox="0 0 166 168" aria-hidden="true"><use href="#social-question"/></svg>':'?';
 const site=poster?'':`<a href="https://${website}/" target="_blank" rel="noopener" aria-label="${name} website" title="${website}">
   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/></svg>
  </a>`;
 slot.innerHTML=`<button type="button" aria-label="Show ${label}" aria-controls="links-${id}" aria-expanded="false" title="${label}">${mark}</button>
 <span id="links-${id}" hidden>${site}${instagram('',handle,name)}</span>`;
 const toggle=slot.querySelector('button'), links=toggle.nextElementSibling;
 function expand(open){
  toggle.setAttribute('aria-expanded',open);
  toggle.hidden=open;
  links.hidden=!open;
 }
 toggle.onclick=()=>{expand(true);links.firstElementChild.focus({preventScroll:true})};
 slot.addEventListener('keydown',event=>{
  if(event.key==='Escape' && !links.hidden){
   event.stopPropagation();
   expand(false);
   toggle.focus({preventScroll:true});
  }
 });
 for(const action of ['pointerdown','focusin']){
  document.addEventListener(action,event=>{
   if(!links.hidden && !slot.contains(event.target))expand(false);
  });
 }
});

// Anchor each spray to its nozzle so it follows the photo on every screen.
document.querySelectorAll('.blaster').forEach((gun,index)=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let timer;
 function spray(count){
  if(reduce.matches || gun.childElementCount>20)return;
  const width=gun.offsetWidth;
  for(let i=0;i<count;i++){
   const bubble=document.createElement('i');
   bubble.setAttribute('aria-hidden','true');
   gun.append(bubble);
   const size=width*(.2+Math.random()*.48);
   const drift=(Math.random()*.85-(index ? .85 : .42))*width*2.4;
   const rise=width*(1.55+Math.random()*1.55);
   bubble.style.width=size+'px';
   const pop=bubble.animate([
    {transform:'scale(.12)',opacity:0},
    {transform:'translate(0,-12px) scale(.75)',opacity:.96,offset:.14},
    {transform:`translate(${drift*.4}px,${-rise*.5}px) scale(.94)`,opacity:.9,offset:.54},
    {transform:`translate(${drift}px,${-rise}px) scale(1.15)`,opacity:0}
   ],{duration:1750+Math.random()*1500,delay:i*115});
   pop.onfinish=()=>bubble.remove();
  }
 }
 gun.onclick=()=>spray(9);
 const observer=new IntersectionObserver(([entry])=>{
  clearInterval(timer);
  if(entry.isIntersecting){
   spray(4);
   timer=setInterval(()=>{if(!document.hidden)spray(3)},index?3150:2420);
  }
 });
 observer.observe(gun);
});

// Decode both cutouts before starting the shared reveal, even on a slow connection.
if(document.querySelector('.dog-spot')){
 const paw=document.querySelector('.find-dogs');
 const pair=document.getElementById('dog-reveal');
 let ready;
 function prepareDogs(){
  if(!ready)ready=Promise.all([...pair.querySelectorAll('img')].map(async img=>{
   img.src=img.dataset.src;
   try{await img.decode()}catch{img.hidden=true}
  }));
  return ready;
 }
 function showDogs(show){
  paw.setAttribute('aria-expanded',show);
  paw.hidden=show;
  pair.hidden=!show;
  (show ? pair.querySelector('a') : paw).focus({preventScroll:true});
 }
 paw.addEventListener('pointerenter',prepareDogs,{once:true});
 paw.addEventListener('focus',prepareDogs,{once:true});
 paw.onclick=async()=>{
  if(paw.hasAttribute('aria-busy'))return;
  paw.setAttribute('aria-busy','true');
  await prepareDogs();
  paw.removeAttribute('aria-busy');
  showDogs(true);
 };
 pair.querySelector('.hide-dogs').onclick=()=>showDogs(false);
 pair.addEventListener('keydown',event=>{
  if(event.key==='Escape')showDogs(false);
 });
}

// Support a real pull as well as taps, Enter and Space.
const nightShop=document.getElementById('after-dark');
if(nightShop){
 const cord=nightShop.querySelector('.pull-chain');
 const photos=nightShop.querySelectorAll('.hoodie-shots img');
 const products=nightShop.querySelectorAll('figcaption a');
 let startY,dragged=false;
 function changeHoodie(){
  const dark=nightShop.classList.toggle('lights-out');
  cord.setAttribute('aria-pressed',String(dark));
  cord.querySelector('.pull-hint').textContent=dark?'Again!':'Pull me!';
  products.forEach((link,i)=>{
   link.hidden=i!==Number(dark);
   photos[i].setAttribute('aria-hidden',String(link.hidden));
  });
 }
 cord.onpointerdown=event=>{
  if(!event.isPrimary || event.button!==0)return;
  cord.setPointerCapture(event.pointerId);
  startY=event.clientY;
  dragged=false;
 };
 cord.onpointermove=event=>{
  if(!cord.hasPointerCapture(event.pointerId))return;
  const pull=Math.min(54,Math.max(0,event.clientY-startY));
  cord.style.setProperty('--pull',pull+'px');
  if(pull>=12)dragged=true;
 };
 cord.onpointerup=event=>{
  if(cord.hasPointerCapture(event.pointerId) && dragged)changeHoodie();
 };
 cord.onlostpointercapture=()=>cord.style.removeProperty('--pull');
 cord.onclick=event=>{
  // Some browsers emit an extra click after a drag. Keyboard clicks have detail 0.
  if(!dragged || !event.detail)changeHoodie();
 };
}
