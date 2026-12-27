// Party merch. Adapted from the Maximus Makes sublimation samples.
// Only the description and approximate placement go into the email draft.
(() => {
const section=document.querySelector('#swag');
if(!section)return;
const $=selector=>section.querySelector(selector);
const stage=$('.swag-stage');
const config=$('.swag-config');
const {lettering,quantity,concept}=config.elements;
const status=$('#swag-status');
const slider=$('#swag-scale');
const fileInput=$('#swag-file');
const products=[
 ['T-shirt','tee','M8 3 2 6l2 5 3-1v11h10V10l3 1 2-5-6-3q-4 5-8 0Z',80,99],
 ['Socks','socks','M8 2h9v10l-8 9a4 4 0 0 1-6-5l5-5zM8 5h9M4 15l5 5',48,65],
 ['Mug','mug','M4 5h13v12q0 3-3 3H7q-3 0-3-3zM17 7h2q4 0 3 4t-5 4',126,103],
 ['Tumbler','cup','M6 4h12l-1 17H7zm0 3h12M12 4l1-3h3',63,128],
 ['Patch','patch','M3 3h18v18H3zM6 6h12v12H6zM8 11l3 3 5-6',95,95],
 ['Magnet','magnet','M4 4h16v16H4zM8 8h8v8H8z',128,128],
 ['Mousepad','pad','M3 5h18v14H3zM13 12v-2a2 2 0 0 1 4 0v2a2 2 0 0 1-4 0Z',190,140],
 ['Wide pad','wide','M1 7h22v10H1zM17 10v4',263,101]
];
const fullNames={pad:'Standard mousepad',wide:'Extra-wide mousepad',magnet:'3 × 3 inch magnet',mug:'Ceramic mug',cup:'Skinny tumbler'};
let selected=0,art='',fileName='',dx=0,dy=0,drag=null;
const productName=()=>fullNames[products[selected][1]]||products[selected][0];
const gradients=`<defs>
 <linearGradient id="curve"><stop stop-color="#101023" stop-opacity=".52"/><stop offset=".1" stop-color="#fff" stop-opacity=".22"/><stop offset=".22" stop-color="#fff" stop-opacity="0"/><stop offset=".56" stop-color="#000" stop-opacity="0"/><stop offset=".87" stop-color="#161424" stop-opacity=".25"/><stop offset=".975" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#111" stop-opacity=".24"/></linearGradient>
 <linearGradient id="rim"><stop stop-color="#858693"/><stop offset=".19" stop-color="#fff"/><stop offset=".74" stop-color="#b9bac5"/><stop offset="1" stop-color="#f4f5ff"/></linearGradient>
 <linearGradient id="sheen" x2=".4" y2="1"><stop stop-color="#fff" stop-opacity=".23"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#140a22" stop-opacity=".23"/></linearGradient>
 <pattern id="knit" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 0l1.5 3L3 0" stroke="#000" opacity=".21" stroke-width=".6" fill="none"/></pattern>
</defs>`;
function surface(shape,x,y,w,h,cx,cy,size,skin='sheen',id='swag-face'){
 const label=lettering.value.trim();
 const sample=!art && !label;
 const imageSize=art && label ? size*.75 : size;
 const imageY=cy-imageSize/2-(art && label ? size*.13 : 0);
 const image=art||'party-max.webp';
 return `<defs><clipPath id="${id}">${shape}</clipPath></defs>
 <g clip-path="url(#${id})">
  <rect width="600" height="375" fill="#faf9f7"/>
  ${sample?`<image href="party-bubbles.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>`:''}
  <g transform="translate(${cx} ${cy})">
    <g class="placement">
      ${art||sample?`<image href="${image}" x="${-imageSize/2}" y="${imageY-cy}" width="${imageSize}" height="${imageSize}" preserveAspectRatio="xMidYMid meet"/>`:''}
      ${label?`<g transform="translate(0 ${art ? size*.38 : 0}) scale(${size/200})" class="swag-letters"></g>`:''}
    </g>
  </g>
  <rect width="600" height="375" fill="url(#${skin})"/>
 </g>`;
}

function tee(){
 const body='<path d="M249 20q51 22 102 0l92 34 58 92-71 38-22-35 5 195q-113 23-226 0l5-195-22 35-71-38 58-92Z"/>';
 return `<g transform="rotate(-6 300 185)">
 <defs>
   <linearGradient id="fabric">
     <stop stop-color="#1d082f" stop-opacity=".46"/><stop offset=".14" stop-opacity="0"/>
     <stop offset=".22" stop-color="#21113e" stop-opacity=".48"/><stop offset=".29" stop-color="#38224d" stop-opacity=".05"/>
     <stop offset=".56" stop-color="#fff" stop-opacity=".04"/><stop offset=".74" stop-opacity=".04"/>
     <stop offset=".79" stop-color="#0a071c" stop-opacity=".4"/><stop offset=".89" stop-opacity=".05"/><stop offset="1" stop-opacity=".35"/>
   </linearGradient>
 </defs>
 ${surface(body,96,12,408,350,300,170,184,'fabric')}
 <g stroke="#190e2f" stroke-width="1.5" fill="none">
   ${body}
   <path d="M246 21q54 20 108 0c-2 54-105 54-108 0" fill="#19102b"/>
   <path d="M238 24c16 66 112 66 124 0" stroke="#372646" stroke-width="8"/>
   <path d="m104 138 70 38m252 0 70-38M187 333q113 21 226 0" stroke="#271039" stroke-width="2" stroke-dasharray="3 2" opacity=".48"/>
   <path d="M157 54q33 45 35 95m251-95q-33 45-35 95" opacity=".35"/>
 </g>
 <path d="M192 148l19-38-8 67 14 92Zm216 0-20-48 8 75-16 136Z" opacity=".11"/>
 </g>`;
}
function pad(w,h,magnet){
 const x=300-w/2,y=187-h/2,r=magnet?6:20;
 const rect=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
 return `<g transform="rotate(-7 300 187)">
 <g transform="translate(1 7)" fill="#06060a" stroke="#343038" stroke-width="2">${rect}</g>
 ${surface(rect,x,y,w,h,300,187,magnet?242:h*1.03)}
 <g fill="none" stroke="#ffffff7a" stroke-width="2">${rect}</g>
 ${magnet?'':`<rect x="${x+4}" y="${y+4}" width="${w-8}" height="${h-8}" rx="16" fill="none" stroke="#151120" stroke-width="4" stroke-dasharray="1.4 1.5"/>`}</g>`;
}
function drink(cup){
 const body=cup?'<path d="M226 62h148l-8 283q-64 18-132 0Z"/>':'<path d="M140 74Q278 105 416 74L409 292Q409 329 278 329T147 292Z"/>';
 return cup?`

 <rect x="226" y="46" width="148" height="35" rx="11" fill="url(#rim)"/>
 <rect x="223" y="57" width="154" height="12" rx="5" fill="url(#rim)" stroke="#67646f"/>
 ${surface(body,226,62,148,298,300,188,139,'curve')}
 <path d="M234 345q65 15 132 0" fill="none" stroke="url(#rim)" stroke-width="8"/>`:`
 <path d="M405 129C530 80 534 239 399 254" fill="none" stroke="#aaaab4" stroke-width="35"/>
 <path d="M405 125C530 75 534 236 399 250" fill="none" stroke="#f8f8fa" stroke-width="27"/>
 <ellipse cx="278" cy="74" rx="138" ry="22" fill="#f9f9fb"/><ellipse cx="278" cy="74" rx="129" ry="16" fill="url(#rim)"/>
 ${surface(body,140,74,276,255,278,205,233,'curve')}
 <path d="M140 74Q278 113 416 74" stroke="#fff" stroke-width="5" fill="none"/>`;
}
function sock(n){
 const shape='<path d="M232 40h120v181q0 25-27 41l-127 72c-53 29-89-43-42-73l76-54Z"/>';
 return `<g transform="translate(${n?115:-60} 0) rotate(${n?9:3} 290 180)">
  ${surface(shape,110,35,252,316,292,143,112,'curve','sock'+n)}
  <g clip-path="url(#sock${n})"><path fill="#231635" d="M210 32h150v40H210zM361 176q-72 6-53 101h65ZM152 245q70 25 52 106H83Z"/>
  <path d="M230 54h125" stroke="#f080f9" stroke-width="6"/>
  <rect width="400" height="370" fill="url(#knit)"/></g></g>`;
}
function patch(){
 const square='<rect x="155" y="42" width="290" height="290" rx="5"/>';
 return `<g transform="rotate(-6 300 187)">
 <rect x="146" y="33" width="308" height="308" rx="10" fill="#1b1420" stroke="#09080b" stroke-width="3"/>
 ${surface(square,155,42,290,290,300,187,265)}
 <rect x="155" y="42" width="290" height="290" rx="5" fill="url(#knit)" stroke="#151021" stroke-width="6"/>
 <rect x="151" y="38" width="298" height="298" rx="7" fill="none" stroke="#f5be73" stroke-width="12" stroke-dasharray="1.5 1"/>
 <rect x="162" y="49" width="276" height="276" rx="3" fill="none" stroke="#faf4dc" stroke-width="2" stroke-dasharray="4 4"/></g>`;
}
const shapes={tee,pad:()=>pad(388,291),wide:()=>pad(538,211),magnet:()=>pad(267,267,true),cup:()=>drink(true),mug:()=>drink(false),socks:()=>sock(0)+sock(1),patch};

// Keep user text out of markup. Fit the lettering to each print surface.
function drawName(group){
 const text=lettering.value.trim();
 const breaks=text.split(/\s+/);
 let lines=[text];
 if(!art && text.length>8 && breaks.length>1){
  let split=1;
  for(let i=2;i<breaks.length;i++){
   if(Math.abs(breaks.slice(0,i).join(' ').length-text.length/2)<Math.abs(breaks.slice(0,split).join(' ').length-text.length/2))split=i;
  }
  lines=[breaks.slice(0,split).join(' '),breaks.slice(split).join(' ')];
 }
 lines.forEach((line,i)=>{
  const node=document.createElementNS('http://www.w3.org/2000/svg','text');
  node.textContent=line;
  group.append(node);
  const size=Math.min(art?26:51,19000/(node.getComputedTextLength()||1));
  node.style.fontSize=size+'px';
  node.setAttribute('y',(i-(lines.length-1)/2)*45+size*.34);
 });
}
function position(){
 for(const group of stage.querySelectorAll('.placement')){
  group.setAttribute('transform',`translate(${dx} ${dy}) scale(${slider.valueAsNumber/100})`);
 }
}
function reset(){
 dx=dy=0;
 slider.value=100;
 position();
}
function render(){
 const name=productName();
 const editable=!!(art||lettering.value.trim());
 stage.innerHTML=`<svg viewBox="0 0 600 375" role="img" aria-label="${name} design preview">${gradients}${shapes[products[selected][1]]()}</svg>`;
 stage.querySelectorAll('.swag-letters').forEach(drawName);
 stage.classList.toggle('editable',editable);
 stage.tabIndex=editable?0:-1;
 $('.swag-caption').textContent=name+(editable?'':' · Sample');
 $('.swag-tools').hidden=!editable;
 $('#swag-remove').hidden=!art;
 $('#swag-try span').textContent=art?'Change PNG':'Try your PNG';
 status.textContent=editable?'Drag or use arrow keys to move.'+(art?' Attach your PNG in your email app.':''):'Preview only. Your file stays on this device.';
 position();
}
const items=$('.swag-items');
products.forEach(([name,key,path],i)=>{
 const option=document.createElement('button');
 option.type='button';
 option.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="1.7" stroke-linejoin="round"><path d="${path}"/></svg>${name}`;
 if(fullNames[key])option.title=fullNames[key];
 option.setAttribute('aria-pressed',i===selected);
 option.onclick=()=>{
  items.children[selected].setAttribute('aria-pressed','false');
  option.setAttribute('aria-pressed','true');
  selected=i;
  reset();
  render();
 };
 items.append(option);
});
lettering.oninput=()=>{
 if(!lettering.value.trim()&&!art)reset();
 render();
};
slider.oninput=position;
$('#swag-center').onclick=reset;
function moveTo(x,y){
 const [,,,maxX,maxY]=products[selected];
 dx=Math.round(Math.max(-maxX,Math.min(x,maxX)));
 dy=Math.round(Math.max(-maxY,Math.min(y,maxY)));
 position();
}
stage.onpointerdown=e=>{
 if(!stage.classList.contains('editable')||!e.isPrimary)return;
 stage.setPointerCapture(e.pointerId);
 drag={x:e.clientX,y:e.clientY,dx,dy};
};
stage.onpointermove=e=>{
 if(!drag||!e.isPrimary)return;
 const ratio=600/stage.clientWidth;
 moveTo(drag.dx+(e.clientX-drag.x)*ratio,drag.dy+(e.clientY-drag.y)*ratio);
};
stage.onlostpointercapture=stage.onpointerup=stage.onpointercancel=()=>drag=null;
stage.onkeydown=e=>{
 const delta={ArrowRight:[5,0],ArrowLeft:[-5,0],ArrowUp:[0,-5],ArrowDown:[0,5]}[e.key];
 if(delta&&stage.classList.contains('editable')){
  e.preventDefault();
  moveTo(dx+delta[0],dy+delta[1]);
 }
};

$('#swag-try').onclick=()=>fileInput.click();
function useArt(url,name){
 if(art)URL.revokeObjectURL(art);
 art=url;
 fileName=name;
 reset();
 render();
}
$('#swag-remove').onclick=()=>useArt('','');
fileInput.onchange=async()=>{
 const file=fileInput.files[0];
 fileInput.value='';
 if(!file)return;
 let url;
 try{
  const bytes=new Uint8Array(await file.slice(0,24).arrayBuffer());
  if(bytes.length<24 || bytes.slice(0,8).join(',')!=='137,80,78,71,13,10,26,10'){
   status.textContent='Choose a PNG image for the preview.';
   return;
  }
  const header=new DataView(bytes.buffer);
  if(file.size>20*1024*1024 || header.getUint32(16)*header.getUint32(20)>25000000){
   status.textContent='Try a smaller PNG for the preview (up to 20 MB and 25 megapixels).';
   return;
  }
  url=URL.createObjectURL(file);
  const image=new Image();
  image.src=url;
  await image.decode();
  useArt(url,file.name);
 }catch{
  if(url)URL.revokeObjectURL(url);
  status.textContent='This image couldn’t be opened. Try another PNG.';
 }
};

config.onsubmit=e=>{
 e.preventDefault();
 const party=e.submitter?.value!=='only';
 const gear=document.querySelector('[data-gear="apparel"]');
 if(party && gear.getAttribute('aria-checked')!=='true')gear.click();
 const label=lettering.value.trim();
 const lines=['Party swag — '+productName()+(quantity.value?' × '+quantity.valueAsNumber:'')];
 if(label)lines.push('Print text — '+label);
 if(art)lines.push('Artwork — '+fileName+' (attach the PNG to this email)');
 if((art||label) && (dx||dy||slider.value!=='100')){
  const [,,,mx,my]=products[selected];
  const horizontal=dx?Math.round(50*Math.abs(dx)/mx)+'% '+(dx>0?'right':'left'):'';
  const vertical=dy?Math.round(50*Math.abs(dy)/my)+'% '+(dy>0?'down':'up'):'';
  lines.push('Preview — '+slider.value+'% size, '+([horizontal,vertical].filter(Boolean).join(', ')||'centered'));
 }
 if(concept.value.trim())lines.push('Design — '+concept.value.trim());
 openBrief(party?eventTopic:swagTopic,lines.join('\n'));
};

// Fetch sample artwork only near the editor.
const observer=new IntersectionObserver(entries=>{
 if(entries.some(entry=>entry.isIntersecting)){
  observer.disconnect();
  render();
 }
},{rootMargin:'450px'});
observer.observe(section);
document.fonts.ready.then(()=>{if(lettering.value)render()});
})();
