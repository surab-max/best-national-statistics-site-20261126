// Tiny static server for app/ — node serve.ts [--port 8080]
import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(fileURLToPath(new URL('./app', import.meta.url)));
const args = process.argv.slice(2); const i = args.indexOf('--port');
const port = i === -1 ? 8080 : Number(args[i + 1]) || 8080;
const MIME = { '.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.ico':'image/x-icon' };
createServer((req,res)=>{
  const url=new URL(req.url??'/','http://localhost'); let p; try{p=decodeURIComponent(url.pathname)}catch{res.writeHead(400).end('bad');return}
  if(p.endsWith('/'))p+='index.html'; const file=resolve(join(root,normalize(p)));
  if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403).end('forbidden');return}
  try{const st=statSync(file); if(!st.isFile())throw 0; res.writeHead(200,{'content-type':MIME[extname(file).toLowerCase()]??'application/octet-stream','content-length':st.size,'cache-control':'no-store'}); createReadStream(file).pipe(res);}catch{res.writeHead(404).end('not found')}
}).listen(port,'127.0.0.1',()=>console.log(`app/ on http://localhost:${port}`));
