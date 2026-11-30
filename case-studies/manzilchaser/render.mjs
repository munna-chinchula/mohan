import fs from 'node:fs';
const here=new URL('./',import.meta.url);
const read=p=>fs.readFileSync(new URL(p,here),'utf8');
export function renderStudy(){
 const sections=JSON.parse(read('sections.json'));
 const narrative=sections.filter(s=>s.kind!=='related-work');
 const styles=[];
 const layouts=['desktop','tablet','mobile'].map(mode=>{
  styles.push('<link rel="stylesheet" href="'+mode+'/styles.css">');
  for(const section of sections)styles.push('<link rel="stylesheet" href="'+mode+'/'+section.folder+'/styles.css">');
  const content=narrative.map(s=>read(mode+'/'+s.folder+'/index.html')).join('\n');
  let layout=read(mode+'/layout.html').replace(mode==='mobile'?'{{mobile-chapters}}':'{{sections}}',content);
  if(mode==='mobile')layout=layout.replace('{{hero-laptop}}',read('mobile/hero/laptop.html')).replace('{{hero-headline}}',read('mobile/hero/headline.html'));
  return '<div class="case-layout case-layout-'+mode+'">'+layout+read(mode+'/next-works/index.html')+'</div>';
 }).join('\n');
 const footer=read('../../sections/footer/index.html').replaceAll('src="sections/footer/','src="../../sections/footer/');
 return read('page.html').replace('{{navigation}}',read('navigation.html')).replace('{{section-styles}}',styles.join('\n')).replace('{{layouts}}',layouts).replace('{{footer}}',footer);
}
