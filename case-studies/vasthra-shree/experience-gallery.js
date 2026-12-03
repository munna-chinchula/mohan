// Keep the original seven screens between two identical, non-interactive copies.
// Recentering by one complete sequence makes either scroll direction continuous.
function initializeGallery(track){
 const group=track.querySelector('.experience-group');
 const before=group.cloneNode(true),after=group.cloneNode(true);
 for(const copy of [before,after]){copy.setAttribute('aria-hidden','true');copy.inert=true;}
 track.prepend(before);track.append(after);
 const toggle=track.closest('section').querySelector('.experience-motion-toggle');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
 let period=0,visible=false,hovered=false,focused=false,drag=null,paused=reduced.matches;
 let previous=0,fraction=0,frame=0,manualUntil=0;
 const canMove=()=>period&&visible&&!document.hidden&&!paused&&!hovered&&!focused&&!drag;
 function normalize(){
  if(!period)return;
  if(track.scrollLeft<period/2)track.scrollLeft+=period;
  else if(track.scrollLeft>period*2.5)track.scrollLeft-=period;
 }
 function measure(){
  const next=group.offsetWidth+parseFloat(getComputedStyle(track).columnGap);
  if(!track.clientWidth||!group.offsetWidth)return;
  const progress=period?((track.scrollLeft-period)%period+period)%period:0;
  if(next!==period){period=next;track.scrollLeft=period+progress;}
 }
 function animate(now){
  frame=0;
  if(!canMove()){previous=0;return;}
  if(previous&&now> manualUntil){
   const amount=Math.min(now-previous,50)*0.025+fraction;
   const pixels=Math.floor(amount);fraction=amount-pixels;
   track.scrollLeft+=pixels;normalize();
  }
  previous=now;frame=requestAnimationFrame(animate);
 }
 function resume(){if(!frame&&canMove())frame=requestAnimationFrame(animate);}
 function syncToggle(){toggle.textContent=paused?'Play motion':'Pause motion';toggle.setAttribute('aria-pressed',String(paused));}
 toggle.addEventListener('click',()=>{paused=!paused;syncToggle();resume();});
 reduced.addEventListener('change',()=>{paused=reduced.matches;syncToggle();resume();});
 track.addEventListener('scroll',()=>{normalize();},{passive:true});
 track.addEventListener('wheel',()=>{manualUntil=performance.now()+1800;},{passive:true});
 track.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')hovered=true;});
 track.addEventListener('pointerleave',()=>{hovered=false;resume();});
 track.addEventListener('focusin',()=>{focused=true;});
 track.addEventListener('focusout',()=>{focused=false;resume();});
 track.addEventListener('pointerdown',event=>{
  manualUntil=performance.now()+1800;
  if(event.pointerType!=='mouse'||event.button!==0)return;
  event.preventDefault();track.focus({preventScroll:true});
  drag={x:event.clientX,left:track.scrollLeft,scale:track.getBoundingClientRect().width/track.clientWidth};
  track.setPointerCapture(event.pointerId);track.classList.add('is-dragging');
 });
 track.addEventListener('pointermove',event=>{
  if(!drag)return;
  const delta=(event.clientX-drag.x)/drag.scale;
  track.scrollLeft=drag.left-delta;
  const old=track.scrollLeft;normalize();drag.left+=track.scrollLeft-old;
 });
 function endDrag(){drag=null;track.classList.remove('is-dragging');resume();}
 track.addEventListener('pointerup',endDrag);track.addEventListener('pointercancel',endDrag);
 track.addEventListener('lostpointercapture',endDrag);
 track.addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
  event.preventDefault();manualUntil=performance.now()+1800;
  const step=group.firstElementChild.offsetWidth+40;
  track.scrollLeft=event.key==='Home'?period:event.key==='End'?period+period-step:track.scrollLeft+(event.key==='ArrowRight'?step:-step);
  normalize();
 });
 new ResizeObserver(()=>{measure();resume();}).observe(track);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;measure();resume();}).observe(track);
 document.addEventListener('visibilitychange',resume);
 syncToggle();measure();
}
function observeGalleries(){
 document.querySelectorAll('.experience-screens:not([data-gallery-observed])').forEach(track=>{
  track.dataset.galleryObserved='true';
  const observer=new IntersectionObserver(entries=>{
   if(!entries[0].isIntersecting)return;
   observer.disconnect();initializeGallery(track);
  },{rootMargin:'600px'});
  observer.observe(track);
 });
}
observeGalleries();document.addEventListener('portfolio:layout-ready',observeGalleries);
