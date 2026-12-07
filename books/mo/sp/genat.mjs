import fs from 'fs';
const h=fs.readFileSync('dist/index.html','utf8');const D=JSON.parse(h.match(/const DATA=(.*?);\r?\n/s)[1]);
const PE=Object.fromEntries(D.people.map(p=>[p.id,p]));
const bodies={};for(const f of fs.readdirSync('.').filter(f=>/^body_p\d[a-z]?\.mjs$/.test(f)))Object.assign(bodies,...Object.values(await import('../'+f)));
const ORDER=['주체','전개','배경','원인','영향','안내','사관','갈림','오해','분명','말'];
const out={};
for(const e of D.events){const b=bodies[e.id];if(!b)continue;
 const sents=[];for(const k of ORDER){for(const x of (b[k]||[])){const parts=Array.isArray(x)?x:[x];for(const t of parts){if(typeof t!=='string')continue;if(t.startsWith('|')){t.split(String.fromCharCode(10)).slice(2).forEach(r=>sents.push(['표',r.split('|').filter(Boolean).map(c=>c.trim()).join(' — ')]));continue;}
   t.replace(/\[\[[^\]]+\]\]/g,'').replace(/\$[^$]*\$/g,m=>m.slice(1,-1)).split(/(?<=[가-힣)」』’”%0-9][.?!])\s+/).forEach(s=>sents.push([k,s.trim()]));}}}
 for(const pid of e.pp){const p=PE[pid];const names=[p.n,...(p.al||[])];
  let hit=sents.find(([k,s])=>k!=='사관'&&k!=='표'&&names.some(n=>s.includes(n)))||sents.find(([k,s])=>names.some(n=>s.includes(n)));
  let s=hit?hit[1]:(e.s||'');s=s.replace(/;/g,',').replace(/\|/g,'/');if(s.length>170)s=s.slice(0,168)+'…';
  (out[pid]=out[pid]||[]).push(e.id+':'+s);}}
fs.writeFileSync('sp/p1at.txt',Object.entries(out).map(([k,v])=>k+'|'+v.join(';')).join('\n')+'\n');
console.log(Object.keys(out).length);
