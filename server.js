// Servidor mínimo sin dependencias para publicar la web estática en Wanno.
const http=require('http'),fs=require('fs'),path=require('path');
const root=__dirname,port=process.env.PORT||8080;
const types={'.html':'text/html; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.ico':'image/x-icon'};
http.createServer((req,res)=>{
  let p=decodeURIComponent(req.url.split('?')[0]);
  if(p.endsWith('/'))p+='index.html';
  const f=path.normalize(path.join(root,p));
  if(!f.startsWith(root)){res.writeHead(403);return res.end();}
  fs.readFile(f,(e,d)=>{
    if(e){return fs.readFile(path.join(root,'index.html'),(e2,d2)=>{res.writeHead(e2?404:200,{'Content-Type':types['.html']});res.end(d2||'No encontrado');});}
    res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream','Cache-Control':'public, max-age=3600'});res.end(d);
  });
}).listen(port,'0.0.0.0',()=>console.log('Web lista en el puerto '+port));
