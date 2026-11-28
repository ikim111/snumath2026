// (11/28) 묶음 읽기: 여러 파일·비교 자료·진행률을 한 번에. 브라우저가 가진 버전(etag)과 같으면 내용 없이 {same:1}만
// 요청(POST): { store:{경로:가진버전|''}, all:{목록:가진키|''}, prog:{목록:가진키|''}, mines:[{book,coder,etag}], who:'이름,이름' }
// 블라인드: 남의 코딩은 codings.js와 같은 allOut 규칙으로만 돌려줌. 쓰기는 여기서 하지 않음
import { authed, deny, json, safePath, readBody, readRaw, rawJSON, stamps, coderList, progOut, allOut } from './_lib.js';
import { okStore } from './store.js';
import { createHash } from 'node:crypto';

// 키는 버전들을 합쳐 다시 줄인 값(남의 파일 버전이 그대로 보이지 않게)
const h = (s) => createHash('md5').update(s).digest('hex');

const okId = (s) => s && /^[\w\-가-힣]+$/.test(s);
const LIMIT = 3e6; // 응답이 너무 커지면(Vercel 4.5MB 한도) 나머지는 {later:1} → 브라우저가 다시 요청

export async function POST(req) {
  if (!authed(req)) return deny();
  const b = await readBody(req);
  if (!b) return json({ error: '내용 없음' }, 400);
  const store = Object.entries(b.store || {}).filter(([p]) => safePath(p) && okStore(p)).slice(0, 400);
  const allB = Object.entries(b.all || {}).filter(([k]) => okId(k)).slice(0, 100);
  const progB = Object.entries(b.prog || {}).filter(([k]) => okId(k)).slice(0, 100);
  const list = await coderList();
  const mines = (Array.isArray(b.mines) ? b.mines : []).filter((m) => m && okId(m.book) && list.includes(m.coder)).slice(0, 100);
  const cPath = (bk, c) => `codings/${bk}/${c}.json`;

  // 1) 버전만 한꺼번에 읽기
  const need = new Set(store.map(([p]) => p));
  for (const [bk] of [...allB, ...progB]) list.forEach((c) => need.add(cPath(bk, c)));
  for (const [bk] of allB) need.add(`final/${bk}.json`);
  for (const m of mines) need.add(cPath(m.book, m.coder));
  const st = await stamps([...need]);
  const who = String(b.who || '');
  const keyAll = (bk) => h([list.join(','), who, ...list.map((c) => st[cPath(bk, c)]), st[`final/${bk}.json`]].join('|'));
  const keyProg = (bk) => h([list.join(','), ...list.map((c) => st[cPath(bk, c)])].join('|'));

  // 2) 바뀐 것만 내용 읽기 (같은 파일은 한 번만)
  const raw = new Map();
  const get = (p) => { if (!raw.has(p)) raw.set(p, readRaw(p)); return raw.get(p); };
  const parsed = async (p) => JSON.parse((await get(p)).text);
  let size = 0;
  const parts = [];
  const sp = store.map(([p, have]) => [p, have && have === st[p] ? '{"same":1}' : null]);
  for (const x of sp) {
    if (x[1] === null) {
      if (size > LIMIT) { x[1] = '{"later":1}'; continue; }
      const r = await get(x[0]);
      x[1] = rawJSON({ text: r.text, etag: r.etag || '-' });
      size += x[1].length;
    }
  }
  parts.push('"store":{' + sp.map(([p, v]) => JSON.stringify(p) + ':' + v).join(',') + '}');

  const all = {};
  for (const [bk, have] of allB) {
    const k = keyAll(bk);
    if (have && have === k) { all[bk] = { same: 1 }; continue; }
    if (size > LIMIT) { all[bk] = { later: 1 }; continue; }
    const files = await Promise.all(list.map((c) => parsed(cPath(bk, c))));
    const fin = await parsed(`final/${bk}.json`);
    all[bk] = { key: k, r: allOut(list, files, fin, who) };
    size += JSON.stringify(all[bk]).length;
  }
  parts.push('"all":' + JSON.stringify(all));

  const prog = {};
  for (const [bk, have] of progB) {
    const k = keyProg(bk);
    if (have && have === k) { prog[bk] = { same: 1 }; continue; }
    const files = await Promise.all(list.map((c) => parsed(cPath(bk, c))));
    prog[bk] = { key: k, out: progOut(list, files) };
  }
  parts.push('"prog":' + JSON.stringify(prog));

  const ms = [];
  for (const m of mines) {
    const p = cPath(m.book, m.coder);
    if (m.etag && m.etag === st[p]) ms.push('{"same":1}');
    else if (size > LIMIT) ms.push('{"later":1}');
    else { const r = await get(p); const t = rawJSON({ text: r.text, etag: r.etag || '-' }); size += t.length; ms.push(t); }
  }
  parts.push('"mines":[' + ms.join(',') + ']');
  return new Response('{' + parts.join(',') + '}', { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
}
