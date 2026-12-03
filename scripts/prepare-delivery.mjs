import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const root=process.cwd();
const manifestFile='assets/shared/optimized/manifest.json';
const images=fs.existsSync(manifestFile)?JSON.parse(fs.readFileSync(manifestFile,'utf8')):{};
const relative=(page,file)=>path.relative(path.dirname(page),file).replaceAll('\\','/');
export function prepareDelivery(html,page){
 let critical=false;
 html=html.replace(/<section\b[^>]*>|<\/section>|<img\b[^>]*>|<video\b[^>]*>|<source\b[^>]*>/g,tag=>{
  if(tag.startsWith('<section'))critical=/\bid="(?:home|hero|mobile-hero|tablet-hero)"/.test(tag);
  if(tag==='</section>')critical=false;
  tag=tag.replace(/\b(src|poster)="([^"]+)"/g,(_,attribute,src)=>{
   if(/^https?:|^data:/.test(src))return `${attribute}="${src}"`;
   const file=path.relative(root,path.resolve(path.dirname(page),src)).replaceAll('\\','/');
   return `${attribute}="${images[file]?relative(page,images[file].file):src}"`;
  });
  if(tag.startsWith('<img'))tag=tag.replace(/\s(?:loading|decoding|fetchpriority)="[^"]*"/g,'').replace(/\s*\/?>$/,` loading="${critical?'eager':'lazy'}" decoding="async">`);
  if(tag.startsWith('<video'))tag=tag.replace('preload="auto"','preload="none"');
  if(tag.startsWith('<source')&&tag.includes('video/'))tag=tag.replace(' src=',' data-src=');
  return tag;
 });
 // Figma layer labels are editing metadata, not visitor-facing content.
 const keepIds=new Set(['213:8659','376:13398','389:9666','398:15318','398:15321']);
 // Retain selectors used by source styles and behavior, including device overrides.
 function collectIds(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  const file=path.join(dir,entry.name);
  if(entry.isDirectory())collectIds(file);
  else if(/\.(css|js)$/.test(file))for(const match of fs.readFileSync(file,'utf8').matchAll(/data-node-id=["'](\d+:\d+)["']/g))keepIds.add(match[1]);
 }}
 for(const dir of ['sections','desktop','tablet','mobile','case-studies'])collectIds(dir);
 html=html.replace(/\sdata-name="[^"]*"/g,'').replace(/\sdata-node-id="([^"]*)"/g,(match,id)=>keepIds.has(id)?match:'');
 const css=[],seen=new Set();let first=true;
 html=html.replace(/<link\s+rel="stylesheet"\s+href="([^"]+)"\s*\/?>/g,(tag,href)=>{
  if(/^https?:/.test(href))return tag;
  const file=path.resolve(path.dirname(page),href);let text=fs.readFileSync(file,'utf8');
  text=text.replace(/@import\s+url\(['"]?([^)'"\s]+)['"]?\);?/g,(_,ref)=>fs.readFileSync(path.resolve(path.dirname(file),ref),'utf8'));
  if(!seen.has(text)){seen.add(text);css.push(text);}
  if(first){first=false;return '{{delivery-css}}';}return '';
 });
 css.push(fs.readFileSync('assets/shared/performance.css','utf8'));
 const bundle=css.join('\n').replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s+/g,' ').trim();
 const hash=crypto.createHash('sha256').update(bundle).digest('hex').slice(0,20);
 const filename='assets/shared/bundles/'+hash+'.css';fs.mkdirSync(path.dirname(filename),{recursive:true});fs.writeFileSync(filename,bundle);
 html=html.replace('{{delivery-css}}',`<link rel="stylesheet" href="${relative(page,filename)}">`);
 html=html.replace('</head>','<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin></head>');
 return html.replace(/\s+/g,' ').trim();
}

// Publish only resources referenced by the pages, not editing fragments or experiments.
export function copyDeliveryFiles(pages,output){
 const queue=[...pages,'assets/shared/lenis/LICENSE'],seen=new Set();
 while(queue.length){
  const file=queue.pop().replaceAll('\\','/');if(seen.has(file))continue;seen.add(file);
  const dest=path.join(output,file);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(file,dest);
  if(!/\.(html|css|js|mjs)$/.test(file))continue;
  const source=fs.readFileSync(file,'utf8');const refs=[];
  if(file.endsWith('.html'))for(const m of source.matchAll(/(?:src|href|poster|srcset)="([^"#]+)(?:#[^"]*)?"/g))refs.push(m[1]);
  for(const m of source.matchAll(/(?:\bfrom\s*|\bimport\s*)['"](\.[^'"]+)['"]|url\(['"]?(\.[^)'"\s]+)['"]?\)/g))refs.push(m[1]||m[2]);
  for(const ref of refs){if(/^(https?:|mailto:|data:|#)/.test(ref))continue;const absolute=path.resolve(path.dirname(file),ref);if(!absolute.startsWith(root+path.sep))throw Error('Resource outside site: '+ref);queue.push(path.relative(root,absolute));}
 }
 return seen.size;
}
