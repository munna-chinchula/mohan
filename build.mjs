import fs from 'node:fs';
import path from 'node:path';
import {renderPage} from './render-page.mjs';
import {prepareDelivery,copyDeliveryFiles} from './scripts/prepare-delivery.mjs';
// Every folder in projects/ that has shared/render.mjs gets a full case-study page.
const studyPages=[];
for(const name of fs.readdirSync('projects').sort()){
 const renderer='./projects/'+name+'/shared/render.mjs';
 if(!fs.existsSync(renderer))continue;
 const {render,page}=await import(renderer);
 fs.mkdirSync(path.dirname(page),{recursive:true});
 fs.writeFileSync(page,prepareDelivery(render(),page));
 studyPages.push(page);
}
fs.writeFileSync('index.html',prepareDelivery(renderPage(),'index.html'));
const buildOutput=path.resolve('dist');
if(path.dirname(buildOutput)!==process.cwd()||path.basename(buildOutput)!=='dist')throw Error('Unexpected build output directory');
if(fs.existsSync(buildOutput))fs.rmSync(buildOutput,{recursive:true,force:true});
fs.mkdirSync(buildOutput,{recursive:true});
const files=copyDeliveryFiles(['index.html',...studyPages,'sections/selected-works/manzilchaser/index.html'],'dist');
console.log('Built optimized portfolio: '+files+' referenced production files in dist/');
