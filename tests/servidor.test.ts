import { test } from "node:test";
import assert from "node:assert/strict";
import { servidor } from "../src/servidor.ts";
test("health and post", async ()=>{
  const s=servidor(); await new Promise<void>(r=>s.listen(0,"127.0.0.1",r));
  const port=(s.address() as any).port;
  const h=await (await fetch("http://127.0.0.1:"+port+"/api/health")).json();
  assert.deepEqual(h,{ok:true,agente:"ara1381",porta:13810});
  const p=await (await fetch("http://127.0.0.1:"+port+"/api/guide",{method:"POST",body:JSON.stringify({stories:[{title:"X",ancestor:"A",place:"P",year:2000,theme:"t",minutes:10,emotion:100,sources:3}]})})).json();
  assert.equal(p.items[0].score,100);
  s.close();
});
