import fs from 'node:fs';
import path from 'node:path';
const projects=['manzilchaser','vasthra-shree','academic-app','parkease'];
const pages=['index.html','sections/selected-works/manzilchaser/index.html'];
let count=0;
for(const file of pages){
 const html=fs.readFileSync(file,'utf8');
 if(/\{\{[^}]+\}\}/.test(html))throw Error('Unresolved template in '+file);
 for(const match of html.matchAll(/(?:src|href|srcset)="([^"#]+)"/g)){
  const ref=match[1];if(/^(https?:|mailto:)/.test(ref))continue;
  const target=path.resolve(path.dirname(file),ref.split('#')[0]);
  if(!fs.existsSync(target)||!fs.statSync(target).size)throw Error('Missing asset: '+target);
  count++;
 }
}
for(const mode of ['laptop','tablet','mobile'])for(const project of projects){
 const base=`sections/selected-works/${project}/${mode}`;
 const html=fs.readFileSync(base+'/card.html','utf8');
 if(!fs.statSync(base+'/card.css').size)throw Error('Missing card styles: '+base);
 if(project==='academic-app'&&!html.includes('>_ACADEMIC APP_</p>'))throw Error('Incorrect Academic App label: '+mode);
 if(!html.includes(project==='manzilchaser'?'href=':'data-missing='))throw Error('Missing card action: '+base);
 if(/style=\{\{/.test(html))throw Error('Unconverted style: '+base);
}
const studyBase='sections/selected-works/manzilchaser/';
const chapters=JSON.parse(fs.readFileSync(studyBase+'sections.json','utf8'));
const study=fs.readFileSync(studyBase+'index.html','utf8');
if(chapters.length!==17)throw Error('Expected all 17 revised case-study chapters');
for(const chapter of chapters){
 for(const file of ['index.html','styles.css','README.md'])if(!fs.existsSync(studyBase+'chapters/'+chapter.folder+'/'+file))throw Error('Missing editable chapter file: '+chapter.folder+'/'+file);
 if(!study.includes('data-figma-node="'+chapter.figmaNode+'"'))throw Error('Chapter absent from built study: '+chapter.title);
}
if((study.match(/<ol\b/g)||[]).length!==9)throw Error('Expected nine product decisions');
for(const copy of ['Only designer. I built it from zero.','No results yet. Here is what I would check next.','Will my child get the learning support they need?','id="contact"'])if(!study.includes(copy))throw Error('Missing revised content: '+copy);
console.log(`Verified ${count} local references, all 12 responsive cards, 17 case-study chapters, nine decisions and the shared footer.`);
