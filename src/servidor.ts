import { createServer } from "node:http";
import { demo, guide } from "./core.ts";
import { PAGINA } from "./pagina.ts";
export function servidor() {
  return createServer((req,res)=>{
    const url=req.url||"/";
    if(url==="/api/health"){res.writeHead(200,{"Content-Type":"application/json"});res.end(JSON.stringify({ok:true,agente:"ara1381",porta:13810}));return;}
    if(url==="/api/demo"){res.writeHead(200,{"Content-Type":"application/json"});res.end(JSON.stringify(demo()));return;}
    if(url==="/api/guide"&&req.method==="POST"){let b="";req.on("data",c=>b+=c);req.on("end",()=>{try{res.writeHead(200,{"Content-Type":"application/json"});res.end(JSON.stringify(guide(JSON.parse(b))));}catch(e){res.writeHead(400,{"Content-Type":"application/json"});res.end(JSON.stringify({error:String(e)}));}});return;}
    res.writeHead(200,{"Content-Type":"text/html; charset=utf-8"});res.end(PAGINA);
  });
}
