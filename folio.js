'use strict';
const byId = id => document.getElementById(id);
const motion = byId('motion');
const preference = matchMedia('(prefers-reduced-motion: reduce)');
const autograph = byId('autograph');
// Start the whole signature together each time it enters the viewport.
let inView = !('IntersectionObserver' in window);
function syncSignature(){
  autograph.classList.toggle('writing',inView && !document.hidden &&
    !document.documentElement.classList.contains('still'));
}
if('IntersectionObserver' in window){
  const observer = new IntersectionObserver(entries=>{
    inView=entries[entries.length-1].isIntersecting;
    syncSignature();
  });
  observer.observe(autograph);
}
document.addEventListener('visibilitychange',syncSignature);
function setMotion(paused) {
  document.documentElement.classList.toggle('still',paused);
  syncSignature();
  motion.textContent=paused?'Play animations':'Pause animations';
}
setMotion(preference.matches);
motion.onclick=()=>setMotion(!document.documentElement.classList.contains('still'));
preference.addEventListener('change',e=>setMotion(e.matches));
const india = new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'});
function tick(){byId('clock').textContent=india.format(new Date())+' IST'}
tick();
setInterval(tick,15000);

// Original isometric drawings. Each face is a 220 × 220 local drawing plane.
const list = Array.from(document.querySelectorAll('details'));
const repeat = (count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('');
const ink='#424242', pale='#888', accent='#eee';
function slab(y,fill,graphic){
  return `<g transform="translate(300 ${y})">
    <path d="M-198 110L0 220L198 110V126L0 236L-198 126Z" fill="#151515" stroke="#888"/>
    <path d="M-198 110L0 220V236L-198 126Z" fill="${ink}"/>
    <path d="M-198 110L0 220L198 110" fill="none" stroke="#ddd"/>
    <g transform="matrix(.9 .5 -.9 .5 0 0)">
      <rect width="220" height="220" fill="${fill}" stroke="${ink}" stroke-width="2"/>${graphic}
    </g>
    ${repeat(3,i=>`<circle cx="${160+i*10}" cy="${139-i*5.5}" r="2.7" fill="${i===2?accent:'white'}"/>`)}
  </g>`;
}
const circuits=repeat(10,i=>`<path d="M${12+i*9} 212v-${30+i*4}l30 -30M212 ${12+i*9} h-${40+i*3}l-40 40" fill="none" stroke="#999" stroke-width="1.5"/>`);
const table=repeat(6,i=>`<g transform="translate(18 ${25+i*32})"><circle cx="8" cy="0" r="7" fill="${ink}"/><path d="M24 0h70M110 0h30M150 0h34" stroke="${ink}" stroke-width="5"/></g>`);
const windows=[
  `<rect x="10" y="10" width="200" height="200" fill="#181818"/>
  <path d="M10 10h200v21H10zM10 31h38v179H10z" fill="${ink}"/>
  ${repeat(3,i=>`<circle cx="${18+10*i}" cy="20" r="3" fill="white"/>`)}
  ${repeat(6,i=>`<path d="M18 ${52+i*16}h22" stroke="white" stroke-width="3"/>`)}
  <path d="M60 48h60" stroke="${ink}" stroke-width="7"/>
  ${repeat(3,i=>`<rect x="${60+i*48}" y="61" width="41" height="26" fill="#555"/><rect x="${65+i*48}" y="70" width="19" height="9" fill="#ccc"/>`)}
  ${repeat(9,i=>`<path d="M${66+15*i} 195v-${[26,44,35,54,47,69,58,78,90][i]}" stroke="${i===8?accent:'#999'}" stroke-width="10"/>`)}
  <path d="M60 158L91 132L110 138L143 110L158 118L192 93" fill="none" stroke="${accent}" stroke-width="4"/>`,
  `<rect width="220" height="55" fill="${ink}"/>${repeat(7,i=>`<rect x="${12+i*29}" y="14" width="8" height="26" fill="white"/>`)}${repeat(25,i=>`<rect x="${12+i%5*40}" y="${65+Math.floor(i/5)*30}" width="35" height="25" fill="${i===12?accent:i%3?ink:'#888'}"/>`)}`,
];
const plate=byId('plate');
const diagram=document.createElement('div');
plate.append(diagram);
const artwork=document.querySelector(".mural img");
for(const side of ["left","right"]){
  const hand=new Image();
  hand.alt="";
  hand.className="engraving "+side;
  hand.src=artwork.src;
  plate.append(hand);
}
let current=0;
function draw(n){
  current=(n+list.length)%list.length;
  const item=list[current];
  const link=byId('figureLink');
  link.href='#'+item.id;
  link.textContent='Fig. 0'+(current+1)+' / '+item.querySelector('strong').textContent+' ↗';
  diagram.innerHTML=`<svg viewBox="0 0 600 472" xmlns="http://www.w3.org/2000/svg">
  <path d="M569 25h12m-6-6v12M19 447h12m-6-6v12" stroke="#aaa" stroke-width="1.8"/>
  <g stroke="#666" fill="none" stroke-dasharray="4 5">
  <path d="M102 80V378M498 80V378M300 15V460M32 172L524 445M568 172L76 445M32 295L524 22M568 295L76 22"/>
  </g>
  ${slab(198,ink,circuits)}
  ${slab(116,'#999',table)}
  ${slab(34,pale,windows[current])}
  <g stroke="#aaa" stroke-width="1.7" fill="none"><path d="M380 82l46 -39h90M129 224L83 190H36M417 363l46 45h87"/></g>
  <g fill="${accent}"><circle cx="380" cy="82" r="5"/><circle cx="129" cy="224" r="5"/><circle cx="417" cy="363" r="5"/></g>
  <g fill="#ddd" font-family="monospace" font-weight="bold" font-size="14"><text x="433" y="36">INTERFACE</text><text x="36" y="183">LOGIC</text><text x="472" y="401">DATA</text></g></svg>`;
}
byId('prev').onclick=()=>draw(current-1);
byId('next').onclick=()=>draw(current+1);
draw(0);
function reveal(){
  const item=list.find(d=>'#'+d.id===location.hash);
  if(item){item.open=true; item.scrollIntoView(); item.querySelector('summary').focus({preventScroll:true})}
}
window.addEventListener('hashchange',reveal);
byId('figureLink').addEventListener('click',()=>{list[current].open=true; if(location.hash==='#'+list[current].id)reveal()});
reveal();
const stages=[
 [byId('stage').textContent,byId('note').textContent],
 ['Assign a caller','Rohan takes ownership of the enquiry. The team can see who is responsible for the first call.'],
 ['Schedule the next call','The customer asks for a call on Thursday at 4 pm. Rohan records the next action alongside the enquiry.']
];
const steps=document.querySelectorAll('.steps button');
steps.forEach((button,i)=>button.onclick=()=>{
  steps.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  byId('stage').textContent=stages[i][0];
  byId('note').textContent=stages[i][1];
});
const copy=byId('copy');
copy.onclick=async()=>{
  const address='thenavlekar@gmail.com';
  try{await navigator.clipboard.writeText(address);copy.textContent='Copied!'}
  catch{window.prompt('Copy email address',address)}
  setTimeout(()=>copy.textContent='Copy email',2000);
};
const backToTop = byId('go-up-btn');
function updateBackToTop() {
  const distance = document.documentElement.scrollHeight - innerHeight;
  const progress = distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0;
  if(innerWidth < 1350) backToTop.style.setProperty('--page-end', Math.max(0,distance-scrollY)+'px');
  else backToTop.style.removeProperty('--page-end');
  backToTop.style.setProperty('--remaining', (100 * (1 - progress)).toFixed(2));
  backToTop.classList.toggle('show',window.scrollY > 450);
}
window.addEventListener('resize',updateBackToTop);
window.addEventListener('scroll',updateBackToTop,{passive:true});
updateBackToTop();
const contactButton=document.querySelector('.nav-btn');
contactButton.onpointermove=e=>{
  if(e.pointerType!=='mouse'||document.documentElement.classList.contains('still')) return;
  const r=contactButton.getBoundingClientRect();
  contactButton.style.translate=((e.clientX-r.left-r.width/2)*.1)+'px '+((e.clientY-r.top-r.height/2)*.1)+'px';
};
contactButton.onpointerleave=()=>contactButton.style.translate='';
