import fs from 'node:fs';
import {renderFooter} from '../../render-responsive.mjs';
const here=new URL('./',import.meta.url);
const read=p=>fs.readFileSync(new URL(p,here),'utf8');
export function renderVasthraStudy(){
 const styles=[];
 const layouts=['desktop','tablet','mobile'].map(mode=>{
  const base='../../'+mode+'/case-studies/vasthra-shree/';
  const sections=JSON.parse(read(base+'sections.json'));
  styles.push('<link rel="stylesheet" href="'+base+'styles.css">');
  for(const s of sections)styles.push('<link rel="stylesheet" href="'+base+s.folder+'/styles.css">');
  const content=sections.filter(s=>s.kind!=='related-work').map(s=>read(base+s.folder+'/index.html')).join('\n');
  return '<template data-responsive-group="study" data-responsive-layout="'+mode+'"><div class="case-layout case-layout-'+mode+'">'+read(base+'layout.html').replace('{{sections}}',content)+read(base+'next-works/index.html')+'</div></template>';
 }).join('\n');
 const footer=renderFooter('../../');
 return read('page.html').replace('{{navigation}}',read('navigation.html')).replace('{{section-styles}}',styles.join('\n')).replace('{{layouts}}',layouts).replace('{{footer}}',footer);
}
