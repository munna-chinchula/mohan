import Lenis from './lenis/lenis.js';

const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
let scroll;

function configureScroll(){
 scroll?.destroy();
 scroll=undefined;
 if(!motionPreference.matches){
  scroll=new Lenis({
   autoRaf:true,
   anchors:false,
   smoothWheel:true,
   // Let the horizontal galleries and dialogs handle their own input.
   prevent:node=>Boolean(node.closest?.('.experience-screens, .next-works-track, dialog')),
  });
 }
 window.portfolioScroll=scroll;
}

configureScroll();
motionPreference.addEventListener('change',configureScroll);

// Resolve anchors in the currently displayed screen-size section.
function visibleTarget(hash){
 const id=decodeURIComponent(hash.slice(1));
 return [...document.querySelectorAll('[id]')].find(element=>
  (element.id===id||element.dataset.anchor===id||['desktop-','tablet-','mobile-'].some(prefix=>element.id===prefix+id))&&element.getClientRects().length
 );
}
document.addEventListener('click',event=>{
 const link=event.target.closest('a[href]');
 if(!link||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||link.target==='_blank')return;
 const url=new URL(link.href,location.href);
 if(url.origin!==location.origin||url.pathname!==location.pathname||url.search!==location.search||!url.hash)return;
 const target=visibleTarget(url.hash);
 if(!target)return;
 event.preventDefault();
 if(scroll)scroll.scrollTo(target);else target.scrollIntoView({behavior:motionPreference.matches?'instant':'smooth'});
 if(location.hash!==url.hash)history.pushState(null,'',url.hash);
});
window.addEventListener('load',()=>{
 if(!location.hash)return;
 const target=visibleTarget(location.hash);
 if(target){if(scroll)scroll.scrollTo(target,{immediate:true});else target.scrollIntoView({behavior:'instant'});}
});
