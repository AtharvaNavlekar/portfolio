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

const list=Array.from(document.querySelectorAll('details'));
function reveal(){
  const item=list.find(d=>'#'+d.id===location.hash);
  if(item){item.open=true; item.scrollIntoView(); item.querySelector('summary').focus({preventScroll:true})}
}
window.addEventListener('hashchange',reveal);

reveal();
const stages=[
 [byId('stage').textContent,byId('note').textContent],
 ['Assign a caller','Rohan is assigned to the enquiry. Everyone on the team can see that he will make the first call.'],
 ['Schedule the next call','The customer asks for a call on Thursday at 4 pm. Rohan saves the time with the enquiry.']
];
const steps=document.querySelectorAll('#dialpulse .steps button');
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

const attendance = document.querySelectorAll('#attendance button');
attendance.forEach((button,index)=>button.onclick=()=>{
  const reset=index===2;
  const attended=index===0 ? 9 : 8;
  const total=reset ? 10 : 11;
  for(const choice of [attendance[0],attendance[1]]) choice.setAttribute('aria-pressed',String(choice===button));
  byId('rate').textContent=Math.round(attended*100/total)+'% attendance';
  byId('count').textContent=attended+' of '+total+' classes attended. '+(reset?'Today is unmarked.':'Today: '+button.textContent+'.');
});
