import fs from 'node:fs';

export const screenSizes=['desktop','tablet','mobile'];
const read=file=>fs.readFileSync(new URL(file,import.meta.url),'utf8');

// Keep identical content semantic and accessible, while allowing independent edits.
export function renderResponsiveSection(folder,transform=html=>html){
 const variants=screenSizes.map(mode=>({mode,html:transform(read(`home/${mode}/${folder}/index.html`))}));
 if(variants.every(item=>item.html.trim()===variants[0].html.trim()))return variants[0].html;
 return variants.map(({mode,html})=>{
  const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);
  for(const id of ids){
   const newId=mode==='desktop'?id:mode+'-'+id;
   html=html.replaceAll(`id="${id}"`,`id="${newId}" data-anchor="${id}"`)
    .replaceAll(`aria-labelledby="${id}"`,`aria-labelledby="${newId}"`)
    .replaceAll(`aria-controls="${id}"`,`aria-controls="${newId}"`);
  }
  return `<div class="screen-variant screen-variant-${mode}">${html}</div>`;
 }).join('\n');
}

export function renderFooter(prefix=''){
 return renderResponsiveSection('footer',html=>html.replaceAll('src="home/shared/footer/','src="'+prefix+'home/shared/footer/'));
}
