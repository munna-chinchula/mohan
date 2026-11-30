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
if(chapters.length!==16)throw Error('Expected all 16 named case-study sections');
for(const chapter of chapters){
 for(const file of ['index.html','styles.css','README.md'])if(!fs.existsSync(studyBase+'sections/'+chapter.folder+'/'+file))throw Error('Missing editable section file: '+chapter.folder+'/'+file);
 if(!study.includes((chapter.kind==='related-work'?'data-node-id':'data-figma-node')+'="'+chapter.figmaNode+'"'))throw Error('Section absent from built study: '+chapter.title);
}
if(study.includes('id="discovery"')||study.includes('id="the-parents-perspective"'))throw Error('Removed research chapters remain in the assembled page');
const desktopStudy=study.match(/<main class="revised-study">([\s\S]*?)<\/main>/)?.[1]||'';
const mobileStudy=study.match(/<main class="mobile-study"[^>]*>([\s\S]*?)<\/main>/)?.[1]||'';
for(const [mode,content] of Object.entries({desktop:desktopStudy,mobile:mobileStudy}))if((content.match(/<ol\b/g)||[]).length!==9)throw Error('Expected nine '+mode+' product decisions');
for(const chapter of chapters.filter(c=>c.kind!=='related-work'))if(!fs.existsSync(studyBase+'sections/'+chapter.folder+'/mobile.html'))throw Error('Missing mobile chapter: '+chapter.title);
if(!mobileStudy.includes('data-node-id="376:13398"'))throw Error('Missing Figma mobile layout');
if((study.match(/class="next-work-card /g)||[]).length!==4)throw Error('Expected four next-work cards');
if(study.indexOf('id="next-works"')>study.indexOf('id="contact"'))throw Error('Next works must precede the footer');
for(const copy of ['Only designer. I built it from zero.','No results yet. Here is what I would check next.','id="contact"'])if(!study.includes(copy))throw Error('Missing revised content: '+copy);
console.log(`Verified ${count} local references, all 12 responsive cards, 16 named case-study sections, nine decisions and the shared footer.`);
