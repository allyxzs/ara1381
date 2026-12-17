import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { demo, guide, grafico, scoreStory, DEMO_INPUT } from "../src/core.ts";
import { PAGINA } from "../src/pagina.ts";
test("demo scores and itinerary",()=>{
  const d=demo(); assert.equal(d.summary.count,3);
  assert.equal(d.summary.top,"A travessia de Maria");
  assert.equal(d.items[0].score,95);
  assert.deepEqual(d.itinerary,["A casa da colina","A travessia de Maria","A oficina do avô"]);
  assert.equal(d.summary.total_minutes,45);
});
test("warnings for sourceless/long stories",()=>{ assert.equal(demo().warnings.length,2); });
test("empty input throws",()=>{ assert.throws(()=>guide({stories:[]})); });
test("grafico matches asset",()=>{ assert.equal(grafico(),readFileSync("assets/grafico.svg","utf8")); });
test("score caps sources",()=>{ assert.equal(scoreStory({title:"x",ancestor:"a",place:"p",year:2000,theme:"t",minutes:10,emotion:100,sources:99}),100); });
test("trilingual page and readmes",()=>{
  for(const k of ["title", "subtitle", "demoBtn", "runBtn", "inputLabel", "results", "score", "items", "warnings", "footer", "langLabel", "hint", "error", "ready", "average", "top", "count"]) assert.ok(PAGINA.split('"'+k+'"').length-1>=3,"key "+k);
  for(const s of ['id="lang"',"localStorage","ara1381-lang",'"en":','"pt":','"es":']) assert.ok(PAGINA.includes(s),s);
  for(const f of ["README.md","README.pt-BR.md","README.es.md"]){
    const b=readFileSync(f,"utf8");
    for(const l of ["README.md","README.pt-BR.md","README.es.md","assets/demo.gif"]) assert.ok(b.includes(l),f+" "+l);
  }
});
