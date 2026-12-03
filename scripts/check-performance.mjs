import fs from 'node:fs';
import path from 'node:path';
import {gzipSync} from 'node:zlib';
const pages=['index.html','case-studies/manzilchaser/index.html','case-studies/vasthra-shree/index.html'];
for(const page of pages){
 const html=fs.readFileSync(page,'utf8');
 const localStyles=[...html.matchAll(/<link rel="stylesheet" href="(?!https?:)([^"]+)"/g)];
 if(localStyles.length!==1)throw Error('Expected one local stylesheet bundle: '+page);
 if(!html.includes('responsive-layout.js')||(html.match(/data-responsive-layout=/g)||[]).length!==3)throw Error('Missing inert device layouts: '+page);
 if(gzipSync(html).length>110000)throw Error('Compressed HTML exceeded 110 KB budget: '+page);
 if(!html.includes('loading="lazy"'))throw Error('Missing deferred images: '+page);
 for(const marker of ['property="og:image"','name="twitter:card"','rel="icon"','rel="apple-touch-icon"']){
  if(!html.includes(marker))throw Error('Missing social preview or icon metadata: '+page);
 }
 if(!fs.readFileSync(path.join('dist',page),'utf8').includes('responsive-layout.js'))throw Error('Built page differs: '+page);
 console.log(page+': '+Buffer.byteLength(html)+' bytes HTML, '+gzipSync(html).length+' bytes gzip, one local CSS request');
}
const manifest=JSON.parse(fs.readFileSync('assets/shared/optimized/manifest.json','utf8'));
let original=0,optimized=0;const seen=new Set();
for(const [source,entry]of Object.entries(manifest)){
 if(!fs.existsSync(entry.file)||!fs.statSync(entry.file).size)throw Error('Missing optimized image: '+entry.file);
 if(seen.has(entry.file))continue;seen.add(entry.file);
 original+=fs.statSync(source).size;optimized+=fs.statSync(entry.file).size;
}
if(optimized>=original*.5)throw Error('Image delivery savings regressed');
console.log('Optimized image delivery: '+original+' -> '+optimized+' bytes ('+Math.round(100*(1-optimized/original))+'% smaller)');
const config=JSON.parse(fs.readFileSync('vercel.json','utf8'));
if(config.buildCommand!=='node build.mjs'||config.outputDirectory!=='dist')throw Error('Incorrect deployment settings');
function checkFiles(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
 const file=path.join(dir,entry.name);if(entry.isDirectory())checkFiles(file);
 else if(!fs.statSync(file).size)throw Error('Empty published file: '+file);
}}
checkFiles('dist');
for(const file of ['portfolio-preview-v2.png','portrait-icon-v2.png']){
 const asset='assets/shared/social/'+file;
 if(!fs.readFileSync(asset).equals(fs.readFileSync(path.join('dist',asset))))throw Error('Social asset not published: '+file);
}
console.log('Verified nonempty production files and Vercel build settings.');

