const toggle=document.querySelector('.hero-menu-toggle');
const nav=document.querySelector('#hero-navigation');
function closeMenu(){toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Open navigation');nav.classList.remove('is-open');}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('is-open',open);});
nav.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('click',e=>{if(!e.target.closest('.navigation'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){closeMenu();toggle.focus();}});
window.addEventListener('resize',closeMenu);

// Small accumulated movement avoids flickering during trackpad or touch scrolling.
const header=document.querySelector('.navigation');
let previousY=Math.max(0,window.scrollY),movement=0,scrollFrame=0;
function updateNavigation(){
 scrollFrame=0;
 const y=Math.max(0,window.scrollY),delta=y-previousY;
 previousY=y;
 if(y<=header.offsetHeight||toggle.getAttribute('aria-expanded')==='true'||header.contains(document.activeElement)){
  header.classList.remove('is-scroll-hidden');movement=0;return;
 }
 if(Math.sign(delta)!==Math.sign(movement))movement=0;
 movement+=delta;
 if(Math.abs(movement)>=8){header.classList.toggle('is-scroll-hidden',movement>0);movement=0;}
}
window.addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(updateNavigation);},{passive:true});
header.addEventListener('focusin',()=>header.classList.remove('is-scroll-hidden'));
