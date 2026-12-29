import http from 'node:http';
import {readFile} from 'node:fs/promises';
const assets={'/':'index.html','/index.html':'index.html','/styles.css':'styles.css','/app.js':'app.js','/catalog.js':'catalog.js','/movies.js':'movies.js','/movies-manual.json':'movies-manual.json','/movies-feed.json':'movies-feed.json','/theatres.js':'theatres.js','/theatres-seed.js':'theatres-seed.js','/theatres-osm.json':'theatres-osm.json'};
const mime={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',json:'application/json; charset=utf-8'};
const port=Number(process.env.PORT||3000);
http.createServer(async(req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname;
  if(req.method!=='GET'){res.writeHead(405);return res.end('Method not allowed')}
  if(path==='/health'){res.writeHead(200,{'Content-Type':'application/json'});return res.end(JSON.stringify({status:'ok',mode:'test',liveBookings:false}))}
  const file=assets[path];if(!file){res.writeHead(404);return res.end('Not found')}
  try{const data=await readFile(new URL('./public/'+file,import.meta.url));res.writeHead(200,{'Content-Type':mime[file.split('.').pop()],'X-Content-Type-Options':'nosniff'});res.end(data)}catch{res.writeHead(500);res.end('Unable to load')}
}).listen(port,'0.0.0.0',()=>console.log('FDFS test platform on port '+port));
