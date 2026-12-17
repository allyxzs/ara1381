import { readFileSync, writeFileSync } from "node:fs";
import { demo, guide, grafico } from "./core.ts";
import { servidor } from "./servidor.ts";
const raw=process.argv.slice(2); const args:string[]=[];
for(let i=0;i<raw.length;i++){ if(raw[i]==="--lang"){i++;continue;} args.push(raw[i]); }
const cmd=args[0];
if(cmd==="--version"||cmd==="version") console.log("ara1381 1.0.0");
else if(cmd==="demo") console.log(JSON.stringify(demo(),null,2));
else if(cmd==="guide"){ if(!args[1]){console.error("missing file");process.exit(2);} console.log(JSON.stringify(guide(JSON.parse(readFileSync(args[1],"utf8"))),null,2)); }
else if(cmd==="grafico"){ if(args[1]) writeFileSync(args[1],grafico()); else process.stdout.write(grafico()); }
else if(cmd==="serve"){ servidor().listen(13810,"127.0.0.1",()=>console.log("ARA 1381 at http://127.0.0.1:13810")); }
else { console.log("usage: ara1381 demo|guide <file>|grafico [path]|serve|--version"); if(cmd) process.exit(2); }
