import fs from 'node:fs';
const here=new URL('./',import.meta.url);
const read=p=>fs.readFileSync(new URL(p,here),'utf8');
export function renderVasthraStudy(){
 const sections=JSON.parse(read('sections.json')),styles=[];
 const layouts=['desktop','tablet','mobile'].map(mode=>{
  styles.push('<link rel="stylesheet" href="'+mode+'/styles.css">');
  for(const s of sections)styles.push('<link rel="stylesheet" href="'+mode+'/'+s.folder+'/styles.css">');
  const content=sections.filter(s=>s.kind!=='related-work').map(s=>read(mode+'/'+s.folder+'/index.html')).join('\n');
  return '<div class="case-layout case-layout-'+mode+'">'+read(mode+'/layout.html').replace('{{sections}}',content)+read(mode+'/next-works/index.html')+'</div>';
 }).join('\n');
 const footer=read('../../sections/footer/index.html').replaceAll('src="sections/footer/','src="../../sections/footer/');
 return read('page.html').replace('{{navigation}}',read('navigation.html')).replace('{{section-styles}}',styles.join('\n')).replace('{{layouts}}',layouts).replace('{{footer}}',footer);
}
