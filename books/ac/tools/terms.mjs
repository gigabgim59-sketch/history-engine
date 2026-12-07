// 용어 생성: node tools/terms.mjs → terms.mjs. 장마다의 '말'을 모으고, 분야는 그 장의 첫째 축으로 정한다.
import fs from 'fs';
import {EVENTS, AXEV} from '../events.mjs';
const CAT = {cs:'교회와 국가', ro:'부흥과 교단', ra:'인종', im:'이민과 가톨릭', mo:'신학과 근대성'};
const B = {};
for (const f of fs.readdirSync('.').filter(f => /^body_p\d[a-z]?\.mjs$/.test(f)).sort()) Object.assign(B, ...Object.values(await import('../' + f)));
const seen = new Set(), TERMS = [];
for (const e of EVENTS) for (const [t, d] of (B[e.id]?.말 || [])) { if (seen.has(t)) continue; seen.add(t); TERMS.push([t, d, CAT[AXEV[e.id][0]]]); }
fs.writeFileSync('terms.mjs', `// 용어: tools/terms.mjs가 장마다의 '말'에서 모은다\nexport const TCATS=${JSON.stringify(Object.values(CAT))};\nexport const TERMS=${JSON.stringify(TERMS, null, 0).replace(/\],\[/g, '],\n[')};\n`);
console.log('용어', TERMS.length);
