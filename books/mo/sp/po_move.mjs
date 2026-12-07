// ◆입장 장(po)의 근본 명제 표를 '주체'(사람과 글)에서 '원인'(근본 명제) 앞으로 옮긴다(SPEC: 근본 명제는 표). 검수 mo-03 #19, mo-02 #32.
import fs from 'fs';
const PO = ['mo08','mo12','mo16','mo24','mo27','mo32','mo35','mo39'];
const files = fs.readdirSync('.').filter(f => /^body_p\d[a-z]?\.mjs$/.test(f));
for (const f of files) {
  const src = fs.readFileSync(f, 'utf8');
  const head = src.split('\n')[0];
  const v = src.match(/export const (\w+) =/)[1];
  const obj = Object.values(await import('../' + f + '?' + Date.now()))[0];
  let touched = false;
  for (const id of PO) {
    const B = obj[id]; if (!B) continue;
    const i = (B['주체'] || []).findIndex(x => typeof x === 'string' && x.startsWith('|'));
    if (i < 0) { console.log(id, '표 없음'); continue; }
    if ((B['원인'] || []).some(x => typeof x === 'string' && x.startsWith('|'))) { console.log(id, '이미 옮김'); continue; }
    const [t] = B['주체'].splice(i, 1);
    B['원인'] = [t, ...(B['원인'] || [])];
    touched = true; console.log(id, f, '옮김');
  }
  if (touched) fs.writeFileSync(f, (head.startsWith('//') ? head + '\n' : '') + 'export const ' + v + ' = ' + JSON.stringify(obj, null, 1) + ';\n');
}
