// 책 사이 참조 목록(DEFECTS E-28): 저장소 뿌리에서 node library/xref.mjs → library/xref.json
// {책 id: {t: 제목, ch: {장 id: [장 번호, 장 제목]}}}. 장 번호는 빌드와 같이 EVENTS 순서(1부터).
import fs from 'fs';import path from 'path';import {pathToFileURL} from 'url';
const R=JSON.parse(fs.readFileSync('library/books.json','utf8'));const out={};
const extra=process.argv.slice(2); // 아직 등록부에 없는 책도 넣으려면 id를 준다(예: de)
const list=[...R.books.map(b=>({id:b.id,t:b.t,src:b.source||('books/'+b.id)})),...extra.filter(x=>!R.books.find(b=>b.id===x)).map(x=>({id:x,t:null,src:'books/'+x}))];
for(const b of list){const f=path.join(b.src,'events.mjs');if(!fs.existsSync(f)){console.warn('events 없음',b.id);continue;}
  const {EVENTS}=await import(pathToFileURL(path.resolve(f)).href);let t=b.t;
  if(!t){const D=await import(pathToFileURL(path.resolve(b.src,'data.mjs')).href);t=D.META.title;}
  out[b.id]={t,ch:Object.fromEntries(EVENTS.map((e,i)=>[e.id,[i+1,e.t]]))};}
fs.writeFileSync('library/xref.json',JSON.stringify(out));console.log('xref',Object.keys(out).length,'권');
