const studyHeader=document.querySelector('.study-nav');
function resizeStudy(){const w=document.documentElement.clientWidth;document.documentElement.style.setProperty('--revised-scale',w/1440);document.documentElement.style.setProperty('--mobile-study-scale',w/390);document.documentElement.style.setProperty('--design-scale',w/1440);}
resizeStudy();window.addEventListener('resize',resizeStudy);
const toggle=document.querySelector('.study-menu-toggle'),navigation=document.querySelector('#study-navigation');
function closeNavigation(){toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');navigation.classList.remove('is-open');}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');navigation.classList.toggle('is-open',open);});
navigation.addEventListener('click',event=>{if(event.target.closest('a'))closeNavigation();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){closeNavigation();toggle.focus();}});
document.addEventListener('click',event=>{if(!event.target.closest('.study-nav'))closeNavigation();});
window.addEventListener('resize',closeNavigation);

let navPreviousY=Math.max(0,window.scrollY),navMovement=0,navFrame=0;
function updateStudyNavigation(){
 navFrame=0;
 const y=Math.max(0,window.scrollY),delta=y-navPreviousY;
 navPreviousY=y;
 if(y<=studyHeader.offsetHeight||toggle.getAttribute('aria-expanded')==='true'||studyHeader.contains(document.activeElement)){
  studyHeader.classList.remove('is-scroll-hidden');navMovement=0;return;
 }
 if(Math.sign(delta)!==Math.sign(navMovement))navMovement=0;
 navMovement+=delta;
 if(Math.abs(navMovement)>=8){studyHeader.classList.toggle('is-scroll-hidden',navMovement>0);navMovement=0;}
}
window.addEventListener('scroll',()=>{if(!navFrame)navFrame=requestAnimationFrame(updateStudyNavigation);},{passive:true});
studyHeader.addEventListener('focusin',()=>studyHeader.classList.remove('is-scroll-hidden'));

const notice=document.querySelector('#study-notice');document.addEventListener('click',event=>{const button=event.target.closest('[data-missing]');if(button){notice.querySelector('p').textContent=button.dataset.missing+' has not been added yet.';notice.showModal();}});notice.querySelector('button').addEventListener('click',()=>notice.close());

document.addEventListener('keydown',event=>{
 const nextWorksTrack=event.target.closest('.next-works-track');
 if(!nextWorksTrack)return;
 if(event.target!==nextWorksTrack||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
 event.preventDefault();
 const step=nextWorksTrack.querySelector('.next-work-card').offsetWidth+20;
 const left=event.key==='Home'?0:event.key==='End'?nextWorksTrack.scrollWidth:nextWorksTrack.scrollLeft+(event.key==='ArrowRight'?step:-step);
 nextWorksTrack.scrollTo({left,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
});
