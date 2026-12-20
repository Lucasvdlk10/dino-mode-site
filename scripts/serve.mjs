import {createServer} from 'node:http';
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const port=Number(process.env.PORT || 4173);
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.apk':'application/vnd.android.package-archive','.txt':'text/plain; charset=utf-8'};
createServer(async(req,res)=>{try{if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,{Allow:'GET, HEAD'});res.end();return;}const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);const relative=pathname==='/'?'index.html':pathname.replace(/^\/+/, '');for(const dir of ['preview','public']){const base=resolve(root,dir);const file=resolve(base,relative);if(!file.startsWith(base+sep))continue;const info=await stat(file).catch(()=>null);if(!info?.isFile())continue;res.writeHead(200,{'Content-Type':mime[extname(file)]||'application/octet-stream','Content-Length':info.size,'X-Content-Type-Options':'nosniff'});if(req.method==='HEAD'){res.end();return;}createReadStream(file).on('error',()=>res.destroy()).pipe(res);return;}res.writeHead(404);res.end('Arquivo não encontrado');}catch{res.writeHead(400);res.end('Solicitação inválida');}}).listen(port,'127.0.0.1',()=>console.log(`DINO MODE: http://localhost:${port}`));
