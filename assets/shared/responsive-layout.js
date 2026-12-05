// Inert templates keep other devices' images and mockups out of the live DOM.
(() => {
 const groups=new Map();
 document.querySelectorAll('template[data-responsive-layout]').forEach(template=>{
  const group=template.dataset.responsiveGroup;
  if(!groups.has(group))groups.set(group,{templates:new Map(),node:null,mode:null});
  groups.get(group).templates.set(template.dataset.responsiveLayout,template);
 });
 function mount(){
  const width=document.documentElement.clientWidth;
  document.documentElement.style.setProperty('--design-scale',width/1440);
  for(const [name,state]of groups){
   if(name==='study'){
    const style=document.documentElement.style;
    style.setProperty('--revised-scale',width/1440);
    style.setProperty('--mobile-study-scale',width/390);
   }
   const mode=width<=(name==='works'?600:700)?'mobile':width<=1100?'tablet':'desktop';
   if(state.mode===mode){
    if(name==='works')state.node.style.setProperty('--works-scale',width/({mobile:390,tablet:1024,desktop:1440}[mode]));
    continue;
   }
   const template=state.templates.get(mode),fragment=template.content.cloneNode(true);
   const node=fragment.firstElementChild;
   if(name==='works')node.style.setProperty('--works-scale',width/({mobile:390,tablet:1024,desktop:1440}[mode]));
   if(state.node)state.node.replaceWith(fragment);else template.before(fragment);
   state.node=node;state.mode=mode;
   document.dispatchEvent(new CustomEvent('portfolio:layout-ready',{detail:{group:name,mode}}));
  }
 }
 mount();window.addEventListener('resize',mount,{passive:true});
})();
