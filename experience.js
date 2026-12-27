(() => {
 const builder=document.querySelector('#builder');
 if(builder){
  const presets={
   kids:['dj lights apparel magic','Thug Shells takes requests, Max brings club lights and matching tees, and Magicology gets the grown-ups guessing too. Add face paint and balloon animals or let the kids take the mic.'],
   night:['dj lights car','Turn a private dinner into a dance floor with a DJ set, lasers and a tiny festival vehicle. Give Shells three words for a surprise freestyle.'],
   brand:['dj apparel car','Guests pick a design and watch it come off the press. Add a host to work the crowd and a custom installation built around your launch.'],
   dream:['magic lights','A magic show in the garden? A light-up jacket that steals the show? Tell us the part you can picture and we’ll figure out how to build it.']
  };
  const buttons=[...builder.querySelectorAll('[data-party]')];
  const switches=[...builder.querySelectorAll('[data-gear]')];
  const stage=builder.querySelector('.stage');
  function paint(){
   const active=[];
   for(const toggle of switches){
    const on=toggle.getAttribute('aria-checked')==='true';
    const layer=stage.querySelector('[data-layer="'+toggle.dataset.gear+'"]');
    layer.classList.toggle('lit',on);
    if(on)active.push(toggle.querySelector('span').firstChild.textContent);
   }
   stage.setAttribute('aria-label','Illustrated oceanfront stage with '+(active.join(', ')||'no extras selected'));
  }
  function chooseParty(key){
   const [options,story]=presets[key];
   for(const button of buttons)button.setAttribute('aria-pressed',button.dataset.party===key);
   for(const toggle of switches){
    toggle.hidden=toggle.hasAttribute('data-kids-only') && key!=='kids';
    toggle.setAttribute('aria-checked',!toggle.hidden && options.split(' ').includes(toggle.dataset.gear));
   }
   builder.querySelector('.party-description').textContent=story;
   paint();
  }
  for(const button of buttons)button.onclick=()=>chooseParty(button.dataset.party);
  for(const link of document.querySelectorAll('[data-example]'))link.onclick=()=>chooseParty(link.dataset.example);
  for(const toggle of switches)toggle.onclick=()=>{
   toggle.setAttribute('aria-checked',toggle.getAttribute('aria-checked')!=='true');
   paint();
  };
  chooseParty('kids');
 }

 const compare=document.querySelector('.compare');
 if(!compare)return;
 const range=compare.querySelector('input');
 const spots=[...compare.querySelectorAll('.spot')];
 const note=document.querySelector('.spot-note');
 const initial=note.textContent;
 function setReveal(value,selected=null){
  range.value=value;
  compare.style.setProperty('--night',value+'%');
  range.setAttribute('aria-valuetext',value+'% showtime');
  for(const spot of spots)spot.setAttribute('aria-pressed',spot===selected);
  note.textContent=selected===spots[0]?'The hood doubles as a sound system. That’s a full-size speaker on a kid’s ride-on Jeep.':
    selected===spots[1]?'Max tucked LEDs under the fuzzy body so the whole Jeep lights up onstage.':initial;
 }
 range.oninput=()=>setReveal(range.value);
 document.querySelectorAll('[data-reveal]').forEach(b=>b.onclick=()=>setReveal(b.dataset.reveal));
 spots.forEach((spot,i)=>spot.onclick=()=>{
  const off=spot.getAttribute('aria-pressed')==='true';
  setReveal(off?range.defaultValue:i*100,off?null:spot);
 });
 setReveal(range.defaultValue);

 // A pen-and-ink tree with individually placed bulbs on looping strands.
 const tree=document.querySelector('#tree');
 let art='<path fill="#c46958" stroke="#180f2f" stroke-width="5" d="M156 346h48v59h-48z"/>';
 for(let n=6;n>=0;n--){
  const w=48+n*18,y=52+n*41;
  art+='<g transform="translate(180 '+y+')">';
  art+='<path fill="'+(n%2?'#16605b':'#15435a')+'" stroke="#72cfac" stroke-width="2" d="M0 -19 Q-22 38 '+(-w)+' 72 l26 -2 -10 13 Q-20 78 0 93 Q20 78 '+(w-16)+' 83 l-10 -13 26 2 Q22 38 0 -19Z"/>';
  for(let i=-5;i<=5;i++){
   const x=w*i/6;
   art+='<path d="M0 0 Q'+x*.3+' 40 '+x+' '+(83-Math.abs(i)*3)+'" fill="none" stroke="#0c2239" stroke-width="3"/>';
  }
  art+='</g>';
 }
 const colors=['#ff3d85','#ffbc41','#50ffdd','#9b83ff'];
 for(let line=0;line<7;line++){
  const w=36+line*17,y=98+line*41,count=8+line*3;
  art+='<path d="M'+(180-w)+' '+y+'q'+w+' 57 '+(2*w)+' 0" stroke="#0d071c" stroke-width="5" fill="none"/>';
  for(let j=0;j<=count;j++){
   const t=j/count;
   art+='<circle class="bulb" cx="'+(180+w*(2*t-1))+'" cy="'+(y+114*t*(1-t))+'" r="5.4" color="'+colors[(line+j)%4]+'"/>';
  }
 }
 tree.innerHTML=art+'<path class="bulb" color="#ffd478" d="M180 0 191 30 224 31 197 51 208 83 180 63 152 83 163 51 136 31 169 30Z"/>';
 const lightSwitch=document.querySelector('.tree-switch');
 lightSwitch.onclick=()=>{
  const on=tree.classList.toggle('on');
  lightSwitch.setAttribute('aria-checked',on);
 };
})();
