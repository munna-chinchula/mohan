import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {gzipSync} from 'node:zlib';

// Preview actual built HTML instead of a separate unoptimized renderer.
const root=process.cwd();
const types={'.html':'text/html','.css':'text/css','.js':'text/javascript','.mjs':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2','.mp4':'video/mp4','.webm':'video/webm','.json':'application/json'};
http.createServer((req,res)=>{
 let file=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403).end();return;}
 if(file===root||fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
 fs.readFile(file,(error,data)=>{
  if(error){res.writeHead(404).end('Not found');return;}
  const headers={'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache'};
  if((req.headers['accept-encoding']||'').includes('gzip')&&/\.(html|css|js|mjs|svg|json)$/.test(file)){
   data=gzipSync(data);headers['Content-Encoding']='gzip';headers.Vary='Accept-Encoding';
  }
  res.writeHead(200,headers);res.end(data);
 });
}).listen(Number(process.env.PORT)||5173,'127.0.0.1',()=>console.log('Portfolio preview: http://127.0.0.1:'+(process.env.PORT||5173)+' (run node build.mjs after edits)'));
