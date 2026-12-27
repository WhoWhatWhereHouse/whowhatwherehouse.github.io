(() => {
  const root = document.getElementById('imaginatorium');
  if (!root) return;
  // Each project has a cover, two views, and an optional silent film.
  const media = name => 'media/' + name;
  const project = (title, group, label, description, a, b, movie, first, second) =>
    ({title, group, label, description, a:media(a), b:media(b), cover:media(b),
      film:movie && (movie==='ride.mp4' && matchMedia('(max-width: 760px)').matches ? 'quick/ride.mp4' : media(movie)), first, second});
  const items = [
    project('The fuzzy Jeep','On wheels','Art car · LEDs','A speaker on the hood, blue fuzz down the sides and a bird in a cowboy hat. Max built it small enough for Thug Shells to drive right onto the stage.',
      'jeep-day.webp','jeep-stage.webp','ride.mp4','Daylight','Showtime'),
    project('Coach Shella','In ink','Screen print','A DJ fits inside a shell. Two hummingbirds make the guest list. The trick is keeping every tiny gold line intact when the mesh lifts.',
      'gold-frame.webp','gold-shirt.webp','gold.mp4','Screen','Shirt'),
    project('Fine lines','By hand','Stencil work','Pull up a stool by the lamp. One small triangle gives way to another, until the whole green pattern comes into view.',
      'late-work.webp','night-panel.webp','lines.mp4','At the lamp','Full panel'),
    project('Night shift','In ink','Screen print','The room is pink and the ink is purple. Watch the press clear the screen, then see what happens when Max holds the shirt up to the light.',
      'screen-press.webp','purple-print.webp','press.mp4','Press','Reveal'),
    project('Wash day','By hand','Shop ritual','A yellow scraper, a sea of hot pink and the part that usually gets cut from the reel. Even a screen gets a bath.',
      'pink-detail.webp','pink-screen.webp','pink.mp4','Detail','Wash station'),
    project('For the show','In ink','Stage merch','Follow the curve of the lettering as the screen comes up. That little shell has a second job on a T-shirt.',
      'shell-blue.webp','shell-tee.webp','shells.mp4','Screen','Merch')
  ];
  // Additional entries are included only in the separate local screening copy.
  items.splice(1,0,...(root.privateDrafts || []));
  const grid=root.querySelector('.im-grid'), controls=root.querySelector('.im-controls');
  const dialog=root.querySelector('dialog'), stage=dialog.querySelector('.im-stage');
  const tabs=dialog.querySelector('.im-tabs'), next=dialog.querySelector('.im-next');
  const button=(text,click)=>{
    const b=document.createElement('button');
    b.type='button'; b.textContent=text; b.onclick=click; return b;
  };
  let shown=items;
  function open(item) {
    dialog.querySelector('h3').textContent=item.title;
    dialog.querySelector('small').textContent=item.label;
    dialog.querySelector('p').textContent=item.description;
    tabs.replaceChildren();
    const views=[[item.first,item.a],[item.second,item.b]];
    if(item.film) views.unshift(['Play loop',item.film]);
    function change(index,play=false){
      const [label,url]=views[index], film=url===item.film;
      const frame=document.createElement(film?'video':'img');
      if(film){
        frame.controls=frame.playsInline=frame.muted=true;
        frame.loop=!matchMedia('(prefers-reduced-motion: reduce)').matches;
        frame.setAttribute('aria-label',item.title+' silent loop');
        frame.poster=item.cover;
      } else frame.alt=item.title+' · '+label;
      frame.src=url;
      stage.replaceChildren(frame);
      if(film && play) frame.play().catch(()=>{});
      [...tabs.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===index));
    }
    views.forEach(([label],i)=>tabs.append(button(label,()=>change(i,true))));
    change(views.length-1);
    next.hidden=shown.length<2;
    next.onclick=()=>open(shown[(shown.indexOf(item)+1)%shown.length]);
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
  }
  function filter(group){
    shown=items.filter(item=>group==='Everything'||item.group===group);
    [...controls.children].forEach(b=>{if(b!==surprise)b.setAttribute('aria-pressed',b.textContent===group)});
    grid.replaceChildren();
    shown.forEach(item=>{
      const b=button('',()=>open(item));
      b.className='im-card'; b.setAttribute('aria-haspopup','dialog');
      const photo=new Image(); photo.alt=''; photo.loading='lazy'; photo.decoding='async';
      photo.src=item.cover.replace('media/','quick/').replace('.webp',item.b==='media/jeep-stage.webp'?'-480.webp':'-520.webp');
      b.append(photo);
      for(const [tag,copy] of [['i','Nº '+String(items.indexOf(item)+1).padStart(2,'0')],['strong',item.title],['span',item.label]]){
        const el=document.createElement(tag); el.textContent=copy; b.append(el);
      }
      grid.append(b);
    });
  }
  for(const group of new Set(['Everything',...items.map(item=>item.group)]))controls.append(button(group,()=>filter(group)));
  const surprise=button('Surprise me ✳',()=>open(shown[Math.floor(Math.random()*shown.length)]));
  controls.append(surprise);
  dialog.querySelector('.im-exit').onclick=()=>dialog.close();
  dialog.onclose=()=>stage.replaceChildren();
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
  filter('Everything');
})();
