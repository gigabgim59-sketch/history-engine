// 인물 파일 생성: node tools/people.mjs [at]
//  인자 없이: tools/rows.mjs에서 people_p1.mjs(PEOPLE1, 빈 AT1)를 만든다.
//  at: 빌드본(dist)의 감지 결과에서 장마다 그 인물이 처음 나오는 문장을 행적(AT1)으로 뽑아 다시 쓴다.
//  손으로 쓴 행적은 tools/at_manual.mjs(ATM)에 두면 자동 행적을 덮는다.
import fs from 'fs';
import {ROWS, DENY} from './rows.mjs';
const people = ROWS.map(([id, n, al, hz, b, d, f, role]) => ({id, n, ...(al.length ? {al} : {}), hz, life: [b, d], f, role, d: '', at: {}}));
let AT = {};
if (process.argv[2] === 'at') {
  const html = fs.readFileSync('dist/index.html', 'utf8');
  const D = JSON.parse(html.match(/const DATA=(.*?);\n/s)[1]);
  const PE = Object.fromEntries(D.people.map(p => [p.id, p]));
  const ORD = ['주체', '원인', '전개', '배경', '영향', '안내', '갈림', '오해'];
  const plain = s => String(s).replace(/\[\[[a-z0-9]+\]\]/g, '').replace(/<[^>]+>/g, '');
  const sents = b => { const out = []; for (const k of ORD) for (const p of (b[k] || [])) { const t = plain(Array.isArray(p) ? p.join(' ') : p);
    if (t.startsWith('|')) { for (const row of t.split('\n').slice(2)) out.push(row.split('|').filter(Boolean).join(' — ')); }
    else t.split(/(?<=[다요]\.)\s+/).forEach(s => out.push(s.trim())); } return out.filter(Boolean); };
  for (const e of D.events) {
    const b = D.body[e.id]; if (!b) continue; const S = sents(b);
    for (const pid of e.pp || []) {
      const p = PE[pid]; const names = [p.n, ...(p.al || [])];
      const hit = S.filter(s => names.some(n => s.includes(n)));
      if (!hit.length) continue;
      let s = hit.find(s => s.length <= 120) || hit[0];
      if (s.length > 140) s = s.slice(0, 130).replace(/\s\S*$/, '') + '…';
      (AT[pid] ||= {})[e.id] = s.replace(/\|/g, ',');
    }
  }
  if (fs.existsSync('tools/at_manual.mjs')) { const {ATM} = await import('./at_manual.mjs'); for (const [k, v] of Object.entries(ATM)) AT[k] = {...(AT[k] || {}), ...v}; }
}
const used = new Set(Object.keys(AT));
fs.writeFileSync('people_p1.mjs', `// 인물: tools/people.mjs가 tools/rows.mjs에서 만든다. 행적(AT1)은 본문에서 그 인물이 처음 나오는 문장(손으로 쓴 것은 tools/at_manual.mjs).\nexport const PEOPLE1 = ${JSON.stringify(people, null, 0).replace(/\},\{/g, '},\n{')};\nexport const AT1 = ${JSON.stringify(AT, null, 0).replace(/\},"/g, '},\n"')};\nexport const REL1 = {};\nexport const PDENY1 = ${JSON.stringify(DENY)};\n`);
console.log('인물', people.length, '행적 있는 인물', used.size, '행적', Object.values(AT).reduce((a, x) => a + Object.keys(x).length, 0));
const unused = people.filter(p => process.argv[2] === 'at' && !used.has(p.id)).map(p => p.n);
if (unused.length) console.log('본문에서 감지되지 않은 인물:', unused.join(', '));
