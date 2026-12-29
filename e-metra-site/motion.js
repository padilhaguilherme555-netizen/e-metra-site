(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>Array.from(document.querySelectorAll(s));
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobile=window.matchMedia('(max-width: 680px)');
const brand=$('#heroEm'),hero=$('#inicio'),header=$('#header');
let raf=0;
function updateScroll(){
 raf=0;
 const y=window.scrollY||0;
 if(header)header.classList.toggle('scrolled',y>28);
 if(brand&&hero&&!reduced){
  const p=Math.min(1,Math.max(0,y/Math.max(250,hero.offsetHeight*.8)));
  const m=mobile.matches;
  brand.style.setProperty('--em-shift',(-p*(m?13:25)).toFixed(1)+'px');
  brand.style.setProperty('--em-angle',(p*(m?-1.2:2.6)).toFixed(2)+'deg');
  brand.style.setProperty('--em-scale',(1-p*(m?.045:.075)).toFixed(3));
 }
}
window.addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(updateScroll)},{passive:true});
window.addEventListener('resize',()=>{if(!raf)raf=requestAnimationFrame(updateScroll)},{passive:true});
updateScroll();
if(!reduced&&'IntersectionObserver' in window){
 const targets=$$('.reveal');
 const io=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
  if(!isIntersecting)return;
  target.classList.add('in-view');io.unobserve(target);
 }),{rootMargin:'0px 0px -35px 0px',threshold:.025});
 targets.forEach(el=>io.observe(el));
 document.body.classList.add('scroll-enhanced');
}else{$$('.reveal').forEach(el=>el.classList.add('in-view'))}
const disclosures=$$('.project-disclosure');
disclosures.forEach(el=>el.addEventListener('toggle',()=>{
 if(!el.open)return;
 for(const other of disclosures){if(other!==el&&other.open)other.open=false;}
}));
const bar=$('.mobile-lead-cta'),contact=$('#contato'),footer=$('footer');
if(bar&&contact&&'IntersectionObserver' in window){
 const obs=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.target===contact)bar.classList.toggle('is-hidden',entry.isIntersecting)});
 },{threshold:.03});
 obs.observe(contact);
 if(footer)obs.observe(footer);
}
})();