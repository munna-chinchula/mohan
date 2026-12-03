import fs from 'node:fs';
import {renderFooter} from '../../render-responsive.mjs';
const here=new URL('./',import.meta.url);
const read=p=>fs.readFileSync(new URL(p,here),'utf8');
export function renderStudy(){
 const styles=[];
 const layouts=['desktop','tablet','mobile'].map(mode=>{
  const base='../../'+mode+'/case-studies/manzilchaser/';
  const sections=JSON.parse(read(base+'sections.json'));
  styles.push('<link rel="stylesheet" href="'+base+'styles.css">');
  for(const section of sections)styles.push('<link rel="stylesheet" href="'+base+section.folder+'/styles.css">');
  const content=sections.filter(s=>s.kind!=='related-work').map(s=>read(base+s.folder+'/index.html')).join('\n');
  let layout=read(base+'layout.html').replace(mode==='mobile'?'{{mobile-chapters}}':'{{sections}}',content);
  if(mode==='mobile')layout=layout.replace('{{hero-laptop}}',read(base+'hero/laptop.html')).replace('{{hero-headline}}',read(base+'hero/headline.html'));
  return '<template data-responsive-group="study" data-responsive-layout="'+mode+'"><div class="case-layout case-layout-'+mode+'">'+layout+read(base+'next-works/index.html')+'</div></template>';
 }).join('\n');
 const footer=renderFooter('../../');
 return read('page.html').replace('{{navigation}}',read('navigation.html')).replace('{{section-styles}}',styles.join('\n')).replace('{{layouts}}',layouts).replace('{{footer}}',footer);
}
