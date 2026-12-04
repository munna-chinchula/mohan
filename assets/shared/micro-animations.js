// Image placeholders use the image's existing box, so loading never shifts content.
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const watched=new WeakSet();
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries)entry.target.classList.toggle('is-loading-visible',entry.isIntersecting);
},{rootMargin:'100px'});
function watchImages(){
 for(const img of document.querySelectorAll('img')){
  if(watched.has(img)||! /\.(webp|png|jpe?g)(?:\?|$)/i.test(img.getAttribute('src')||''))continue;
  watched.add(img);
  // Leave small icons and transparent vector artwork untouched.
  if(img.complete||img.loading==='eager'||parseFloat(getComputedStyle(img).width)<100)continue;
  img.classList.add('image-loading');observer.observe(img);
  const finish=()=>{
   observer.unobserve(img);
   const visible=img.classList.contains('is-loading-visible');
   img.classList.remove('image-loading','is-loading-visible');
   if(img.naturalWidth&&visible&&!reducedMotion.matches){
    img.classList.add('image-arrived');
    img.addEventListener('animationend',()=>img.classList.remove('image-arrived'),{once:true});
   }
  };
  img.addEventListener('load',finish,{once:true});
  img.addEventListener('error',finish,{once:true});
  if(img.complete)finish();
 }
}
watchImages();
document.addEventListener('portfolio:layout-ready',watchImages);
