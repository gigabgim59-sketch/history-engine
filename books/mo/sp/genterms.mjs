import fs from 'fs';
const bodies={};for(const f of fs.readdirSync('.').filter(f=>/^body_p\d[a-z]?\.mjs$/.test(f)))Object.assign(bodies,...Object.values(await import('../'+f)));
const R=[['기대와 정책',/기대|목표|준칙|시간 불일치|신뢰|독립|선제|정책|합의|무력성|루카스|중앙은행|양적|자산 매입|하한/],
 ['생산과 고용',/실업|고용|승수|필립스|생산|소비|투자|정체|저축|유효 수요|구축|임금|비용|구조/],
 ['본위와 환율',/본위|태환|환율|평가|주조|금괴|복본위|금환|금 |주화|개주|기니|지금|SDR|인출권|브레턴|은 /],
 ['이자와 신용',/이자|금리|신용|어음|은행|대부|준비|할인|예금|유동성|부채|금융|최종|공황|레포|담보/],
 ['돈과 물가',/./]];
const seen=new Map();
for(const id of Object.keys(bodies).sort())for(const [t,g] of (bodies[id]['말']||[])){if(seen.has(t))continue;
 const cat=R.find(([c,re])=>re.test(t))[0];seen.set(t,[t,g,cat,id]);}
const out=[...seen.values()];
fs.writeFileSync('sp/terms_auto.json',JSON.stringify(out,null,0));
for(const c of R.map(x=>x[0]))console.log(c+': '+out.filter(x=>x[2]===c).map(x=>x[0]).join(', '));
console.log(out.length);
