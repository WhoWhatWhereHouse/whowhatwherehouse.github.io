const page = document.body.dataset.page;
const address = 'thugshells@gmail.com';
function instagram(label=''){
 return `<a class="instagram" href="https://www.instagram.com/whowhatwherehouse/" target="_blank" rel="noopener" aria-label="${label || 'Who What Wherehouse on Instagram'}">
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
  <label>Your idea<textarea name="idea" maxlength="900" rows="4"></textarea></label>
  <button type="submit">Open email draft <b></b></button>
  <p>Review your draft and attach artwork in your email app. You can also write to <a href="mailto:${address}">${address}</a>.</p>
</form></dialog>`);
const dialog=document.querySelector('dialog.brief');
const form=dialog.querySelector('form');
const {topic,idea,method}=form.elements;
const eventFields=form.querySelector('.event-fields');
const eventTopic='Pop-up or private event';
const drafts=new Map();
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
 dialog.querySelector('h2').textContent=value===eventTopic?'Plan your party':value==='Custom build'?'Pitch your idea':'Start a project';
 eventFields.hidden=value!==eventTopic;
 for(const input of eventFields.querySelectorAll('input'))input.disabled=eventFields.hidden;
 const summary=eventFields.querySelector('.selection');
 summary.textContent=partySelection();
 summary.hidden=!summary.textContent;
 method.parentElement.hidden=value!=='Print order';
 if(value==='Print order')method.value=document.querySelector('details[open] summary')?.textContent||'Help me choose';
 idea.placeholder=prompts[value];
 idea.value=drafts.get(value)||'';
}
topic.onchange=()=>choose(topic.value);
document.querySelectorAll('[data-brief]').forEach(button=>button.onclick=()=>{
 choose(button.dataset.brief);
 dialog.showModal();
 dialog.scrollTop=0;
});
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
   <img src="media/max-printing.webp" alt="">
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
 reduceMotion.addEventListener('change',()=>{requested=!reduceMotion.matches;sync()});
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

if(page==='what'){
 const trigger=document.querySelector('.find-thuggy');
 const photo=document.getElementById('thuggy');
 const hide=photo.querySelector('.hide-thuggy');
 function revealThuggy(show){
  trigger.setAttribute('aria-expanded',show);
  trigger.hidden=show;
  photo.hidden=!show;
  trigger.closest('.poster').classList.toggle('found',show);
  (show?photo.querySelector('a'):trigger).focus({preventScroll:true});
 }
 trigger.onclick=()=>revealThuggy(true);
 hide.onclick=()=>revealThuggy(false);
 photo.onkeydown=e=>{if(e.key==='Escape')revealThuggy(false)};
}
