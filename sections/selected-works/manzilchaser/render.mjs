import fs from 'node:fs';
const here=new URL('./',import.meta.url);
const read=p=>fs.readFileSync(new URL(p,here),'utf8');
export function renderStudy(){
 const chapters=JSON.parse(read('sections.json'));
 const footer=read('../../footer/index.html').replaceAll('src="sections/footer/','src="../../../sections/footer/');
 return read('page.html').replace('{{navigation}}',read('navigation.html')).replace('{{chapter-styles}}',chapters.map(c=>'<link rel="stylesheet" href="chapters/'+c.folder+'/styles.css">').join('\n')).replace('{{chapters}}',chapters.map(c=>read('chapters/'+c.folder+'/index.html')).join('\n')).replace('{{footer}}',footer);
}
