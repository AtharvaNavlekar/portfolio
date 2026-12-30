'use strict';
const byId = id => document.getElementById(id);
const menu = byId('menu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded',String(open));
  menu.textContent=open?'Close ×':'Menu ☰';
}
menu.onclick=()=>toggleMenu(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!menu.contains(e.target)) toggleMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){ toggleMenu(false); menu.focus() }
});
const india = new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kolkata'});
function tick(){byId('clock').textContent=india.format(new Date())+' IST'}
tick();
setInterval(tick,15000);

// Original isometric drawings. Each face is a 220 × 220 local drawing plane.
const list = Array.from(document.querySelectorAll('details'));
const repeat = (count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('');
const ink='#173fcf', pale='#e9efff', red='#fb542f';
function slab(y,fill,graphic){
  return `<g transform="translate(300 ${y})">
    <path d="M-198 110L0 220L198 110V126L0 236L-198 126Z" fill="#122b91" stroke="#0c268c"/>
    <path d="M-198 110L0 220V236L-198 126Z" fill="${ink}"/>
    <path d="M-198 110L0 220L198 110" fill="none" stroke="#9eb7ff"/>
    <g transform="matrix(.9 .5 -.9 .5 0 0)">
      <rect width="220" height="220" fill="${fill}" stroke="${ink}" stroke-width="2"/>${graphic}
    </g>
    ${repeat(3,i=>`<circle cx="${160+i*10}" cy="${139-i*5.5}" r="2.7" fill="${i===2?red:'white'}"/>`)}
  </g>`;
}
const circuits=repeat(10,i=>`<path d="M${12+i*9} 212v-${30+i*4}l30 -30M212 ${12+i*9} h-${40+i*3}l-40 40" fill="none" stroke="#89a6ff" stroke-width="1.5"/>`);
const table=repeat(6,i=>`<g transform="translate(18 ${25+i*32})"><circle cx="8" cy="0" r="7" fill="${ink}"/><path d="M24 0h70M110 0h30M150 0h34" stroke="${ink}" stroke-width="5"/></g>`);
const windows=[
  `<rect x="10" y="10" width="200" height="200" fill="white"/>
  <path d="M10 10h200v21H10zM10 31h38v179H10z" fill="${ink}"/>
  ${repeat(3,i=>`<circle cx="${18+10*i}" cy="20" r="3" fill="white"/>`)}
  ${repeat(6,i=>`<path d="M18 ${52+i*16}h22" stroke="white" stroke-width="3"/>`)}
  <path d="M60 48h60" stroke="${ink}" stroke-width="7"/>
  ${repeat(3,i=>`<rect x="${60+i*48}" y="61" width="41" height="26" fill="#d9e3ff"/><rect x="${65+i*48}" y="70" width="19" height="9" fill="${ink}"/>`)}
  ${repeat(9,i=>`<path d="M${66+15*i} 195v-${[26,44,35,54,47,69,58,78,90][i]}" stroke="${i===8?red:ink}" stroke-width="10"/>`)}
  <path d="M60 158L91 132L110 138L143 110L158 118L192 93" fill="none" stroke="${red}" stroke-width="4"/>`,
  `<rect width="220" height="55" fill="${ink}"/>${repeat(7,i=>`<rect x="${12+i*29}" y="14" width="8" height="26" fill="white"/>`)}${repeat(25,i=>`<rect x="${12+i%5*40}" y="${65+Math.floor(i/5)*30}" width="35" height="25" fill="${i===12?red:i%3?ink:'#a6bbff'}"/>`)}`,
  `<g stroke="white" stroke-width="2.5" fill="${ink}"><path d="M25 84L64 40H156L195 84L110 186Z"/><path fill="none" d="M25 84H195M64 40L110 186L156 40M78 84L110 40L142 84"/></g>`,
  `<rect width="220" height="220" fill="${ink}"/>${repeat(9,i=>`<path d="M7 ${14+i*24}h12M201 ${14+i*24}h12" stroke="white" stroke-width="13"/>`)}<path d="M86 56L158 110L86 164Z" fill="white"/>`
];
let current=0;
function draw(n){
  current=(n+list.length)%list.length;
  const item=list[current];
  const link=byId('figureLink');
  link.href='#'+item.id;
  link.textContent='Fig. 0'+(current+1)+' / '+item.querySelector('strong').textContent+' ↗';
  byId('plate').innerHTML=`<svg viewBox="0 0 600 472" xmlns="http://www.w3.org/2000/svg">
  <path d="M19 25h12m-6-6v12M569 25h12m-6-6v12M19 447h12m-6-6v12M569 447h12m-6-6v12" stroke="#203774" stroke-width="1.8"/>
  <g stroke="#6381df" fill="none" stroke-dasharray="4 5">
  <path d="M102 80V378M498 80V378M300 15V460M32 172L524 445M568 172L76 445M32 295L524 22M568 295L76 22"/>
  </g>
  ${slab(198,ink,circuits)}
  ${slab(116,'#b1c6ff',table)}
  ${slab(34,current===2?ink:pale,windows[current])}
  <g stroke="#1539ba" stroke-width="1.7" fill="none"><path d="M380 82l46 -39h90M129 224L83 190H36M417 363l46 45h87"/></g>
  <g fill="${red}"><circle cx="380" cy="82" r="5"/><circle cx="129" cy="224" r="5"/><circle cx="417" cy="363" r="5"/></g>
  <g fill="#183291" font-family="monospace" font-weight="bold" font-size="14"><text x="433" y="36">INTERFACE</text><text x="36" y="183">LOGIC</text><text x="472" y="401">DATA</text></g></svg>`;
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
