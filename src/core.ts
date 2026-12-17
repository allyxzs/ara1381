export interface Story { title:string; ancestor:string; place:string; year:number; theme:string; minutes:number; emotion:number; sources:number }
export interface Input { stories: Story[] }
export const DEMO_INPUT: Input = {"stories": [{"title": "A travessia de Maria", "ancestor": "Maria Rossi", "place": "Santos", "year": 1912, "theme": "migração", "minutes": 12, "emotion": 92, "sources": 3}, {"title": "A oficina do avô", "ancestor": "João Almeida", "place": "São Paulo", "year": 1948, "theme": "trabalho", "minutes": 8, "emotion": 80, "sources": 2}, {"title": "A casa da colina", "ancestor": "Ana Souza", "place": "Ouro Preto", "year": 1890, "theme": "moradia", "minutes": 25, "emotion": 70, "sources": 0}]};
const clamp=(v:number)=>Math.max(0,Math.min(100,v));
export function scoreStory(s:Story):number {
  return Math.round(clamp(s.emotion)*0.6 + Math.min(Math.max(s.sources,0)*10,30) + (s.minutes>=5&&s.minutes<=20?10:4));
}
export function guide(input:Input) {
  if(!input || !Array.isArray(input.stories) || input.stories.length===0) throw new Error("stories is empty");
  const warnings:string[]=[];
  const items=input.stories.map(s=>{
    if(!s.sources) warnings.push(s.title+": no sources — mark as oral tradition, not fact");
    if(s.minutes>20) warnings.push(s.title+": long stop ("+s.minutes+" min) — consider splitting the itinerary");
    return {name:s.title, score:scoreStory(s), detail:s.ancestor+" · "+s.place+" · "+s.year+" · "+s.theme, year:s.year, minutes:s.minutes};
  });
  const itinerary=[...items].sort((x,y)=>x.year-y.year);
  const ranked=[...items].sort((x,y)=>y.score-x.score);
  const totalMinutes=items.reduce((t,i)=>t+i.minutes,0);
  return {agent:"ara1381", summary:{count:items.length, average_score:Math.round(items.reduce((t,i)=>t+i.score,0)/items.length), top:ranked[0].name, total_minutes:totalMinutes},
    items:ranked.map(({name,score,detail})=>({name,score,detail})),
    itinerary:itinerary.map(i=>i.name), warnings};
}
export function demo() { return guide(DEMO_INPUT); }
export function grafico():string {
  const items=DEMO_INPUT.stories.map(s=>({name:s.title,score:scoreStory(s)}));
  const h=110+items.length*56;
  let bars="";
  items.forEach((it,i)=>{ const y=70+i*56; const w=Math.trunc(it.score*5.2);
    bars+='<text x="30" y="'+(y+18)+'" fill="#f5f1e8" font-size="15">'+it.name+'</text><rect x="30" y="'+(y+26)+'" width="'+w+'" height="16" rx="8" fill="#4da3ff"/><text x="'+(40+w)+'" y="'+(y+40)+'" fill="#fff" font-size="14">'+it.score+'</text>'; });
  return '<svg xmlns="http://www.w3.org/2000/svg" width="760" height="'+h+'" viewBox="0 0 760 '+h+'"><rect width="100%" height="100%" fill="#07111f"/><text x="30" y="42" fill="#4da3ff" font-size="24" font-family="sans-serif">ARA 1381 — Cultural Genealogy Guide</text>'+bars+'</svg>\n';
}
