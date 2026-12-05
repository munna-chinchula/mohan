// Paint the lightweight poster first; fetch video only while it can be seen.
document.querySelectorAll('video.hero-art').forEach(video=>{
 let started=false;
 let visible=false;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 function updatePlayback(){
  if(!visible||document.hidden||reduced.matches||navigator.connection?.saveData){video.pause();return;}
  if(document.readyState!=='complete')return;
  if(!started){started=true;for(const source of video.querySelectorAll('source[data-src]'))source.src=source.dataset.src;video.load();}
  video.play().catch(()=>{});
 }
 new IntersectionObserver(entries=>{
  visible=entries[0].isIntersecting;
  updatePlayback();
 },{rootMargin:'0px'}).observe(video);
 window.addEventListener('load',updatePlayback,{once:true});
 document.addEventListener('visibilitychange',updatePlayback);
 reduced.addEventListener('change',updatePlayback);
});
