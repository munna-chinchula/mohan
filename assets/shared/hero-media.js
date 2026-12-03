// Paint the lightweight poster first; fetch video only while it can be seen.
document.querySelectorAll('video.hero-art').forEach(video=>{
 let started=false;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 new IntersectionObserver(entries=>{
  if(!entries[0].isIntersecting){video.pause();return;}
  if(reduced.matches||navigator.connection?.saveData)return;
  if(!started){started=true;for(const source of video.querySelectorAll('source[data-src]'))source.src=source.dataset.src;video.load();}
  video.play().catch(()=>{});
 },{rootMargin:'0px'}).observe(video);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause();});
});
