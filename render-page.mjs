import fs from 'node:fs';
import {renderResponsiveSection,screenSizes} from './render-responsive.mjs';
export function renderPage(){
 const names=['hero','selected-works','journey','life-beyond-screen','footer'];
 let html=fs.readFileSync(new URL('./page.html',import.meta.url),'utf8');
 html=html.replace('{{navigation}}',fs.readFileSync(new URL('./home/shared/hero/navigation.html',import.meta.url),'utf8'));
 for(const name of names){
  let section;
  if(name==='selected-works'){
   section=fs.readFileSync(new URL('./home/shared/selected-works/shell.html',import.meta.url),'utf8');
   for(const mode of screenSizes){
    const oldMode=mode==='desktop'?'laptop':mode;
    let layout=fs.readFileSync(new URL(`./home/${mode}/projects/index.html`,import.meta.url),'utf8');
    const projects=JSON.parse(fs.readFileSync(new URL(`./home/${mode}/projects/projects.json`,import.meta.url),'utf8'));
    for(const {folder}of projects)layout=layout.replace(`{{card-${oldMode}:${folder}}}`,fs.readFileSync(new URL(`./projects/${folder}/card/${mode}/card.html`,import.meta.url),'utf8'));
    section=section.replace('{{layout:'+oldMode+'}}','<template data-responsive-group="works" data-responsive-layout="'+mode+'">'+layout+'</template>');
   }
  }else section=renderResponsiveSection({'journey':'journey-so-far','life-beyond-screen':'life-beyond-the-screen'}[name]||name);
  html=html.replace('{{'+name+'}}',section);
 }
 return html;
}
