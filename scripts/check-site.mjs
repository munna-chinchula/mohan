import fs from 'node:fs';
import path from 'node:path';
const projects=['manzilchaser','vasthra-shree','academic-app','parkease'];
const pages=['index.html','case-studies/manzilchaser/index.html','case-studies/vasthra-shree/index.html','sections/selected-works/manzilchaser/index.html'];
let count=0;
for(const file of pages){
 const html=fs.readFileSync(file,'utf8');
 if(/\{\{[^}]+\}\}/.test(html))throw Error('Unresolved template in '+file);
 for(const match of html.matchAll(/(?:src|href|srcset)="([^"]+)"/g)){
  const ref=match[1];if(/^(https?:|mailto:|#)/.test(ref))continue;
  const target=path.resolve(path.dirname(file),ref.split('#')[0]);
  if(!fs.existsSync(target)||!fs.statSync(target).size)throw Error('Missing asset: '+target);
  count++;
 }
}
for(const mode of ['desktop','tablet','mobile'])for(const project of projects){
 const base=`projects/${project}/card/${mode}`;
 const html=fs.readFileSync(base+'/card.html','utf8');
 if(!fs.statSync(base+'/card.css').size)throw Error('Missing card styles: '+base);
 if(project==='academic-app'&&!html.includes('>_ACADEMIC APP_</p>'))throw Error('Incorrect Academic App label: '+mode);
 if(!html.includes('href='))throw Error('Missing card action: '+base);
 if(/style=\{\{/.test(html))throw Error('Unconverted style: '+base);
}
const studyBase='projects/manzilchaser/shared/';
const studyPage='case-studies/manzilchaser/index.html';
const sections=JSON.parse(fs.readFileSync(studyBase+'sections.json','utf8'));
const expected=['hero','the-problem','what-i-found','how-i-decided','the-nine-decisions','part-1','part-2','part-3','part-4','results','next-works'];
if(JSON.stringify(sections.map(s=>s.folder))!==JSON.stringify(expected))throw Error('Incorrect named section order');
const study=fs.readFileSync(studyPage,'utf8');
for(const mode of ['desktop','tablet','mobile']){
 const source='projects/manzilchaser/'+mode+'/';
 for(const section of sections)for(const file of ['index.html','styles.css','README.md'])if(!fs.existsSync(source+section.folder+'/'+file))throw Error('Missing '+mode+' section file: '+section.folder+'/'+file);
 const narrative=sections.filter(s=>s.kind!=='related-work').map(s=>fs.readFileSync(source+s.folder+'/index.html','utf8')).join('');
 if((narrative.match(/<ol\b/g)||[]).length!==9)throw Error('Expected nine decisions in '+mode);
 const next=fs.readFileSync(source+'next-works/index.html','utf8');
 if((next.match(/class="next-work-card /g)||[]).length!==3)throw Error('Expected three next-work cards in '+mode);
 const actual=[...next.matchAll(/aria-label="([^"\n]+), (?:E-commerce|Education App|Parking App|Education Platform)"/g)].map(m=>m[1]);
 if(actual.join(',')!=='Vasthra Shree,Academic App,ParkEase App')throw Error('Wrong project order in '+mode);
}
if(study.includes('id="discovery"')||study.includes('id="the-parents-perspective"'))throw Error('Removed chapters remain');
if(!study.includes('data-node-id="376:13398"'))throw Error('Missing approved mobile layout');
for(const copy of ['Only designer. I built it from zero.','No results yet. Here is what I would check next.','id="contact"'])if(!study.includes(copy))throw Error('Missing revised content: '+copy);
const home=fs.readFileSync('index.html','utf8');
if(/co[ -]?founder/i.test(home))throw Error('Outdated founder title on homepage');
if(!home.includes('<span>Product Designer</span> @MANZILCHASER'))throw Error('Missing corrected Product Designer role');
if(!home.includes('href="case-studies/manzilchaser/index.html"'))throw Error('Landing page does not link to the case study');
for(const mode of ['desktop','tablet','mobile'])for(const section of ['hero','projects','journey-so-far','life-beyond-the-screen','footer'])for(const file of ['index.html','styles.css','README.md'])if(!fs.existsSync('home/'+mode+'/'+section+'/'+file))throw Error('Missing '+mode+' homepage section: '+section+'/'+file);
const vasthraBase='projects/vasthra-shree/shared/';
const vasthraPage='case-studies/vasthra-shree/index.html';
const vasthraSections=JSON.parse(fs.readFileSync(vasthraBase+'sections.json','utf8'));
const vasthra=fs.readFileSync(vasthraPage,'utf8');
for(const copy of ['Ethnic wear,','The Opportunity','Research &amp; Insights','Design Exploration','Location-first home','Store-focused shopping','Short checkout','The Shift','Reflection','Thank you','id="contact"'])if(!vasthra.includes(copy))throw Error('Missing Vasthra content: '+copy);
for(const mode of ['desktop','tablet','mobile']){
 const source='projects/vasthra-shree/'+mode+'/';
 for(const section of vasthraSections)for(const file of ['index.html','styles.css','README.md'])if(!fs.existsSync(source+section.folder+'/'+file))throw Error('Missing Vasthra section: '+mode+'/'+section.folder+'/'+file);
 const next=fs.readFileSync(source+'next-works/index.html','utf8');
 const order=[...next.matchAll(/aria-label="([^"\n]+), (?:E-commerce|Education App|Parking App|Education Platform)"/g)].map(m=>m[1]);
 if(order.join(',')!=='Academic App,ParkEase App,ManzilChaser')throw Error('Wrong Vasthra next-work order: '+mode);
 if(!next.includes('../manzilchaser/index.html'))throw Error('Missing return link to ManzilChaser');
 const gallery=fs.readFileSync(source+'the-final-experience/index.html','utf8');
 if((gallery.match(/class="experience-phone"/g)||[]).length!==7)throw Error('Expected seven app screens: '+mode);
 if(!gallery.includes('tabindex="0"')||!gallery.includes('experience-motion-toggle'))throw Error('Missing manual gallery controls: '+mode);
}
const externalStudies=['https://medium.com/@mohanrao.chinchula/designing-a-college-fee-management-app-that-evolved-into-a-unified-academic-platform-fa470c20b390','https://medium.com/@mohanrao.chinchula/finding-parking-shouldnt-feel-like-a-treasure-hunt-a240b3e41cc2'];
for(const file of ['index.html',studyPage,vasthraPage]){
 const html=fs.readFileSync(file,'utf8');
 for(const url of externalStudies)if(html.split('href="'+url+'"').length-1!==3)throw Error('Missing responsive Medium links: '+file);
 for(const match of html.matchAll(/<a\b[^>]*href="https:\/\/medium\.com\/[^>]*>/g))if(!match[0].includes('target="_blank"')||!match[0].includes('rel="noopener noreferrer"'))throw Error('Medium case study must open in a new tab: '+file);
 if(!html.includes('assets/shared/bundles/'))throw Error('Missing bundled styles: '+file);
 for(const url of ['https://www.linkedin.com/in/chinchula-mohan-rao-4a4baa259/','https://medium.com/@mohanrao.chinchula'])if(!html.includes('href="'+url+'"'))throw Error('Missing contact profile: '+file);
 const emails=[...html.matchAll(/href="(https:\/\/mail\.google\.com\/mail\/\?[^"]+)"/g)];
 if(emails.length!==(file==='index.html'?2:1))throw Error('Missing email compose action: '+file);
 for(const [,href]of emails){const mail=new URL(href.replaceAll('&amp;','&'));if(mail.searchParams.get('view')!=='cm'||mail.searchParams.get('to')!=='mohanrao.chinchula@gmail.com'||!mail.searchParams.get('su')||!mail.searchParams.get('body')?.startsWith('Hi Mohan,'))throw Error('Incomplete Gmail draft: '+file);}
}
for(const file of ['assets/shared/smooth-scroll.js','assets/shared/lenis/lenis.js','assets/shared/lenis/lenis.css','assets/shared/lenis/LICENSE'])if(!fs.existsSync(file)||!fs.statSync(file).size)throw Error('Missing local Lenis dependency: '+file);
for(const mode of ['desktop','tablet','mobile']){
 for(const project of ['manzilchaser','vasthra-shree']){
  const source='projects/'+project+'/'+mode+'/';
  const manifest=JSON.parse(fs.readFileSync(source+'sections.json','utf8'));
  const shared=JSON.parse(fs.readFileSync('projects/'+project+'/shared/sections.json','utf8'));
  if(manifest.map(s=>s.folder).join(',')!==shared.map(s=>s.folder).join(','))throw Error('Inconsistent section order: '+source);
 }
 for(const project of ['academic-app','parkease']){
  const source='projects/'+project+'/'+mode+'/';
  const destination=JSON.parse(fs.readFileSync(source+'case-study.json','utf8'));
  if(destination.hosting!=='Medium'||destination.target!=='_blank'||!fs.readFileSync('projects/'+project+'/card/'+mode+'/card.html','utf8').includes(destination.url))throw Error('Incorrect external case-study destination: '+source);
 }
}
// Follow production styles and scripts to catch broken imports after moving folders.
const queue=[];
for(const file of pages){const html=fs.readFileSync(file,'utf8');for(const m of html.matchAll(/(?:src|href)="([^"]+\.(?:css|js))"/g))if(!/^https?:/.test(m[1]))queue.push(path.resolve(path.dirname(file),m[1]));}
const checked=new Set();
while(queue.length){
 const file=queue.pop();if(checked.has(file))continue;checked.add(file);
 if(!fs.existsSync(file)||!fs.statSync(file).size)throw Error('Missing imported dependency: '+file);
 const source=fs.readFileSync(file,'utf8');
 for(const m of source.matchAll(/(?:\bfrom\s*|\bimport\s*)['"](\.[^'"]+)['"]|url\(['"]?(\.[^)'"\s]+)['"]?\)/g))queue.push(path.resolve(path.dirname(file),m[1]||m[2]));
 const built=path.join('dist',path.relative(process.cwd(),file));
 if(!fs.existsSync(built)||fs.statSync(built).size!==fs.statSync(file).size)throw Error('Dependency missing from build: '+built);
}
if(!home.includes('href="case-studies/vasthra-shree/index.html"'))throw Error('Missing Vasthra homepage link');
if(/className=|src=\{|style=\{\{|figma.com\/api\/mcp\/asset/.test(vasthra))throw Error('Unconverted Vasthra source');
console.log('Verified '+count+' local references, the complete landing page, all 12 homepage cards, both case studies, and named desktop, tablet and mobile section folders.');
