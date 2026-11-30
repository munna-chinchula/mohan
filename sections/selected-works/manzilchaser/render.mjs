import fs from 'node:fs';
const here=new URL('./',import.meta.url);
const read=p=>fs.readFileSync(new URL(p,here),'utf8');
export function renderStudy(){
 const sections=JSON.parse(read('sections.json'));
 const chapters=sections.filter(section=>section.kind!=='related-work');
 const nextWorks=sections.find(section=>section.kind==='related-work');
 const footer=read('../../footer/index.html').replaceAll('src="sections/footer/','src="../../../sections/footer/');
 const mobile=read('layouts/mobile/case-study.html').replace('{{mobile-chapters}}',chapters.map(c=>read('sections/'+c.folder+'/mobile.html')).join('\n'));
 return read('page.html').replace('{{navigation}}',read('navigation.html')).replace('{{chapter-styles}}',sections.map(c=>'<link rel="stylesheet" href="sections/'+c.folder+'/styles.css">').join('\n')).replace('{{chapters}}',chapters.map(c=>read('sections/'+c.folder+'/index.html')).join('\n')).replace('{{mobile-study}}',mobile).replace('{{next-works}}',read('sections/'+nextWorks.folder+'/index.html')).replace('{{footer}}',footer);
}
