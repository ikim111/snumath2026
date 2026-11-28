/* 통계 단원 코딩 도구 — 김형준·조상연·이성식 조 */
'use strict';

// ───────── 기본값 ─────────
// excl(분석 제외): 10/27 회의 — 교과서 '보기'는 분석에서 뺌. 도입 질문은 집계에 넣음
const KINDS = { main: '본 과제', intro: '도입 질문', example: '예제', review: '이전 학년 복습', excl: '분석 제외' };
const FRAMEWORK_CSV = `후보,단계,코드,이름,학생이 하는 일
우리초안,P 문제,P1,문제 파악,맥락에서 무엇이 궁금한지 생각하기(질문은 만들지 않음)
우리초안,P 문제,P2,문제 설정,자료로 답할 수 있는 통계적 질문을 직접 만들기
우리초안,C 수집,C1,수집 계획,조사 대상·방법·변수·인원 정하기
우리초안,C 수집,C2,수집 실행,"실제로 조사·측정·검색, 자료 입력"
우리초안,C 수집,C3,자료 검토,자료의 수집 방법·대표성·적절성 따지기
우리초안,A 분석,A1a,읽기,한 칸의 값을 그대로 읽거나 세기
우리초안,A 분석,A1b,비교·관계,"둘 이상 비교, 여러 칸 합치기, 분포 모양·경향 기술"
우리초안,A 분석,A2a,계산,평균·상대도수 등 공식 계산
우리초안,A 분석,A2b,개념·용어,정의·성질·용어 쓰거나 고르기
우리초안,A 분석,A3,나타내기,표·그래프 그리거나 완성하기
우리초안,A 분석,A4,선택과 근거,적절한 대푯값·표·그래프 고르고 근거 대기
우리초안,I 해석,I1,결론·의사결정,맥락 속 질문에 분석 결과로 답하기
우리초안,I 해석,I2,일반화·예측,조사하지 않은 집단이나 미래로 확장
우리초안,I 해석,I3,확인·평가,주어진 표현·주장·결론의 적절성 평가
우리초안,I 해석,I4,새 질문,결과를 보고 새 질문 만들기
우리초안,X 기타,X,해당 없음,본 과제이지만 어느 단계에도 해당하지 않음
전혜원·김래영2019,F 문제설정,F1,문제의 파악,문제 상황을 이해하고 무엇을 왜 알아볼지 파악,"자료를 수집하기 전에 자료를 수집하는 이유를 파악하며, 자료 수집과 자료 분석, 결과 해석의 동기를 유발할 수 있도록 문제를 파악한다."
전혜원·김래영2019,F 문제설정,F2,문제의 설정,자료로 답할 수 있는 질문을 직접 정함,조사하고자 하는 주제에 맞는 문제를 설정한다.
전혜원·김래영2019,P 자료 계획 및 수집,P1,자료 수집 계획,대상·인원·방법을 계획,적합한 자료를 수집하기 위해 계획을 설계한다.
전혜원·김래영2019,P 자료 계획 및 수집,P2,자료 수집 계획 이행,계획대로 실제로 설문·측정·관찰,"자료를 수집하기 위해 설계한 계획대로 관찰, 측정, 설문 등을 통해 자료를 얻는 활동을 진행한다."
전혜원·김래영2019,R 자료 표현 및 분석,R1,표현 도구 선정하기,알맞은 표·그래프를 고름,"(R1.1) 표현 도구들을 이해하고 유용성을 인식한 후에 자료에 적합한 표현 도구를 선정한다. (R1.2) 선정한 표현 도구를 어떻게 표현해야 자료 집단의 특성을 효과적으로 드러낼 수 있는지 고려한다."
전혜원·김래영2019,R 자료 표현 및 분석,R2,변환하기,"표·그래프로 나타내기, 평균 등 값 구하기(계산 포함)",자료를 선정한 표현 도구를 이용하여 변환한다.
전혜원·김래영2019,R 자료 표현 및 분석,R3,분석,"표현된 자료를 있는 그대로 읽기(값 읽기, 비교, 분포 특징)","(R3.1) 표현도구들에서 제목이나 축의 이름, 주어진 자료 이름 등과 같이 그래프에서 확실히 시각화된 자료를 명확히 관찰하는 것으로 한 눈에 바로 읽을 수 있는 정보를 읽을 수 있다. (R3.2) 국소적인 시각으로 표현된 자료들의 관계를 비교한다. 이 때 문맥에서 요소의 의미를 고려하지 않고 시각적인 것으로 해석한다. (R3.3) 표현된 값의 대부분 또는 전부를 종합하거나 통합해서 하나의 진술이나 관계로 분석한다."
전혜원·김래영2019,I 결과 해석,I1,해석,"분석 결과를 원래 문제 상황과 연결해 결론 내리기, 추론·예측 포함","자료 분석을 바탕으로 초기에 설정한 문제와 연관 지어서 해석한다. 자료에 내재되어 있는 의미로부터 추론하고 예측하여 자료 이면에 있는 정보를 추론한다."
전혜원·김래영2019,I 결과 해석,I2,확인·평가,"이미 나온 해석·주장·결론이 적절한지 따지기",해석한 것을 확인하고 평가한다.
전혜원·김래영2019,X 해당 없음,X,해당 없음,F·P·R·I 어디에도 해당하지 않음 (예: 용어의 뜻 알기),조에서 추가한 코드 (원문 표에는 없음)
배혜진·이동환2016,F 문제 설정,F1,교사의 문제 제기,
배혜진·이동환2016,F 문제 설정,F2,문제화,
배혜진·이동환2016,C 자료 수집,C1,조사의 절차,
배혜진·이동환2016,C 자료 수집,C2,자료 수집 계획,
배혜진·이동환2016,C 자료 수집,C3,자료 수집 실행,
배혜진·이동환2016,A 자료 분석,A1,표현 방법의 선정 및 유용성 인식,
배혜진·이동환2016,A 자료 분석,A2,자료의 변환,
배혜진·이동환2016,A 자료 분석,A3,자료 읽기(그래프 이해 1수준),
배혜진·이동환2016,A 자료 분석,A4,관계 비교(그래프 이해 2수준),
배혜진·이동환2016,I 결과 해석,I1,"자료로부터의 추론, 추이 예측",
배혜진·이동환2016,I 결과 해석,I2,조사 집단의 성질 파악,
배혜진·이동환2016,I 결과 해석,I3,다른 집단이나 상황의 적용,
배혜진·이동환2016,I 결과 해석,I4,확인 및 평가,
배혜진·이동환2016,I 결과 해석,I5,결과의 유용성 인식 및 새로운 문제 제기,`;

// 코드에 마우스를 올리면 보이는 구분 규칙 (우리초안 기준, 설계근거 문서 6·7절)
const CODE_TIPS = {
  P1: '질문을 직접 만들면 P2',
  P2: '탐구 시작의 질문 만들기는 P2, 결과를 본 뒤 새 질문은 I4',
  C1: '계획 세우기·수정하기',
  C2: '실제로 조사·측정·검색하거나 자료를 입력',
  C3: '자료 자체(수집 방법·대표성)는 C3, 결과를 어디까지 일반화할지는 I2, 이미 있는 결론 평가는 I3',
  A1a: '한 칸을 그대로 읽으면 A1a, 둘 이상 비교·여러 칸 합치면 A1b',
  A1b: '더하기만 하면 A1b, 공식(평균·상대도수·백분율)을 쓰면 A2a · 답이 맥락 속 판단(\'~라고 할 수 있다\')이면 I1',
  A2a: '공식(평균·상대도수·백분율)을 쓰면 A2a, 더하기만 하면 A1b',
  A2b: '정의·성질·용어를 쓰거나 고르기',
  A3: '표·그래프를 그리거나 완성하기 · "알맞은 것을 골라 나타내시오"는 A4 + A3 두 행',
  A4: '표현을 고르면 A4, 이미 있는 표현을 평가하면 I3 · 대푯값·표현 선택 이유 설명도 A4 (결론의 근거면 I1)',
  I1: '답이 자료에 대한 말(값·계급)이면 A1, 맥락 속 대상에 대한 판단이면 I1 · 결론의 근거 설명도 I1',
  I2: '조사하지 않은 집단이나 미래로 확장 · 자료 자체의 대표성 따지기는 C3',
  I3: '이미 있는 표현·주장·결론을 평가하면 I3, 표현을 고르면 A4',
  I4: '결과를 본 뒤 새 질문은 I4, 탐구 시작의 질문은 P2',
  X: '학생 과제이지만 어느 단계에도 해당하지 않음 (본문 설명·조작 안내는 처음부터 박스 안 침)',
};
// 교육과정 동사 대응 (기본 코드)
const VERB_TIPS = {
  P: '탐구 문제 관련이지만 하위 활동이 드러나지 않음', P2: '(탐구 문제를) 설정하다',
  C: '자료 수집 관련이지만 하위 활동이 드러나지 않음', C1: '계획을 세우다·수정하다', C2: '수집하다·조사하다', C3: '(자료가) 적절한지 판단하다',
  A: '분석하다 (하위 활동 없음)', A1: '읽다, 비교하다, (분포·관계를) 설명하다 · 표·그래프 자체 해석', A2: '구하다 / 뜻을 알다·이해하다(개념)', A3: '나타내다·정리하다(표·그래프)', A4: '(적절한 것을) 선택하다, 목적에 맞게 나타내다',
  I: '해석 관련이지만 하위 활동이 드러나지 않음', I1: '해석하다(탐구 문제·맥락과 연결), 의사결정하다·토론하다', I2: '예상하다·일반화하다', I3: '오류를 찾다, 비판적으로 판단하다',
  X: '인식하다, 태도를 갖다 (가치·태도)',
};
// 조 코딩 규칙(10/20)의 경계 규칙
const JK_TIPS = {
  F1: '무엇을 알아볼지 정하면 F, 자료를 어떻게 모을지 정하거나 모으면 P',
  F2: '무엇을 알아볼지 정하면 F, 자료를 어떻게 모을지 정하거나 모으면 P',
  P1: '무엇을 알아볼지 정하면 F, 자료를 어떻게 모을지 정하거나 모으면 P',
  P2: '무엇을 알아볼지 정하면 F, 자료를 어떻게 모을지 정하거나 모으면 P',
  R1: '고르면 R1, 그리거나 계산하면 R2. 둘 다 있으면 각각 코딩(행 나누기)',
  R2: '고르면 R1, 그리거나 계산하면 R2. 둘 다 있으면 각각 코딩(행 나누기)',
  R3: '표·그래프·분포의 특징을 물으면 R3, 그 특징을 근거로 집단·상황에 대한 질문에 답하면 I1. 예) "30회 이상인 학생은 어느 반이 더 많은가?" → R3',
  I1: '특징을 근거로 집단·상황에 답하면 I1(예: "어느 반이 더 잘한다고 할 수 있는가?"). 학생이 결론을 내리면 I1, 이미 나온 결론을 따지면 I2',
  I2: '학생이 결론을 내리면 I1, 이미 나온 결론을 따지면 I2. 표본의 대표성을 따지는 문항(예: "10명에게만 물은 결과를 믿을 수 있나?")도 I2',
  F: '교육과정 전용. 문제 설정에 관한 동사인데 F1·F2 중 무엇인지 적혀 있지 않을 때',
  P: '교육과정 전용. 자료 수집에 관한 동사인데 P1·P2 중 무엇인지 적혀 있지 않을 때',
  R: '교육과정 전용. "분석하고"처럼 R1·R2·R3 중 무엇인지 적혀 있지 않을 때. 집계에서 R 단계 합계에 들어감',
  I: '교육과정 전용. 해석에 관한 동사인데 I1·I2 중 무엇인지 적혀 있지 않을 때',
};
const LIT_DESC = {
  '통계·수학적 지식의 절차적 활용': '통계 지식 적용(통계적 문제 판단·수집 방법·표현·계산·용어·의미)',
  '비판적 태도': '비판적 태도: 자료·표현·주장을 근거로 따지고 판단하기 (11/5 이름만 바꿈, 판정 기준은 예전 \'통계적 추론\'과 같음)',
  '의사소통': '설명·발표·토론이 활동의 중심일 때',
  '해당 없음': '세 요소 모두 해당하지 않음',
};
function codeHelp(code) {
  const c = codeList().find((x) => x.code === code);
  if (!c) return '';
  const fwName = S.cfg.activeFramework;
  const tip = fwName === '전혜원·김래영2019' ? JK_TIPS[code] : fwName === '우리초안' ? (isCur() ? VERB_TIPS[code] : CODE_TIPS[code]) : '';
  return `<b>${esc(c.code)} ${esc(c.name)}</b>${c.desc ? ' — ' + esc(c.desc) : ''}`
    + (c.def ? `<div class="def"><span>표 Ⅲ-1 하위 요소</span> ${esc(c.def)}</div>` : '')
    + (tip ? `<div class="tip">구분: ${esc(tip)}</div>` : '');
}
const DEFAULT_CFG = () => ({
  coders: ['조상연', '이성식', '김형준'],
  activeFramework: '전혜원·김래영2019',
  frameworks: parseFrameworks(FRAMEWORK_CSV),
  contentElements: ['대푯값', '줄기와 잎 그림', '도수분포표', '히스토그램', '도수분포다각형', '상대도수', '통계적 탐구', '산포도', '상자그림', '산점도·상관관계', '기타'],
  positions: ['도입', '문제', '활동', '넓히기', '연습', '탐구', '평가', '기타'],
  stdList: ['9수04-01', '9수04-02', '9수04-03', '9수04-04', '9수04-07', '9수04-08', '9수04-09', '기타'],
  defaultKinds: ['main', 'intro', 'example'],
  litList: ['통계·수학적 지식의 절차적 활용', '비판적 태도', '의사소통', '해당 없음'],
  books: [],
  v2: true, v3: true, v4: true, v5: true,
});

// ───────── 상태 ─────────
const S = {
  key: '', cfg: null, cfgEtag: null,
  metas: {}, book: null, units: [], unitsEtag: null, dirty: new Set(), deleted: new Set(),
  mine: { done: false, items: {} }, mineEtag: null,
  coder: '', page: 0, sel: null, multi: new Set(), edit: false, draw: false, zoom: 1,
  imgCache: new Map(), prog: {}, metaOpen: false,
};
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ls = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };

function toast(msg, ms = 2200) {
  const t = $('#toast'); t.textContent = msg; t.classList.remove('hidden');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.add('hidden'), ms);
}
function saveState(msg, err) { const e = $('#saveState'); e.textContent = msg; e.classList.toggle('err', !!err); }

// ───────── CSV ─────────
function parseCSV(text) {
  const rows = []; let row = [], f = '', q = false;
  text = text.replace(/^﻿/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
    else f += c;
  }
  if (f !== '' || row.length) { row.push(f); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim() !== ''));
}
const csvCell = (v) => { v = String(v ?? ''); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
const toCSV = (rows) => '﻿' + rows.map((r) => r.map(csvCell).join(',')).join('\r\n');
function download(name, text) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }));
  a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function parseFrameworks(text) {
  const out = {};
  parseCSV(text).slice(1).forEach(([fw, stage, code, name, desc, def]) => {
    if (!fw || !code) return;
    (out[fw.trim()] ||= []).push({ stage: stage.trim(), code: code.trim(), name: (name || '').trim(), desc: (desc || '').trim(), def: (def || '').trim() });
  });
  return out;
}
function frameworksToCSV(fws) {
  const rows = [['후보', '단계', '코드', '이름', '학생이 하는 일', '원문 정의']];
  for (const [fw, list] of Object.entries(fws)) list.forEach((c) => rows.push([fw, c.stage, c.code, c.name, c.desc, c.def || '']));
  return rows.map((r) => r.map(csvCell).join(',')).join('\n');
}

// ───────── API ─────────
async function api(path, opts = {}) {
  // 떠날 때는 keepalive로 보내 요청이 끊기지 않게. keepalive는 64KB까지만 되므로 큰 데이터는 화면이 가려질 때(visibilitychange) 미리 저장된 것에 맡김
  const ka = S.leaving && (!opts.body || opts.body.length < 60000);
  const res = await fetch(path, { ...opts, ...(ka ? { keepalive: true } : {}), headers: { 'x-app-key': S.key, 'content-type': 'application/json', ...(opts.headers || {}) } });
  if (res.status === 401) { showGate(); throw new Error('키 오류'); }
  const body = await res.json().catch(() => ({}));
  if (!res.ok && res.status !== 409) throw new Error(body.error || res.statusText);
  if (opts.method === 'PUT' && path.startsWith('/api/codings')) { const b = new URL(path, location.href).searchParams.get('book'); ckStale('p:' + b); ckStale('a:' + b + '|'); ckStale('m:' + b + '|'); }
  return { status: res.status, ...body };
}
// ───────── (11/28) 브라우저에서 기억하기 + 묶음 요청: Vercel 서버 사용량 줄이기 ─────────
// 받은 파일·비교 자료·진행률을 기억해 두고, 30초 안에 다시 그릴 때는 서버에 묻지 않음.
// 30초가 지나면 같은 순간에 필요한 것을 한 번의 요청(/api/batch)으로 모아 '버전이 같은지'만 묻고, 바뀐 것만 받음.
// 내 코딩(mine)은 늘 서버 버전과 비교함. 내가 저장하면 그 파일은 저장한 내용으로 바로 바꿈.
const CK = new Map(); // 키 → { v: 내용, et: 버전(없는 파일 '-'), t: 마지막으로 서버와 맞춘 시각 }
const CK_AGE = 30e3;
const ckUrl = (k) => '/__c/' + encodeURIComponent(k);
let ckCache = null;
const ckOpen = async () => { if (ckCache === null) { try { ckCache = await caches.open('snu-data-v1'); } catch { ckCache = false; } } return ckCache; };
async function ckLoad(k) { // 메모리에 없으면 브라우저 저장소에서(새로고침해도 다시 받지 않게). 꺼낸 것은 서버와 다시 맞춰야 함(t=0)
  if (CK.has(k)) return CK.get(k);
  try { const c = await ckOpen(); const r = c && await c.match(ckUrl(k)); if (r && !CK.has(k)) { const e = await r.json(); CK.set(k, { v: e.v, et: e.et, t: 0 }); } } catch {}
  return CK.get(k) || null;
}
function ckSet(k, v, et) {
  const e = { v, et, t: Date.now() }; CK.set(k, e);
  ckOpen().then((c) => c && c.put(ckUrl(k), new Response(JSON.stringify({ v, et })))).catch(() => {});
  return e;
}
const ckStale = (pre) => { for (const [k, e] of CK) if (k.startsWith(pre)) e.t = 0; };
const ckClone = (v) => (v == null ? v : structuredClone(v));
let BQ = null;
function bq(kind, id, maxAge = CK_AGE) {
  const k = kind + ':' + id, e = CK.get(k);
  if (e && Date.now() - e.t < maxAge) return Promise.resolve(e);
  if (!BQ) { BQ = new Map(); setTimeout(bflush, 0); } // 같은 순간에 부른 것을 한 요청으로 모음
  let q = BQ.get(k); if (!q) BQ.set(k, q = { kind, id, ws: [] });
  return new Promise((res, rej) => q.ws.push([res, rej]));
}
async function bflush() {
  const Q = BQ; BQ = null;
  await Promise.all([...Q.keys()].map(ckLoad));
  let todo = [...Q.keys()];
  const done = (k, e) => { Q.get(k).ws.forEach(([res]) => res(e)); };
  try {
    for (let round = 0; todo.length && round < 20; round++) {
      const firstA = todo.find((k) => Q.get(k).kind === 'a');
      const who = firstA ? Q.get(firstA).id.split('|')[1] : '';
      const body = { store: {}, all: {}, prog: {}, mines: [], who }, sent = [], mk = [];
      for (const k of todo) {
        const q = Q.get(k), e = CK.get(k), have = (e && e.et) || '';
        if (q.kind === 's') body.store[q.id] = have;
        else if (q.kind === 'p') body.prog[q.id] = have;
        else if (q.kind === 'a') { const [b, w] = q.id.split('|'); if (w !== who) continue; body.all[b] = have; }
        else if (q.kind === 'm') { const [book, coder] = q.id.split('|'); body.mines.push({ book, coder, etag: have }); mk.push(k); }
        sent.push(k);
      }
      const r = await api('/api/batch', { method: 'POST', body: JSON.stringify(body) });
      const next = todo.filter((k) => !sent.includes(k));
      for (const k of sent) {
        const q = Q.get(k);
        let x;
        if (q.kind === 's') x = (r.store || {})[q.id];
        else if (q.kind === 'p') x = (r.prog || {})[q.id];
        else if (q.kind === 'a') x = (r.all || {})[q.id.split('|')[0]];
        else x = (r.mines || [])[mk.indexOf(k)];
        if (!x) { Q.get(k).ws.forEach(([, rej]) => rej(new Error('불러오기 실패'))); continue; }
        if (x.later) { next.push(k); continue; }
        if (x.same) { const e = CK.get(k); e.t = Date.now(); done(k, e); continue; }
        if (q.kind === 's' || q.kind === 'm') done(k, ckSet(k, x.data, x.etag || '-'));
        else if (q.kind === 'a') done(k, ckSet(k, x.r, x.key));
        else done(k, ckSet(k, x.out, x.key));
      }
      todo = next;
    }
    if (todo.length) throw new Error('불러오기 실패');
  } catch (err) { todo.forEach((k) => Q.get(k).ws.forEach(([, rej]) => rej(err))); }
}
const etOf = (e) => (e.et === '-' ? null : e.et);
// 예전 getStore와 같은 모양 { data, etag }. 돌려준 내용은 복사본이라 고쳐도 기억된 것은 그대로
const getStore = async (f, maxAge) => { const e = await bq('s', f, maxAge); return { data: ckClone(e.v), etag: etOf(e) }; };
// 비교용 세 명 코딩(서버가 공개 여부를 판단). who: 비교할 사람만 고른 경우
const getAllC = async (book, who = (cmpWho().length < S.cfg.coders.length ? cmpWho().join(',') : '')) => ckClone((await bq('a', book + '|' + who)).v);
const getProg = async (book) => ckClone((await bq('p', book)).v);
// 내 코딩: 기본은 늘 서버 버전과 비교(maxAge 0)
const getMine = async (book, coder, maxAge = 0) => { const e = await bq('m', book + '|' + coder, maxAge); return { data: ckClone(e.v), etag: etOf(e) }; };
const putStore = async (f, data, etag) => {
  const body = JSON.stringify({ data, etag });
  const k = 's:' + f, prev = CK.get(k);
  ckSet(k, JSON.parse(body).data, prev ? prev.et : '-'); // 저장하는 동안 다시 그려도 방금 고친 내용이 보이게
  try {
    const r = await api('/api/store?f=' + encodeURIComponent(f), { method: 'PUT', body });
    if (r.ok) ckSet(k, JSON.parse(body).data, r.etag);
    else if (r.current) ckSet(k, r.current.data, r.current.etag || '-');
    else CK.delete(k);
    return r;
  } catch (e) { CK.delete(k); throw e; }
};

async function pageImage(bookId, file) {
  const p = `books/${bookId}/pages/${file}`;
  if (S.imgCache.has(p)) return S.imgCache.get(p);
  // 주소에 버전(v)을 붙여서, 같은 경로에 쪽 이미지를 다시 올리면 새 주소로 받게 함(1년 캐시라도 옛 이미지 안 보임)
  const url = '/api/img?p=' + encodeURIComponent(p) + '&v=' + encodeURIComponent((S.metas[bookId] || {}).v || 1);
  const prom = (async () => {
    let cache = null;
    try { cache = await caches.open('snu-pages-v1'); const hit = await cache.match(url); if (hit) return URL.createObjectURL(await hit.blob()); } catch {}
    const r = await fetch(url, { headers: { 'x-app-key': S.key } });
    if (!r.ok) throw new Error('이미지 없음');
    try { if (cache) await cache.put(url, r.clone()); } catch {}
    return URL.createObjectURL(await r.blob());
  })();
  S.imgCache.set(p, prom);
  prom.catch(() => S.imgCache.delete(p));
  return prom;
}

// ───────── 분석틀 도우미 ─────────
const fw = () => S.cfg.frameworks[S.cfg.activeFramework] || [];
const codeInfo = (code) => fw().find((c) => c.code === code);
const stageKey = (code) => {
  const c = codeInfo(code); if (c) return c.stage;
  if (/^[A-Z]$/.test(code || '')) { const s = fw().find((x) => x.code[0] === code); if (s) return s.stage; } // 단계만 고른 코드
  return code ? '?' : '';
};
// 교육과정용: 기본 코드 목록 (+ 단계만)
function basicCodes() {
  const out = [];
  fw().forEach((c) => {
    const b = basicCode(c.code);
    let o = out.find((x) => x.code === b);
    if (!o) out.push(o = { stage: c.stage, code: b, names: [], descs: [] });
    o.names.push(c.name); if (c.desc) o.descs.push(c.desc);
  });
  return out.map((o) => ({ stage: o.stage, code: o.code, name: o.names.join('/'), desc: o.descs.join(' / ') }));
}
function codeList() {
  // 교과서: 2차 코드까지. 교육과정: 하위 활동이 안 적힌 동사를 위해 큰 단계(F·P·R·I)만 고르는 선택지도
  if (!isCur()) return fw();
  const out = [];
  fw().forEach((c) => {
    const L = c.stage[0];
    if (L !== 'X' && !out.some((x) => x.code === L)) out.push({ stage: c.stage, code: L, name: '', desc: `하위 활동이 적혀 있지 않은 동사는 큰 단계까지만 (예: "분석하고" → R)`, def: '' });
    out.push(c);
  });
  return out;
}
function codeListBasicLegacy() {
  const list = basicCodes(), stages = [];
  list.forEach((c) => { if (!stages.includes(c.stage)) stages.push(c.stage); });
  const extra = stages.filter((st) => /^[PCAIF]/.test(st) && st[0] !== 'X').map((st) => ({ stage: st, code: st[0], name: '단계만', desc: '하위 활동 없이 단계만 언급 (예: 분석하다)' }));
  return stages.flatMap((st) => [...extra.filter((e) => e.stage === st), ...list.filter((c) => c.stage === st)]);
}
const basicCode = (code) => (code || '').replace(/[a-z]+$/, '');
function levelOf(code, level) {
  if (!code) return '';
  if (level === 'stage') return stageKey(code);
  if (level === 'basic') return basicCode(code);
  return code;
}
function categories(level) {
  const seen = [];
  codeList().forEach((c) => { const k = levelOf(c.code, level); if (!seen.includes(k)) seen.push(k); });
  return seen;
}
const stageColor = (code) => {
  const st = stageKey(code);
  if (!st || st[0] === 'X' || st === '?') return 'var(--X)';
  const order = [...new Set(fw().map((c) => c.stage))].filter((x) => x[0] !== 'X');
  return ['var(--P)', 'var(--C)', 'var(--A)', 'var(--I)', 'var(--X)'][order.indexOf(st)] || 'var(--X)';
};
// 소양 이름 바뀜: '비판적 평가' → '통계적 추론'(10/28) → '비판적 태도'(11/5 조 회의, 이름만). 옛 이름으로 저장된 기록도 새 이름으로 읽음
const LIT_RENAME = { '비판적 평가': '비판적 태도', '통계적 추론': '비판적 태도' };
const litList = () => (S.cfg.litList || DEFAULT_CFG().litList).map((l) => LIT_RENAME[l] || l);
const isCur = (id = S.book) => (S.metas[id] || {}).type === 'curriculum';
function where(bookId, u) {
  const m = S.metas[bookId];
  if (!m) return '';
  if (m.type === 'curriculum') return `${u.std || ''} ${u.task || ''}`.trim();
  return m.pages[u.page] ? m.pages[u.page].label + '쪽' : '';
}
// 내용 요소: 박스에 직접 정한 값(u.ce)이 있으면 그것, 없으면 발문 요약·성취기준으로 자동
const CE_RULES = [
  ['줄기와 잎 그림', /줄기|잎/], ['도수분포다각형', /다각형/], ['히스토그램', /히스토그램/], ['상대도수', /상대도수/],
  ['도수분포표', /도수분포표|계급|도수분포/], ['상자그림', /상자그림|사분위/], ['산점도·상관관계', /산점도|상관/],
  ['산포도', /분산|표준편차|편차|산포/], ['대푯값', /평균|중앙값|최빈값|대푯값/],
  ['통계적 탐구', /탐구 문제|프로젝트|포스터|통계적 문제해결|조사 주제|자료를 수집|자료 수집|조사.*계획/],
];
const CE_BY_STD = {
  '9수04-01': '대푯값', '9수04-02': '도수분포표', '9수04-03': '상대도수', '9수04-04': '통계적 탐구', '9수04-07': '산포도', '9수04-08': '상자그림', '9수04-09': '산점도·상관관계',
  '9수05-01': '도수분포표', '9수05-02': '상대도수', '9수05-03': '통계적 탐구', '9수05-06': '대푯값', '9수05-07': '산포도', '9수05-08': '산점도·상관관계',
  '도수분포와 그래프': '도수분포표', '대푯값과 산포도': '대푯값',
};
function autoCE(u) {
  const t = `${u.summary || ''} ${u.task || ''}`;
  const hit = CE_RULES.filter(([, re]) => re.test(t)).map(([k]) => k);
  if (hit.length) return hit;
  return CE_BY_STD[u.std] ? [CE_BY_STD[u.std]] : ['기타'];
}
const unitCE = (u) => (u && Array.isArray(u.ce) && u.ce.length ? u.ce : autoCE(u || {}));
// 문제해결 코드는 여러 개 가능 (예전 기록의 code 하나도 읽음)
const codesOf = (it) => (it && Array.isArray(it.codes) ? it.codes : it && it.code ? [it.code] : []);
const LITX = '해당 없음';
// 소양은 여러 개 가능(lits). 예전 기록은 lit 하나를 읽음. '해당 없음'은 다른 것과 같이 고를 수 없음
const litsOf = (it) => (it && Array.isArray(it.lits) ? it.lits : it && it.lit ? [it.lit] : []).map((l) => LIT_RENAME[l] || l);

// ───────── 4×3 칸 (11/6, 이성식 제안) ─────────
// 단계(F 문제 설정, C 자료 수집, A 자료 분석, I 결과 해석) × 소양(K 지식, R 추론과 판단, C 의사소통). 12칸 모두.
// 저장은 새 항목 cells(여러 개 가능). 예전 codes·lits는 그대로 두고, cells가 없으면 codes×lits로 계산해서 보여 주기만 함(저장 안 함).
const CELL_ROWS = [['F', '문제 설정'], ['C', '자료 수집'], ['A', '자료 분석'], ['I', '결과 해석']];
const CELL_COLS = [['K', '통계적·수학적 지식'], ['R', '통계적 추론과 판단'], ['C', '의사소통']];
const CELL_OFF = new Set(); // 11/6 IK 칸 열음(김형준 요청). 표3 원안은 IK 제외
const CELL_X = 'X'; // 해당 없음 칸(다른 칸과 같이 못 고름)
const CELL_ALL = [...CELL_ROWS.flatMap(([r]) => CELL_COLS.map(([c]) => r + c)).filter((x) => !CELL_OFF.has(x)), 'X'];
const stRow = (code) => ({ F: 'F', P: 'C', R: 'A', I: 'I' })[String(code || '')[0]] || '';
const litCol = (l) => (/절차|지식/.test(l) ? 'K' : /추론|비판/.test(l) ? 'R' : /의사/.test(l) ? 'C' : '');
// 결과: { cells, src } src = 저장 | 바로 | 추정 | 다시 | 없음
function deriveCells(it) {
  const rows = [...new Set(codesOf(it).map(stRow).filter(Boolean))];
  const cols = [...new Set(litsOf(it).map(litCol).filter(Boolean))];
  if (!codesOf(it).length && !litsOf(it).length) return { cells: [], src: '빈칸' };
  if (!rows.length || !cols.length) return { cells: [CELL_X], src: '없음' };
  const cells = rows.flatMap((r) => cols.map((c) => r + c)).filter((x) => !CELL_OFF.has(x));
  const src = rows.length === 1 ? (cells.length ? '바로' : '다시') : cols.length === 1 ? '추정' : '다시';
  return { cells, src };
}
function cellsOf(it) {
  if (it && Array.isArray(it.cells)) return { cells: it.cells, src: it.cellsManual ? '저장' : '자동' };
  return deriveCells(it);
}
// ①② 를 바꾸면 칸을 직접 고르지 않은 단위는 칸도 자동으로 저장(정할 수 없으면 비워 둠)
function autoCellPatch(it, patch) {
  if (it.cellsManual) return patch;
  const d = deriveCells({ ...it, ...patch });
  return { ...patch, cells: d.src === '바로' || d.src === '추정' || d.src === '없음' ? d.cells : undefined };
}
const CELL_SRC_TXT = { 저장: '내가 직접 고른 칸', 자동: '①②에서 자동으로 채운 칸 · 눌러서 고치면 직접 고른 칸이 돼요', 바로: '예전 코딩에서 자동 계산(단계 1개라 정확)', 추정: '예전 코딩에서 추정(단계 여러 개) · 확인해 주세요', 다시: '예전 코딩으로는 칸을 정할 수 없어요 · 다시 골라 주세요', 없음: '①②가 X·해당 없음이라 \'해당 없음\' 칸', 빈칸: '아직 고른 칸이 없어요' };
const LIT_ELEMS = () => litList().filter((l) => l !== LITX);
const litMark = (lit) => (!lit ? '' : lit === LITX ? 'X' : lit === '비판적 태도' ? '비' : litShort(lit)[0]);
const codeStr = (it) => codesOf(it).join('·');
// 목록·박스에 보이는 짧은 표시: 코드 + 소양 첫 글자 (예: R2 절, I1 의, R3 X)
const markStr = (it) => [codeStr(it), ...litsOf(it).map(litMark)].filter(Boolean).join(' ');
const LIT_CLS = { 절: 'lm-p', 추: 'lm-c', 비: 'lm-c', 의: 'lm-m', X: 'lm-x' };
const litBadge = (lit) => { const m = litMark(lit); return m ? `<span class="lm ${LIT_CLS[m] || ''}">${m}</span>` : ''; };
const litBadges = (it) => litsOf(it).map(litBadge).join('');
// 색 있는 표시: 코드(단계 색) + 소양 배지
const isStar = (it) => !!(it && /★/.test(it.memo || ''));
const cellStr = (it) => (it && Array.isArray(it.cells) && it.cells.length ? it.cells.join(' ') : '');
const markHtml = (it, empty = '·') => {
  if (cellStr(it)) return `<span class="cellmk">${esc(cellStr(it))}</span>`;
  const c = codeStr(it), b = litBadges(it);
  return c || b ? `<span style="color:${firstColor(it)}">${esc(c)}</span>${b}` : `<span style="color:var(--muted)">${empty}</span>`;
};
const firstColor = (it) => (codesOf(it).length ? stageColor(codesOf(it)[0]) : 'var(--muted)');
const isDone = (it) => !!(it && codesOf(it).length && litsOf(it).length); // 코드가 있고 소양을 하나 이상(해당 없음 포함) 고른 단위
const isCellDone = (it) => !!(it && Array.isArray(it.cells) && it.cells.length); // 완료 기준(11/10 이성식 제안): 4×3 칸을 저장했는지. 비교·일치율은 isDone(예전 코드) 그대로
const isRequired = (u) => (S.cfg.defaultKinds || ['main', 'intro']).includes(u.kind || 'main');

// ───────── 시작 ─────────
function showGate() { $('#gate').classList.remove('hidden'); }
$('#gateGo').onclick = () => { const k = $('#gateKey').value.trim(); if (k) location.href = '/' + k; };
$('#gateKey').onkeydown = (e) => { if (e.key === 'Enter') $('#gateGo').click(); };

async function init() {
  // 주소 뒤 단어(snumath2026.vercel.app/analysis)가 곧 접근 키
  const pm = location.pathname.match(/^\/([\w-]+)\/?$/);
  const m = location.hash.match(/^#(?:k=)?([\w-]+)/);
  S.key = (pm && pm[1]) || (m && m[1]) || ls.get('appkey') || '';
  if (!S.key) return showGate();
  ls.set('appkey', S.key);

  saveState('불러오는 중…');
  const c = await getStore('config/app.json', 0);
  let needV2 = false;
  const raw = c.data || {}; // 저장된 값 그대로 (기본값과 섞기 전)
  if (c.data) {
    needV2 = !c.data.v2;
    S.cfg = { ...DEFAULT_CFG(), ...c.data }; S.cfgEtag = c.etag;
    if (needV2) S.cfg.v2 = false;
    // 빠진 항목이 있으면 기본값으로 채워 저장 (서버도 조원 목록을 알아야 함)
    if (Object.keys(DEFAULT_CFG()).some((k) => !(k in c.data))) {
      const r = await putStore('config/app.json', S.cfg, S.cfgEtag);
      if (r.ok) S.cfgEtag = r.etag;
    }
  }
  else {
    S.cfg = DEFAULT_CFG();
    const r = await putStore('config/app.json', S.cfg, null);
    S.cfgEtag = r.etag || null;
  }
  if (needV2) {
    const fresh = DEFAULT_CFG();
    const next = { ...S.cfg, v2: true, activeFramework: '전혜원·김래영2019', defaultKinds: ['main', 'intro', 'example'], litList: fresh.litList,
      frameworks: { ...S.cfg.frameworks, '전혜원·김래영2019': fresh.frameworks['전혜원·김래영2019'] } };
    const r = await putStore('config/app.json', next, S.cfgEtag);
    if (r.ok) { S.cfg = next; S.cfgEtag = r.etag; }
  }
  // 저장된 전혜원·김래영 분석틀이 최신(조 코딩 규칙 문구 + X 해당 없음)이 아니면 새로 씀 — 내용으로 판단
  {
    const fresh = DEFAULT_CFG().frameworks['전혜원·김래영2019'];
    const cur = (S.cfg.frameworks || {})['전혜원·김래영2019'] || [];
    const sig = (list) => list.map((x) => `${x.code}:${x.name}:${x.desc}:${x.def || ''}`).join('|');
    // fwVersion은 기본값에 넣지 않음 → 한 번 갱신한 뒤 설정에서 고친 내용은 덮어쓰지 않음
    if ((raw.fwVersion || 0) < 6 && sig(cur) !== sig(fresh)) {
      const next = { ...S.cfg, fwVersion: 6, frameworks: { ...S.cfg.frameworks, '전혜원·김래영2019': fresh } };
      const r = await putStore('config/app.json', next, S.cfgEtag);
      if (r.ok) { S.cfg = next; S.cfgEtag = r.etag; }
    }
  }
  if (S.cfg.books.includes('T0')) {
    const next = { ...S.cfg, books: S.cfg.books.filter((x) => x !== 'T0'), v3: true };
    const r = await putStore('config/app.json', next, S.cfgEtag);
    if (r.ok) { S.cfg = next; S.cfgEtag = r.etag; }
  }
  await loadMetas();
  await seedCurriculum();
  fillHeader();
  bindTabs();
  bindCoding();
  const b = ls.get('book');
  await selectBook(S.cfg.books.includes(b) ? b : S.cfg.books[0]);
  saveState('');
  $('#helpBtn').onclick = startTour;
  if (S.coder && !ls.get('tourDone')) setTimeout(startTour, 500);
  loadProgress();
}

// 교육과정(공개 문서) 의미 단위를 처음 한 번 등록
async function seedCurriculum() {
  for (const period of ['2009', '2015', '2022']) {
    const id = 'C' + period;
    if (S.cfg.books.includes(id)) continue;
    try {
      const { meta, units } = await (await fetch(`/curriculum_${period}.json`)).json();
      const cur = await getStore(`books/${id}/meta.json`, 0);
      if (!cur.data) {
        await putStore(`books/${id}/meta.json`, meta, null);
        await putStore(`books/${id}/units.json`, { units }, null);
      }
      const next = { ...S.cfg, books: [...S.cfg.books, id] };
      const r = await putStore('config/app.json', next, S.cfgEtag);
      if (r.ok) { S.cfg = next; S.cfgEtag = r.etag; S.metas[id] = cur.data || meta; }
    } catch (e) { console.warn(id + ' 등록 실패', e); }
  }
}
async function loadMetas() {
  const rs = await Promise.all(S.cfg.books.map((id) => getStore(`books/${id}/meta.json`)));
  S.cfg.books.forEach((id, i) => { if (rs[i].data) S.metas[id] = rs[i].data; });
}
// 출판사 이름 통일: '동아(강)'·'동아' → 동아, '비상교육' → 비상
const pubName = (p) => (/^동아/.test(p || '') ? '동아' : /^비상/.test(p || '') ? '비상' : p || '');
function bookLabel(id) {
  const m = S.metas[id] || {}, pg = S.prog[id];
  // 고른 뒤에는 묶음 제목이 안 보이므로 이름 앞에 [출판사]를 붙임
  const pub = pubName(m.publisher);
  const name = isCur(id) ? bookName(id) : `${pub ? `[${pub}] ` : ''}${m.period || ''} ${m.title || id}`.trim();
  // 내 것만: 완료 누르면 '✓ 완료', 아니면 (한 개수/전체)
  const fin = pg && pg.by && pg.by[S.coder] && pg.by[S.coder].fin;
  return name + (pg && pg.total ? (fin ? '  ✓ 완료' : `  (${pg.done}/${pg.total})`) : '');
}
function updateBookOption(id) { const o = document.querySelector(`#bookSel option[value="${CSS.escape(id)}"]`); if (o) o.textContent = bookLabel(id); }
// 목록마다 내 진행률을 뒤에서 조용히 불러옴
async function loadProgress(force = false) {
  if (!force && Date.now() - (S.progT || 0) < 180e3) return; // 목록 바꿀 때마다 전부 읽지 않게
  S.progT = Date.now();
  await Promise.all(S.cfg.books.map(async (id) => {
    try {
      const [u, p] = await Promise.all([getStore(`books/${id}/units.json`), getProg(id)]);
      const units = (u.data && u.data.units) || [];
      const req = units.filter(isRequired), reqIds = new Set(req.map((x) => x.id));
      const by = {};
      S.cfg.coders.forEach((c) => { const v = (p && p[c]) || {}; by[c] = { n: (v.ids || []).filter((x) => reqIds.has(x)).length, fin: !!v.done }; });
      const mine = id === S.book && S.prog[id] ? S.prog[id].done : (by[S.coder] ? by[S.coder].n : 0);
      S.prog[id] = { done: mine, total: req.length, by };
      updateBookOption(id);
    } catch {}
  }));
}
const bookName = (id) => { const m = S.metas[id]; if (!m) return id; if (m.type === 'curriculum') return `${m.period || ''} 교육과정`.trim(); return `${m.period || ''} ${m.publisher || ''} ${m.title || id}`.trim(); };

function fillHeader() {
  fillHeader.books();
  $('#bookSel').onchange = (e) => selectBook(e.target.value);
  $('#printBtn').onclick = () => printBook();
  fillHeader.coders();
}
fillHeader.books = function () {
  const groups = [];
  S.cfg.books.forEach((id) => {
    const m = S.metas[id] || {};
    // 두 가지 틀: (1) 교육과정 (2) 출판사별 교과서
    const g = isCur(id) ? '교육과정' : (pubName(m.publisher) || '기타');
    let x = groups.find((y) => y.g === g); if (!x) groups.push(x = { g, ids: [] }); x.ids.push(id);
  });
  const ORDER = ['교육과정', '미래엔', '비상', '동아'];
  const rank = (g) => (ORDER.indexOf(g) < 0 ? 99 : ORDER.indexOf(g));
  groups.sort((a, b) => rank(a.g) - rank(b.g) || a.g.localeCompare(b.g));
  const key = (id) => { const m = S.metas[id] || {}; return `${m.period || ''} ${m.title || id}`; };
  groups.forEach((x) => x.ids.sort((a, b) => key(a).localeCompare(key(b), 'ko', { numeric: true })));
  $('#bookSel').innerHTML = groups.map((x) => `<optgroup label="${esc(x.g === '교육과정' ? '① 교육과정' : '② ' + x.g)}">${x.ids.map((id) => `<option value="${esc(id)}">${esc(bookLabel(id))}</option>`).join('')}</optgroup>`).join('') || '<option value="">(목록 없음)</option>';
};
fillHeader.coders = function () {
  const saved = ls.get('coder');
  $('#coderSel').innerHTML = '<option value="">선택하세요</option>' + S.cfg.coders.map((c) => `<option ${c === saved ? 'selected' : ''}>${esc(c)}</option>`).join('');
  S.coder = S.cfg.coders.includes(saved) ? saved : '';
  $('#coderSel').onchange = (e) => setCoder(e.target.value);
  if (!S.coder) showWho();
};

async function setCoder(name) {
  await flushSaves();
  S.coder = name; ls.set('coder', name); $('#coderSel').value = name;
  $('#who').classList.add('hidden');
  S.prog = {}; fillHeaderBooks();
  await loadMine(); renderAll();
  if (name && !ls.get('tourDone')) setTimeout(startTour, 400);
  loadProgress(true);
}
function fillHeaderBooks() { const v = S.book; const sel = $('#bookSel'); const save = sel.onchange; fillHeader.books(); sel.value = v || ''; sel.onchange = save; }
function showWho() {
  $('#whoList').innerHTML = S.cfg.coders.map((c) => `<button data-who="${esc(c)}">${esc(c)}</button>`).join('');
  $('#whoList').onclick = (e) => { const b = e.target.closest('[data-who]'); if (b) setCoder(b.dataset.who); };
  $('#who').classList.remove('hidden');
}
function bindTabs() {
  $('#tabs').onclick = (e) => {
    const t = e.target.dataset.tab; if (!t) return;
    document.querySelectorAll('#tabs button').forEach((b) => b.classList.toggle('on', b.dataset.tab === t));
    document.querySelectorAll('.tab').forEach((s) => s.classList.toggle('on', s.id === 'tab-' + t));
    if (t === 'compare') renderCompare();
    if (t === 'results') renderResults();
    if (t === 'groups') renderGroups();
    if (t === 'stats') renderStats();
    if (t === 'settings') renderSettings();
    if (t === 'agree') renderAgree();
    if (t === 'codebook') renderCodebook();
    if (t === 'code') renderAll();
  };
}

async function selectBook(id) {
  await flushSaves();
  S.book = id || null; S.sel = null; S.page = 0;
  if (id) ls.set('book', id);
  $('#bookSel').value = id || '';
  $('#who').classList.toggle('hidden', !!S.coder);
  S.units = []; S.unitsEtag = null; S.dirty.clear(); S.deleted.clear();
  const uP = id ? getStore(`books/${id}/units.json`) : null, mP = loadMine(); // 박스·내 코딩·비교 자료를 한 요청으로
  if (id) {
    const u = await uP;
    S.units = (u.data && u.data.units) || []; S.unitsEtag = u.etag;
    sortUnits();
  }
  await mP;
  const p = Number(ls.get('page:' + id)); if (p && S.metas[id] && p < S.metas[id].pages.length) S.page = p;
  renderAll();
  if ($('#tab-results').classList.contains('on')) renderResults();
  loadProgress(); // 3분이 지났을 때만 진행률 새로 받기
  prefetchPages(id);
}

// 책을 고르면 나머지 쪽 이미지를 뒤에서 3장씩 미리 받아 둠(지금 쪽 가까운 것부터). 다른 책으로 바꾸면 멈춤
async function prefetchPages(id) {
  const m = S.metas[id]; if (!m || !m.pages) return;
  const order = m.pages.map((pg, i) => [Math.abs(i - S.page), pg.file]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  let k = 0;
  const worker = async () => { while (k < order.length && S.book === id) { const f = order[k++]; try { await pageImage(id, f); } catch {} } };
  await new Promise((r) => setTimeout(r, 800)); // 지금 쪽이 먼저 뜨도록 잠깐 기다림
  await Promise.all([worker(), worker(), worker()]);
}

async function loadMine() {
  S.mine = { done: false, items: {} }; S.mineEtag = null;
  if (!S.book || !S.coder) return;
  const book = S.book, aP = getAllC(book, '').catch(() => null); // 내 코딩과 비교 자료를 한 요청으로
  const r = await getMine(book, S.coder);
  if (r.data) { S.mine = { done: false, items: {}, ...r.data }; S.mineEtag = r.etag; if (!(S.mine.doneV >= 2)) S.mine.done = false; } // 11/10: 4×3 기준으로 바꾸면서 예전 '완료'는 모두 해제(각자 다시 누름)
  S.mineSig = S.book + '|' + S.coder + '|' + JSON.stringify([S.mine.done, S.mine.items]);
  // 비교가 열린 목록이면 다른 두 사람 코딩을 받아 둠(세 명 불일치 표시용)
  S.others = null;
  try {
    const a = await aP;
    if (a && a.opened && a.data) S.others = Object.fromEntries(Object.entries(a.data).filter(([c]) => c !== S.coder).map(([c, d]) => [c, (d && d.items) || {}]));
  } catch {}
}
// 세 명 코딩 비교: 교육과정·미래엔만. 다른 부분('코드'·'소양')을 돌려줌.
// 내가 그 단위를 다른 두 사람보다 나중에 고쳤으면(=확인하고 수정함) 표시하지 않음
function disOf(u) {
  if (!S.others || !isRequired(u)) return null;
  if (!isCur() && pubName((S.metas[S.book] || {}).publisher) !== '미래엔') return null;
  const mine = S.mine.items[u.id];
  const others = Object.values(S.others).map((o) => o[u.id]);
  const all = [mine, ...others];
  if (all.some((it) => !it || !isDone(it))) return null;
  if ((mine.t || 0) > Math.max(...others.map((it) => it.t || 0))) return null;
  const cs = new Set(all.map((it) => [...codesOf(it)].sort().join('+')));
  const ls = new Set(all.map((it) => [...litsOf(it)].sort().join('+')));
  const parts = [cs.size > 1 ? '코드' : '', ls.size > 1 ? '소양' : ''].filter(Boolean);
  return parts.length ? parts : null;
}
const isDis = (u) => !!disOf(u);
// 교과서 글자를 읽어 찾은 것(요약만으로는 안 보이는 경우)
const RULE_HINTS = {
  m151a_006: "‘몇 세인지 말해 보자’ → 의사소통",
  m151b_007: '앞에 모둠 토의가 있음 → 의사소통 (6-2 #6 합의 메모)',
};
// 11/3 조 회의에서 사례로 정한 단위: code = 코드 묶음, lit = 소양 조건
const AGREED_CASES = {
  c22013: { code: 'R3' }, c09006: { code: 'R3' }, m092_097: { code: 'R3' }, m092_103: { code: 'R3' }, m151a_052: { code: 'R3' },
  c22016: { lit: '절차' }, c15007: { lit: '절차' }, m151a_004: { lit: '절차' }, d151b_012: { lit: '절차' }, c22015: { lit: '추론' },
  c22009: { lit: '절차' }, c22012: { lit: '절차' }, c09016: { lit: '추론' }, m092_077: { lit: '추론' },
  m153a_025: { code: 'R2+R3' }, m153b_029: { code: 'R2+R3' }, d153b_015: { code: 'R2+R3' }, m225_016: { code: 'I1+R3' }, d221e_011: { code: 'I1+R3' },
  m221_008: { lit: '의사소통' }, m222_000: { lit: '의사소통' }, d151d_000: { lit: '의사소통' },
};
const LIT_P = '통계·수학적 지식의 절차적 활용', LIT_R = '비판적 태도', LIT_C = '의사소통';
// 한 사람의 코딩이 조 합의와 다른 점: 이유 목록. 고치면 사라짐. 기준은 2차 합의(11/3) — 10/27에만 있던 규칙(설명하시오≠의사소통, 퍼센트=R3, 유용성=X)은 칠하지 않음
function agreeIssues(u, it) {
  if (!u || !it || !isDone(it)) return [];
  const cs = codesOf(it), ls = litsOf(it), has = (l) => ls.includes(l), t = u.summary || ''; // 교육과정 원문(orig)은 나눈 다른 문장까지 들어 있어 쓰지 않음
  const out = [], c = AGREED_CASES[u.id];
  if (c && c.code && [...cs].sort().join('+') !== c.code) out.push(`사례 합의(11/3): 코드 ${c.code}`);
  if (c && c.lit === '절차' && (!has(LIT_P) || has(LIT_R) || has(LITX))) out.push('사례 합의(11/3): 소양 절차');
  if (c && c.lit === '추론' && (!has(LIT_R) || has(LIT_P))) out.push('사례 합의(11/3): 소양 비판적 태도');
  if (c && c.lit === '의사소통' && !has(LIT_C)) out.push('사례 합의(11/3): 의사소통');
  const say = RULE_HINTS[u.id] || /말하|말해|이야기|토론|토의|발표/.test(t);
  if (!has(LIT_C) && say && !cs.includes('X')) out.push("'말하시오'(말하고·토론 포함)는 의사소통(11/3)");
  if (cs.length && cs.every((x) => /^[FP]/.test(x)) && !has(LIT_P) && !has(LIT_R)) out.push('F·P 단위도 소양은 절차, 판단이 들어가면 비판적 태도(11/3)');
  return [...new Set(out)];
}
// 내 코딩이 합의와 다른 점 (코딩 화면용)
function ruleOf(u) { if (!u || !isRequired(u)) return null; const r = agreeIssues(u, S.mine.items[u.id]); return r.length ? r : null; }
// 세 명이 모두 다르게 고른 부분('코드'·'소양'). 비교가 열린 목록만
function all3Of(u) {
  if (!S.others || !u || !isRequired(u)) return null;
  const all = [S.mine.items[u.id], ...Object.values(S.others).map((o) => o[u.id])];
  if (all.length < 3 || all.some((it) => !it || !isDone(it))) return null;
  const cs = new Set(all.map((it) => [...codesOf(it)].sort().join('+'))), ls = new Set(all.map((it) => [...litsOf(it)].sort().join('+')));
  const parts = [cs.size === all.length ? '코드' : '', ls.size === all.length ? '소양' : ''].filter(Boolean);
  return parts.length ? parts : null;
}
// 칠하기 우선순위: 주황(합의와 다름) > 노랑(세 명 모두 다름) > 회색(두 명만 같음)
const markCls = (u) => (ruleOf(u) ? 'rule' : all3Of(u) ? 'all3' : isDis(u) ? 'dis' : '');
const ruleTag = (u) => { const r = ruleOf(u); return r ? `<span class="ruletag" title="${esc(r.join(' / '))}">합의와 다름</span>` : ''; };
const all3Tag = (u) => { const d = all3Of(u); return d ? `<span class="all3tag">세 명 모두 다름(${d.join('·')})</span>` : ''; };
const disTag = (u) => { const d = disOf(u); return d && !all3Of(u) ? `<span class="distag">${d.join('·')} 다름</span>` : ''; };

function sortUnits() {
  if (isCur()) return;
  const m = S.metas[S.book] || {};
  // 두 단으로 된 쪽: 오른쪽 단(가운데보다 오른쪽에서 시작하는 좁은 박스)은 왼쪽 단 다음에 센다
  const twoCol = new Set();
  S.units.forEach((u) => { if (u.r[0] >= 0.48 && u.r[2] < 0.55) twoCol.add(u.page); });
  const col = (u) => (twoCol.has(u.page) && S.units.some((v) => v.page === u.page && v.r[0] + v.r[2] <= 0.55) && u.r[0] >= 0.48 && u.r[2] < 0.55 ? 1 : 0);
  S.units.sort((a, b) => a.page - b.page || col(a) - col(b) || Math.round(a.r[1] * 200) - Math.round(b.r[1] * 200) || a.r[0] - b.r[0] || (a.t || 0) - (b.t || 0));
}
const unitNo = (u) => S.units.indexOf(u) + 1;
// 분석 단위(11/10 결정): 교육과정은 원래 문장 하나, 교과서는 큰 과제 하나(괄호·①·⑴ 앞이 같고 같은 쪽이나 바로 다음 쪽)
function auMap(units, cur, pre = '') {
  const last = new Map(), au = new Map(); let gi = 0;
  [...units].sort((x, y) => (x.page || 0) - (y.page || 0)).forEach((u) => {
    // u.aug: '묶음' 탭에서 직접 정한 묶음 이름. 있으면 쪽이 떨어져 있어도 같은 과제
    // 11/13: 도입 질문(kind intro)은 같은 쪽의 '이름 + 번호'(생각해 봅시다 1·2 …)를 한 과제로 (같은 자료를 보고 답하는 문항)
    const tb = taskBase(u.task), introN = !cur && (u.kind || 'main') === 'intro' && /\s+\d+$/.test(tb || '');
    const base = u.aug ? '@' + u.aug : cur ? (u.orig || u.summary || u.id) : introN ? `${tb.replace(/\s+\d+$/, '')}@p${u.page}` : (tb || u.id);
    const pg = u.page || 0, prev = last.get(base);
    const key = prev && (cur || u.aug || pg - prev.page <= 1) ? prev.key : `${pre}#${++gi}`;
    last.set(base, { page: pg, key }); au.set(u.id, key);
  });
  return au;
}
// 코딩 화면용: 지금 목록의 단위 → 같은 분석 단위 형제들
function auNow() {
  const sig = S.book + '|' + S.units.map((u) => u.id + ':' + (u.task || '') + ':' + (u.orig || '') + ':' + u.page + ':' + (u.aug || '')).join(',');
  if (auNow.sig !== sig) {
    const m = auMap(S.units, isCur()), g = new Map();
    S.units.forEach((u) => { const k = m.get(u.id); if (!g.has(k)) g.set(k, []); g.get(k).push(u); });
    auNow.sig = sig; auNow.key = m; auNow.grp = g;
  }
  return auNow;
}
const sibsOf = (u) => (u ? auNow().grp.get(auNow().key.get(u.id)) || [u] : []);
const savedCells = (it) => (isCellDone(it) ? it.cells.filter(Boolean) : []);
const unionCells = (list) => { const set = new Set(list.flatMap((x) => savedCells(S.mine.items[x.id]))); if (set.size > 1) set.delete('X'); return CELL_ALL.filter((c) => set.has(c)); };
const auTitle = (u) => (isCur() ? (u.orig || u.summary || '') : (taskBase(u.task) || u.summary || ''));
const unitById = (id) => S.units.find((u) => u.id === id);

// ───────── 코딩 화면 ─────────
function renderAll() {
  const cur = isCur();
  document.querySelector('.code-layout').classList.toggle('cur', cur);
  renderPages(); renderPage(); renderCur(); renderPanel(); renderList(); renderDone();
}
function renderCur() {
  const V = $('#curView');
  if (!isCur()) { V.classList.add('hidden'); return; }
  V.classList.remove('hidden');
  const groups = [];
  S.units.forEach((u) => { let g = groups.find((x) => x.std === u.std); if (!g) groups.push(g = { std: u.std, list: [] }); g.list.push(u); });
  V.innerHTML = `<div class="cur-head"><b>${esc(bookName(S.book))}</b> <span class="hint">문장을 눌러 코딩 · Shift+클릭으로 여러 개 골라 합치기 · 오른쪽에서 문장 수정·나누기·추가</span></div>` +
    groups.map((g) => `<div class="cgroup"><div class="cstd">${esc(g.std || '(성취기준 없음)')}</div>${g.list.map((u) => {
      const it = S.mine.items[u.id] || {};
      const sb = sibsOf(u), first = sb.length > 1 && sb[0] === u;
      return `${first ? `<div class="au-head cur-au"><span>원래 문장 · 조각 ${sb.length}개</span><span class="s">${esc(u.orig || '')}</span><span class="c">${esc(unionCells(sb).join(' ')) || '·'}</span></div>` : ''}<div class="crow ${sb.length > 1 ? 'in-au' : ''} ${u.id === S.sel || S.multi.has(u.id) ? 'sel' : ''} ${markCls(u)}" data-id="${u.id}"><span class="cno">#${unitNo(u)}</span><span class="kind">${esc(u.task || '')}</span><span class="ctext">${esc(u.summary)}</span><span class="ccode">${ruleTag(u)}${all3Tag(u)}${disTag(u)}${markHtml(it)}</span></div>`;
    }).join('')}</div>`).join('');
  V.onclick = (e) => { const r = e.target.closest('.crow'); if (r) pick(r.dataset.id, e.shiftKey); };
}

function renderPages() {
  const m = S.metas[S.book];
  if (!m || !m.pages) { $('#pageList').innerHTML = ''; return; }
  $('#pageList').innerHTML = m.pages.map((p, i) => {
    const us = S.units.filter((u) => u.page === i);
    const todo = us.filter((u) => isRequired(u) && !isCellDone(S.mine.items[u.id])).length;
    return `<button data-i="${i}" class="${i === S.page ? 'on' : ''}">${esc(p.label)}<span class="cnt">${us.length}개${todo ? ' · 남음 ' + todo : us.length ? ' ✓' : ''}</span></button>`;
  }).join('');
  $('#pageList').onclick = (e) => { const b = e.target.closest('button'); if (b) goPage(+b.dataset.i); };
}

function goPage(i) {
  const m = S.metas[S.book]; if (!m || !m.pages || !m.pages.length) return;
  S.page = Math.max(0, Math.min(m.pages.length - 1, i));
  ls.set('page:' + S.book, S.page);
  renderPages(); renderPage();
}

async function renderPage() {
  const m = S.metas[S.book];
  const has = m && m.pages && m.pages.length;
  $('.vtool').classList.toggle('hidden', isCur());
  $('#stageWrap').classList.toggle('hidden', isCur());
  $('#noPage').classList.toggle('hidden', !!has || isCur());
  $('#stage').classList.toggle('hidden', !has);
  if (!has) { $('#pageLabel').textContent = ''; return; }
  const p = m.pages[S.page];
  $('#pageLabel').textContent = `${p.label}쪽 (${S.page + 1}/${m.pages.length})`;
  const wrapW = $('#stageWrap').clientWidth - 28;
  $('#stage').style.width = Math.round(Math.min(wrapW, 1000) * S.zoom) + 'px';
  $('#stage').classList.toggle('editing', S.edit || S.draw);
  $('#addBox').classList.toggle('primary', S.draw);
  $('#zoomLabel').textContent = Math.round(S.zoom * 100) + '%';
  renderBoxes();
  const want = S.page, wantBook = S.book;
  try {
    const url = await pageImage(S.book, p.file);
    if (want === S.page && wantBook === S.book) $('#pageImg').src = url;
  } catch { $('#pageImg').removeAttribute('src'); toast('쪽 이미지를 불러오지 못했습니다'); }
  // 다음 쪽 미리 받기
  if (m.pages[S.page + 1]) pageImage(S.book, m.pages[S.page + 1].file).catch(() => {});
}

function boxLabel(u) {
  const it = S.mine.items[u.id] || {};
  const k = u.kind || 'main';
  const cs = isCellDone(it) ? it.cells.join(' ') : ''; // 11/11: 박스 번호표에 4×3 칸을 보여 줌(쪽 단위로 훑어 검토)
  const extra = `${k !== 'main' ? ' ' + KINDS[k] : ''}${cs ? ' · ' + cs : codeStr(it) ? ' · ' + codeStr(it) : ''}`;
  return `${unitNo(u)}${extra || litsOf(it).length ? `<span class="tc">${esc(extra)}${cs ? '' : litBadges(it)}</span>` : ''}`;
}

function renderBoxes() {
  if (isCur()) { $('#boxes').innerHTML = ''; return; }
  const onPage = S.units.filter((u) => u.page === S.page);
  const sel0 = S.sel ? sibsOf(unitById(S.sel)).filter((x) => x.id !== S.sel) : [];
  const html = onPage.map((u, i) => {
    const it = S.mine.items[u.id] || {};
    // 행 나누기로 겹친 박스는 번호표를 옆으로 비켜 표시
    const shift = onPage.slice(0, i).filter((v) => Math.abs(v.r[1] - u.r[1]) < 0.012 && Math.abs(v.r[0] + v.r[2] - u.r[0] - u.r[2]) < 0.012).length;
    const cls = ['box', isCellDone(it) ? 'coded' : codesOf(it).length || litsOf(it).length || cellsOf(it).cells.length ? 'partial' : '', !isRequired(u) ? 'optional' : '', u.id === S.sel || S.multi.has(u.id) ? 'sel' : sel0.includes(u) ? 'sib' : '', '', markCls(u)].join(' ');
    const [x, y, w, h] = u.r;
    // 작은 박스가 큰 박스 위에 오게 (겹친 소문항도 누를 수 있게)
    const z = 10 + Math.max(0, 1000 - Math.round(w * h * 1000));
    return `<div class="${cls}" data-id="${u.id}" style="left:${x * 100}%;top:${y * 100}%;width:${w * 100}%;height:${h * 100}%;z-index:${z}"><span class="tag" style="margin-left:${shift * 24}px">${boxLabel(u)}</span><span class="handle"></span></div>`;
  }).join('');
  $('#boxes').innerHTML = html;
}

function pick(id, shift) {
  if (shift && S.sel) {
    if (S.multi.size === 0) S.multi.add(S.sel);
    S.multi.has(id) ? S.multi.delete(id) : S.multi.add(id);
    if (!S.multi.size) S.multi.add(id);
    S.sel = S.multi.has(id) ? id : [...S.multi][0];
    renderBoxes(); renderPanel(); renderList(); renderCur();
    return;
  }
  select(id);
}
function select(id, scroll = true) {
  S.sel = id; S.multi = new Set(id ? [id] : []);
  const u = unitById(id);
  if (u && u.page !== S.page) { S.page = u.page; ls.set('page:' + S.book, S.page); renderPages(); renderPage(); }
  else renderBoxes();
  renderPanel(); renderList(); renderCur();
  if (scroll && u) {
    const el = $(`.box[data-id="${id}"]`);
    if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    const row = $(`.unit-list .row[data-id="${id}"]`);
    if (row) row.scrollIntoView({ block: 'nearest' });
    const cr = $(`#curView .crow[data-id="${id}"]`);
    if (cr) cr.scrollIntoView({ block: 'nearest' });
  }
}
function goNextTodo() {
  const i = S.units.findIndex((u) => u.id === S.sel);
  const after = S.units.slice(i + 1).concat(S.units.slice(0, i + 1));
  const next = after.find((u) => isRequired(u) && !isCellDone(S.mine.items[u.id]));
  if (!next) { toast('이 목록의 필수 단위를 모두 했어요! 오른쪽 아래 \'코딩 완료\'를 눌러 주세요.', 3500); step(1); return; }
  select(next.id);
}
function step(d) {
  const list = visibleUnits(); if (!list.length) return;
  let i = list.findIndex((u) => u.id === S.sel);
  i = i < 0 ? 0 : Math.max(0, Math.min(list.length - 1, i + d));
  select(list[i].id);
}
const visibleUnits = () => S.units.filter((u) => u.id === S.sel || ((!$('#onlyTodo').checked || (isRequired(u) && !isCellDone(S.mine.items[u.id])))));

const TOUCH = !!(window.matchMedia && matchMedia('(hover: none)').matches);
// 태블릿·폰만 처음부터 터치로 봄(아이패드는 키보드가 붙으면 hover가 있다고 나와서 따로 확인). 터치 화면 노트북은 마우스로 시작
const HASTOUCH = TOUCH || /iPad|iPhone|Android/i.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && (navigator.maxTouchPoints || 0) > 1);
let LASTPT = HASTOUCH ? 'touch' : 'mouse';
const isTouch = () => LASTPT === 'touch' || LASTPT === 'pen';
const markTouch = () => { if (!document.body.classList.contains('touch')) { document.body.classList.add('touch'); if (S.book) renderPage(); } };
document.addEventListener('pointerdown', (e) => {
  const was = isTouch(); LASTPT = e.pointerType || 'mouse';
  if (isTouch()) markTouch();
  else if (document.body.classList.contains('touch') && !TOUCH) { document.body.classList.remove('touch'); if (S.book) renderPage(); } // 마우스를 쓰면 다시 컴퓨터 화면으로
  if (was !== isTouch() && S.book) setTimeout(renderPanel, 0); // 안내 문구 바꾸기
}, true);
if (HASTOUCH) document.addEventListener('DOMContentLoaded', markTouch);
document.addEventListener('touchstart', (e) => {
  if (e.target.closest && e.target.closest('[data-code]')) return;
  $('#tip').classList.add('hidden'); S.tipCode = null;
  document.querySelectorAll('[data-code].peek').forEach((x) => x.classList.remove('peek'));
}, { passive: true });
function renderPanel() {
  $('#tip').classList.add('hidden'); S.tipCode = null;
  const u = unitById(S.sel);
  const P = $('#unitPanel');
  if (!S.book) { P.innerHTML = '<p class="hint">설정 탭에서 교과서를 먼저 등록하세요.</p>'; return; }
  if (!u && window.innerWidth <= 760 && S.units.length && !renderPanel.auto) {
    // 폰: 목록이 안 보이니 남은 단위 하나를 바로 고름
    renderPanel.auto = true;
    const n = S.units.find((x) => isRequired(x) && !isCellDone(S.mine.items[x.id])) || S.units[0];
    select(n.id); renderPanel.auto = false; return;
  }
  if (!u) {
    P.innerHTML = `<p class="hint">왼쪽 쪽 이미지에서 박스를 누르거나, 아래 목록에서 분석 단위를 고르세요.<br><br>
      <b>단축키</b> ↓ 또는 J: 다음 단위 · ↑ 또는 K: 이전 단위${S.edit ? ' · Delete: 박스 삭제' : ''}</p>`;
    return;
  }
  if (S.multi.size > 1) {
    const sel = S.units.filter((x) => S.multi.has(x.id));
    P.innerHTML = `<div class="u-head"><span class="num">${sel.length}개 선택</span><span class="nav"><button id="mClear">선택 해제</button></span></div>
      <p class="hint">순차적인 하위 문항처럼 하나의 과제로 셀 것들을 합칩니다. 첫 번째(#${unitNo(sel[0])})가 남고 나머지는 지워지며, 지워지는 단위에 입력된 코드도 함께 사라집니다.</p>
      <ul class="msel">${sel.map((x) => `<li>#${unitNo(x)} ${esc(where(S.book, x))} · ${esc(x.summary || x.task)}</li>`).join('')}</ul>
      <div class="unit-tools"><button id="mMerge" class="primary">하나로 합치기</button><button id="mDel" class="danger">모두 삭제</button></div>`;
    $('#mClear').onclick = () => { S.multi = new Set([S.sel]); renderAll(); };
    $('#mMerge').onclick = () => mergeUnits(sel);
    $('#mDel').onclick = () => deleteUnits(sel);
    return;
  }
  const it = S.mine.items[u.id] || {};
  const m = S.metas[S.book];
  if (P.dataset.uid !== u.id) { P.scrollTop = 0; P.dataset.uid = u.id; }
  const stages = [];
  codeList().forEach((c) => { let s = stages.find((x) => x.stage === c.stage); if (!s) stages.push(s = { stage: c.stage, codes: [] }); s.codes.push(c); });
  const opt = (list, v) => ['', ...list].map((x) => `<option ${x === (v || '') ? 'selected' : ''} value="${esc(x)}">${esc(x || '—')}</option>`).join('');
  const canCode = !!S.coder;

  const reqHere = isRequired(u);
  const ruleWhy = u ? ruleOf(u) : null;
  const statusTxt = !canCode ? '' : isCellDone(it) ? '✓ 이 단위는 다 했어요(4×3 칸 저장됨)' : cellsOf(it).cells.length ? '4×3 칸이 아직 저장 전이에요 — 칸을 누르거나 \'이대로 저장\'을 눌러 주세요' : codesOf(it).length ? '② 통계적 소양을 골라 주세요(미완료)' : litsOf(it).length ? '① 코드를 골라 주세요' : reqHere ? '① 코드와 ② 소양을 고르세요' : '이 유형은 코딩이 선택이에요';
  P.innerHTML = `
    <div class="u-head">
      <span class="num">#${unitNo(u)}</span>
      <span class="kind ${u.kind === 'main' || !u.kind ? 'main' : ''}">${KINDS[u.kind || 'main']}</span>
      <span class="hint">${esc(where(S.book, u))}</span>
      <span class="nav"><button id="uPrev" title="이전 단위 (↑ 키)">↑</button><button id="uNext" title="다음 단위 (↓ 키)">↓</button></span>
    </div>
    ${(() => { const sb = sibsOf(u); if (sb.length < 2) return ''; const un = unionCells(sb); return `<div class="au-box"><div class="au-h">${isCur() ? '원래 문장' : '큰 과제'} <b>${esc(auTitle(u))}</b> <span class="hint">· ${isCur() ? '조각' : '하위 문항'} ${sb.length}개를 분석할 때 하나로 셈</span></div>
      ${sb.map((x) => { const c = savedCells(S.mine.items[x.id]); return `<button class="au-row ${x.id === u.id ? 'on' : ''}" data-au="${x.id}"><span class="au-no">#${unitNo(x)}</span><span class="au-s">${esc(isCur() ? x.summary : (x.task || '') + ' ' + (x.summary || ''))}</span><span class="au-c">${c.length ? esc(c.join(' ')) : '<span class="hint">아직</span>'}</span></button>`; }).join('')}
      <div class="au-sum">과제 합계 <b>${un.length ? esc(un.join(' ')) : '—'}</b> <span class="hint">(분석 단위 집계에 들어가는 값)</span></div></div>`; })()}
    <details class="meta-box" ${S.metaOpen ? 'open' : ''}>
      <summary><span class="summ">${esc(u.summary || u.task || '(요약 없음)')}</span><span class="edit-link">박스 정보 고치기</span></summary>
      <p class="hint" style="margin:6px 0">박스 정보는 세 명이 함께 씁니다. 고치면 모두에게 반영돼요.</p>
      ${isCur() ? `<div class="meta-grid">
        <label>성취기준</label><select data-f="std">${opt([...new Set([...S.units.map((x) => x.std).filter(Boolean), ...S.cfg.stdList.filter((x) => x !== '기타'), '공통'])], u.std)}</select>
        <label>출처</label><select data-f="task">${opt([...new Set([...S.units.map((x) => x.task).filter(Boolean), '성취기준', '해설', '교수·학습 유의사항'])], u.task)}</select>
        <label>의미 단위</label><textarea data-f="summary" rows="2">${esc(u.summary)}</textarea>
      </div>
      ${u.orig ? `<div class="meta-ro">원문: ${esc(u.orig)}</div>` : ''}` : `<div class="meta-grid">
        <label>유형</label><select data-f="kind">${Object.entries(KINDS).map(([k, v]) => `<option value="${k}" ${k === (u.kind || 'main') ? 'selected' : ''}>${v}</option>`).join('')}</select>
        <label>발문 요약</label><input data-f="summary" value="${esc(u.summary)}">
        <label>과제 번호</label><input data-f="task" value="${esc(u.task)}">
        <label>위치</label><select data-f="pos">${opt(S.cfg.positions, u.pos)}</select>
        <label>성취기준</label><select data-f="std">${opt([...new Set([...S.units.map((x) => x.std).filter(Boolean), ...S.cfg.stdList])], u.std)}</select>
      </div>`}
      <div class="meta-ce"><span class="hint">내용 요소 ${Array.isArray(u.ce) && u.ce.length ? '' : '(자동)'}</span>
        <div class="chips">${S.cfg.contentElements.map((c) => `<button data-uce="${esc(c)}" class="${unitCE(u).includes(c) ? 'on' : ''}">${esc(c)}</button>`).join('')}</div></div>
      <div class="unit-tools">
        <button id="uSplit" title="한 발문에 행동이 여럿일 때 같은 자리에 행을 하나 더 만듭니다">행 나누기</button>
        ${isCur() ? '<button id="uAdd">아래에 문장 추가</button>' : ''}
        <button id="uDel" class="danger">${isCur() ? '문장' : '박스'} 삭제</button>
        <span class="hint">여러 개 합치기: Shift+클릭</span>
      </div>
    </details>
    ${!canCode ? '<p class="hint" style="color:var(--bad)">위에서 내 이름을 먼저 고르세요.</p>' : `
    ${S.mine.done ? `<p class="lock-note">✓ 완료한 목록이라 코드를 바꿀 수 없어요. 고치려면 오른쪽 아래 '완료 취소'를 누르세요.</p>` : ''}
    <div class="${S.mine.done ? 'locked' : ''}">
    ${ruleWhy ? `<div class="rulebox">조 합의와 다름: ${esc(ruleWhy.join(' · '))}</div>` : ''}${all3Of(u) ? `<div class="all3box">세 명이 모두 다르게 고름(${esc(all3Of(u).join('·'))}) · 회의에서 정할 단위</div>` : ''}
    ${(() => { const cv = cellsOf(it); return `<div class="step"><span class="stepn ${cv.src === '저장' || cv.src === '자동' ? 'ok' : ''}">${cv.src === '저장' || cv.src === '자동' ? '✓' : '⊞'}</span>4×3 칸 <span class="opt">시험</span><span class="hint step-hint">여러 개 가능 · 아래 ①②를 고르면 자동으로 채워져요</span></div>
    <div class="cell-src src-${cv.src}">${esc(CELL_SRC_TXT[cv.src])}${(cv.src === '바로' || cv.src === '추정' || cv.src === '없음') && cv.cells.length ? ' <button id="cellKeep">이대로 저장</button>' : ''}${cv.src === '저장' ? ' <button id="cellReset">①② 기준으로 되돌리기</button>' : ''}</div>
    <table class="cell-grid"><tr><th></th>${CELL_COLS.map(([c, n]) => `<th>${esc(n)}</th>`).join('')}</tr>
    ${CELL_ROWS.map(([r, rn]) => `<tr><th>${esc(rn)}</th>${CELL_COLS.map(([c]) => { const k = r + c; return CELL_OFF.has(k) ? '<td class="off">—</td>' : `<td><button data-cell="${k}" class="${cv.cells.includes(k) ? (cv.src === '저장' || cv.src === '자동' ? 'on' : 'auto') : ''}">${k}</button></td>`; }).join('')}</tr>`).join('')}<tr><td colspan="4"><button data-cell="X" class="cellx ${cv.cells.includes('X') ? (cv.src === '저장' || cv.src === '자동' ? 'on' : 'auto') : ''}">해당 없음</button></td></tr></table>`; })()}
    <div class="step"><span class="stepn ${codesOf(it).length ? 'ok' : ''}">${codesOf(it).length ? '✓' : '1'}</span>문제해결 코드 ${(disOf(u) || []).includes('코드') ? '<span class="distag">세 명 다름</span>' : ''}${reqHere ? '<span class="req">필수</span>' : '<span class="opt">선택</span>'}<span class="hint step-hint">${isTouch() ? '여러 개 가능 · 꾸욱 누르면 설명' : '여러 개 가능 · 올리면 설명'}</span></div>
    <div class="code-grid">${stages.map((s) => `<div class="st" style="color:${stageColor(s.codes[0].code)}">${esc(s.stage.split(' ')[0])}</div>
      <div class="codes">${s.codes.map((c) => `<button data-code="${esc(c.code)}" class="${codesOf(it).includes(c.code) ? 'on' : (c.code !== 'X' && codesOf(it).includes('X') ? 'xoff' : '')}" style="${codesOf(it).includes(c.code) ? `background:${stageColor(c.code)};border-color:${stageColor(c.code)}` : ''}"><b>${c.code === 'X' && codesOf(it).includes('X') ? '✕ ' : ''}${esc(c.code)}</b>${esc(c.name)}</button>`).join('')}</div>`).join('')}</div>
    <div class="step"><span class="stepn ${litsOf(it).length ? 'ok' : ''}">${litsOf(it).length ? '✓' : '2'}</span>통계적 소양 ${(disOf(u) || []).includes('소양') ? '<span class="distag">세 명 다름</span>' : ''}${reqHere ? '<span class="req">필수</span>' : '<span class="opt">선택</span>'}<span class="hint step-hint">해당하는 것 모두 · 요소마다 따로 판단</span></div>
    <div class="lit-grid">${litList().map((c) => `<button data-lit="${esc(c)}" class="${litsOf(it).includes(c) ? 'on' : (c !== LITX && litsOf(it).includes(LITX) ? 'xoff' : '')} ${c === LITX ? 'litx' : ''}" title="${esc(LIT_DESC[c] || '')}"><b>${c === LITX ? (litsOf(it).includes(LITX) ? '<i class="cb">✕</i>' : '') : `<i class="cb">${litsOf(it).includes(c) ? '☑' : '☐'}</i>`}${litBadge(c)} ${esc(litShort(c))}</b><span>${esc(LIT_DESC[c] || '')}</span></button>`).join('')}</div>
    <textarea id="cMemo" rows="1" class="memo" placeholder="메모 (선택) — 판단 근거나 헷갈린 점" ${S.mine.done ? 'disabled' : ''}>${esc(it.memo)}</textarea>
    </div>
    <div class="next-row"><span class="status ${isDone(it) ? 'ok' : ''}">${statusTxt}</span><button id="goNext" class="primary">다음 ▶</button></div>`}
  `;
  P.querySelector('.meta-box').ontoggle = (e) => { S.metaOpen = e.target.open; };
  P.querySelectorAll('[data-uce]').forEach((b) => b.onclick = () => {
    const ce = new Set(unitCE(u)); ce.has(b.dataset.uce) ? ce.delete(b.dataset.uce) : ce.add(b.dataset.uce);
    u.ce = [...ce]; markDirty(u); renderPanel();
  });
  if ($('#goNext')) $('#goNext').onclick = goNextTodo;
  P.querySelectorAll('[data-au]').forEach((b) => b.onclick = () => select(b.dataset.au));

  $('#uPrev').onclick = () => step(-1);
  $('#uNext').onclick = () => step(1);
  P.querySelectorAll('[data-f]').forEach((el) => el.onchange = () => {
    if (isCur() && el.dataset.f === 'summary') { u.summary = el.value; markDirty(u); renderCur(); renderList(); return; }
    u[el.dataset.f] = el.value; markDirty(u);
    if (el.dataset.f === 'kind') { renderBoxes(); renderPanel(); }
    renderList();
  });
  $('#uSplit').onclick = () => splitUnit(u); $('#uDel').onclick = () => deleteUnit(u);
  if ($('#uAdd')) $('#uAdd').onclick = () => addCurUnit(u);
  if (!canCode) return;
  P.querySelectorAll('[data-code]').forEach((b) => {
    const showTip = (el = b) => {
      const t = $('#tip'), r = el.getBoundingClientRect();
      t.innerHTML = codeHelp(b.dataset.code); t.classList.remove('hidden');
      const w = t.offsetWidth, h = t.offsetHeight;
      t.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left)) + 'px';
      t.style.top = (r.bottom + 6 + h > window.innerHeight - 8 ? Math.max(8, r.top - h - 6) : r.bottom + 6) + 'px';
    };
    // 터치: 꾸욱(0.5초) 누르면 설명만 보고 선택은 안 함
    let lp = null;
    b.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') return;
      b.dataset.lp = '';
      lp = setTimeout(() => { b.dataset.lp = '1'; showTip(); }, 500);
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => b.addEventListener(ev, () => clearTimeout(lp)));
    b.oncontextmenu = (e) => e.preventDefault();
    b.onclick = () => {
      if (b.dataset.lp === '1') { b.dataset.lp = ''; return; }
      // 해당 없음(X)을 고르면 나머지가 풀리고, 다른 코드를 고르면 X가 풀림
      const v = b.dataset.code; let set = new Set(codesOf(it));
      if (v === 'X') set = set.has('X') ? new Set() : new Set(['X']);
      else { set.delete('X'); set.has(v) ? set.delete(v) : set.add(v); }
      const order = codeList().map((c) => c.code); const codes = [...set].sort((a, c) => order.indexOf(a) - order.indexOf(c));
      const code = b.dataset.code;
      setItem(u.id, autoCellPatch(it, { codes, code: codes[0] || '' }));
    };
    // 마우스를 올리면 버튼 바로 밑에 설명
    b.onmouseenter = () => { if (!isTouch()) showTip(); };
    b.onmouseleave = () => { if (!isTouch()) $('#tip').classList.add('hidden'); };
  });
  P.querySelectorAll('[data-lit]').forEach((b) => b.onclick = () => {
    // 해당 없음을 고르면 나머지가 풀리고, 세 요소 중 하나를 고르면 해당 없음이 풀림
    const v = b.dataset.lit, cur = litsOf(it);
    let next;
    if (v === LITX) next = cur.includes(LITX) ? [] : [LITX];
    else { const set = new Set(cur.filter((x) => x !== LITX)); set.has(v) ? set.delete(v) : set.add(v); next = litList().filter((x) => set.has(x)); }
    setItem(u.id, autoCellPatch(it, { lits: next }));
  });
  P.querySelectorAll('[data-cell]').forEach((b) => b.onclick = () => {
    const set = new Set(cellsOf(it).cells); const k = b.dataset.cell;
    if (k === 'X') { const had = set.has('X'); set.clear(); if (!had) set.add('X'); } else { set.delete('X'); set.has(k) ? set.delete(k) : set.add(k); }
    setItem(u.id, { cells: CELL_ALL.filter((x) => set.has(x)), cellsManual: true });
  });
  if ($('#cellKeep')) $('#cellKeep').onclick = () => setItem(u.id, { cells: cellsOf(it).cells });
  if ($('#cellReset')) $('#cellReset').onclick = () => { const n = { ...(S.mine.items[u.id] || {}) }; delete n.cells; delete n.cellsManual; S.mine.items[u.id] = n; setItem(u.id, autoCellPatch(n, {})); };
  $('#cMemo').oninput = (e) => setItem(u.id, { memo: e.target.value }, false);
}

function renderList() {
  const list = visibleUnits();
  const m = S.metas[S.book];
  const req = S.units.filter(isRequired);
  const done = req.filter((u) => isCellDone(S.mine.items[u.id])).length;
  if (S.book) { S.prog[S.book] = { ...(S.prog[S.book] || {}), done, total: req.length }; updateBookOption(S.book); }
  const dis = S.others ? req.filter(isDis).length : 0, a3 = S.others ? req.filter((u) => all3Of(u)).length : 0, rul = req.filter((u) => ruleOf(u)).length;
  $('#progress').textContent = S.units.length ? `코딩 ${done}/${req.length} · 합의와 다름 ${rul}${S.others ? ` · 세 명 모두 다름 ${a3} · 다름 ${dis}` : ''}` : '';
  let lastAu = null;
  $('#unitList').innerHTML = list.map((u) => {
    const it = S.mine.items[u.id] || {};
    const sb = sibsOf(u), ak = auNow().key.get(u.id), head = sb.length > 1 && ak !== lastAu;
    lastAu = ak;
    const hh = head ? `<div class="au-head" data-id="${sb[0].id}"><span>${isCur() ? '문장' : '과제'}</span><span class="s">${esc(auTitle(u))} · ${sb.length}개</span><span class="c">${esc(unionCells(sb).join(' ')) || '·'}</span></div>` : '';
    return hh + `<div class="${sb.length > 1 ? 'in-au ' : ''}row ${u.id === S.sel || S.multi.has(u.id) ? 'sel' : ''} ${isRequired(u) ? '' : 'opt'} ${markCls(u)}" data-id="${u.id}">
      <span>#${unitNo(u)}</span><span>${esc(isCur() ? (u.std || '').replace('9수', '') : (m && m.pages[u.page] ? m.pages[u.page].label + '쪽' : ''))}</span>
      <span class="s">${u.kind && u.kind !== 'main' ? `[${KINDS[u.kind]}] ` : ''}${esc(u.summary || u.task || '(요약 없음)')}</span>
      <span class="c">${ruleTag(u)}${all3Tag(u)}${disTag(u)}${markHtml(it, isRequired(u) ? '·' : '')}</span></div>`;
  }).join('') || '<p class="hint" style="padding:8px">분석 단위가 없습니다.</p>';
  $('#unitList').onclick = (e) => { const r = e.target.closest('.row, .au-head'); if (r) pick(r.dataset.id, e.shiftKey); };
}

function renderDone() {
  const b = $('#doneBtn');
  b.disabled = !S.coder || !S.book;
  const left = S.units.filter((u) => isRequired(u) && !isCellDone(S.mine.items[u.id])).length;
  b.textContent = S.mine.done ? '✓ 완료함 · 누르면 완료 취소' : left ? `코딩 완료 (${left}개 남음)` : '모두 했어요 → 코딩 완료 누르기';
  b.classList.toggle('ready', !S.mine.done && !left && S.units.length > 0);
  b.classList.toggle('done', !!S.mine.done);
}

// ───────── 내 코딩 저장 ─────────
let mineTimer = null;
function setItem(id, patch, rerender = true) {
  if (S.mine.done) { toast("완료한 목록이에요. 고치려면 오른쪽 아래 '완료 취소'를 먼저 누르세요."); return; }
  const cur = S.mine.items[id] || {};
  S.mine.items[id] = { ...cur, ...patch, t: Date.now() };
  scheduleMine();
  if (rerender) { renderPanel(); renderBoxes(); renderList(); renderPages(); renderCur(); renderDone(); }
}
const SAVE_DELAY = 8000; // 자동 저장 간격(ms): 저장소 쓰기 횟수를 줄이려고 길게
function scheduleMine() { saveState('저장 대기…'); clearTimeout(mineTimer); mineTimer = setTimeout(() => { mineTimer = null; saveMine(); }, SAVE_DELAY); }

// 11/6: 내 코딩 전체에서 칸을 직접 고르지 않았고 ①②로 정할 수 있는 단위(바로·추정·없음)의 칸을 한꺼번에 저장. ①② 값은 안 바꿈
// 내 코딩을 CSV로 한꺼번에 넣기. CSV 열: 목록ID, 단위ID, 4×3 칸(공백으로), 메모
async function importCells(file) {
  const rows = parseCSV(await file.text()); const head = rows.shift() || [];
  const ci = (re) => head.findIndex((h) => re.test(h));
  const iB = ci(/목록|book/i), iU = ci(/단위ID|^id$/i), iC = ci(/칸|cells/i), iM = ci(/메모|memo/i);
  if (iU < 0 || iC < 0) { toast('열 이름을 확인하세요: 목록ID, 단위ID, 4×3 칸'); return; }
  const by = new Map();
  rows.forEach((r) => { const id = (r[iU] || '').trim(); if (!id) return; const b = iB >= 0 ? (r[iB] || '').trim() : ''; if (!by.has(b)) by.set(b, []); by.get(b).push({ id, cells: String(r[iC] || '').trim().split(/\s+/).filter(Boolean), memo: iM >= 0 ? r[iM] || '' : '' }); });
  const keep = confirm(`${S.coder} 이름으로 ${rows.length}단위를 넣어요.\n\n이미 내가 4×3 칸을 직접 저장한 단위는 그대로 둘까요?\n[확인] 내가 한 것은 그대로 두고 빈 단위만 채움\n[취소] 다음 질문으로`);
  if (!keep && !confirm('파일 내용으로 내 칸을 모두 덮어쓸까요? (취소하면 아무것도 안 바꿔요)')) return;
  if (mineTimer) { clearTimeout(mineTimer); mineTimer = null; await saveMine(); }
  let put = 0, skip = 0, miss = 0, excl = 0;
  const books = by.has('') ? S.cfg.books : [...by.keys()].filter((b) => S.cfg.books.includes(b));
  for (const id of books) {
    const list = by.get(id) || by.get('') || [];
    try {
      const u = ((await getStore(`books/${id}/units.json`)).data || {}).units || []; const ids = new Set(u.map((x) => x.id));
      const r = await api(`/api/codings?book=${encodeURIComponent(id)}&coder=${encodeURIComponent(S.coder)}`);
      const data = r.data || { items: {} }; data.items ||= {}; let n = 0;
      for (const x of list) {
        if (!ids.has(x.id)) { if (!by.has('')) miss++; continue; }
        const it = data.items[x.id] || {};
        if (keep && it.cellsManual && Array.isArray(it.cells) && it.cells.length) { skip++; continue; }
        let cells = x.cells.filter((c) => CELL_ALL.includes(c));
        if (x.cells.includes('제외')) { cells = ['X']; excl++; }
        if (!cells.length) continue;
        data.items[x.id] = { ...it, cells: CELL_ALL.filter((c) => cells.includes(c)), cellsManual: true, memo: x.memo || it.memo || '', t: Date.now() }; n++;
      }
      if (!n) continue;
      const w = await api(`/api/codings?book=${encodeURIComponent(id)}&coder=${encodeURIComponent(S.coder)}`, { method: 'PUT', body: JSON.stringify({ data: { ...data, coder: S.coder, updated: Date.now() }, etag: r.etag }) });
      if (!w.ok) { toast(`${id} 저장 실패 — 다시 해 주세요`); continue; }
      put += n;
    } catch (e) { toast(`${id} 저장 실패: ${e.message}`); }
  }
  await loadMine(); renderAll(); loadProgress(true);
  toast(`넣음 ${put}단위${skip ? ` · 내가 한 것 그대로 ${skip}` : ''}${excl ? ` · 분석 제외 ${excl}(해당 없음 칸으로)` : ''}${miss ? ` · 사이트에 없는 단위 ${miss}` : ''} — 목록마다 '코딩 완료'는 직접 눌러 주세요`, 6000);
}
async function bulkSaveCells() {
  if (!S.coder) { toast('내 이름을 먼저 고르세요'); return; }
  if (!confirm(`${S.coder} 코딩 전체(모든 목록)에서 ①②로 칸을 정할 수 있는 단위의 4×3 칸을 저장할까요?\n①② 값과 직접 고른 칸은 그대로 두고, 칸을 정할 수 없는 단위(단계·소양 둘 다 여러 개)는 비워 둡니다.`)) return;
  if (mineTimer) { clearTimeout(mineTimer); mineTimer = null; await saveMine(); }
  let saved = 0, left = 0, books = 0;
  for (const id of S.cfg.books) {
    try {
      const r = await api(`/api/codings?book=${encodeURIComponent(id)}&coder=${encodeURIComponent(S.coder)}`);
      if (!r.data || !r.data.items) continue;
      const items = r.data.items; let n = 0;
      for (const [k, it] of Object.entries(items)) {
        if (!it || it.cellsManual) continue; // 직접 고른 칸만 건너뜀, 자동 칸은 다시 계산
        if (!codesOf(it).length && !litsOf(it).length) continue;
        const d = deriveCells(it);
        if (d.src === '다시') { left++; if (Array.isArray(it.cells)) { const x = { ...it }; delete x.cells; items[k] = x; n++; } continue; }
        if (JSON.stringify(it.cells) === JSON.stringify(d.cells)) continue;
        items[k] = { ...it, cells: d.cells }; n++;
      }
      if (!n) continue;
      const w = await api(`/api/codings?book=${encodeURIComponent(id)}&coder=${encodeURIComponent(S.coder)}`, { method: 'PUT', body: JSON.stringify({ data: { ...r.data, updated: Date.now() }, etag: r.etag }) });
      if (!w.ok) { toast(`${id} 저장 실패 — 다시 눌러 주세요`); continue; }
      saved += n; books++;
    } catch (e) { toast(`${id} 저장 실패: ${e.message}`); }
  }
  await loadMine(); renderAll();
  toast(`칸 저장 ${saved}단위(${books}개 목록) · 다시 골라야 하는 단위 ${left}개`);
}
async function saveMine(retry = true) {
  if (!S.coder || !S.book) return;
  const sig = S.book + '|' + S.coder + '|' + JSON.stringify([S.mine.done, S.mine.items]);
  if (retry && sig === S.mineSig) { saveState('저장됨'); return; } // 바뀐 게 없으면 저장 안 함
  const data = { ...S.mine, framework: S.cfg.activeFramework, coder: S.coder, updated: Date.now() };
  try {
    const r = await api(`/api/codings?book=${encodeURIComponent(S.book)}&coder=${encodeURIComponent(S.coder)}`, { method: 'PUT', body: JSON.stringify({ data, etag: S.mineEtag }) });
    if (r.ok) { S.mineEtag = r.etag; S.mineSig = sig; ckSet('m:' + S.book + '|' + S.coder, JSON.parse(JSON.stringify(data)), r.etag); saveState('저장됨 ' + new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })); return; }
    // 다른 탭에서 저장한 경우: 항목별로 최근 것 우선 병합
    if (retry && r.current) {
      const other = (r.current.data && r.current.data.items) || {};
      for (const [k, v] of Object.entries(other)) if (!S.mine.items[k] || (v.t || 0) > (S.mine.items[k].t || 0)) S.mine.items[k] = v;
      S.mineEtag = r.current.etag; return saveMine(false);
    }
    saveState('저장 실패 — 새로고침하세요', true);
  } catch (e) { saveState('저장 실패: ' + e.message, true); }
}

// ───────── 박스 저장 (여러 명 수정 병합) ─────────
let unitTimer = null;
function markDirty(u) { u.t2 = Date.now(); S.dirty.add(u.id); saveState('박스 저장 대기…'); clearTimeout(unitTimer); unitTimer = setTimeout(() => { unitTimer = null; saveUnits(); }, SAVE_DELAY); }
async function saveUnits(retry = true) {
  const f = `books/${S.book}/units.json`;
  try {
    const r = await putStore(f, { units: S.units }, S.unitsEtag);
    if (r.ok) { S.unitsEtag = r.etag; S.dirty.clear(); S.deleted.clear(); saveState('박스 저장됨'); return; }
    if (retry && r.current) {
      const server = (r.current.data && r.current.data.units) || [];
      const mineChanged = S.units.filter((u) => S.dirty.has(u.id));
      const merged = server.filter((u) => !S.deleted.has(u.id) && !S.dirty.has(u.id)).concat(mineChanged);
      S.units = merged; sortUnits(); S.unitsEtag = r.current.etag;
      renderAll(); return saveUnits(false);
    }
    saveState('박스 저장 실패 — 새로고침하세요', true);
  } catch (e) { saveState('박스 저장 실패: ' + e.message, true); }
}
const newId = () => 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
function splitUnit(u) {
  const n = { ...u, id: newId(), r: u.r ? [u.r[0] + 0.012, u.r[1], u.r[2], u.r[3]] : null, src: S.coder || '?', t: Date.now(), task: isCur() ? u.task : (u.task ? u.task + '-2' : ''), summary: u.summary };
  if (isCur()) S.units.splice(S.units.indexOf(u) + 1, 0, n); else { S.units.push(n); sortUnits(); }
  markDirty(n); select(n.id);
  toast('같은 자리에 행을 하나 더 만들었습니다. 발문 요약을 행동별로 고쳐 주세요.');
}
function mergeUnits(sel) {
  if (sel.length < 2) return;
  if (!confirm(`${sel.length}개를 #${unitNo(sel[0])} 하나로 합칠까요?\n나머지 단위에 입력된 코드는 사라집니다.`)) return;
  const [keep, ...rest] = sel;
  const samePage = rest.filter((x) => x.page === keep.page && x.r && keep.r);
  if (keep.r && samePage.length) {
    const all = [keep, ...samePage];
    const l = Math.min(...all.map((x) => x.r[0])), t = Math.min(...all.map((x) => x.r[1]));
    const r = Math.max(...all.map((x) => x.r[0] + x.r[2])), b = Math.max(...all.map((x) => x.r[1] + x.r[3]));
    keep.r = [l, t, r - l, b - t];
  }
  const uniq = (arr) => arr.filter((v, i) => v && arr.indexOf(v) === i);
  if (!isCur()) keep.task = uniq(sel.map((x) => x.task)).join(' + ');
  keep.summary = uniq(sel.map((x) => x.summary)).join(isCur() ? ' ' : ' → ');
  if (isCur()) keep.orig = uniq(sel.map((x) => x.orig)).join(' ');
  rest.forEach((x) => { S.deleted.add(x.id); S.dirty.delete(x.id); });
  S.units = S.units.filter((x) => !rest.includes(x));
  markDirty(keep); select(keep.id); renderPages();
  toast(`#${unitNo(keep)} 하나로 합쳤습니다${rest.some((x) => x.page !== keep.page) ? ' (다른 쪽 박스는 첫 박스로 대표)' : ''}.`);
}
function deleteUnits(sel) {
  if (!confirm(`${sel.length}개를 삭제할까요? 모든 조원의 코딩에서 빠집니다.`)) return;
  sel.forEach((x) => { S.deleted.add(x.id); S.dirty.delete(x.id); });
  S.units = S.units.filter((x) => !sel.includes(x)); S.sel = null; S.multi = new Set();
  saveState('박스 저장 대기…'); clearTimeout(unitTimer); unitTimer = setTimeout(saveUnits, 300);
  renderAll();
}
function addCurUnit(after) {
  const n = { id: newId(), page: 0, r: null, kind: 'main', std: after.std, task: after.task, summary: '', orig: '', src: S.coder || '?', t: (after.t || 0) + 1, pos: '' };
  S.units.splice(S.units.indexOf(after) + 1, 0, n); markDirty(n); select(n.id);
  setTimeout(() => { const i = $('#unitPanel [data-f="summary"]'); if (i) i.focus(); }, 0);
}
function deleteUnit(u) {
  if (!confirm(`#${unitNo(u)} ${isCur() ? '문장' : '박스'}을(를) 삭제할까요? 모든 조원의 코딩에서 이 단위가 빠집니다.`)) return;
  S.units = S.units.filter((x) => x !== u); S.deleted.add(u.id); S.dirty.delete(u.id); S.sel = null; S.multi = new Set();
  saveState('박스 저장 대기…'); clearTimeout(unitTimer); unitTimer = setTimeout(saveUnits, 300);
  renderAll();
}

// ───────── 박스 그리기·이동 ─────────
function bindCoding() {
  $('#prevPage').onclick = () => goPage(S.page - 1);
  $('#nextPage').onclick = () => goPage(S.page + 1);
  $('#zoomIn').onclick = () => { S.zoom = Math.min(2.5, S.zoom + 0.15); renderPage(); };
  $('#zoomOut').onclick = () => { S.zoom = Math.max(0.5, S.zoom - 0.15); renderPage(); };
  $('#editMode').onchange = (e) => { S.edit = e.target.checked; S.draw = false; $('#editHelp').classList.toggle('hidden', !S.edit); renderPage(); renderPanel(); };
  $('#addBox').onclick = () => { S.draw = !S.draw; renderPage(); if (S.draw) toast('쪽 이미지에서 끌어서 새 박스를 그리세요'); };
  $('#onlyTodo').onchange = renderList;
  $('#importCells').onclick = () => { if (!S.coder) { toast('내 이름을 먼저 고르세요'); return; } $('#importFile').value = ''; $('#importFile').click(); };
  $('#importFile').onchange = (e) => { const f = e.target.files[0]; if (f) importCells(f); };
  $('#doneBtn').onclick = async () => {
    if (!S.mine.done) {
      const left = S.units.filter((u) => isRequired(u) && !isCellDone(S.mine.items[u.id])).length;
      if (left && !confirm(`아직 4×3 칸을 저장하지 않은 단위가 ${left}개 있습니다. 그래도 완료로 표시할까요?`)) return;
    }
    if (mineTimer) { clearTimeout(mineTimer); mineTimer = null; }
    S.mine.done = !S.mine.done; S.mine.doneV = 2; renderDone(); renderPanel(); await saveMine();
    { const pg = S.prog[S.book]; if (pg) { pg.by = pg.by || {}; pg.by[S.coder] = { ...(pg.by[S.coder] || {}), fin: S.mine.done }; updateBookOption(S.book); } }
    toast(S.mine.done ? '완료로 표시했습니다. 세 명 모두 완료하면 비교 화면이 열립니다.' : '완료 표시를 취소했습니다.');
  };
  $('#exportMine').onclick = () => exportCSV(S.book, S.coder, S.mine.items, `${S.book}_${S.coder}_코딩.csv`);
  window.addEventListener('resize', () => renderPage());

  document.addEventListener('keydown', (e) => {
    if (!$('#tab-code').classList.contains('on')) return;
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    if (e.key === 'ArrowDown' || e.key === 'j') { e.preventDefault(); step(1); }
    else if (e.key === 'ArrowUp' || e.key === 'k') { e.preventDefault(); step(-1); }
    else if (e.key === 'ArrowRight') goPage(S.page + 1);
    else if (e.key === 'ArrowLeft') goPage(S.page - 1);
    else if (e.key === 'Escape') { S.draw = false; S.multi = new Set(S.sel ? [S.sel] : []); renderAll(); }
    else if ((e.key === 'Delete' || e.key === 'Backspace') && S.sel) {
      e.preventDefault();
      if (S.multi.size > 1) deleteUnits(S.units.filter((x) => S.multi.has(x.id))); else deleteUnit(unitById(S.sel));
    }
  });

  const stage = $('#stage');
  let drag = null;
  const rel = (e) => { const b = stage.getBoundingClientRect(); return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]; };
  const clamp = (v) => Math.max(0, Math.min(1, v));

  // 터치: 박스는 탭하면 바로 선택, 한 손가락은 기본 스크롤, 두 손가락은 교과서만 확대
  stage.addEventListener('click', (e) => {
    if (!isTouch() || S.draw) return;
    const boxEl = e.target.closest('.box:not(.drawing)');
    if (boxEl) pick(boxEl.dataset.id, false);
  });
  const wrapEl = $('#stageWrap');
  let pinch = null;
  const tdist = (e) => Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
  wrapEl.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 2) return;
    e.preventDefault();
    const r = wrapEl.getBoundingClientRect();
    pinch = { d: tdist(e), z: S.zoom, w: stage.offsetWidth, sl: wrapEl.scrollLeft, st: wrapEl.scrollTop,
      cx: (e.touches[0].clientX + e.touches[1].clientX) / 2 - r.left, cy: (e.touches[0].clientY + e.touches[1].clientY) / 2 - r.top };
  }, { passive: false });
  wrapEl.addEventListener('touchmove', (e) => {
    if (!pinch || e.touches.length !== 2) return;
    e.preventDefault();
    const z = Math.max(0.5, Math.min(3, pinch.z * tdist(e) / pinch.d)), k = z / pinch.z;
    S.zoom = z; stage.style.width = Math.round(pinch.w * k) + 'px';
    wrapEl.scrollLeft = (pinch.sl + pinch.cx) * k - pinch.cx;
    wrapEl.scrollTop = (pinch.st + pinch.cy) * k - pinch.cy;
    $('#zoomLabel').textContent = Math.round(z * 100) + '%';
  }, { passive: false });
  wrapEl.addEventListener('touchend', (e) => { if (e.touches.length < 2) pinch = null; });
  wrapEl.addEventListener('gesturestart', (e) => e.preventDefault());

  stage.addEventListener('mousedown', (e) => {
    if (isTouch()) return;
    const boxEl = e.target.closest('.box:not(.drawing)');
    e.preventDefault();
    if (!S.edit && !S.draw) {
      // 끌면 화면 이동, 그냥 누르면 박스 선택
      const w = $('#stageWrap');
      drag = { mode: 'pan', cx: e.clientX, cy: e.clientY, sl: w.scrollLeft, st: w.scrollTop, moved: false, boxId: boxEl && boxEl.dataset.id, shift: e.shiftKey };
      stage.classList.add('panning');
      return;
    }
    const [x, y] = rel(e);
    if (boxEl && !S.draw) {
      const u = unitById(boxEl.dataset.id);
      if (S.sel !== u.id) select(u.id, false);
      drag = { mode: e.target.classList.contains('handle') ? 'resize' : 'move', u, x0: x, y0: y, r0: [...u.r], moved: false };
    } else {
      drag = { mode: 'draw', x0: x, y0: y };
      const d = $('#drawBox'); d.classList.remove('hidden');
      Object.assign(d.style, { left: x * 100 + '%', top: y * 100 + '%', width: 0, height: 0 });
    }
  });
  window.addEventListener('mousemove', (e) => {
    if (!drag) return;
    if (drag.mode === 'pan') {
      const dx = e.clientX - drag.cx, dy = e.clientY - drag.cy;
      if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true;
      const w = $('#stageWrap'); w.scrollLeft = drag.sl - dx; w.scrollTop = drag.st - dy;
      return;
    }
    const [x, y] = rel(e);
    if (drag.mode === 'draw') {
      const l = clamp(Math.min(x, drag.x0)), t = clamp(Math.min(y, drag.y0));
      Object.assign($('#drawBox').style, { left: l * 100 + '%', top: t * 100 + '%', width: (clamp(Math.max(x, drag.x0)) - l) * 100 + '%', height: (clamp(Math.max(y, drag.y0)) - t) * 100 + '%' });
      return;
    }
    const dx = x - drag.x0, dy = y - drag.y0, r = drag.r0, u = drag.u;
    if (Math.abs(dx) + Math.abs(dy) > 0.002) drag.moved = true;
    if (drag.mode === 'move') u.r = [clamp(r[0] + dx), clamp(r[1] + dy), r[2], r[3]];
    else u.r = [r[0], r[1], Math.max(0.01, Math.min(1 - r[0], r[2] + dx)), Math.max(0.01, Math.min(1 - r[1], r[3] + dy))];
    const el = $(`.box[data-id="${u.id}"]`);
    if (el) Object.assign(el.style, { left: u.r[0] * 100 + '%', top: u.r[1] * 100 + '%', width: u.r[2] * 100 + '%', height: u.r[3] * 100 + '%' });
  });
  window.addEventListener('mouseup', (e) => {
    if (!drag) return;
    const d = drag; drag = null;
    if (d.mode === 'pan') { stage.classList.remove('panning'); if (!d.moved && d.boxId) pick(d.boxId, d.shift); return; }
    if (d.mode === 'draw') {
      S.draw = false; $('#stage').classList.toggle('editing', S.edit); $('#addBox').classList.remove('primary');
      $('#drawBox').classList.add('hidden');
      const [x, y] = rel(e);
      const l = clamp(Math.min(x, d.x0)), t = clamp(Math.min(y, d.y0)), w = clamp(Math.max(x, d.x0)) - l, h = clamp(Math.max(y, d.y0)) - t;
      if (w < 0.015 || h < 0.008) return;
      const u = { id: newId(), page: S.page, r: [l, t, w, h], kind: 'main', task: '', pos: '', std: '', summary: '', src: S.coder || '?', t: Date.now() };
      S.units.push(u); sortUnits(); markDirty(u); select(u.id, false); renderPages();
      setTimeout(() => { const i = $('#unitPanel [data-f="summary"]'); if (i) i.focus(); }, 0);
    } else if (d.moved) { sortUnits(); markDirty(d.u); renderBoxes(); renderList(); }
  });
}

// ───────── CSV 내보내기 ─────────
function exportCSV(bookId, coderLabel, items, filename, kinds = null) {
  const m = S.metas[bookId];
  const units = bookId === S.book ? S.units : (exportCSV.cache[bookId] || []);
  const head = ['교과서ID', '쪽', '위치', '발문', '문제해결 코드', ...LIT_HEAD(), '코더', '메모', '유형', '과제번호', '성취기준', '내용요소', '단위ID'];
  const rows = [head];
  units.forEach((u) => {
    if (kinds && !kinds.includes(u.kind || 'main')) return;
    const it = items[u.id] || {};
    rows.push([bookId, where(bookId, u), u.pos, u.summary, codesOf(it).join(';'), ...litCols(it), coderLabel, it.memo, KINDS[u.kind || 'main'], u.task, u.std, unitCE(u).join(';'), u.id]);
  });
  download(filename, toCSV(rows));
}
exportCSV.cache = {};

// ───────── 일치율 ─────────
function cohen(a, b) {
  const n = a.length; if (!n) return { n: 0, po: NaN, k: NaN };
  let agree = 0; const ca = {}, cb = {};
  for (let i = 0; i < n; i++) { if (a[i] === b[i]) agree++; ca[a[i]] = (ca[a[i]] || 0) + 1; cb[b[i]] = (cb[b[i]] || 0) + 1; }
  const po = agree / n;
  let pe = 0; for (const k of Object.keys(ca)) pe += (ca[k] / n) * ((cb[k] || 0) / n);
  const k = pe === 1 ? (po === 1 ? 1 : NaN) : (po - pe) / (1 - pe);
  return { n, po, k };
}
function fleiss(rows) { // rows: [[r1,r2,r3], ...] 모두 값 있음
  const N = rows.length; if (!N) return { n: 0, po: NaN, k: NaN };
  const m = rows[0].length, tot = {}; let Pbar = 0, all = 0;
  rows.forEach((r) => {
    const c = {}; r.forEach((v) => { c[v] = (c[v] || 0) + 1; tot[v] = (tot[v] || 0) + 1; });
    Pbar += (Object.values(c).reduce((s, x) => s + x * x, 0) - m) / (m * (m - 1));
    if (Object.keys(c).length === 1) all++;
  });
  Pbar /= N;
  const Pe = Object.values(tot).reduce((s, x) => s + (x / (N * m)) ** 2, 0);
  return { n: N, po: all / N, k: Pe === 1 ? (Pbar === 1 ? 1 : NaN) : (Pbar - Pe) / (1 - Pe) };
}
// Krippendorff α (명목): rows = 단위마다 입력한 사람들의 값 배열. 값이 2개 미만인 단위는 뺌(빠진 값 허용)
function kalpha(rows) {
  const us = rows.filter((r) => r.length >= 2); if (!us.length) return NaN;
  const o = {}, nc = {};
  us.forEach((r) => {
    const m = r.length, c = {}; r.forEach((v) => { c[v] = (c[v] || 0) + 1; });
    for (const a in c) for (const b in c) { const w = (c[a] * (c[b] - (a === b ? 1 : 0))) / (m - 1); o[a + '|' + b] = (o[a + '|' + b] || 0) + w; nc[a] = (nc[a] || 0) + w; }
  });
  const keys = Object.keys(nc), n = keys.reduce((s, a) => s + nc[a], 0);
  let Do = 0, De = 0;
  keys.forEach((a) => keys.forEach((b) => { if (a !== b) { Do += o[a + '|' + b] || 0; De += nc[a] * nc[b]; } }));
  return De === 0 ? NaN : 1 - ((n - 1) * Do) / De;
}
const mean = (xs) => { const v = xs.filter((x) => !isNaN(x)); return v.length ? v.reduce((a, b) => a + b, 0) / v.length : NaN; };
// CSV: 소양 열 4개(절차적 활용·비판적 태도·의사소통·해당 없음)를 예/아니오로
const LIT_HEAD = () => litList().map((l) => '소양: ' + litShort(l));
const litCols = (it) => litList().map((l) => (litsOf(it).includes(l) ? '예' : '아니오'));
const litShort = (c) => ({ '통계·수학적 지식의 절차적 활용': '절차적 활용' })[c] || c;
const pct = (v) => (isNaN(v) ? '—' : (v * 100).toFixed(1) + '%');
const kfmt = (v) => (isNaN(v) ? '—' : v.toFixed(3));
function kappaWord(k) { if (isNaN(k)) return ''; return k > 0.8 ? '거의 완벽' : k > 0.6 ? '상당한 일치' : k > 0.4 ? '보통' : k > 0.2 ? '약간' : '낮음'; }

function majority(vals) {
  const c = {}; vals.filter(Boolean).forEach((v) => { c[v] = (c[v] || 0) + 1; });
  const best = Object.entries(c).sort((a, b) => b[1] - a[1])[0];
  return best && best[1] >= 2 ? best[0] : '';
}


// 일치율 계산: units(분석 단위), items(코더 → 그 코더의 items), coders
// 11/10: 4×3 칸 기준 일치율. 칸마다 '붙였다/안 붙였다' Fleiss κ·α를 구해 평균(아무도 안 붙인 칸은 뺌), 단계(F·C·A·I)·소양(K·R·C)도 같은 방식
const CELLS12 = ['FK', 'FR', 'FC', 'CK', 'CR', 'CC', 'AK', 'AR', 'AC', 'IK', 'IR', 'IC', 'X'];
// 11/10: 일치율은 분석 단위(교육과정 원래 문장·교과서 큰 과제)로 계산. 코더마다 하위 문항의 칸을 합친 뒤
// 단계 묶음(F·C·A·I)과 소양 묶음(K·R·C)을 따로 비교. 예: (1) AK, (2) AR IR → 단계 A·I, 소양 K·R
function cellAgree(units, items, coders) {
  const byBook = new Map(); units.forEach((u) => { const b = u._book || S.book; if (!byBook.has(b)) byBook.set(b, []); byBook.get(b).push(u); });
  const groups = [];
  byBook.forEach((us, b) => { const m = auMap(us, isCur(b), b), g = new Map(); us.forEach((u) => { const k = m.get(u.id); if (!g.has(k)) { g.set(k, { key: k, book: b, list: [] }); groups.push(g.get(k)); } g.get(k).list.push(u); }); });
  const cs1 = (c, u) => { const it = items(c)[u.id]; return it && Array.isArray(it.cells) && it.cells.length ? it.cells : null; };
  // 코더가 그 분석 단위의 하위 문항을 모두 칸 저장했을 때만 합친 칸, 아니면 null
  const cs = (c, g) => { if (!g.list.every((u) => cs1(c, u))) return null; const set = new Set(g.list.flatMap((u) => cs1(c, u))); if (set.size > 1) set.delete('X'); return [...set]; };
  const U = groups.filter((g) => coders.every((c) => cs(c, g)));
  const C = new Map(U.map((g) => [g, coders.map((c) => cs(c, g))]));
  const sets = U.map((g) => C.get(g).map((x) => [...x].sort().join('+')));
  const same = sets.filter((r) => r.every((x) => x === r[0])).length;
  const stat = (has, cats) => { const per = {}; cats.forEach((k) => { const rows = U.map((g) => C.get(g).map((x) => has(x, k))); const any = rows.some((r) => r.some(Boolean)); if (!any) return; per[k] = { k: fleiss(rows).k, a: kalpha(rows), n: rows.filter((r) => r.some(Boolean)).length, po: rows.filter((r) => r.every((x) => x === r[0])).length / rows.length }; }); const ks = Object.values(per).map((x) => x.k).filter((x) => !isNaN(x)), as = Object.values(per).map((x) => x.a).filter((x) => !isNaN(x)); return { per, k: ks.length ? ks.reduce((a, b) => a + b, 0) / ks.length : NaN, a: as.length ? as.reduce((a, b) => a + b, 0) / as.length : NaN }; };
  const cell = stat((c, k) => c.includes(k), CELLS12);
  const st = stat((c, k) => c.some((x) => x.length === 2 && x[0] === k), ['F', 'C', 'A', 'I']);
  const lit = stat((c, k) => c.some((x) => x.length === 2 && x[1] === k), ['K', 'R', 'C']);
  const partOf = (x, i) => [...new Set(x.filter((y) => y.length === 2).map((y) => y[i]))].sort().join('') || 'X';
  const part = (i) => U.filter((g) => C.get(g).every((x) => partOf(x, i) === partOf(C.get(g)[0], i))).length / (U.length || NaN);
  const title = (g) => { const u = g.list[0]; return isCur(g.book) ? (u.orig || u.summary || '') : (taskBase(u.task) || u.summary || ''); };
  const dis = U.filter((g) => C.get(g).some((x) => partOf(x, 0) !== partOf(C.get(g)[0], 0) || partOf(x, 1) !== partOf(C.get(g)[0], 1)))
    .map((g) => ({ u: g.list[0], g, title: title(g), n: g.list.length, by: coders.map((c, i) => [c, C.get(g)[i], partOf(C.get(g)[i], 0), partOf(C.get(g)[i], 1)]) }));
  const mine = coders.map((c) => groups.map((g) => cs(c, g)).filter(Boolean));
  return { mine, n: U.length, total: groups.length, po: U.length ? same / U.length : NaN, k: cell.k, a: cell.a, per: cell.per, stK: st.k, litK: lit.k, st, lit, stPo: part(0), litPo: part(1), dis };
}
function agreeStats(units, items, coders) {
  const lv = (code) => levelOf(code, CMP.level);
  const lvSet = (it) => [...new Set(codesOf(it).map(lv))].sort();
  const sameSet = (a, b) => a.join('|') === b.join('|');
  // κ를 평균낼 코드: 이 단위들에서 누군가 실제로 고른 코드만 (아무도 안 고른 코드는 κ=1로 잡혀 값을 부풀리므로 뺌)
  const cats = [...new Set(units.flatMap((u) => coders.flatMap((c) => lvSet(items(c)[u.id]))))];
  // 코드가 여러 개일 수 있어: (1) 완전 일치율 = 고른 코드 묶음이 똑같은 비율, (2) κ = 코드마다 '골랐다/안 골랐다' κ를 구해 평균
  const pairs = [];
  for (let i = 0; i < coders.length; i++) for (let j = i + 1; j < coders.length; j++) {
    const both = units.filter((u) => codesOf(items(coders[i])[u.id]).length && codesOf(items(coders[j])[u.id]).length);
    const A = both.map((u) => lvSet(items(coders[i])[u.id])), Bs = both.map((u) => lvSet(items(coders[j])[u.id]));
    const po = both.length ? both.filter((_, k) => sameSet(A[k], Bs[k])).length / both.length : NaN;
    const ks = cats.map((c) => cohen(A.map((x) => x.includes(c)), Bs.map((x) => x.includes(c))).k).filter((k) => !isNaN(k));
    // 소양(여러 개 가능): 요소마다 '골랐다/안 골랐다'로 단순 일치율과 Cohen κ, 그리고 고른 묶음이 똑같은 비율
    const lb = units.filter((u) => litsOf(items(coders[i])[u.id]).length && litsOf(items(coders[j])[u.id]).length);
    const LA = lb.map((u) => litsOf(items(coders[i])[u.id])), LB = lb.map((u) => litsOf(items(coders[j])[u.id]));
    const el = {}; litList().forEach((e) => { const r = cohen(LA.map((x) => x.includes(e)), LB.map((x) => x.includes(e))); el[e] = { po: r.po, k: r.k }; });
    const lks = Object.values(el).map((x) => x.k).filter((k) => !isNaN(k));
    const lit = { n: lb.length, po: lb.length ? lb.filter((_, k) => sameSet([...LA[k]].sort(), [...LB[k]].sort())).length / lb.length : NaN, k: lks.length ? lks.reduce((a, b) => a + b, 0) / lks.length : NaN, el };
    pairs.push({ name: `${coders[i]} – ${coders[j]}`, code: { n: both.length, po, k: ks.length ? ks.reduce((a, b) => a + b, 0) / ks.length : NaN }, lit });
  }
  const all3 = units.filter((u) => coders.every((c) => codesOf(items(c)[u.id]).length));
  const sets3 = all3.map((u) => coders.map((c) => lvSet(items(c)[u.id])));
  const flKs = cats.map((c) => fleiss(sets3.map((row) => row.map((x) => x.includes(c)))).k).filter((k) => !isNaN(k));
  const fl = { n: all3.length, po: all3.length ? sets3.filter((row) => row.every((x) => sameSet(x, row[0]))).length / all3.length : NaN, k: flKs.length ? flKs.reduce((a, b) => a + b, 0) / flKs.length : NaN };
  // 세 명: 요소마다 Fleiss κ와 단순 일치율(세 명이 모두 같게 판단한 비율)
  const lall = units.filter((u) => coders.every((c) => litsOf(items(c)[u.id]).length));
  const L3 = lall.map((u) => coders.map((c) => litsOf(items(c)[u.id])));
  const el3 = {};
  litList().forEach((e) => { const rows = L3.map((row) => row.map((x) => x.includes(e))); el3[e] = { po: rows.length ? rows.filter((r) => r.every((v) => v === r[0])).length / rows.length : NaN, k: fleiss(rows).k }; });
  const fks = Object.values(el3).map((x) => x.k).filter((k) => !isNaN(k));
  const flLit = { n: lall.length, po: lall.length ? L3.filter((row) => row.every((x) => sameSet([...x].sort(), [...row[0]].sort()))).length / lall.length : NaN, k: fks.length ? fks.reduce((a, b) => a + b, 0) / fks.length : NaN, el: el3 };
  // Krippendorff α: 코드(요소)마다 '골랐다/안 골랐다'로 구해 평균. 입력한 사람만 셈(빠진 값 허용)
  fl.a = mean(cats.map((c) => kalpha(units.map((u) => coders.filter((x) => codesOf(items(x)[u.id]).length).map((x) => lvSet(items(x)[u.id]).includes(c))))));
  litList().forEach((e) => { el3[e].a = kalpha(units.map((u) => coders.filter((x) => litsOf(items(x)[u.id]).length).map((x) => litsOf(items(x)[u.id]).includes(e)))); });
  flLit.a = mean(Object.values(el3).map((x) => x.a));
  return { pairs, fl, flLit };
}
// 문제해결 코드 요소별 일치: 코드(또는 단계)마다 '골랐다/안 골랐다'로 세 명 단순 일치율·Fleiss κ, 두 명씩 일치율·Cohen κ
// level: 'fine'(세부 코드) 또는 'stage'(단계). 위 '비교 수준' 선택과 무관
function codeElemStats(units, items, coders, level) {
  const setOf = (it) => [...new Set(codesOf(it).map((c) => levelOf(c, level)))];
  const has = (c, u) => codesOf(items(c)[u.id]).length > 0;
  const order = [...new Set(codeList().map((c) => levelOf(c.code, level)))];
  const used = new Set(units.flatMap((u) => coders.flatMap((c) => setOf(items(c)[u.id]))));
  const cats = [...order.filter((k) => used.has(k)), ...[...used].filter((k) => !order.includes(k))];
  const all3 = units.filter((u) => coders.every((c) => has(c, u)));
  const S3 = all3.map((u) => coders.map((c) => setOf(items(c)[u.id])));
  const pairIdx = [];
  for (let i = 0; i < coders.length; i++) for (let j = i + 1; j < coders.length; j++) pairIdx.push([i, j]);
  return cats.map((cat) => {
    const rows = S3.map((row) => row.map((x) => x.includes(cat)));
    const pairs = pairIdx.map(([i, j]) => {
      const both = units.filter((u) => has(coders[i], u) && has(coders[j], u));
      return cohen(both.map((u) => setOf(items(coders[i])[u.id]).includes(cat)), both.map((u) => setOf(items(coders[j])[u.id]).includes(cat)));
    });
    const a = kalpha(units.map((u) => coders.filter((c) => has(c, u)).map((c) => setOf(items(c)[u.id]).includes(cat))));
    return { cat, n: rows.filter((r) => r.some(Boolean)).length, po: rows.length ? rows.filter((r) => r.every((v) => v === r[0])).length / rows.length : NaN, k: fleiss(rows).k, a, pairs };
  });
}

// 한눈에 보기: 모든 목록의 완료 상태와 일치율. 교과서는 한 권(같은 연도·출판사·학년) 전체 합계 + 단원별
const OV = { cache: {}, t: 0 };
async function renderOverview() {
  const box = $('#cmpOv'); if (!box) return;
  const coders = cmpWho();
  const fresh = Date.now() - OV.t < 120000;
  if (!fresh) {
    await Promise.all(S.cfg.books.map(async (id) => {
      try {
        const [u, r, f] = await Promise.all([getStore(`books/${id}/units.json`), getAllC(id), getStore(`final/${id}.json`)]);
        OV.cache[id] = { units: (u.data && u.data.units) || [], r, fin: (f.data && f.data.items) || {} };
      } catch {}
    }));
    OV.t = Date.now();
  }
  const statOf = (ids) => {
    const open = ids.filter((id) => OV.cache[id] && OV.cache[id].r.opened);
    const units = [], itemsBy = Object.fromEntries(coders.map((c) => [c, {}]));
    let fin = 0, tot = 0;
    open.forEach((id) => {
      const o = OV.cache[id]; const us = o.units.filter((x) => CMP.kinds.includes(x.kind || 'main'));
      us.forEach((x) => { units.push({ ...x, _book: id }); if (codesOf(o.fin[x.id]).length) fin++; });
      tot += us.length;
      coders.forEach((c) => Object.assign(itemsBy[c], (o.r.data[c] && o.r.data[c].items) || {}));
    });
    const cst = units.length ? cellAgree(units, (c) => itemsBy[c], coders) : null;
    return { open: open.length, all: ids.length, cst, fin, tot };
  };
  const c43 = (x) => x.cst ? `<td>${x.cst.n}/${x.cst.total}</td><td>${pct(x.cst.stPo)}</td><td><b>${kfmt(x.cst.stK)}</b> <span class="hint">${kappaWord(x.cst.stK)}</span></td><td>${pct(x.cst.litPo)}</td><td><b>${kfmt(x.cst.litK)}</b> <span class="hint">${kappaWord(x.cst.litK)}</span></td><td class="hint">${pct(x.cst.po)}</td><td class="hint">${kfmt(x.cst.k)}</td>` : `<td colspan="7" class="hint">비교 전</td>`;
  const done = (id) => { const o = OV.cache[id]; return coders.map((c) => `${c[0]}${o && o.r.status && o.r.status[c] ? '✓' : '·'}`).join(' '); };
  const meta = (id) => S.metas[id] || {};
  const rows = [];
  // 교육과정
  S.cfg.books.filter((id) => isCur(id)).forEach((id) => rows.push({ id, name: bookName(id), cls: 'ov-main', ...statOf([id]), st2: done(id) }));
  // 교과서: 한 권씩 묶기
  const vols = [];
  S.cfg.books.filter((id) => !isCur(id)).forEach((id) => {
    const m = meta(id), g = ((m.title || '').match(/중\s?\d/) || [''])[0].replace(/\s/, '');
    const key = `${m.period || ''} ${m.publisher || ''} ${g}`.trim();
    let v = vols.find((x) => x.key === key); if (!v) vols.push(v = { key, ids: [] }); v.ids.push(id);
  });
  vols.forEach((v) => {
    rows.push({ id: v.ids[0], ids: v.ids, name: `${v.key} 전체`, cls: 'ov-main', ...statOf(v.ids), st2: `${v.ids.filter((id) => OV.cache[id] && OV.cache[id].r.opened).length}/${v.ids.length} 단원 열림` });
    if (v.ids.length > 1) [...v.ids].sort((a, b) => (meta(a).title || a).localeCompare(meta(b).title || b, 'ko', { numeric: true })).forEach((id) => rows.push({ id, name: '　' + ((meta(id).title || id).replace(/^중\s?\d\s*/, '')), cls: 'ov-sub', ...statOf([id]), st2: done(id) }));
  });
  // 합계 줄: 전체·교육과정·교과서, 교과서는 시기별·출판사별로도 (보고서 신뢰도 수치용)
  const cur = S.cfg.books.filter((id) => isCur(id)), bks = S.cfg.books.filter((id) => !isCur(id));
  const opened = (ids) => `${ids.filter((id) => OV.cache[id] && OV.cache[id].r.opened).length}/${ids.length} 열림`;
  const tots = [['전체 합계', S.cfg.books], ['교육과정 합계', cur], ['교과서 합계', bks]];
  [...new Set(bks.map((id) => meta(id).period).filter(Boolean))].sort().forEach((p) => tots.push([`교과서 ${p}`, bks.filter((id) => meta(id).period === p)]));
  [...new Set(bks.map((id) => pubName(meta(id).publisher)).filter(Boolean))].forEach((p) => tots.push([`교과서 ${p}`, bks.filter((id) => pubName(meta(id).publisher) === p)]));
  const totRows = tots.map(([name, ids]) => ({ name, ids, cls: 'ov-tot', ...statOf(ids), st2: opened(ids) }));
  OV.groups = {};
  [...totRows, ...rows].forEach((x, i) => { if (x.ids && x.ids.length > 1) OV.groups['g' + i] = { name: x.name.trim(), ids: x.ids }; x.gk = x.ids && x.ids.length > 1 ? 'g' + i : null; });
  OV.rows = [...totRows, ...rows];
  box.innerHTML = `<h2>비교·일치율 한눈에 보기</h2>${whoBox()}${whoWarn()}
    <p class="note">세 명 모두 '코딩 완료'를 누른(또는 비교를 연) 목록만 계산해요. 교과서 '전체' 줄은 열린 단원을 합친 값이에요. 줄을 누르면 아래에 자세히 나와요(합계·'전체' 줄은 합쳐서). 맨 위 굵은 합계 줄은 보고서용(열린 목록의 단위를 모두 합쳐 다시 계산). α = Krippendorff α(코드·요소마다 구해 평균). 유형·비교 수준은 아래 '자세히'에서 고른 값을 함께 써요.</p>
    <div class="ov-wrap"><table class="t ov"><tr><th class="l">목록</th><th>완료</th><th>분석 단위<br><span class="hint">모두 코딩/전체</span></th><th>문제해결 단계<br>완전 일치</th><th>단계 κ<br><span class="hint">F·C·A·I 평균</span></th><th>통계적 소양<br>완전 일치</th><th>소양 κ<br><span class="hint">K·R·C 평균</span></th><th class="hint">4×3 완전 일치</th><th class="hint">4×3 칸 κ</th></tr>
    ${totRows.map((x) => `<tr class="ov-tot ${CMP.group && CMP.group.name === x.name.trim() ? 'on' : ''}" data-grp="${x.gk}"><td class="l">${esc(x.name)}</td><td>${esc(x.st2)}</td>${c43(x)}</tr>`).join('')}
    ${rows.map((x) => `<tr class="${x.cls} ${CMP.group ? (CMP.group.name === x.name.trim() ? 'on' : '') : x.id === S.book && x.cls === 'ov-sub' || (x.id === S.book && isCur(x.id)) ? 'on' : ''}" ${x.gk ? `data-grp="${x.gk}"` : `data-ov="${esc(x.id)}"`}><td class="l">${esc(x.name)}</td><td>${esc(x.st2)}</td>${c43(x)}</tr>`).join('')}
    </table></div>
    <div class="bar"><button id="exportOvX">엑셀로 받기 (한눈에 보기 + 전체 단위)</button><button id="exportOv">한눈에 보기 CSV</button></div>`;
  bindWho(box, () => { renderOverview(); renderCompare(); });
  $('#exportOv').onclick = () => exportOverviewCSV();
  $('#exportOvX').onclick = () => exportOverviewXlsx();
  box.querySelectorAll('[data-grp]').forEach((tr) => tr.onclick = () => {
    const g = OV.groups[tr.dataset.grp]; if (!g) return;
    CMP.group = g; renderCompare(); $('#cmpDet').scrollIntoView({ behavior: 'smooth' });
  });
  box.querySelectorAll('[data-ov]').forEach((tr) => tr.onclick = async () => {
    CMP.group = null;
    if (tr.dataset.ov !== S.book) { await selectBook(tr.dataset.ov); fillHeaderBooks(); }
    renderCompare(); $('#cmpDet').scrollIntoView({ behavior: 'smooth' });
  });
}

function ovRows(num = false) {
  const n3 = (v) => (isNaN(v) ? '' : num ? +v.toFixed(3) : v.toFixed(3));
  const rows = [['목록', '완료', '비교한 분석 단위(모두 다 코딩)', '전체 분석 단위', '단계 묶음 완전 일치', '단계 κ(F·C·A·I 평균)', '단계 α', '소양 묶음 완전 일치', '소양 κ(K·R·C 평균)', '소양 α', '4×3 완전 일치', '4×3 칸 κ', '포함 유형', '코더']];
  (OV.rows || []).forEach((x) => { const c = x.cst; rows.push([x.name.trim(), x.st2, c ? c.n : '', c ? c.total : x.tot, c ? n3(c.stPo) : '', c ? n3(c.stK) : '', c ? n3(c.st.a) : '', c ? n3(c.litPo) : '', c ? n3(c.litK) : '', c ? n3(c.lit.a) : '', c ? n3(c.po) : '', c ? n3(c.k) : '', CMP.kinds.map((k) => KINDS[k]).join('·'), cmpWho().join('·')]); });
  return rows;
}
function exportOverviewCSV() { download(`일치율_한눈에보기_${new Date().toISOString().slice(0, 10)}.csv`, toCSV(ovRows())); }

// ───────── 과제별 결과: 분석 단위(교육과정 원래 문장·교과서 큰 과제)마다 코더별 4×3 ─────────
const RS = { sel: null, onlyDis: false, pg: 0, type: '', grp: '' };
// 7요소: 단계 F·C·A·I + 소양 K·R·소통(M). 칸 코드 'AC'의 C는 소통 → M
const EL7 = [['F', 'F'], ['C', 'C'], ['A', 'A'], ['I', 'I'], ['K', 'K'], ['R', 'R'], ['M', '소통'], ['X', '해당없음']];
const el7 = (cells) => { const o = new Set(); (cells || []).forEach((x) => { if (x === 'X') o.add('X'); else if (x.length === 2) { o.add(x[0]); o.add(x[1] === 'C' ? 'M' : x[1]); } }); return o; };
const elName = (k) => (EL7.find(([a]) => a === k) || [k, k])[1];
const ROWS4 = [['F', '문제설정'], ['C', '자료수집'], ['A', '자료분석'], ['I', '결과해석']], COLS3 = [['K', '지식'], ['R', '추론'], ['C', '소통']];
function mini43(cells, diff) {
  if (!cells) return '<span class="hint">—</span>';
  const on = new Set(cells);
  return `<table class="mini43"><tr><th></th>${COLS3.map(([c]) => `<th>${c}</th>`).join('')}</tr>${ROWS4.map(([r]) => `<tr><th>${r}</th>${COLS3.map(([c]) => { const k = r + c; return `<td class="${on.has(k) ? 'on' : ''} ${diff && diff.has(k) ? 'df' : ''}">${on.has(k) ? '●' : ''}</td>`; }).join('')}</tr>`).join('')}</table>${on.has('X') && on.size === 1 ? '<div class="hint">해당 없음</div>' : ''}`;
}
const stLit = (cells) => { if (!cells) return ''; const st = [...new Set(cells.filter((x) => x.length === 2).map((x) => x[0]))], li = [...new Set(cells.filter((x) => x.length === 2).map((x) => x[1]))]; const o = (a, ref) => ref.map(([k]) => k).filter((k) => a.includes(k)).join('·') || 'X'; return `${o(st, ROWS4)} / ${o(li, COLS3)}`; };
// 최종 4×3(분석 단위별): final/<목록>_43.json  { au: { 첫 단위 id: { ids, cells, memo, by, t } } }
const FIN43 = { book: null, data: { au: {} }, etag: null };
async function saveFin43(retry = true, F = FIN43) {
  saveState('최종 저장 중…');
  const r = await putStore(`final/${F.book}_43.json`, F.data, F.etag);
  if (r.ok) { F.etag = r.etag; saveState('최종 저장됨'); return; }
  if (retry && r.current && r.current.data) { // 다른 사람이 먼저 저장: 과제마다 나중 것을 남김
    const o = r.current.data.au || {}, m = { ...o };
    Object.entries(F.data.au).forEach(([k, v]) => { if (!o[k] || (v.t || 0) >= (o[k].t || 0)) m[k] = v; });
    const del = { ...(r.current.data.del || {}), ...(F.data.del || {}) };
    Object.entries(del).forEach(([k, t]) => { if (m[k] && (m[k].t || 0) < t) delete m[k]; });
    F.data = { ...r.current.data, au: m, del }; F.etag = r.current.etag; return saveFin43(false, F);
  }
  saveState('최종 저장 실패 — 다시 눌러 주세요', true);
}
function fin43(key, fin, maj) {
  const cells = fin ? fin.cells || [] : maj || [], on = new Set(cells), sug = !fin;
  return `<div data-fk="${esc(key)}"><table class="mini43 fin ${sug ? 'sug' : ''}"><tr><th></th>${COLS3.map(([c]) => `<th>${c}</th>`).join('')}</tr>${ROWS4.map(([r]) => `<tr><th>${r}</th>${COLS3.map(([c]) => { const k = r + c; return `<td class="${on.has(k) ? 'on' : ''}"><button data-f43="${k}" title="${k}">${on.has(k) ? '●' : ''}</button></td>`; }).join('')}</tr>`).join('')}<tr><td colspan="4"><button data-f43="X" class="fx ${on.has('X') ? 'on' : ''}">해당 없음</button></td></tr></table>
    <div class="rs-sl">${cells.length ? esc(stLit(cells)) : ''}</div>
    ${sug ? (maj && maj.length ? '<div class="hint">다수결 제안 <button data-f43ok="1">이대로 확정</button></div>' : '<div class="hint">칸을 눌러 정하기</div>') : `<div class="hint">✓ 확정${fin.by ? ' · ' + esc(fin.by) : ''} <button data-f43del="1" title="최종 지우기">지우기</button></div>`}</div>`;
}
// 최종 코드: 코더 한 명의 분석 단위 칸 합치기(하위 문항 칸 합집합), 갈림 분류
function rsMerged(its, g) { if (!its) return null; const got = g.list.filter((u) => its[u.id] && Array.isArray(its[u.id].cells) && its[u.id].cells.length); if (!got.length) return null; const set = new Set(got.flatMap((u) => its[u.id].cells)); if (set.size > 1) set.delete('X'); return { cells: CELL_ALL.filter((x) => set.has(x)), done: got.length, all: g.list.length }; }
function rsClassify(by) {
  const full = by.filter((x) => x && x.done === x.all);
  const diff = new Set(); if (full.length >= 2) CELL_ALL.forEach((k) => { const n = full.filter((x) => x.cells.includes(k)).length; if (n && n < full.length) diff.add(k); });
  // 다수결 제안: 다 코딩한 사람의 절반 넘게 고른 칸
  const maj = full.length >= 2 ? CELL_ALL.filter((k) => full.filter((x) => x.cells.includes(k)).length * 2 > full.length) : [];
  // 7요소(단계·소양) 비교: 누구는 있고 누구는 없는 요소
  const ediff = []; if (full.length >= 2) { const es = full.map((x) => el7(x.cells)); EL7.forEach(([k]) => { const n = es.filter((e) => e.has(k)).length; if (n && n < es.length) ediff.push(k); }); }
  const type = full.length < 2 ? '비교 불가' : ediff.length ? ediff.map(elName).join('·') + ' 다름' : diff.size ? '칸만 다름' : '일치';
  const pri = full.length < 2 ? 3 : ediff.length ? 0 : diff.size ? 1 : 2;
  const hasSt = ediff.some((k) => 'FCAI'.includes(k)), hasLi = ediff.some((k) => 'KRM'.includes(k));
  const grp = pri ? type : ediff.includes('X') ? '해당없음 포함' : hasSt && hasLi ? '단계+소양 다름' : hasSt ? '단계만 다름' : '소양만 다름';
  return { diff, dis: diff.size > 0, ediff, type, grp, pri, maj: maj.length > 1 ? maj.filter((k) => k !== 'X') : maj };
}
// 최종 코드는 묶음(문항 id들)이 지금과 같을 때만 확정으로 봄. 묶음이 바뀌면 다시 정하기(저장된 값은 남겨 둠)
const finOk = (f, g) => (f && (!Array.isArray(f.ids) || f.ids.slice().sort().join() === g.list.map((u) => u.id).sort().join()) ? f : null);
async function renderResults() {
  if (RS.all) return renderResultsAll();
  const B = $('#resultsBody');
  if (!S.book) { B.innerHTML = '<p class="hint">위에서 목록을 고르세요.</p>'; return; }
  B.innerHTML = '<p class="hint">불러오는 중…</p>';
  const ORD = ['이성식', '조상연', '김형준'];
  const book = S.book, coders = [...S.cfg.coders].sort((x, y) => (ORD.indexOf(x) + 1 || 99) - (ORD.indexOf(y) + 1 || 99));
  let r = null, F = null; try { [r, F] = await Promise.all([getAllC(book), getStore(`final/${book}_43.json`)]); } catch {}
  if (book !== S.book) return;
  FIN43.book = book; FIN43.data = (F && F.data) || { au: {} }; FIN43.data.au ||= {}; FIN43.etag = F && F.etag;
  const opened = !!(r && r.opened);
  const itemsOf = (c) => (opened && r.data && r.data[c] ? r.data[c].items || {} : c === S.coder ? S.mine.items : null);
  const kinds = S.cfg.defaultKinds || ['main', 'intro'];
  const units = S.units.filter((u) => kinds.includes(u.kind || 'main'));
  const map = auMap(units, isCur(), book), groups = [];
  const gi = new Map();
  units.forEach((u) => { const k = map.get(u.id); if (!gi.has(k)) { gi.set(k, { key: k, list: [] }); groups.push(gi.get(k)); } gi.get(k).list.push(u); });
  const merged = (c, g) => rsMerged(itemsOf(c), g);
  const rows = groups.map((g) => { const by = coders.map((c) => merged(c, g)); return { g, by, ...rsClassify(by), fin: finOk(FIN43.data.au[g.list[0].id], g) }; });
  // 우선순위: 7요소가 다른 것 → 칸만 다른 것 → 일치 → 비교 불가. 같은 순위 안에서는 유형별로 모으고, 유형 안은 원래(쪽) 순서
  const GORD = ['소양만 다름', '단계만 다름', '단계+소양 다름', '해당없음 포함', '칸만 다름', '일치', '비교 불가'];
  const gcount = {}; rows.forEach((x) => { gcount[x.grp] = (gcount[x.grp] || 0) + 1; });
  if (RS.grp && !gcount[RS.grp]) { RS.grp = ''; RS.type = ''; }
  const inG = (x) => !RS.grp || x.grp === RS.grp;
  const tcount = {}; rows.filter(inG).forEach((x) => { tcount[x.type] = (tcount[x.type] || 0) + 1; });
  const tOrder = Object.keys(tcount).sort((a, b) => tcount[b] - tcount[a] || a.localeCompare(b, 'ko'));
  if (RS.type && !tcount[RS.type]) RS.type = '';
  const allT = {}; rows.forEach((x) => { allT[x.type] = (allT[x.type] || 0) + 1; });
  const sorted = rows.map((x, i) => ({ x, i })).sort((a, b) => a.x.pri - b.x.pri || GORD.indexOf(a.x.grp) - GORD.indexOf(b.x.grp) || allT[b.x.type] - allT[a.x.type] || a.x.type.localeCompare(b.x.type, 'ko') || a.i - b.i).map((o) => o.x);
  let shown = sorted.filter(inG); if (RS.type) shown = shown.filter((x) => x.type === RS.type);
  shown = RS.onlyDis ? shown.filter((x) => x.dis) : RS.onlyTodo ? shown.filter((x) => !x.fin) : shown;
  const nE = rows.filter((x) => x.pri === 0).length, nCell = rows.filter((x) => x.pri === 1).length, nSame = rows.filter((x) => x.pri === 2).length;
  const chip = (t) => { const n = tcount[t], d = rows.filter((x) => inG(x) && x.type === t && x.fin).length; return `<button class="rs-chip p${rows.find((x) => x.type === t).pri} ${RS.type === t ? 'on' : ''}" data-rtype="${esc(t)}">${esc(t)} <b>${n}</b>${d ? ` <span class="hint">(정함 ${d})</span>` : ''}</button>`; };
  const gchip = (gname) => { const n = gcount[gname], d = rows.filter((x) => x.grp === gname && x.fin).length, pr = rows.find((x) => x.grp === gname).pri; return `<button class="rs-chip big p${pr} ${RS.grp === gname ? 'on' : ''}" data-rgrp="${esc(gname)}">${esc(gname)} <b>${n}</b>${d ? ` <span class="hint">(정함 ${d})</span>` : ''}</button>`; };
  const nFin = rows.filter((x) => x.fin).length;
  if (!shown.some((x) => x.g.key === RS.sel)) { RS.sel = shown.length ? shown[0].g.key : null; RS.pg = 0; }
  const m = S.metas[book] || {};
  const title = (g) => { const u = g.list[0]; return isCur() ? (u.orig || u.summary || '') : (taskBase(u.task) || u.summary || '(과제 번호 없음)'); };
  const pages = (g) => [...new Set(g.list.map((u) => u.page))];
  const where0 = (g) => (isCur() ? (g.list[0].std || '') : pages(g).map((p) => (m.pages && m.pages[p] ? m.pages[p].label : p + 1) + '쪽').join('·'));
  B.innerHTML = `<h2>최종 코드 정하기 <span class="hint">${esc(bookName(book))}</span></h2>${rsModeBar()}
    ${opened ? `<p class="note">${esc((r.who || coders).join('·'))} 결과를 보여 줘요. 하위 문항의 칸을 합친 값이에요(같은 칸은 한 번). 노란 칸은 사람마다 다른 칸이에요.</p>` : `<p class="note" style="border-left:4px solid var(--bad);padding-left:8px">비교할 사람이 모두 '코딩 완료'를 누르기 전이라 <b>내 결과만</b> 보여요(독립 코딩 유지). 비교할 사람은 '비교·일치율' 탭에서 고를 수 있어요.</p>`}
    ${rsSumHtml(nE, nCell, nSame, nFin, rows.length, rows.length - nE - nCell - nSame ? `비교 불가 ${rows.length - nE - nCell - nSame}개` : '')}
    <div class="rs-filter"><div class="rs-chips"><span class="rs-lab"><i>1</i>큰 묶음</span><button class="rs-chip big ${RS.grp ? '' : 'on'}" data-rgrp="">전체 <b>${rows.length}</b></button>${GORD.filter((x) => gcount[x]).map(gchip).join('')}</div>
    ${RS.grp && tOrder.length > 1 ? `<div class="rs-chips"><span class="rs-lab"><i>2</i>무엇이 다른가</span><button class="rs-chip ${RS.type ? '' : 'on'}" data-rtype="">${esc(RS.grp)} 전체 <b>${gcount[RS.grp]}</b></button>${tOrder.map(chip).join('')}</div>` : ''}</div>
    ${opened && RS.grp ? `<div class="bar"><b>${esc(RS.type || RS.grp)}</b><button id="rsTypeMaj">보이는 과제의 빈 최종을 다수결로 채우기</button><span class="hint">채운 뒤 표에서 다른 것만 고치면 돼요</span></div>` : ''}
    <div class="bar"><label><input type="checkbox" id="rsDis" ${RS.onlyDis ? 'checked' : ''}> 사람마다 다른 것만 (${rows.filter((x) => x.dis).length}/${rows.length})</label>${opened ? `<label><input type="checkbox" id="rsTodo" ${RS.onlyTodo ? 'checked' : ''}> 최종 안 정한 것만</label><b>최종 확정 ${nFin}/${rows.length}</b><button id="rsMaj">다수결로 빈 최종 채우기</button>` : ''}<span class="hint">줄을 누르면 오른쪽에 ${isCur() ? '문장 조각' : '교과서 쪽'}이 나와요</span></div>
    <div class="rs-wrap"><div class="ov-wrap"><table class="t rs"><tr><th class="l">${isCur() ? '교육과정 문장' : '교과서 과제'}</th>${coders.map((c) => `<th>${esc(c)}</th>`).join('')}${opened ? '<th class="fin-h">최종</th>' : ''}</tr>
      ${shown.map(({ g, by, diff, dis, maj, fin, type, pri }) => `<tr class="${g.key === RS.sel ? 'on' : ''} ${dis ? 'dis' : ''}" data-rs="${esc(g.key)}"><td class="l"><div class="rs-t">${esc(title(g))}</div><div class="rs-ty p${pri}">${esc(type)}</div><div class="hint">${esc(where0(g))}${g.list.length > 1 ? ` · ${isCur() ? '조각' : '하위 문항'} ${g.list.length}개` : ''}</div></td>
        ${by.map((x) => `<td>${x ? `${mini43(x.cells, diff)}<div class="rs-sl">${esc(stLit(x.cells))}</div>${x.done < x.all ? `<div class="hint">${x.done}/${x.all} 문항만 함</div>` : ''}` : '<span class="hint">—</span>'}</td>`).join('')}${opened ? `<td class="fin-c">${fin43(g.list[0].id, fin, maj)}</td>` : ''}</tr>`).join('') || `<tr><td colspan="${coders.length + 2}" class="hint">보여 줄 과제가 없어요.</td></tr>`}
    </table></div><aside id="rsSide" class="rs-side"></aside></div>`;
  bindModeBar(B);
  $('#rsDis').onchange = (e) => { RS.onlyDis = e.target.checked; renderResults(); };
  B.querySelectorAll('[data-rtype]').forEach((b) => b.onclick = () => { RS.type = b.dataset.rtype; RS.sel = null; renderResults(); });
  B.querySelectorAll('[data-rgrp]').forEach((b) => b.onclick = () => { RS.grp = b.dataset.rgrp; RS.type = ''; RS.sel = null; renderResults(); });
  if ($('#rsTypeMaj')) $('#rsTypeMaj').onclick = () => { let n = 0; shown.forEach((x) => { if (!x.fin && x.maj.length) { FIN43.data.au[x.g.list[0].id] = { ids: x.g.list.map((u) => u.id), cells: x.maj, by: (S.coder || '') + '(다수결)', t: Date.now() }; n++; } }); saveFin43().then(renderResults); toast(`${n}개를 다수결로 채웠어요.`); };
  if ($('#rsTodo')) $('#rsTodo').onchange = (e) => { RS.onlyTodo = e.target.checked; renderResults(); };
  const ids = (key) => (rows.find((x) => x.g.list[0].id === key) || { g: { list: [] } }).g.list.map((u) => u.id);
  const setF = (key, cells) => { FIN43.data.au[key] = { ...(FIN43.data.au[key] || {}), ids: ids(key), cells, by: S.coder || '', t: Date.now() }; saveFin43(); };
  if ($('#rsMaj')) $('#rsMaj').onclick = () => { let n = 0; rows.forEach((x) => { if (!x.fin && x.maj.length) { FIN43.data.au[x.g.list[0].id] = { ids: x.g.list.map((u) => u.id), cells: x.maj, by: (S.coder || '') + '(다수결)', t: Date.now() }; n++; } }); saveFin43().then(renderResults); toast(`${n}개를 다수결로 채웠어요. 노란 칸이 있던 과제는 꼭 다시 보세요.`); };
  const onDel = (e) => { e.stopPropagation(); const key = e.currentTarget.closest('[data-fk]').dataset.fk; delete FIN43.data.au[key]; FIN43.data.del = { ...(FIN43.data.del || {}), [key]: Date.now() }; saveFin43(); renderResults(); };
  B.querySelectorAll('[data-f43del]').forEach((b) => b.onclick = onDel);
  const onF43 = (e) => {
    e.stopPropagation(); const b = e.currentTarget;
    const key = b.closest('[data-fk]').dataset.fk, row = rows.find((x) => x.g.list[0].id === key);
    const cur = new Set((FIN43.data.au[key] || {}).cells || row.maj || []); const k = b.dataset.f43;
    if (k === 'X') { const had = cur.has('X') && cur.size === 1; cur.clear(); if (!had) cur.add('X'); } else { cur.delete('X'); cur.has(k) ? cur.delete(k) : cur.add(k); }
    setF(key, CELL_ALL.filter((x) => cur.has(x)));
    const td = b.closest('td.fin-c'); td.innerHTML = fin43(key, FIN43.data.au[key], row.maj); row.fin = FIN43.data.au[key];
    td.querySelectorAll('[data-f43]').forEach((x) => x.onclick = onF43);
    td.querySelectorAll('[data-f43del]').forEach((x) => x.onclick = onDel);
  };
  B.querySelectorAll('[data-f43]').forEach((b) => b.onclick = onF43);
  B.querySelectorAll('[data-f43ok]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); const key = b.closest('[data-fk]').dataset.fk; const row = rows.find((x) => x.g.list[0].id === key); setF(key, row.maj); renderResults(); });

  B.querySelectorAll('[data-rs]').forEach((tr) => tr.onclick = () => { RS.sel = tr.dataset.rs; RS.pg = 0; B.querySelectorAll('[data-rs]').forEach((x) => x.classList.toggle('on', x === tr)); side(); });
  const side = async () => {
    const A = $('#rsSide'); const row = rows.find((x) => x.g.key === RS.sel); if (!A) return;
    if (!row) { A.innerHTML = ''; return; }
    const g = row.g;
    A.classList.add('open');
    const head = `<div class="rs-sh"><b>${esc(title(g))}</b><button id="rsX" class="rs-x" title="닫기">✕</button></div>`;
    const fk = g.list[0].id, fm = (FIN43.data.au[fk] || {});
    const memo = opened ? `<label class="hint">최종 메모</label><textarea id="rsMemo" class="memo" rows="2" placeholder="왜 이렇게 정했는지 (회의 메모)">${esc(fm.memo || '')}</textarea>` : '';
    const list = memo + `<ol class="rs-sub">${g.list.map((u) => `<li>${esc(isCur() ? u.summary : `${u.task || ''} ${u.summary || ''}`)} <a href="#" data-gou="${u.id}">코딩 화면</a></li>`).join('')}</ol>`;
    if (isCur() || !m.pages) { A.innerHTML = head + list; bindSide(); return; }
    const ps = pages(g); RS.pg = Math.min(RS.pg, ps.length - 1); const pg = ps[RS.pg];
    A.innerHTML = head + `${ps.length > 1 ? `<div class="rs-pgs">${ps.map((p, i) => `<button data-rpg="${i}" class="${i === RS.pg ? 'on' : ''}">${esc(m.pages[p].label)}쪽</button>`).join('')}</div>` : `<div class="hint">${esc(m.pages[pg].label)}쪽</div>`}
      <div class="rs-stage"><img id="rsImg" alt="${esc(m.pages[pg].label)}쪽">${g.list.filter((u) => u.page === pg && u.r).map((u) => `<div class="rs-box" style="left:${u.r[0] * 100}%;top:${u.r[1] * 100}%;width:${u.r[2] * 100}%;height:${u.r[3] * 100}%"></div>`).join('')}</div>` + list;
    bindSide();
    try { const url = await pageImage(book, m.pages[pg].file); const im = $('#rsImg'); if (im && RS.sel === g.key) { im.src = url; im.onload = () => { const b = A.querySelector('.rs-box'); if (b) b.scrollIntoView({ block: 'center' }); }; } } catch { toast('쪽 이미지를 불러오지 못했습니다'); }
  };
  const bindSide = () => {
    const A = $('#rsSide');
    A.querySelectorAll('[data-rpg]').forEach((b) => b.onclick = () => { RS.pg = +b.dataset.rpg; side(); });
    A.querySelectorAll('[data-gou]').forEach((a) => a.onclick = (e) => { e.preventDefault(); $('#tabs [data-tab=code]').click(); select(a.dataset.gou); });
    if ($('#rsX')) $('#rsX').onclick = () => A.classList.remove('open');
    if ($('#rsMemo')) $('#rsMemo').onchange = (e) => { const key = RS.sel && rows.find((x) => x.g.key === RS.sel).g.list[0].id; if (!key) return; FIN43.data.au[key] = { ...(FIN43.data.au[key] || { ids: ids(key), cells: [] }), memo: e.target.value, t: Date.now() }; saveFin43(); };
  };
  side();
}

// ───────── 최종 코드: 모든 목록을 내용 요소별로 모아 보기 ─────────
const RA = { t: 0, cache: {}, fins: {}, ce: '', grp: '', type: '', sel: null, pg: 0, onlyTodo: false, chk: '' };
// 규칙 점검(11/11 합의 규칙): 최종 코드(없으면 다수결)가 규칙과 어긋나 보이는 과제. 낱말로 찾으니 후보일 뿐, 눈으로 확인
const RS_CHECKS = [
  { id: 'r5ir', name: '두 집단 상대 비교인데 IR 없음', rule: '규칙 5: "상대적으로 무엇이 더 많다" = IR',
    test: (x, c) => ['상대도수', '상자그림'].includes(x.ce) && !x.cur && /상대적|더 많|더 높|더 무거|많은지|높은 반|많은 반|무거운|키 큰|비교하기|분포 비교|상대 비교/.test(x.text) && !/O,?X|OX|참거짓|용도|총합/.test(x.text) && !c.includes('IR') },
  { id: 'r5ar', name: '분포 치우침·특징 비교인데 AR 없음', rule: '규칙 5: "오른쪽으로 치우쳐 있다" = AR',
    test: (x, c) => ['상대도수', '상자그림'].includes(x.ce) && !x.cur && /치우|모양|특징|분포를 비교|분포 비교|퍼져/.test(x.text) && !c.includes('AR') },
  { id: 'stale', name: '묶음이 바뀐 과제 · 최종 다시 정하기', rule: '묶기 전에 정한 최종은 문항 하나 기준이라 미정으로 돌림(저장값은 남음). 다시 정한 과제도 여기 남아요(최종 칸에 ✓)', test: (x) => x.stale || x.regroup },
  { id: 'proj', name: '묶은 프로젝트 (각자 코딩 → 다수결)', rule: '규칙 2: 프로젝트는 하위 활동을 묶어 과제 하나', test: (x) => x.proj },
];
// 내용 요소: 코딩 화면의 내용 요소(unitCE)를 씀. 자료 정리 그래프 네 가지는 하나로 묶음. 한 과제에 여럿이면 CE_PICK 순서로 하나
const CE_GRP = { '줄기와 잎 그림': '도수분포표·그래프', '도수분포표': '도수분포표·그래프', '히스토그램': '도수분포표·그래프', '도수분포다각형': '도수분포표·그래프' };
const CE_PICK = ['통계적 탐구', '산점도·상관관계', '산포도', '상대도수', '대푯값', '상자그림', '도수분포표·그래프', '기타'];
const CE_ORD = ['산점도·상관관계', '산포도', '상대도수', '대푯값', '상자그림', '도수분포표·그래프', '통계적 탐구', '기타'];
const ceOfG = (list) => { const s = new Set(list.flatMap((u) => unitCE(u)).map((c) => CE_GRP[c] || c)); return CE_PICK.find((c) => s.has(c)) || [...s][0] || '기타'; };
// 최종 코드 위쪽 요약 칸(요소 다름·칸만 다름·일치·최종 확정)
const rsSumHtml = (nE, nCell, nSame, nFin, total, extra = '') => `<div class="rs-stats">
  <div class="rs-stat p0"><span>요소가 다른 과제</span><b>${nE}</b><small>F·C·A·I·K·R·소통 중 하나라도 다름 · 먼저</small></div>
  <div class="rs-stat p1"><span>칸만 다름</span><b>${nCell}</b><small>요소는 같고 4×3 칸만 다름 · 그다음</small></div>
  <div class="rs-stat p2"><span>일치</span><b>${nSame}</b><small>마지막에 다수결로 한 번에</small></div>
  <div class="rs-stat fin"><span>최종 확정</span><b>${nFin}<small> / ${total}</small></b><div class="rs-bar"><i style="width:${total ? (nFin / total * 100).toFixed(1) : 0}%"></i></div>${extra ? `<small>${extra}</small>` : ''}</div>
</div>`;
const rsModeBar = () => `<div class="rs-chips"><button class="rs-chip big ${RS.all ? '' : 'on'}" data-rall="0">이 목록만</button><button class="rs-chip big ${RS.all ? 'on' : ''}" data-rall="1">모든 목록 한꺼번에</button></div>`;
const bindModeBar = (B) => B.querySelectorAll('[data-rall]').forEach((b) => b.onclick = () => { const v = b.dataset.rall === '1'; if (v === !!RS.all) return; RS.all = v; if (v) RA.t = 0; renderResults(); });
async function renderResultsAll() {
  const B = $('#resultsBody');
  const ORD = ['이성식', '조상연', '김형준'];
  const coders = [...S.cfg.coders].sort((x, y) => (ORD.indexOf(x) + 1 || 99) - (ORD.indexOf(y) + 1 || 99));
  if (Date.now() - RA.t > 120000) {
    B.innerHTML = `<h2>최종 코드 정하기</h2>${rsModeBar()}<p class="hint">모든 목록을 불러오는 중…</p>`; bindModeBar(B);
    await Promise.all(S.cfg.books.map(async (id) => {
      try {
        const [u, r, F] = await Promise.all([getStore(`books/${id}/units.json`), getAllC(id), getStore(`final/${id}_43.json`)]);
        RA.cache[id] = { units: (u.data && u.data.units) || [], r };
        const d = (F && F.data) || { au: {} }; d.au ||= {}; RA.fins[id] = { book: id, data: d, etag: F && F.etag };
      } catch {}
    }));
    RA.t = Date.now();
  }
  if (!RS.all) return;
  const kinds = S.cfg.defaultKinds || ['main', 'intro'];
  const rows = []; let closed = 0;
  S.cfg.books.forEach((id) => {
    const o = RA.cache[id]; if (!o) return;
    if (!(o.r && o.r.opened)) { closed++; return; }
    const cur = isCur(id), units = o.units.filter((u) => kinds.includes(u.kind || 'main'));
    const map = auMap(units, cur, id), gi = new Map(), groups = [];
    units.forEach((u) => { const k = map.get(u.id); if (!gi.has(k)) { gi.set(k, { key: k, list: [] }); groups.push(gi.get(k)); } gi.get(k).list.push(u); });
    groups.forEach((g) => {
      const by = coders.map((c) => rsMerged(o.r.data && o.r.data[c] ? o.r.data[c].items || {} : null, g));
      const u = g.list[0];
      const title = cur ? (u.orig || u.summary || '') : (taskBase(u.task) || u.summary || '(과제 번호 없음)');
      const text = cur ? (u.orig || u.summary || '') : [...new Set(g.list.map((x) => x.summary || ''))].join(' / ');
      rows.push({ book: id, cur, g, by, ...rsClassify(by), ce: ceOfG(g.list), title, text, fin: finOk(RA.fins[id].data.au[u.id], g), stale: !!(RA.fins[id].data.au[u.id] && !finOk(RA.fins[id].data.au[u.id], g)), proj: g.list.some((x) => x.aug && x.aug[0] === 'p'),
        // 묶음이 바뀐 과제: 직접 묶음(aug) 또는 11/13 도입 질문 자동 묶음(이름이 다른 도입 질문 여럿). 다시 정한 뒤에도 이 점검에 남김
        regroup: !cur && g.list.length > 1 && (g.list.some((x) => x.aug && x.aug[0] !== 's') || (g.list.every((x) => (x.kind || 'main') === 'intro') && new Set(g.list.map((x) => taskBase(x.task))).size > 1)) });
    });
  });
  const GORD = ['소양만 다름', '단계만 다름', '단계+소양 다름', '해당없음 포함', '칸만 다름', '일치', '비교 불가'];
  const inC = (x) => !RA.ce || x.ce === RA.ce, inG = (x) => !RA.grp || x.grp === RA.grp;
  const cnt = (f) => { const o = {}; rows.filter(f).forEach((x) => { o[x.k] = (o[x.k] || 0) + 1; }); return o; };
  rows.forEach((x) => { x.k = x.ce; }); const ceAll = cnt(() => true); const ceDis = cnt((x) => x.pri <= 1);
  rows.forEach((x) => { x.k = x.grp; }); const gcount = cnt(() => true);
  if (RA.grp && !gcount[RA.grp]) { RA.grp = ''; RA.type = ''; RA.ce = ''; }
  rows.forEach((x) => { x.k = x.type; }); const tcount = cnt(inG); const allT = cnt(() => true);
  const inT = (x) => !RA.type || x.type === RA.type;
  if (RA.type && !tcount[RA.type]) { RA.type = ''; RA.ce = ''; }
  rows.forEach((x) => { x.k = x.ce; }); const ceIn = cnt((x) => inG(x) && inT(x)); const ceInDis = cnt((x) => inG(x) && inT(x) && x.pri <= 1);
  if (RA.ce && !ceIn[RA.ce]) RA.ce = '';
  const tOrder = Object.keys(tcount).sort((a, b) => tcount[b] - tcount[a] || a.localeCompare(b, 'ko'));
  const ceI = (c) => (CE_ORD.indexOf(c) + 1 || 99), ceList = [...CE_ORD, ...Object.keys(ceAll).filter((c) => !CE_ORD.includes(c))];
  const sorted = [...rows].sort((a, b) => a.pri - b.pri || GORD.indexOf(a.grp) - GORD.indexOf(b.grp) || (tcount[b.type] || 0) - (tcount[a.type] || 0) || allT[b.type] - allT[a.type] || a.type.localeCompare(b.type, 'ko') || ceI(a.ce) - ceI(b.ce));
  const cellsOf = (x) => (x.fin && x.fin.cells) || x.maj || [];
  rows.forEach((x) => { x.chk = RS_CHECKS.filter((c) => c.test(x, cellsOf(x))).map((c) => c.id); });
  const chkN = Object.fromEntries(RS_CHECKS.map((c) => [c.id, rows.filter((x) => x.chk.includes(c.id)).length]));
  // 회의 점검: 칩을 누른 순간의 과제를 기억해서, 최종을 정해 점검에서 빠져도 목록에 남김(칩을 다시 누르면 남은 것만)
  const rkey = (x) => x.book + '|' + x.g.key;
  if (RA.chk && !RA.keep) RA.keep = { chk: RA.chk, set: new Set(rows.filter((x) => x.chk.includes(RA.chk)).map(rkey)) };
  if (!RA.chk || (RA.keep && RA.keep.chk !== RA.chk)) RA.keep = RA.chk ? { chk: RA.chk, set: new Set(rows.filter((x) => x.chk.includes(RA.chk)).map(rkey)) } : null;
  let shown = RA.chk ? sorted.filter((x) => x.chk.includes(RA.chk) || RA.keep.set.has(rkey(x))) : sorted.filter((x) => inG(x) && inT(x) && inC(x));
  const keptDone = RA.chk ? shown.filter((x) => !x.chk.includes(RA.chk)).length : 0;
  if (RA.onlyTodo) shown = shown.filter((x) => !x.fin);
  const LIMIT = 150, more = shown.length - LIMIT, view = shown.slice(0, LIMIT);
  if (!view.some((x) => x.g.key === RA.sel)) { RA.sel = view.length ? view[0].g.key : null; RA.pg = 0; }
  const nE = rows.filter((x) => x.pri === 0).length, nCell = rows.filter((x) => x.pri === 1).length, nSame = rows.filter((x) => x.pri === 2).length;
  const fins = (f) => rows.filter((x) => f(x) && x.fin).length;
  const cechip = (c) => { const d = fins((x) => inG(x) && inT(x) && x.ce === c); return `<button class="rs-chip ${RA.ce === c ? 'on' : ''}" data-race="${esc(c)}">${esc(c)} <b>${RA.grp ? ceIn[c] : ceInDis[c] || 0}</b>${RA.grp ? '' : `<span class="hint">/${ceIn[c]}</span>`}${d ? ` <span class="hint">(정함 ${d})</span>` : ''}</button>`; };
  const gchip = (gname) => { const d = fins((x) => x.grp === gname), pr = rows.find((x) => x.grp === gname).pri; return `<button class="rs-chip big p${pr} ${RA.grp === gname ? 'on' : ''}" data-ragrp="${esc(gname)}">${esc(gname)} <b>${gcount[gname]}</b>${d ? ` <span class="hint">(정함 ${d})</span>` : ''}</button>`; };
  const tchip = (t) => { const d = fins((x) => inG(x) && x.type === t); return `<button class="rs-chip p${rows.find((x) => x.type === t).pri} ${RA.type === t ? 'on' : ''}" data-ratype="${esc(t)}">${esc(t)} <b>${tcount[t]}</b>${d ? ` <span class="hint">(정함 ${d})</span>` : ''}</button>`; };
  const where0 = (x) => { const m = S.metas[x.book] || {}; return x.cur ? (x.g.list[0].std || '') : [...new Set(x.g.list.map((u) => u.page))].map((p) => (m.pages && m.pages[p] ? m.pages[p].label : p + 1) + '쪽').join('·'); };
  const shortBook = (id) => { const m = S.metas[id] || {}; return m.type === 'curriculum' ? `${m.period || ''} 교육과정` : `${m.period || ''} ${pubName(m.publisher) || ''} ${String(m.title || '').replace(/\s*\(.*$/, '')}`.trim(); };
  B.innerHTML = `<h2>최종 코드 정하기 <span class="hint">모든 목록</span></h2>${rsModeBar()}
    ${rsSumHtml(nE, nCell, nSame, fins(() => true), rows.length, closed ? `아직 안 열린 목록 ${closed}개는 빠짐` : '')}
    <div class="rs-filter rs-chk"><div class="rs-chips"><span class="rs-lab">회의 점검</span><button class="rs-chip ${RA.chk ? '' : 'on'}" data-rachk="">끄기</button>${RS_CHECKS.map((c) => `<button class="rs-chip p0 ${RA.chk === c.id ? 'on' : ''}" data-rachk="${c.id}" title="${esc(c.rule)}">${esc(c.name)} <b>${c.id === 'stale' ? `남음 ${rows.filter((x) => (x.stale || x.regroup) && !x.fin).length} / ${chkN[c.id]}` : chkN[c.id]}</b></button>`).join('')}${RA.chk ? `<span class="hint">${esc(RS_CHECKS.find((c) => c.id === RA.chk).rule)} · ${['r5ir', 'r5ar'].includes(RA.chk) ? '낱말로 찾은 후보라 눈으로 확인하세요 · ' : ''}점검 중에는 아래 1·2·3 고르기가 꺼져요${keptDone ? ` · <b>이번에 정한 ${keptDone}개도 목록에 남겨 뒀어요</b>(칩을 다시 누르면 남은 것만)` : ''}</span>` : ''}</div></div>
    <div class="rs-filter"><div class="rs-chips"><span class="rs-lab"><i>1</i>큰 묶음</span><button class="rs-chip big ${RA.grp ? '' : 'on'}" data-ragrp="">전체 <b>${rows.length}</b></button>${GORD.filter((x) => gcount[x]).map(gchip).join('')}</div>
    ${RA.grp && tOrder.length > 1 ? `<div class="rs-chips"><span class="rs-lab"><i>2</i>무엇이 다른가</span><button class="rs-chip ${RA.type ? '' : 'on'}" data-ratype="">${esc(RA.grp)} 전체 <b>${gcount[RA.grp]}</b></button>${tOrder.map(tchip).join('')}</div>` : ''}
    <div class="rs-chips"><span class="rs-lab"><i>3</i>내용 요소</span><button class="rs-chip ${RA.ce ? '' : 'on'}" data-race="">전체 <b>${rows.filter((x) => inG(x) && inT(x)).length}</b></button>${ceList.filter((c) => ceIn[c]).map(cechip).join('')}</div></div>
    <div class="bar">${RA.grp || RA.chk ? `<button id="raMaj">보이는 과제의 빈 최종을 다수결로 채우기 (${shown.filter((x) => !x.fin && x.maj.length).length})</button>` : ''}<label><input type="checkbox" id="raTodo" ${RA.onlyTodo ? 'checked' : ''}> 최종 안 정한 것만</label><b>최종 확정 ${fins(() => true)}/${rows.length}</b><span class="hint">줄을 누르면 오른쪽에 교과서 쪽이 나와요</span></div>
    <div class="rs-wrap"><div class="ov-wrap"><table class="t rs"><tr><th class="l">과제</th>${coders.map((c) => `<th>${esc(c)}</th>`).join('')}<th class="fin-h">최종</th></tr>
      ${view.map((x) => `<tr class="${x.g.key === RA.sel ? 'on' : ''} ${x.dis ? 'dis' : ''}" data-ra="${esc(x.g.key)}"><td class="l"><div class="hint">${esc(shortBook(x.book))}</div><div class="rs-t">${esc(x.title)}</div><div class="rs-ty p${x.pri}">${esc(x.type)}</div> <span class="rs-ty">${esc(x.ce)}</span><div class="hint">${esc(where0(x))}${x.g.list.length > 1 ? ` · ${x.cur ? '조각' : '하위 문항'} ${x.g.list.length}개` : ''}</div></td>
        ${x.by.map((b) => `<td>${b ? `${mini43(b.cells, x.diff)}<div class="rs-sl">${esc(stLit(b.cells))}</div>${b.done < b.all ? `<div class="hint">${b.done}/${b.all} 문항만 함</div>` : ''}` : '<span class="hint">—</span>'}</td>`).join('')}<td class="fin-c">${fin43(x.g.list[0].id, x.fin, x.maj)}</td></tr>`).join('') || `<tr><td colspan="${coders.length + 2}" class="hint">보여 줄 과제가 없어요.</td></tr>`}
      ${more > 0 ? `<tr><td colspan="${coders.length + 2}" class="hint">아래에 ${more}개가 더 있어요. 위에서 정하거나 묶음·유형을 골라 좁혀 보세요.</td></tr>` : ''}
    </table></div><aside id="raSide" class="rs-side"></aside></div>`;
  bindModeBar(B);
  B.querySelectorAll('[data-race]').forEach((b) => b.onclick = () => { RA.chk = ''; RA.ce = b.dataset.race; RA.sel = null; renderResults(); });
  B.querySelectorAll('[data-ragrp]').forEach((b) => b.onclick = () => { RA.chk = ''; RA.grp = b.dataset.ragrp; RA.type = ''; RA.ce = ''; RA.sel = null; renderResults(); });
  B.querySelectorAll('[data-rachk]').forEach((b) => b.onclick = () => { RA.chk = b.dataset.rachk; RA.keep = null; RA.sel = null; renderResults(); });
  B.querySelectorAll('[data-ratype]').forEach((b) => b.onclick = () => { RA.chk = ''; RA.type = b.dataset.ratype; RA.ce = ''; RA.sel = null; renderResults(); });
  $('#raTodo').onchange = (e) => { RA.onlyTodo = e.target.checked; renderResults(); };
  const rowOf = (key) => rows.find((x) => x.g.list[0].id === key);
  const F = (x) => RA.fins[x.book];
  const save = (books) => Promise.all([...new Set(books)].map((b) => saveFin43(true, RA.fins[b])));
  if ($('#raMaj')) $('#raMaj').onclick = async () => { const bs = []; let n = 0; shown.forEach((x) => { if (!x.fin && x.maj.length) { F(x).data.au[x.g.list[0].id] = { ids: x.g.list.map((u) => u.id), cells: x.maj, by: (S.coder || '') + '(다수결)', t: Date.now() }; bs.push(x.book); n++; } }); await save(bs); toast(`${n}개를 다수결로 채웠어요.`); renderResults(); };
  const setF = (x, cells) => { const key = x.g.list[0].id, d = F(x).data; d.au[key] = { ...(d.au[key] || {}), ids: x.g.list.map((u) => u.id), cells, by: S.coder || '', t: Date.now() }; x.fin = d.au[key]; return saveFin43(true, F(x)); };
  const onDel = (e) => { e.stopPropagation(); const key = e.currentTarget.closest('[data-fk]').dataset.fk, x = rowOf(key), d = F(x).data; delete d.au[key]; d.del = { ...(d.del || {}), [key]: Date.now() }; saveFin43(true, F(x)); renderResults(); };
  const onF43 = (e) => {
    e.stopPropagation(); const b = e.currentTarget, key = b.closest('[data-fk]').dataset.fk, x = rowOf(key);
    const cur = new Set((F(x).data.au[key] || {}).cells || x.maj || []); const k = b.dataset.f43;
    if (k === 'X') { const had = cur.has('X') && cur.size === 1; cur.clear(); if (!had) cur.add('X'); } else { cur.delete('X'); cur.has(k) ? cur.delete(k) : cur.add(k); }
    setF(x, CELL_ALL.filter((c) => cur.has(c)));
    const td = b.closest('td.fin-c'); td.innerHTML = fin43(key, x.fin, x.maj); bindFin(td);
  };
  const bindFin = (root) => {
    root.querySelectorAll('[data-f43]').forEach((b) => b.onclick = onF43);
    root.querySelectorAll('[data-f43del]').forEach((b) => b.onclick = onDel);
    root.querySelectorAll('[data-f43ok]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); const x = rowOf(b.closest('[data-fk]').dataset.fk); setF(x, x.maj); renderResults(); });
  };
  bindFin(B);
  B.querySelectorAll('[data-ra]').forEach((tr) => tr.onclick = () => { RA.sel = tr.dataset.ra; RA.pg = 0; B.querySelectorAll('[data-ra]').forEach((y) => y.classList.toggle('on', y === tr)); side(); });
  const side = async () => {
    const A = $('#raSide'); const x = view.find((y) => y.g.key === RA.sel); if (!A) return;
    if (!x) { A.innerHTML = ''; return; }
    A.classList.add('open');
    const g = x.g, m = S.metas[x.book] || {}, key = g.list[0].id, fm = F(x).data.au[key] || {};
    const head = `<div class="rs-sh"><b>${esc(x.title)}</b><button id="raX" class="rs-x" title="닫기">✕</button></div><div class="hint">${esc(bookName(x.book))} <a href="#" id="raGo">이 목록으로 가기</a></div>`;
    const list = `<label class="hint">최종 메모</label><textarea id="raMemo" class="memo" rows="2" placeholder="왜 이렇게 정했는지 (회의 메모)">${esc(fm.memo || '')}</textarea>
      <ol class="rs-sub">${g.list.map((u) => `<li>${esc(x.cur ? u.summary : `${u.task || ''} ${u.summary || ''}`)}</li>`).join('')}</ol>`;
    const bind = () => {
      if ($('#raX')) $('#raX').onclick = () => A.classList.remove('open');
      $('#raGo').onclick = async (e) => { e.preventDefault(); RS.all = false; RS.grp = ''; RS.type = ''; await selectBook(x.book); RS.sel = g.key; renderResults(); };
      $('#raMemo').onchange = (e) => { const d = F(x).data; d.au[key] = { ...(d.au[key] || { ids: g.list.map((u) => u.id), cells: [] }), memo: e.target.value, t: Date.now() }; saveFin43(true, F(x)); };
      A.querySelectorAll('[data-rapg]').forEach((b) => b.onclick = () => { RA.pg = +b.dataset.rapg; side(); });
    };
    if (x.cur || !m.pages) { A.innerHTML = head + list; bind(); return; }
    const ps = [...new Set(g.list.map((u) => u.page))]; RA.pg = Math.min(RA.pg, ps.length - 1); const pg = ps[RA.pg];
    A.innerHTML = head + `${ps.length > 1 ? `<div class="rs-pgs">${ps.map((p, i) => `<button data-rapg="${i}" class="${i === RA.pg ? 'on' : ''}">${esc(m.pages[p].label)}쪽</button>`).join('')}</div>` : `<div class="hint">${esc(m.pages[pg].label)}쪽</div>`}
      <div class="rs-stage"><img id="raImg" alt="${esc(m.pages[pg].label)}쪽">${g.list.filter((u) => u.page === pg && u.r).map((u) => `<div class="rs-box" style="left:${u.r[0] * 100}%;top:${u.r[1] * 100}%;width:${u.r[2] * 100}%;height:${u.r[3] * 100}%"></div>`).join('')}</div>` + list;
    bind();
    try { const url = await pageImage(x.book, m.pages[pg].file); const im = $('#raImg'); if (im && RA.sel === g.key) { im.src = url; im.onload = () => { const b = A.querySelector('.rs-box'); if (b) b.scrollIntoView({ block: 'center' }); }; } } catch { toast('쪽 이미지를 불러오지 못했습니다'); }
  };
  side();
}

// ───────── 묶음: 어떤 문항(박스)을 한 과제(분석 단위)로 묶었는지 보고 고치기 ─────────
// 자동 묶음 = 교과서는 같은 과제 번호(하위 문항 (1)(2) 앞까지)+붙은 쪽, 교육과정은 같은 원래 문장.
// 직접 묶음 = u.aug(묶음 이름). 떼어 낸 문항은 자기만의 aug를 가짐.
const GR = { sel: new Set(), onlyCE: '', onlyMulti: false, all: false, man: '', view: null, pg: 0, card: false, allPg: false, pick: '' };
const GR_COL = ['#d33', '#1f6fd1', '#1a9a4a', '#c27a00', '#8a3fd1', '#d1308a', '#0e9aa7', '#6b6b00'];
// 오른쪽 칸: 고른 과제의 교과서 쪽 그림에 묶인 문항 박스를 빨간 테두리로(번호표 = 묶음 안 순서). 교육과정은 원래 문장
async function grSide(x) {
  const A = $('#grSide'); if (!A) return;
  if (!x) { A.classList.remove('open'); A.innerHTML = '<p class="hint">과제 카드를 누르면 여기에 교과서 쪽과 묶인 문항 박스가 보여요.</p>'; return; }
  A.classList.add('open');
  const { book, g } = x, cur = isCur(book), m = S.metas[book] || {};
  const title = cur ? (g.list[0].orig || g.list[0].summary || '') : (taskBase(g.list[0].task) || g.list[0].summary || '');
  const head = `<div class="rs-sh"><b>${esc(title)}</b><button id="grX" class="rs-x" title="닫기">✕</button></div><div class="hint">${esc(bookName(book))} · 문항 ${g.list.length}개</div>`;
  const list = `<ol class="rs-sub">${g.list.map((u) => `<li>${esc(cur ? (u.summary || '') : `${u.task || ''} ${u.summary || ''}`)}${!cur && m.pages && m.pages[u.page] ? ` <span class="hint">${esc(m.pages[u.page].label)}쪽</span>` : ''}</li>`).join('')}</ol>`;
  const bindX = () => { if ($('#grX')) $('#grX').onclick = () => A.classList.remove('open'); };
  if (cur || !m.pages) { A.innerHTML = head + `<div class="ag-cur">${esc(g.list[0].orig || '')}</div>` + list; bindX(); return; }
  const ps = [...new Set(g.list.map((u) => u.page))]; GR.pg = Math.min(GR.pg, ps.length - 1); const pg = ps[GR.pg];
  A.innerHTML = head + `${ps.length > 1 ? `<div class="rs-pgs">${ps.map((p, i) => `<button data-grpg="${i}" class="${i === GR.pg ? 'on' : ''}">${esc(m.pages[p].label)}쪽</button>`).join('')}</div>` : `<div class="hint">${esc(m.pages[pg].label)}쪽</div>`}
    <div class="rs-stage"><img id="grImg" alt="${esc(m.pages[pg].label)}쪽">${g.list.map((u, i) => (u.page === pg && u.r ? `<div class="rs-box" style="left:${u.r[0] * 100}%;top:${u.r[1] * 100}%;width:${u.r[2] * 100}%;height:${u.r[3] * 100}%"><span class="gr-no">${i + 1}</span></div>` : '')).join('')}</div>` + list;
  bindX();
  A.querySelectorAll('[data-grpg]').forEach((b) => b.onclick = () => { GR.pg = +b.dataset.grpg; grSide(x); });
  try { const url = await pageImage(book, m.pages[pg].file); const im = $('#grImg'); if (im && GR.view && GR.view.g.key === g.key) { im.src = url; im.onload = () => { const b = A.querySelector('.rs-box'); if (b) b.scrollIntoView({ block: 'center' }); }; } } catch { toast('쪽 이미지를 불러오지 못했습니다'); }
}
// 카드 누르면 그림 보기(체크박스·버튼·링크를 누를 때는 빼고)
function bindGrCards(B, find) {
  B.querySelectorAll('[data-grv]').forEach((c) => c.onclick = (e) => {
    if (e.target.closest('input, a, button:not([data-grshow])') || (e.target.closest('label') && !e.target.closest('[data-grshow]'))) return;
    const x = find(c.dataset.grv); if (!x) return;
    GR.view = x; GR.pg = 0; B.querySelectorAll('[data-grv]').forEach((y) => y.classList.toggle('on', y === c)); grSide(x);
  });
  const v = GR.view && find(GR.view.book + '|' + GR.view.g.key); GR.view = v || null; grSide(v || null);
}
const grModeBar = () => `<div class="rs-chips"><button class="rs-chip big ${GR.all ? '' : 'on'}" data-grall0="0">이 목록 (고치기)</button><button class="rs-chip big ${GR.all ? 'on' : ''}" data-grall0="1">모든 목록 한꺼번에 (보기)</button></div>`;
const bindGrMode = (B) => B.querySelectorAll('[data-grall0]').forEach((b) => b.onclick = () => { GR.all = b.dataset.grall0 === '1'; renderGroups(); });
// 목록 칩(맨 위 두 버튼 바로 아래): '이 목록'이면 누른 목록의 고치기 화면으로(위쪽 '목록' 선택과 같은 selectBook), '모든 목록'이면 그 목록만 걸러 보기
const grPickBar = () => {
  const ids = [...S.cfg.books].sort(grBookCmp), picks = [...new Set(ids.map(grPick))], on = GR.all ? GR.pick : (S.book ? grPick(S.book) : '');
  let h = `<div class="rs-chips"><span class="rs-lab">목록</span>${GR.all ? `<button class="rs-chip ${GR.pick ? '' : 'on'}" data-grpick="">전체</button>` : ''}${picks.map((k) => `<button class="rs-chip ${on === k ? 'on' : ''}" data-grpick="${esc(k)}">${esc(k)}</button>`).join('')}</div>`;
  if (!GR.all && on) h += `<div class="rs-chips"><span class="rs-lab"></span>${ids.filter((id) => grPick(id) === on).map((id) => `<button class="rs-chip ${id === S.book ? 'on' : ''}" data-grbook="${esc(id)}">${esc(isCur(id) ? bookName(id) : (S.metas[id] || {}).title || id)}</button>`).join('')}</div>`;
  return h;
};
const bindGrPick = (B) => {
  const go = async (id) => { if (!id) return; GR.onlyCE = ''; GR.sel.clear(); GR.view = null; await selectBook(id); renderGroups(); };
  B.querySelectorAll('[data-grpick]').forEach((b) => b.onclick = () => { const k = b.dataset.grpick; if (GR.all) { GR.pick = k; GR.onlyCE = ''; return renderGroups(); } go([...S.cfg.books].sort(grBookCmp).find((x) => grPick(x) === k)); });
  B.querySelectorAll('[data-grbook]').forEach((b) => b.onclick = () => go(b.dataset.grbook));
};
// 교과서 쪽마다 그림 위에 박스를 그리고, 같은 과제로 묶인 박스는 같은 색·같은 번호(2개 이상 묶인 것만 색, 혼자인 것은 검정 실선). 박스를 누르면 고르기
function grPages(shown, m, hint = true) {
  const gno = new Map(); let n = 0; shown.forEach((g) => { if (g.list.length > 1) gno.set(g.key, ++n); });
  const at = new Map(); shown.forEach((g) => g.list.forEach((u, i) => { if (u.r && m.pages[u.page]) { if (!at.has(u.page)) at.set(u.page, []); at.get(u.page).push({ u, g, i }); } }));
  const ps = [...at.keys()].sort((a, b) => a - b);
  if (!ps.length) return '<p class="hint">보여 줄 과제가 없어요.</p>';
  return `${hint ? '<p class="hint">박스 위 \'1-2\'는 1번 과제의 2번째 문항이라는 뜻이에요. 검정 박스는 혼자서 한 과제인 문항. 박스를 누르면 골라지고, 다시 누르면 취소돼요.</p>' : ''}
    <div class="gp-list">${ps.map((p) => `<div class="gp-page" data-gpp="${p}"><div class="gp-lab">${esc(m.pages[p].label)}쪽${hint ? '' : ' <a href="#" class="gp-go" data-gpgo="1">이 쪽 고치기 →</a>'}</div><div class="rs-stage"><img data-gpimg="${p}" alt="${esc(m.pages[p].label)}쪽">${at.get(p).map(({ u, g, i }) => {
      const k = gno.get(g.key), col = k ? GR_COL[(k - 1) % GR_COL.length] : '#111', name = taskBase(g.list[0].task) || g.list[0].summary || '';
      return `<div class="gp-box ${k ? '' : 'one'} ${GR.sel.has(u.id) ? 'sel' : ''}" data-gbu="${u.id}" title="${esc(`${name} · ${u.task || ''} ${u.summary || ''}`)}" style="--c:${col};left:${u.r[0] * 100}%;top:${u.r[1] * 100}%;width:${u.r[2] * 100}%;height:${u.r[3] * 100}%">${k ? `<span class="gp-tag">${k}${g.list.length > 1 ? `<small>-${i + 1}</small>` : ''} ${esc(name.slice(0, 12))}</span>` : `<span class="gp-tag one">${esc(name.slice(0, 12))}</span>`}</div>`;
    }).join('')}</div></div>`).join('')}</div>`;
}
// 쪽 그림은 화면 가까이 왔을 때만 불러옴(모든 목록이면 수백 쪽). 목록 id는 가장 가까운 [data-gpb]에서, 없으면 def
function grLazy(B, def) {
  const load = async (im) => { const b = (im.closest('[data-gpb]') || {}).dataset?.gpb || def, m = S.metas[b]; if (!m || !m.pages) return; try { im.src = await pageImage(b, m.pages[im.dataset.gpimg].file); } catch { im.alt = '쪽 이미지를 불러오지 못했습니다'; } };
  const ims = [...B.querySelectorAll('[data-gpimg]')];
  if (!('IntersectionObserver' in window)) { ims.forEach(load); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); load(e.target); } }), { rootMargin: '600px 0px' });
  ims.forEach((im) => io.observe(im));
}
async function renderGroups() {
  const B = $('#groupsBody'); if (!B) return;
  if (GR.all) return renderGroupsAll();
  if (!S.book) { B.innerHTML = `<h2>묶음 확인</h2>${grModeBar()}${grPickBar()}<p class="hint">위에서 목록을 고르세요.</p>`; bindGrMode(B); bindGrPick(B); return; }
  const book = S.book, cur = isCur(), m = S.metas[book] || {};
  let F = null; try { F = await getStore(`final/${book}_43.json`); } catch {}
  if (book !== S.book) return;
  const fin = (F && F.data && F.data.au) || {};
  const kinds = S.cfg.defaultKinds || ['main', 'intro'];
  const units = S.units.filter((u) => kinds.includes(u.kind || 'main'));
  const map = auMap(units, cur, book), groups = [], gi = new Map();
  [...units].sort((x, y) => (x.page || 0) - (y.page || 0)).forEach((u) => { const k = map.get(u.id); if (!gi.has(k)) { gi.set(k, { key: k, list: [] }); groups.push(gi.get(k)); } gi.get(k).list.push(u); });
  GR.sel = new Set([...GR.sel].filter((id) => units.some((u) => u.id === id)));
  const pgl = (u) => (cur ? (u.std || '') : m.pages && m.pages[u.page] ? m.pages[u.page].label + '쪽' : '');
  const ceG = (g) => ceOfG(g.list);
  const ces = [...new Set(groups.map(ceG))];
  let shown = groups;
  if (GR.onlyCE) shown = shown.filter((g) => ceG(g) === GR.onlyCE);
  if (GR.onlyMulti) shown = shown.filter((g) => g.list.length > 1);
  const nMan = groups.filter((g) => g.list.some((u) => u.aug)).length;
  const finWarn = (g) => { const f = fin[g.list[0].id]; const ids = g.list.map((u) => u.id).sort().join(); const stale = Object.entries(fin).filter(([k, v]) => v && Array.isArray(v.ids) && v.ids.some((id) => g.list.some((u) => u.id === id)) && v.ids.slice().sort().join() !== ids); return f && Array.isArray(f.ids) && f.ids.slice().sort().join() === ids ? '' : stale.length || (f && f.ids && f.ids.slice().sort().join() !== ids) ? '<span class="gr-warn">묶음이 바뀜 · 최종 코드 다시 확인</span>' : ''; };
  B.innerHTML = `<h2>묶음 확인 <span class="hint">${esc(bookName(book))}</span></h2>${grModeBar()}${grPickBar()}
    <p class="note">${!cur && m.pages && !GR.card ? '같은 색 박스끼리 한 과제예요.' : '카드 하나가 한 과제예요.'} 한 과제는 한 번에 코딩하고, 일치도도 과제마다 셉니다. 처음에는 ${cur ? '교육과정의 같은 문장에서 나온 것끼리' : '문제 번호가 같고 쪽이 이어지면(예: 6-1·6-2·6-3)'} 저절로 묶었어요. 잘못 묶였으면 ${!cur && m.pages && !GR.card ? '박스를 눌러' : '체크해서'} 고른 뒤 아래 버튼을 누르세요.</p>
    <div class="rs-stats">
      <div class="rs-stat"><span>과제(분석 단위)</span><b>${groups.length}</b><small>문항 ${units.length}개</small></div>
      <div class="rs-stat"><span>2개 이상 묶인 과제</span><b>${groups.filter((g) => g.list.length > 1).length}</b></div>
      <div class="rs-stat"><span>직접 고친 묶음</span><b>${nMan}</b></div>
      <div class="rs-stat"><span>최종 코드 다시 확인</span><b>${groups.filter((g) => finWarn(g)).length}</b><small>묶음이 바뀐 과제</small></div>
    </div>
    <div class="rs-filter"><div class="rs-chips"><span class="rs-lab">내용 요소</span><button class="rs-chip ${GR.onlyCE ? '' : 'on'}" data-grce="">전체 <b>${groups.length}</b></button>${ces.map((c) => `<button class="rs-chip ${GR.onlyCE === c ? 'on' : ''}" data-grce="${esc(c)}">${esc(c)} <b>${groups.filter((g) => ceG(g) === c).length}</b></button>`).join('')}<label class="hint" style="margin-left:8px"><input type="checkbox" id="grMulti" ${GR.onlyMulti ? 'checked' : ''}> 2개 이상 묶인 것만</label></div></div>
    <div class="bar gr-bar"><b id="grN">고른 문항 ${GR.sel.size}개</b><button id="grJoin" class="gr-main" title="고른 문항을 한 과제로 합쳐요">합치기</button><button id="grSplit" title="고른 문항을 하나씩 다른 과제로 나눠요">분리하기</button><button id="grAuto" title="직접 합치거나 분리한 문항을 처음 묶음으로 돌려요">되돌리기</button><button id="grClear" title="고른 것을 모두 풀어요">선택 취소</button></div>
    ${!cur && m.pages ? `<div class="rs-chips"><span class="rs-lab">보기</span><button class="rs-chip ${GR.card ? '' : 'on'}" data-grcard="0">교과서 쪽으로</button><button class="rs-chip ${GR.card ? 'on' : ''}" data-grcard="1">카드로</button></div>` : ''}
    ${!cur && m.pages && !GR.card ? grPages(shown, m) : `<div class="rs-wrap"><div class="gr-list">${shown.map((g, i) => { const man = g.list.some((u) => u.aug); return `<div class="gr-card ${g.list.length > 1 ? 'multi' : ''} ${GR.view && GR.view.book === book && GR.view.g.key === g.key ? 'on' : ''}" data-grk="${esc(g.key)}" data-grv="${esc(book + '|' + g.key)}">
      <div class="gr-head"><label><input type="checkbox" data-grall="${esc(g.key)}" ${g.list.every((u) => GR.sel.has(u.id)) ? 'checked' : ''}> <b>${esc(cur ? (g.list[0].orig || g.list[0].summary || '') : (taskBase(g.list[0].task) || g.list[0].summary || '(과제 번호 없음)'))}</b></label>
        <span class="rs-ty">${esc(ceG(g))}</span><span class="rs-ty ${man ? 'p0' : ''}">${man ? '직접 묶음' : '자동 묶음'}</span><span class="hint">문항 ${g.list.length}개 · ${esc([...new Set(g.list.map(pgl))].join('·'))}</span>${finWarn(g)}<button class="gr-show" data-grshow>${cur ? '원래 문장 보기' : '쪽 그림 보기'}</button></div>
      <ol class="gr-items">${g.list.map((u) => `<li><label><input type="checkbox" data-gru="${u.id}" ${GR.sel.has(u.id) ? 'checked' : ''}> <span class="gr-task">${esc(cur ? (u.task || '') : (u.task || ''))}</span> ${esc(u.summary || '')} <span class="hint">${esc(pgl(u))}${(u.kind || 'main') !== 'main' ? ' · ' + esc(KINDS[u.kind] || u.kind) : ''}</span></label></li>`).join('')}</ol></div>`; }).join('') || '<p class="hint">보여 줄 과제가 없어요.</p>'}</div><aside id="grSide" class="rs-side"></aside></div>`}`;
  bindGrMode(B); bindGrPick(B);
  B.querySelectorAll('[data-grcard]').forEach((b) => b.onclick = () => { GR.card = b.dataset.grcard === '1'; renderGroups(); });
  if (!cur && m.pages && !GR.card) {
    B.querySelectorAll('[data-gbu]').forEach((d) => d.onclick = () => { const id = d.dataset.gbu; GR.sel.has(id) ? GR.sel.delete(id) : GR.sel.add(id); d.classList.toggle('sel', GR.sel.has(id)); $('#grN').textContent = `고른 문항 ${GR.sel.size}개`; });
    grLazy(B, book);
  } else bindGrCards(B, (k) => { const g = groups.find((y) => book + '|' + y.key === k); return g ? { book, g } : null; });
  const upd = () => { $('#grN').textContent = `고른 문항 ${GR.sel.size}개`; };
  B.querySelectorAll('[data-gru]').forEach((c) => c.onchange = () => { c.checked ? GR.sel.add(c.dataset.gru) : GR.sel.delete(c.dataset.gru); upd(); });
  B.querySelectorAll('[data-grall]').forEach((c) => c.onchange = () => { const g = groups.find((x) => x.key === c.dataset.grall); g.list.forEach((u) => (c.checked ? GR.sel.add(u.id) : GR.sel.delete(u.id))); c.closest('.gr-card').querySelectorAll('[data-gru]').forEach((x) => { x.checked = c.checked; }); upd(); });
  B.querySelectorAll('[data-grce]').forEach((b) => b.onclick = () => { GR.onlyCE = b.dataset.grce; renderGroups(); });
  $('#grMulti').onchange = (e) => { GR.onlyMulti = e.target.checked; renderGroups(); };
  const picked = () => S.units.filter((u) => GR.sel.has(u.id));
  const done = (msg) => { GR.sel.clear(); auNow.sig = null; renderGroups(); toast(msg); };
  $('#grJoin').onclick = () => { const us = picked(); if (us.length < 2) return toast('합칠 문항을 2개 이상 고르세요.'); const name = 'g' + Date.now().toString(36); us.forEach((u) => { u.aug = name; markDirty(u); }); done(`${us.length}개 문항을 한 과제로 합쳤어요. 최종 코드가 있던 과제는 다시 확인하세요.`); };
  $('#grSplit').onclick = () => { const us = picked(); if (!us.length) return toast('분리할 문항을 고르세요.'); us.forEach((u) => { u.aug = 's' + u.id; markDirty(u); }); done(`${us.length}개 문항을 하나씩 분리했어요.`); };
  $('#grAuto').onclick = () => { const us = picked().filter((u) => u.aug); if (!us.length) return toast('되돌릴 문항을 고르세요(직접 합치거나 분리한 문항만).'); us.forEach((u) => { delete u.aug; markDirty(u); }); done(`${us.length}개 문항을 처음 묶음으로 되돌렸어요.`); };
  $('#grClear').onclick = () => { GR.sel.clear(); renderGroups(); };
}

// 모든 목록의 묶음을 한꺼번에 보기(2개 이상 묶인 과제만). 고치기는 '이 목록'에서
// 모든 목록 보는 순서: 교육과정(2009→2015→2022) → 교과서 미래엔·비상·동아, 출판사 안에서 시기 → 학년 → 단원 목차(목록 id 순)
const GR_PUB = ['미래엔', '비상', '동아'];
function grBookKey(id) {
  const m = S.metas[id] || {}, cur = isCur(id), pi = GR_PUB.findIndex((p) => (m.publisher || '').startsWith(p));
  const gr = +(((m.title || '').match(/중\s*(\d)/) || [])[1] || 0);
  return [cur ? 0 : 1, cur ? 0 : (pi < 0 ? 9 : pi), +(m.period || 0), gr, id];
}
// 모든 목록 보기에서 고르는 목록 칩: 교육과정 / 출판사+시기(예: 미래엔 2015)
const grPick = (id) => { const m = S.metas[id] || {}; if (isCur(id)) return '교육과정'; const p = GR_PUB.find((x) => (m.publisher || '').startsWith(x)) || pubName(m.publisher) || '기타'; return `${p} ${m.period || ''}`.trim(); };
const grBookCmp = (a, b) => { const x = grBookKey(a), y = grBookKey(b); for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] < y[i] ? -1 : 1; return 0; };
// 모든 목록 · 교과서 쪽으로: 고른 조건(직접/자동·내용 요소)에 맞는 2개 이상 묶인 과제가 있는 쪽만, 목록마다 이어서. 그 쪽의 다른 박스도 함께(혼자면 검정 실선). 보기 전용
function grAllPages(shown, BG) {
  // 묶인 과제(shown, 위 칩으로 거른 것)는 늘 넣고, '모든 쪽'이면 혼자인 과제도(내용 요소 칩만 적용)
  const keys = new Set(shown.map((x) => x.book + '|' + x.g.key));
  const one = (id, g) => g.list.length === 1 && (!GR.onlyCE || ceOfG(g.list) === GR.onlyCE) && GR.man !== 'auto' && (GR.man !== 'man' || g.list[0].aug);
  const books = Object.keys(BG).map((id) => {
    const m = S.metas[id] || {}, cur = isCur(id), all = BG[id] || [];
    const multi = all.filter((g) => keys.has(id + '|' + g.key));
    let gs;
    if (GR.allPg) gs = all.filter((g) => keys.has(id + '|' + g.key) || one(id, g));
    else { const pages = new Set(multi.flatMap((g) => g.list.map((u) => u.page))); gs = cur ? multi : all.filter((g) => keys.has(id + '|' + g.key) || (g.list.length === 1 && pages.has(g.list[0].page))); }
    return { id, m, cur, multi, gs };
  }).filter((b) => b.gs.length && (b.cur || b.m.pages));
  if (!books.length) return '<p class="hint">보여 줄 과제가 없어요.</p>';
  const head = (b) => `<h3>${esc(bookName(b.id))} <span class="hint">묶인 ${b.cur ? '문장' : '과제'} ${b.multi.length}개 · 혼자 ${b.gs.length - b.multi.length}개</span> <a href="#" data-grgo="${esc(b.id)}">이 목록에서 고치기</a></h3>`;
  return `<p class="hint">순서: 교육과정 2009→2015→2022, 교과서 미래엔·비상·동아(각각 2009→2015→2022, 중1→중3 목차 순). 교과서는 같은 색 박스끼리 한 과제, 검정 박스는 혼자인 과제. ${GR.allPg ? '지금은 모든 쪽을 보여요.' : '지금은 2개 이상 묶인 과제가 있는 쪽만 보여요.'} 고치려면 목록 이름 옆 '이 목록에서 고치기'.</p>` +
    books.map((b) => {
      if (b.cur) return `<div class="gp-book" data-gpb="${esc(b.id)}">${head(b)}<div class="gr-list">${b.gs.map((g) => { const x = g.list.length > 1; return `<div class="gr-card ${x ? 'multi' : ''}"><div class="gr-head"><b>${esc(g.list[0].orig || g.list[0].summary || '')}</b><span class="rs-ty">${esc(ceOfG(g.list))}</span>${x ? `<span class="rs-ty ${g.list.some((u) => u.aug) ? 'p0' : ''}">${g.list.some((u) => u.aug) ? '직접 묶음' : '자동 묶음'}</span>` : '<span class="rs-ty">혼자</span>'}<span class="hint">문항 ${g.list.length}개</span></div><ol class="gr-items">${g.list.map((u) => `<li>${esc(u.summary || '')} <span class="hint">${esc(u.std || '')}</span></li>`).join('')}</ol></div>`; }).join('')}</div></div>`;
      return `<div class="gp-book" data-gpb="${esc(b.id)}">${head(b)}${grPages(b.gs, b.m, false)}</div>`;
    }).join('');
}
async function renderGroupsAll() {
  const B = $('#groupsBody');
  B.innerHTML = `<h2>묶음 확인 <span class="hint">모든 목록</span></h2>${grModeBar()}<p class="hint">모든 목록을 불러오는 중…</p>`; bindGrMode(B);
  const kinds = S.cfg.defaultKinds || ['main', 'intro'];
  const all = await Promise.all([...S.cfg.books].sort(grBookCmp).map((id) => getStore(`books/${id}/units.json`).then((u) => [id, (u.data && u.data.units) || []]).catch(() => [id, []])));
  if (!GR.all) return;
  const picks = [...new Set(all.map(([id]) => grPick(id)))]; if (!picks.includes(GR.pick)) GR.pick = '';
  const G = [], BG = {};
  all.filter(([id]) => !GR.pick || grPick(id) === GR.pick).forEach(([id, us]) => {
    const cur = isCur(id), m = S.metas[id] || {}, units = us.filter((u) => kinds.includes(u.kind || 'main'));
    const map = auMap(units, cur, id), gi = new Map(), groups = [];
    [...units].sort((x, y) => (x.page || 0) - (y.page || 0)).forEach((u) => { const k = map.get(u.id); if (!gi.has(k)) { gi.set(k, { key: k, list: [] }); groups.push(gi.get(k)); } gi.get(k).list.push(u); });
    BG[id] = groups;
    groups.forEach((g) => { if (g.list.length < 2) return; G.push({ book: id, cur, m, g, ce: ceOfG(g.list), man: g.list.some((u) => u.aug) }); });
  });
  const ces = [...new Set(G.map((x) => x.ce))];
  let shown = G; if (GR.onlyCE) shown = shown.filter((x) => x.ce === GR.onlyCE); if (GR.man) shown = shown.filter((x) => (GR.man === 'man') === x.man);
  const pgl = (x, u) => (x.cur ? (u.std || '') : x.m.pages && x.m.pages[u.page] ? x.m.pages[u.page].label + '쪽' : '');
  B.innerHTML = `<h2>묶음 확인 <span class="hint">모든 목록</span></h2>${grModeBar()}${grPickBar()}
    <p class="note">2개 이상의 문항이 한 과제로 묶인 것만 보여요. 고치려면 그 목록을 고른 뒤 '이 목록 (고치기)'에서 하세요.</p>
    <div class="rs-stats"><div class="rs-stat"><span>2개 이상 묶인 과제</span><b>${G.length}</b><small>문항 ${G.reduce((a, x) => a + x.g.list.length, 0)}개</small></div><div class="rs-stat p0"><span>직접 묶음</span><b>${G.filter((x) => x.man).length}</b><small>묶음 탭에서 고친 것</small></div><div class="rs-stat"><span>자동 묶음</span><b>${G.filter((x) => !x.man).length}</b><small>같은 과제 번호·원래 문장</small></div></div>
    <div class="rs-filter"><div class="rs-chips"><span class="rs-lab">묶은 방법</span>${[['', '전체'], ['man', '직접 묶음'], ['auto', '자동 묶음']].map(([k, n]) => `<button class="rs-chip ${GR.man === k ? 'on' : ''}" data-grman="${k}">${n} <b>${k ? G.filter((x) => (k === 'man') === x.man).length : G.length}</b></button>`).join('')}</div>
    <div class="rs-chips"><span class="rs-lab">내용 요소</span><button class="rs-chip ${GR.onlyCE ? '' : 'on'}" data-grce="">전체</button>${ces.map((c) => `<button class="rs-chip ${GR.onlyCE === c ? 'on' : ''}" data-grce="${esc(c)}">${esc(c)} <b>${G.filter((x) => x.ce === c).length}</b></button>`).join('')}</div></div>
    <div class="rs-chips"><span class="rs-lab">보기</span><button class="rs-chip ${GR.card ? '' : 'on'}" data-grcard="0">교과서 쪽으로</button><button class="rs-chip ${GR.card ? 'on' : ''}" data-grcard="1">카드로</button>${GR.card ? '' : `<span class="rs-lab" style="margin-left:12px">쪽</span><button class="rs-chip ${GR.allPg ? '' : 'on'}" data-grallpg="0">묶인 과제 있는 쪽만</button><button class="rs-chip ${GR.allPg ? 'on' : ''}" data-grallpg="1">모든 쪽 (안 묶인 것도)</button>`}</div>
    ${!GR.card ? grAllPages(shown, BG) : `<div class="rs-wrap"><div class="gr-list">${shown.map((x) => `<div class="gr-card multi ${GR.view && GR.view.book === x.book && GR.view.g.key === x.g.key ? 'on' : ''}" data-grv="${esc(x.book + '|' + x.g.key)}"><div class="hint">${esc(bookName(x.book))}</div><div class="gr-head"><b>${esc(x.cur ? (x.g.list[0].orig || x.g.list[0].summary || '') : (taskBase(x.g.list[0].task) || x.g.list[0].summary || ''))}</b><span class="rs-ty">${esc(x.ce)}</span><span class="rs-ty ${x.man ? 'p0' : ''}">${x.man ? '직접 묶음' : '자동 묶음'}</span><span class="hint">문항 ${x.g.list.length}개</span> <a href="#" data-grgo="${esc(x.book)}">이 목록에서 고치기</a></div>
      <ol class="gr-items">${x.g.list.map((u) => `<li><span class="gr-task">${esc(u.task || '')}</span> ${esc(u.summary || '')} <span class="hint">${esc(pgl(x, u))}</span></li>`).join('')}</ol></div>`).join('') || '<p class="hint">보여 줄 과제가 없어요.</p>'}</div><aside id="grSide" class="rs-side"></aside></div>`}`;
  bindGrMode(B);
  B.querySelectorAll('[data-grcard]').forEach((b) => b.onclick = () => { GR.card = b.dataset.grcard === '1'; renderGroups(); });
  // 쪽 이름 옆 '이 쪽 고치기'나 박스를 누르면 그 목록의 '이 목록 (고치기)'로 가서 같은 쪽으로 내려감(박스를 눌렀으면 그 문항을 골라 둠)
  B.querySelectorAll('.gp-book .gp-page').forEach((pg) => pg.onclick = async (e) => {
    const box = e.target.closest('[data-gbu]'), go = e.target.closest('[data-gpgo]'); if (!box && !go) return; e.preventDefault();
    const id = pg.closest('[data-gpb]').dataset.gpb, p = pg.dataset.gpp;
    GR.all = false; GR.card = false; GR.onlyCE = ''; GR.onlyMulti = false; GR.sel.clear(); if (box) GR.sel.add(box.dataset.gbu);
    await selectBook(id); await renderGroups();
    const t = $('#groupsBody').querySelector(`.gp-page[data-gpp="${p}"]`);
    if (t) { const go = () => t.scrollIntoView({ block: 'start' }); go(); [400, 1200, 2500].forEach((ms) => setTimeout(go, ms)); } // 위쪽 그림이 늦게 들어와 밀리면 다시 맞춤
    toast(box ? '그 문항을 골라 두었어요. 같이 묶을 박스를 더 누르고 위 버튼을 누르세요.' : '이 쪽에서 박스를 눌러 고른 뒤 위 버튼으로 묶거나 떼세요.');
  });
  B.querySelectorAll('[data-grallpg]').forEach((b) => b.onclick = () => { GR.allPg = b.dataset.grallpg === '1'; renderGroups(); });
  if (!GR.card) grLazy(B); else bindGrCards(B, (k) => shown.find((x) => x.book + '|' + x.g.key === k) || null);
  B.querySelectorAll('[data-grman]').forEach((b) => b.onclick = () => { GR.man = b.dataset.grman; renderGroups(); });
  bindGrPick(B);
  B.querySelectorAll('[data-grce]').forEach((b) => b.onclick = () => { GR.onlyCE = b.dataset.grce; renderGroups(); });
  B.querySelectorAll('[data-grgo]').forEach((a) => a.onclick = async (e) => { e.preventDefault(); GR.all = false; await selectBook(a.dataset.grgo); renderGroups(); });
}

// ───────── 엑셀(.xlsx) 내보내기: SheetJS를 누를 때만 불러옴 ─────────
let XLSXP = null;
function loadXlsx() {
  return XLSXP ||= new Promise((ok, no) => {
    if (window.XLSX) return ok(window.XLSX);
    const sc = document.createElement('script');
    sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
    sc.onload = () => ok(window.XLSX);
    sc.onerror = () => { XLSXP = null; no(new Error('엑셀 도구를 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 눌러 주세요.')); };
    document.head.appendChild(sc);
  });
}
// sheets: [[시트 이름, 행 배열]]. 열 너비는 내용 길이로
async function saveXlsx(name, sheets) {
  let X; try { X = await loadXlsx(); } catch (e) { toast(e.message); return; }
  const wb = X.utils.book_new();
  sheets.forEach(([n, rows]) => {
    const ws = X.utils.aoa_to_sheet(rows);
    const w = Math.max(...rows.map((r) => r.length), 1);
    ws['!cols'] = Array.from({ length: w }, (_, i) => ({ wch: Math.min(50, Math.max(6, ...rows.slice(0, 300).map((r) => String(r[i] ?? '').length + 2))) }));
    X.utils.book_append_sheet(wb, ws, n.replace(/[\\/?*[\]:]/g, ' ').slice(0, 31));
  });
  X.writeFile(wb, name);
}
// 단위별 세 명 코딩 시트: u._book·u._no가 있으면 그 목록, 없으면 지금 목록
function unitSheet(units, itemsOf, finOf) {
  const coders = cmpWho();
  const head = ['구분', '시기', '출판사', '목록', '번호', '위치', '유형', '발문 요약', '내용 요소', ...coders.flatMap((c) => [`${c} 코드`, `${c} 소양`]), '코드 세 명 일치', '소양 세 명 일치', '최종 코드', '최종 소양', '메모', '단위ID'];
  const same = (a) => (a.every(Boolean) ? (a.every((v) => v === a[0]) ? '예' : '아니오') : '');
  return [head, ...units.map((u) => {
    const b = u._book || S.book, m = S.metas[b] || {}, its = coders.map((c) => itemsOf(c)[u.id] || {});
    const cs = its.map((x) => codesOf(x).slice().sort().join('+')), ls = its.map((x) => litList().filter((l) => litsOf(x).includes(l)).map(litShort).join('+'));
    const f = finOf(u) || {};
    return [isCur(b) ? '교육과정' : '교과서', m.period || '', isCur(b) ? '' : pubName(m.publisher), bookName(b), u._no || unitNo(u), where(b, u), KINDS[u.kind || 'main'], u.summary || u.task || '', unitCE(u).join(';'),
      ...cs.flatMap((c, i) => [c, ls[i]]), same(cs), same(ls), codesOf(f).join('+'), litsOf(f).map(litShort).join('+'), its.map((x) => x.memo).filter(Boolean).join(' / '), u.id];
  })];
}
async function exportOverviewXlsx() {
  const units = [], itemsBy = Object.fromEntries(cmpWho().map((c) => [c, {}])), fin = {};
  S.cfg.books.forEach((id) => {
    const o = OV.cache[id]; if (!o || !o.r.opened) return;
    o.units.forEach((u, i) => { if (CMP.kinds.includes(u.kind || 'main')) units.push({ ...u, _book: id, _no: i + 1 }); });
    cmpWho().forEach((c) => Object.assign(itemsBy[c], (o.r.data[c] && o.r.data[c].items) || {}));
    Object.assign(fin, o.fin);
  });
  await saveXlsx(`일치율_전체_${new Date().toISOString().slice(0, 10)}.xlsx`, [['한눈에 보기', ovRows(true)], ['전체 단위 코더별 칸', [['목록', '단위', '과제', '발문 요약', ...cmpWho()], ...units.map((u) => [bookName(u._book), u._no, u.task || '', u.summary || '', ...cmpWho().map((c) => { const it = itemsBy[c][u.id]; return it && Array.isArray(it.cells) ? [...it.cells].sort((a, b) => CELLS12.indexOf(a) - CELLS12.indexOf(b)).join(' ') : ''; })])]]]);
}

// ───────── 비교 화면 ─────────
const CMP = { level: 'fine', onlyDis: true, kinds: null, who: null };
// 11/10: 비교할 사람을 골라서(2명 이상) 그 사람들이 모두 완료하면 비교를 엶
const cmpWho = () => { if (!CMP.who) { try { CMP.who = JSON.parse(localStorage.getItem('cmpWho') || 'null'); } catch {} } const all = S.cfg.coders; const w = (CMP.who || all).filter((c) => all.includes(c)); return w.length >= 2 ? w : all; };
const whoQ = () => (cmpWho().length < S.cfg.coders.length ? `&who=${encodeURIComponent(cmpWho().join(','))}` : '');
const whoBox = () => `<div class="bar who-box"><span>비교할 사람</span>${S.cfg.coders.map((c) => `<label><input type="checkbox" data-cmpwho="${esc(c)}" ${cmpWho().includes(c) ? 'checked' : ''}> ${esc(c)}</label>`).join(' ')}<span class="hint">2명 이상 · 체크한 사람이 모두 '코딩 완료'를 누르면 열려요</span></div>`;
const whoWarn = () => { const out = S.cfg.coders.filter((c) => !cmpWho().includes(c)); return out.length ? `<p class="note" style="border-left:4px solid var(--bad);padding-left:8px"><b>${esc(cmpWho().join('·'))} ${cmpWho().length}인 비교</b>예요. ${esc(out.join('·'))}님은 이 목록을 아직 코딩하지 않았다면 코딩을 마칠 때까지 이 화면을 보지 마세요(독립 코딩 유지). 보고서에는 이 목록을 ${cmpWho().length}인 비교로 적어요.</p>` : ''; };
function bindWho(root, after) {
  root.querySelectorAll('[data-cmpwho]').forEach((el) => el.onchange = () => {
    const w = [...root.querySelectorAll('[data-cmpwho]:checked')].map((x) => x.dataset.cmpwho);
    if (w.length < 2) { el.checked = true; toast('2명 이상 골라 주세요'); return; }
    CMP.who = w; try { localStorage.setItem('cmpWho', JSON.stringify(w)); } catch {}
    CMP.mxPair = 0;
    OV.t = 0; after();
  });
}
let finalState = { data: null, etag: null }, finalTimer = null;

async function renderCompare() {
  const W = $('#compareBody');
  if (!$('#cmpOv')) W.innerHTML = '<div id="cmpOv"><p class="hint">한눈에 보기 불러오는 중…</p></div><div id="cmpDet"></div>';
  renderOverview();
  const B = $('#cmpDet');
  if (!S.book) { B.innerHTML = '<p class="hint">위 표에서 목록을 누르면 자세히 볼 수 있어요.</p>'; return; }
  B.innerHTML = '<p class="hint">불러오는 중…</p>';
  CMP.kinds ||= [...(S.cfg.defaultKinds || ['main', 'intro'])];
  // 합친 보기(CMP.group): 여러 목록의 열린 단위를 모아 일치율만 봄(최종 코드 표는 목록별 화면에서)
  const G = CMP.group;
  let r, finRes, gUnits = null;
  if (G) {
    if (!G.ids.every((id) => OV.cache[id])) await renderOverview();
    const open = G.ids.filter((id) => OV.cache[id] && OV.cache[id].r.opened);
    r = { opened: true, status: {}, data: {} }; finRes = { data: { opened: true, items: {} } }; gUnits = [];
    open.forEach((id) => {
      const o = OV.cache[id];
      o.units.forEach((u, i) => { if (CMP.kinds.includes(u.kind || 'main')) gUnits.push({ ...u, _book: id, _no: i + 1 }); });
      cmpWho().forEach((c) => { r.data[c] ||= { items: {} }; Object.assign(r.data[c].items, (o.r.data[c] && o.r.data[c].items) || {}); });
    });
    G.open = open.length;
  } else { await flushSaves(); [r, finRes] = await Promise.all([getAllC(S.book), getStore(`final/${S.book}.json`)]); } // 기다리는 최종 저장을 먼저 끝내야 다시 그려도 방금 고친 것이 남음
  finalState = { data: finRes.data || { opened: false, items: {} }, etag: finRes.etag };
  const coders = cmpWho();
  const title = G ? `${G.name} (목록 ${G.open}개 합침)` : bookName(S.book);
  const statusHtml = G ? '<span class="hint">합친 보기 · 위 표에서 다른 줄을 누르면 바뀜</span>' : coders.map((c) => `<span class="kind ${r.status[c] ? 'main' : ''}">${esc(c)} ${r.status[c] ? '완료' : '진행 중'}</span>`).join(' ');

  if (!r.opened) {
    B.innerHTML = `<h3 class="det-h">${esc(bookName(S.book))} 자세히</h3>
      ${whoBox()}
      <p>${statusHtml}</p>
      <p class="note">체크한 사람(${esc(coders.join('·'))})이 모두 '코딩 완료'를 누르면 이 화면이 열립니다. 그 전에는 서로의 코드를 볼 수 없습니다.</p>
      <button id="forceOpen">지금 비교 열기</button> <span class="hint">완료하지 않은 사람이 있어도 엽니다. 연 뒤에는 되돌릴 수 없습니다.</span>`;
    $('#forceOpen').onclick = async () => {
      if (!confirm('비교를 열면 세 명 모두 서로의 코드를 보게 됩니다. 열까요?')) return;
      finalState.data.opened = true;
      const w = await putStore(`final/${S.book}.json`, finalState.data, finalState.etag);
      if (!w.ok) return toast('저장 충돌 — 다시 시도하세요');
      renderCompare();
    };
    bindWho(B, () => { renderOverview(); renderCompare(); });
    return;
  }

  const units = gUnits || S.units.filter((u) => CMP.kinds.includes(u.kind || 'main'));
  const items = (c) => (r.data[c] && r.data[c].items) || {};
  const lv = (code) => levelOf(code, CMP.level);
  const lvSet = (it) => [...new Set(codesOf(it).map(lv))].sort();
  const sameSet = (a, b) => a.join('|') === b.join('|');
  const C4 = cellAgree(units, items, coders);
  // 코더별 사용 빈도: 그 사람이 다 코딩한 분석 단위(큰 과제·원래 문장) 중 각 단계·소양·칸이 나온 수
  const cOf = (c, u) => { const it = items(c)[u.id]; return it && Array.isArray(it.cells) && it.cells.length ? it.cells : null; };
  const saved = C4.mine;
  const freqRows = [
    ...[['F', '문제설정'], ['C', '자료수집'], ['A', '자료분석'], ['I', '결과해석']].map(([k, n]) => ({ g: '단계', cat: `${k} ${n}`, v: saved.map((L) => L.filter((x) => x.some((y) => y.length === 2 && y[0] === k)).length) })),
    ...[['K', '지식'], ['R', '추론·판단'], ['C', '의사소통']].map(([k, n]) => ({ g: '소양', cat: `${k} ${n}`, v: saved.map((L) => L.filter((x) => x.some((y) => y.length === 2 && y[1] === k)).length) })),
    ...CELLS12.map((k) => ({ g: '칸', cat: k === 'X' ? '해당 없음' : k, v: saved.map((L) => L.filter((x) => x.includes(k)).length) })),
  ];
  const kindBoxes = Object.entries(KINDS).map(([k, v]) => `<label><input type="checkbox" data-kind="${k}" ${CMP.kinds.includes(k) ? 'checked' : ''}> ${v}</label>`).join(' ');
  const cellTxt = (x) => [...x].sort((a, b) => CELLS12.indexOf(a) - CELLS12.indexOf(b)).join(' ');

  B.innerHTML = `<h3 class="det-h">${esc(title)} 자세히</h3>${whoBox()}${whoWarn()}
    <p>${statusHtml}</p>
    <div class="bar"><div class="grp"><span>포함할 유형</span>${kindBoxes}</div><button id="exportXlsx">엑셀로 받기</button><button id="exportStats">일치율 표 CSV</button></div>
    <h4>요소별 일치도</h4>
    <div class="cards">
      <div class="card"><div class="k">통계적 문제해결 단계</div><div class="v">${kfmt(C4.stK)}</div><div class="hint">F·C·A·I κ 평균 · 단계 묶음 완전 일치 ${pct(C4.stPo)}</div></div>
      <div class="card"><div class="k">통계적 소양</div><div class="v">${kfmt(C4.litK)}</div><div class="hint">K·R·C κ 평균 · 소양 묶음 완전 일치 ${pct(C4.litPo)}</div></div>
      <div class="card"><div class="k">비교한 분석 단위</div><div class="v">${C4.n}</div><div class="hint">모두 다 코딩한 큰 과제·원래 문장 (전체 ${C4.total}개)</div></div>
    </div>
    ${(() => { const tb = (title, o, list) => `<table class="t"><tr><th class="l">${title}</th><th>붙인 단위<br><span class="hint">한 명이라도</span></th><th>일치율<br><span class="hint">붙였다/안 붙였다</span></th><th>Fleiss κ</th><th>Krippendorff α</th></tr>${list.map(([k, n]) => { const v = o.per[k]; return `<tr><td class="l">${k} ${n}</td>${v ? `<td>${v.n}</td><td>${pct(v.po)}</td><td><b>${kfmt(v.k)}</b> <span class="hint">${kappaWord(v.k)}</span></td><td>${kfmt(v.a)}</td>` : '<td colspan="4" class="hint">아무도 안 붙임</td>'}</tr>`; }).join('')}<tr><td class="l"><b>평균</b></td><td></td><td></td><td><b>${kfmt(o.k)}</b></td><td>${kfmt(o.a)}</td></tr></table>`;
      return tb('통계적 문제해결 단계', C4.st, [['F', '문제설정'], ['C', '자료수집'], ['A', '자료분석'], ['I', '결과해석']]) + tb('통계적 소양', C4.lit, [['K', '지식'], ['R', '추론·판단'], ['C', '의사소통']]); })()}
    <p class="note">분석 단위(교육과정은 원래 문장 하나, 교과서는 큰 과제 하나)마다 코더별로 하위 문항의 칸을 먼저 합쳐요. 예: 1번 (1) AK, (2) AR IR → 1번은 단계 A·I, 소양 K·R. 그다음 '이 단계(소양)가 있는가'를 코더끼리 비교해요. 하위 문항을 하나라도 안 한 사람이 있으면 그 분석 단위는 빠져요. 붙인 단위가 적은 요소는 κ가 크게 흔들려요.</p>
    <h4>참고: 4×3 칸 기준</h4>
    <div class="cards">
      <div class="card"><div class="k">${coders.length}명 4×3 완전 일치</div><div class="v">${pct(C4.po)}</div><div class="hint">12칸 조합이 모두 같은 비율</div></div>
      <div class="card"><div class="k">칸별 Fleiss κ 평균</div><div class="v">${kfmt(C4.k)}</div><div class="hint">${kappaWord(C4.k)} · α ${kfmt(C4.a)}</div></div>
    </div>
    <table class="t"><tr><th></th><th>K 지식</th><th>R 추론·판단</th><th>C 의사소통</th></tr>${[['F', '문제설정'], ['C', '자료수집'], ['A', '자료분석'], ['I', '결과해석']].map(([r, n]) => `<tr><th>${n}</th>${['K', 'R', 'C'].map((c) => { const v = C4.per[r + c]; return `<td>${v ? `<b>${kfmt(v.k)}</b> <span class="hint">(${v.n}단위)</span>` : '<span class="hint">—</span>'}</td>`; }).join('')}</tr>`).join('')}<tr><th>해당 없음</th><td colspan="3">${C4.per.X ? `<b>${kfmt(C4.per.X.k)}</b> <span class="hint">(${C4.per.X.n}단위)</span>` : '<span class="hint">—</span>'}</td></tr></table>
    <p class="note">괄호는 한 명이라도 그 칸이 나온 분석 단위 수예요.</p>
    ${C4.dis.length ? `<details ${G ? '' : 'open'}><summary>단계·소양이 다른 분석 단위 ${C4.dis.length}개</summary><table class="t"><tr><th class="l">분석 단위</th>${coders.map((c) => `<th>${esc(c)}<br><span class="hint">단계 / 소양</span></th>`).join('')}</tr>${C4.dis.map((d) => { const s0 = d.by[0]; return `<tr><td class="l">${G ? '' : `<a href="#" data-go="${d.u.id}">`}${G ? esc(bookName(d.g.book)) + ' · ' : ''}${esc(d.title)}${G ? '' : '</a>'} <span class="hint">(${d.n}개 문항)</span></td>${d.by.map(([c, x, st, li]) => `<td style="font-family:var(--mono)"><b style="${st !== s0[2] ? 'color:var(--bad)' : ''}">${esc(st.split('').join('·'))}</b> / <b style="${li !== s0[3] ? 'color:var(--bad)' : ''}">${esc(li.split('').join('·'))}</b><br><span class="hint">${esc(cellTxt(x))}</span></td>`).join('')}</tr>`; }).join('')}</table></details>` : ''}
    <h4>코더별 사용 빈도</h4>
    <table class="t"><tr><th class="l">구분</th><th class="l">요소·칸</th>${coders.map((c, i) => `<th>${esc(c)}<br><span class="hint">다 코딩한 ${saved[i].length}단위</span></th>`).join('')}</tr>
      ${freqRows.map((r) => `<tr><td class="l hint">${r.g}</td><td class="l">${esc(r.cat)}</td>${r.v.map((v, i) => `<td>${v} <span class="hint">(${pct(v / saved[i].length)})</span></td>`).join('')}</tr>`).join('')}
    </table>
    <p class="note">그 사람이 다 코딩한 분석 단위 중 해당 요소·칸이 나온 수(괄호는 비율)예요. 한 사람만 유난히 많거나 적으면 기준을 다르게 읽었을 가능성이 커요. κ 해석 기준: Landis & Koch(1977).</p>`;

  B.querySelectorAll('[data-kind]').forEach((el) => el.onchange = () => { CMP.kinds = [...B.querySelectorAll('[data-kind]:checked')].map((x) => x.dataset.kind); renderCompare(); });
  bindWho(B, () => { renderOverview(); renderCompare(); });
  // 일치율 표: 요소별(단계·소양) → 4×3 칸별 → 코더별 사용 빈도 → 칸이 다른 단위
  const n3 = (v) => (isNaN(v) ? '' : +v.toFixed(3));
  const elTab = (t, o, list) => [[t, '붙인 단위(한 명이라도)', '일치율', 'Fleiss κ', 'Krippendorff α'], ...list.map(([k, n]) => { const v = o.per[k]; return v ? [`${k} ${n}`, v.n, n3(v.po), n3(v.k), n3(v.a)] : [`${k} ${n}`, 0, '', '', '']; }), ['평균', '', '', n3(o.k), n3(o.a)]];
  const stTab = () => elTab('통계적 문제해결 단계', C4.st, [['F', '문제설정'], ['C', '자료수집'], ['A', '자료분석'], ['I', '결과해석']]);
  const litTab = () => elTab('통계적 소양', C4.lit, [['K', '지식'], ['R', '추론·판단'], ['C', '의사소통']]);
  const sumTab = () => [['항목', '값'], ['코더', coders.join('·')], ['비교한 분석 단위(모두 다 코딩)', C4.n], ['전체 분석 단위', C4.total], ['단계 묶음 완전 일치', n3(C4.stPo)], ['단계 κ(F·C·A·I 평균)', n3(C4.stK)], ['소양 묶음 완전 일치', n3(C4.litPo)], ['소양 κ(K·R·C 평균)', n3(C4.litK)], ['4×3 완전 일치', n3(C4.po)], ['4×3 칸 κ 평균', n3(C4.k)], ['4×3 칸 α 평균', n3(C4.a)]];
  const cellTab = () => [['칸', '붙인 단위', 'Fleiss κ', 'Krippendorff α'], ...CELLS12.filter((k) => C4.per[k]).map((k) => [k === 'X' ? '해당 없음' : k, C4.per[k].n, n3(C4.per[k].k), n3(C4.per[k].a)])];
  const fqTab = () => [['구분', '요소·칸', ...coders.flatMap((c) => [`${c} 수`, `${c} 비율`])], ...freqRows.map((r) => [r.g, r.cat, ...r.v.flatMap((v, i) => [v, n3(v / saved[i].length)])])];
  const disTab = () => [['목록', '분석 단위', '하위 문항 수', ...coders.flatMap((c) => [`${c} 단계`, `${c} 소양`, `${c} 칸`])], ...C4.dis.map((d) => [bookName(d.g.book), d.title, d.n, ...d.by.flatMap(([, x, st, li]) => [st, li, cellTxt(x)])])];
  const allTab = () => [['목록', '단위', '과제', '발문 요약', ...coders], ...units.map((u) => [G ? bookName(u._book) : title, u._no || unitNo(u), u.task || '', u.summary || '', ...coders.map((c) => (cOf(c, u) ? cellTxt(cOf(c, u)) : ''))])];
  const fname = G ? G.name.replace(/\s+/g, '_') : S.book;
  $('#exportStats').onclick = () => {
    const out = [[`${title} 일치율 (4×3 칸 기준)`, `포함 유형: ${CMP.kinds.map((k) => KINDS[k]).join('·')}`], [], ...sumTab(), [], ...stTab(), [], ...litTab(), [], ...cellTab(), [], ...fqTab()];
    download(`${fname}_일치율.csv`, toCSV(out));
  };
  $('#exportXlsx').onclick = () => saveXlsx(`${fname}_일치율.xlsx`, [['요약', sumTab()], ['단계별 일치', stTab()], ['소양별 일치', litTab()], ['4×3 칸별 일치', cellTab()], ['코더별 사용 빈도', fqTab()], ['단계·소양이 다른 분석 단위', disTab()], ['단위별 코더 칸', allTab()]]);
  if (G) return;
  B.querySelectorAll('[data-go]').forEach((a) => a.onclick = (e) => { e.preventDefault(); $('#tabs [data-tab=code]').click(); select(a.dataset.go); });
}
function scheduleFinal() { saveState('최종 코드 저장 대기…'); clearTimeout(finalTimer); finalTimer = setTimeout(() => { finalTimer = null; saveFinal(); }, SAVE_DELAY); }
// 기다리는 저장을 지금 바로 (목록 바꾸기·이름 바꾸기·페이지 떠나기·완료 누르기 전에)
async function flushSaves() {
  const jobs = [];
  if (mineTimer) { clearTimeout(mineTimer); mineTimer = null; jobs.push(saveMine()); }
  if (unitTimer) { clearTimeout(unitTimer); unitTimer = null; jobs.push(saveUnits()); }
  if (finalTimer) { clearTimeout(finalTimer); finalTimer = null; jobs.push(saveFinal()); }
  await Promise.all(jobs);
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') { S.leaving = true; flushSaves().finally(() => { S.leaving = false; }); } });
window.addEventListener('pagehide', () => { S.leaving = true; flushSaves(); });
async function saveFinal(retry = true) {
  const r = await putStore(`final/${S.book}.json`, finalState.data, finalState.etag);
  if (r.ok) { finalState.etag = r.etag; saveState('최종 코드 저장됨'); return; }
  if (retry && r.current && r.current.data) {
    finalState.data.items = { ...(r.current.data.items || {}), ...(finalState.data.items || {}) };
    finalState.etag = r.current.etag; return saveFinal(false);
  }
  saveState('최종 코드 저장 실패', true);
}

// ───────── 통계 화면 ─────────
const ST = { source: 'final', level: 'stage', group: 'book', kinds: null, books: null, endq: 'all' };
// 단원 마무리 문제(11/14 김형준): 교과서 박스 위치(pos)가 '연습'(중단원 마무리: 스스로 해결하기·배운 내용 확인하기 등) 또는 '평가'(대단원 마무리: 단원 마무리·대단원 평가·학습 점검 등)
const END_POS = ['연습', '평가'];
const isEndQ = (u) => !!u && END_POS.includes(u.pos);
async function renderStats() {
  const B = $('#statsBody');
  ST.kinds ||= [...(S.cfg.defaultKinds || ['main', 'intro'])];
  ST.books ||= [...S.cfg.books];
  B.innerHTML = '<p class="hint">불러오는 중…</p>';

  // 자료 모으기 — 먼저 필요한 파일을 한 요청으로 모아 받아 둠(아래 하나씩 읽기는 기억된 것을 씀)
  await Promise.all(ST.books.filter((id) => S.metas[id]).flatMap((id) => [getStore(`books/${id}/units.json`), ST.source === 'final' ? getStore(`final/${id}_43.json`) : S.coder && id !== S.book ? getMine(id, S.coder, CK_AGE) : null]).map((x) => x && x.catch(() => null)));
  const recs43 = [];
  for (const id of ST.books) {
    const m = S.metas[id]; if (!m) continue;
    const units = id === S.book ? S.units : ((await getStore(`books/${id}/units.json`)).data || {}).units || [];
    exportCSV.cache[id] = units;
    if (ST.source === 'final') {
      const f = ((await getStore(`final/${id}_43.json`)).data || {}).au || {};
      const byId = new Map(units.map((u) => [u.id, u]));
      Object.entries(f).forEach(([k, v]) => {
        const us = (v.ids || [k]).map((x) => byId.get(x)).filter((u) => u && ST.kinds.includes(u.kind || 'main'));
        if (us.length && v.cells && v.cells.length) recs43.push({ book: id, period: m.period || '?', publisher: m.publisher || '?', u: us[0], it: { memo: v.memo || '' }, cells: v.cells, au: `${id}#F${k}` });
      });
      continue;
    }
    let items = {};
    if (S.coder) items = id === S.book ? S.mine.items : ((await getMine(id, S.coder, CK_AGE)).data || {}).items || {};
    // 분석 단위(11/10 결정): 교육과정은 원래 문장 하나, 교과서는 과제 번호 하나(괄호 앞이 같고 같은 쪽이나 바로 다음 쪽)
    const auOf = auMap(units, isCur(id), id);
    units.forEach((u) => {
      if (!ST.kinds.includes(u.kind || 'main')) return;
      const it = items[u.id];
      const cs = it && Array.isArray(it.cells) ? it.cells.filter(Boolean) : []; // 저장한 4×3 칸만
      if (cs.length) recs43.push({ book: id, period: m.period || '?', publisher: m.publisher || '?', u, it, cells: cs, au: auOf.get(u.id) });
    });
  }
  // 단원 마무리 문제 포함/빼기/마무리만 (과제의 첫 문항 위치로 판단)
  const recsAll = recs43.length, recsFull = [...recs43];
  if (ST.endq !== 'all') { const keep = recs43.filter((r) => (ST.endq === 'only') === isEndQ(r.u)); recs43.length = 0; recs43.push(...keep); }
  const gname = (r) => ST.group === 'book' ? `${r.book} ${r.publisher}` : ST.group === 'period' ? `${r.period} 개정` : r.publisher;
  const opt = (o, v) => o.map(([k, t]) => `<option value="${k}" ${k === v ? 'selected' : ''}>${t}</option>`).join('');
  B.innerHTML = `<h2>통계표</h2>
    <div class="bar">
      <div class="grp"><span>자료</span><select id="stSrc">${opt([['final', '최종 코드 (최종 코드 탭에서 정한 것)'], ['mine', `내 코딩 (${esc(S.coder || '이름 미선택')})`]], ST.source)}</select></div>
      <div class="grp"><span>단원 마무리 문제</span><select id="stEnd">${opt([['all', '포함 (전체)'], ['no', '빼기 (마무리 문제 없이)'], ['only', '마무리 문제만']], ST.endq)}</select><span class="hint">위치 '연습'(중단원)·'평가'(대단원) · ${recs43.length}/${recsAll}건</span></div>
      <div class="grp"><span>묶기</span><select id="stGrp">${opt([['book', '교과서별'], ['period', '시기별'], ['publisher', '출판사별']], ST.group)}</select></div>
    </div>
    <div class="bar">
      <div class="grp"><span>교과서</span>${S.cfg.books.map((id) => `<label><input type="checkbox" data-book="${esc(id)}" ${ST.books.includes(id) ? 'checked' : ''}> ${esc(id)} ${esc((S.metas[id] || {}).publisher || '')}</label>`).join(' ')}</div>
      <div class="grp"><span>포함할 유형</span>${Object.entries(KINDS).map(([k, v]) => `<label><input type="checkbox" data-kind="${k}" ${ST.kinds.includes(k) ? 'checked' : ''}> ${v}</label>`).join(' ')}</div>
    </div>
    ${au43Html(recs43, gname)}
    ${recsFull.length ? `<h3 style="margin-top:18px">CSV 받기 <span class="hint">(위 고르기와 상관없이 버튼마다 따로 · 마무리 = 중단원·대단원 마무리 문제, 박스 위치 연습·평가)</span></h3>
      <div class="dl6"><b>분석 단위 집계</b><button data-dl="agg|all">전체</button><button data-dl="agg|no">마무리 제외</button><button data-dl="agg|only">마무리만</button>
      <b>코딩 기록 (과제별 4×3 + 7칸 0/1)</b><button data-dl="rec|all">전체</button><button data-dl="rec|no">마무리 제외</button><button data-dl="rec|only">마무리만</button></div>` : ''}
  `;
  $('#stGrp').onchange = (e) => { ST.group = e.target.value; renderStats(); };
  $('#stEnd').onchange = (e) => { ST.endq = e.target.value; renderStats(); };
  $('#stSrc').onchange = (e) => { ST.source = e.target.value; renderStats(); };
  B.querySelectorAll('[data-book]').forEach((el) => el.onchange = () => { ST.books = [...B.querySelectorAll('[data-book]:checked')].map((x) => x.dataset.book); renderStats(); });
  B.querySelectorAll('[data-kind]').forEach((el) => el.onchange = () => { ST.kinds = [...B.querySelectorAll('[data-kind]:checked')].map((x) => x.dataset.kind); renderStats(); });
  const pick = (m) => (m === 'all' ? recsFull : recsFull.filter((r) => (m === 'only') === isEndQ(r.u)));
  const suf = (m) => (m === 'no' ? '_마무리제외' : m === 'only' ? '_마무리만' : '_전체');
  B.querySelectorAll('[data-dl]').forEach((b) => b.onclick = () => { const [k, m] = b.dataset.dl.split('|'); (k === 'agg' ? au43Csv : recCsv)(pick(m), suf(m), gname); });
}

// 분석 단위별 4×3 등장 유무 (11/10 결정: 코딩은 쪼갠 단위, 집계는 교육과정 문장·교과서 과제 번호 하나 = 분석 단위 1개, 같은 칸은 한 번만)
const taskBase = (t) => String(t || '').replace(/\s*[(（①-⑳⑴-⒇].*$/, '').trim(); // 하위 문항 (1)·①·⑴ 앞까지가 큰 과제
function au43Html(recs43, gname) {
  if (!recs43.length) return `<h2>4×3 분석 단위 집계</h2><p class="note">${ST.source === 'final' ? "아직 정한 최종이 없어요. '최종 코드' 탭에서 정하면 여기에 나와요." : '4×3 칸을 저장한 단위가 없습니다.'}</p>`;
  const AU = new Map();
  recs43.forEach((r) => { let a = AU.get(r.au); if (!a) AU.set(r.au, a = { g: gname(r), cells: new Set(), n: 0 }); r.cells.forEach((c) => a.cells.add(c)); a.n++; });
  const aus = [...AU.values()];
  aus.forEach((a) => { if (a.cells.size > 1) a.cells.delete('X'); }); // 다른 칸이 있으면 '해당 없음'은 빼고 셈
  const groups = [...new Set(aus.map((a) => a.g))];
  const STN = { F: '문제설정', C: '자료수집', A: '자료분석', I: '결과해석' }, LTN = { K: '지식', R: '추론·판단', C: '의사소통' };
  const ST4 = ['F', 'C', 'A', 'I'], LT3 = ['K', 'R', 'C'], CELLS = ST4.flatMap((r) => LT3.map((c) => r + c));
  const has = (a, f) => [...a.cells].some(f);
  const cnt = (rs, f) => rs.filter((a) => has(a, f)).length;
  const td = (n, t) => `<td>${n} <span class="hint">(${pct(n / t)})</span></td>`;
  const rowsOf = (label, rs, bold) => `<tr><td class="l">${bold ? '<b>' + esc(label) + '</b>' : esc(label)}</td><td>${rs.length}</td>${ST4.map((r) => td(cnt(rs, (c) => c.length === 2 && c[0] === r), rs.length)).join('')}${LT3.map((l) => td(cnt(rs, (c) => c.length === 2 && c[1] === l), rs.length)).join('')}${td(cnt(rs, (c) => c === 'X'), rs.length)}</tr>`;
  const cellRow = (label, rs, bold) => `<tr><td class="l">${bold ? '<b>' + esc(label) + '</b>' : esc(label)}</td><td>${rs.length}</td>${CELLS.map((k) => { const n = cnt(rs, (c) => c === k); return `<td>${n || ''}${n ? ` <span class="hint">(${pct(n / rs.length)})</span>` : ''}</td>`; }).join('')}</tr>`;
  AU43.rows = { groups, aus, CELLS, ST4, LT3, recs43, gname };
  return `<h2>4×3 분석 단위 집계 <span class="hint">(등장 유무)</span></h2>
    <p class="note">코딩은 하위 문항·문장 조각마다 하고, 여기서는 <b>교육과정은 원래 문장 하나, 교과서는 큰 과제 하나</b>(예: 문제 3의 (1)(2)(3), ①②)를 분석 단위 1개로 셉니다. 분석 단위 안에서 그 단계·소양·칸이 한 번이라도 나오면 '있음'(같은 칸이 여러 번 나와도 1번). 괄호 안은 분석 단위 수에 대한 비율이라 합이 100%를 넘을 수 있어요. 4×3 칸을 저장한 단위만 셉니다(자료: ${ST.source === 'final' ? '최종' : esc(S.coder || '') + '의 코딩'}).</p>
    <h3>단계·소양 등장 <span class="hint">(분석 단위 수, 괄호는 비율)</span></h3>
    <div class="ov-wrap"><table class="t"><tr><th class="l">구분</th><th>분석 단위</th>${ST4.map((r) => `<th>${r} ${STN[r]}</th>`).join('')}${LT3.map((l) => `<th>${l} ${LTN[l]}</th>`).join('')}<th>해당 없음</th></tr>
      ${groups.map((g) => rowsOf(g, aus.filter((a) => a.g === g))).join('')}${rowsOf('전체', aus, true)}</table></div>
    <h3>4×3 칸별 등장</h3>
    <div class="ov-wrap"><table class="t"><tr><th class="l">구분</th><th>분석 단위</th>${CELLS.map((k) => `<th>${k}</th>`).join('')}</tr>
      ${groups.map((g) => cellRow(g, aus.filter((a) => a.g === g))).join('')}${cellRow('전체', aus, true)}</table></div>
`;
}
const AU43 = { rows: null };
function au43Agg(recs, gname) {
  const AU = new Map();
  recs.forEach((r) => { let a = AU.get(r.au); if (!a) AU.set(r.au, a = { g: gname(r), cells: new Set(), n: 0 }); r.cells.forEach((c) => a.cells.add(c)); a.n++; });
  const aus = [...AU.values()]; aus.forEach((a) => { if (a.cells.size > 1) a.cells.delete('X'); });
  const ST4 = ['F', 'C', 'A', 'I'], LT3 = ['K', 'R', 'C'];
  return { groups: [...new Set(aus.map((a) => a.g))], aus, ST4, LT3, CELLS: ST4.flatMap((r) => LT3.map((c) => r + c)) };
}
function au43Csv(recs, suf, gname) {
  const R = au43Agg(recs, gname); if (!R.aus.length) return toast('받을 자료가 없어요.');
  const head = ['구분', '분석 단위 수', ...R.ST4.map((r) => '단계 ' + r + ' 있음'), ...R.LT3.map((l) => '소양 ' + l + ' 있음'), '해당 없음', ...R.CELLS];
  const line = (g, rs) => [g, rs.length, ...R.ST4.map((r) => rs.filter((a) => [...a.cells].some((c) => c.length === 2 && c[0] === r)).length), ...R.LT3.map((l) => rs.filter((a) => [...a.cells].some((c) => c.length === 2 && c[1] === l)).length), rs.filter((a) => a.cells.has('X')).length, ...R.CELLS.map((k) => rs.filter((a) => a.cells.has(k)).length)];
  download(`4x3_분석단위집계${suf}_${new Date().toISOString().slice(0, 10)}.csv`, toCSV([head, ...R.groups.map((g) => line(g, R.aus.filter((a) => a.g === g))), line('전체', R.aus)]));
}
// 코딩 기록: 과제(최종) 또는 하위 문항(내 코딩)마다 4×3 칸, 7칸 0/1, 마무리 여부
function recCsv(recs, suf) {
  if (!recs.length) return toast('받을 자료가 없어요.');
  const ST7 = ['F', 'C', 'A', 'I'], LT7 = ['K', 'R', 'C'];
  const rows = [['교과서ID', '시기', '출판사', '쪽', '과제', '발문', '4×3 칸', '문제 설정(F)', '자료 수집(C)', '자료 분석(A)', '결과 해석(I)', '지식(K)', '비판적 태도(R)', '의사소통(C)', '단원 마무리 문제', '위치', '분석 단위', '메모', '유형', '성취기준', '단위ID']];
  recs.forEach(({ book, period, publisher, u, it, cells, au }) => {
    const cs = cells.filter((c) => c && c !== 'X' && c.length === 2);
    rows.push([book, period, publisher, where(book, u), u.task, u.summary, [...cells].sort((a, b) => CELLS12.indexOf(a) - CELLS12.indexOf(b)).join(' '),
      ...ST7.map((k) => (cs.some((c) => c[0] === k) ? 1 : 0)), ...LT7.map((k) => (cs.some((c) => c[1] === k) ? 1 : 0)), isEndQ(u) ? 1 : 0, u.pos || '', au, it.memo, KINDS[u.kind || 'main'], u.std, u.id]);
  });
  download(`코딩기록_4x3${suf}_${new Date().toISOString().slice(0, 10)}.csv`, toCSV(rows));
}

// Porter 정합성 지수: 같은 시기 교육과정 분포(x)와 교과서 분포(y), 1 - Σ|x−y|/2
function renderSettings() {
  const B = $('#settingsBody');
  const c = S.cfg;
  const link = `${location.host}/${S.key}`;
  B.innerHTML = `<h2>설정</h2>
    <h3>조원에게 보낼 링크</h3>
    <div class="bar"><input id="shareLink" value="${esc(link)}" readonly style="flex:1;min-width:320px"><button id="copyLink">복사</button></div>
    <p class="note">이 링크를 아는 사람만 들어올 수 있습니다. 교과서 저작권 때문에 조원 3명에게만 보내 주세요.</p>

    <h3>조원 (코더)</h3>
    <input id="sCoders" value="${esc(c.coders.join(', '))}" style="width:360px"> <span class="hint">쉼표로 구분. 이름을 바꾸면 기존 코딩과 연결이 끊어지니 주의하세요.</span>

    <h3>분석틀</h3>
    <div class="bar"><div class="grp"><span>지금 쓰는 분석틀</span><select id="sFw">${Object.keys(c.frameworks).map((k) => `<option ${k === c.activeFramework ? 'selected' : ''}>${esc(k)}</option>`).join('')}</select></div></div>
    <p class="note">코드 목록을 고치려면 아래 표를 CSV 형식(후보,단계,코드,이름,학생이 하는 일) 그대로 수정하세요. 새 후보 이름을 쓰면 분석틀이 하나 더 생깁니다.
    '단계'는 집계에서 단계별로 묶는 기준입니다. 세부 코드 끝의 소문자(A1a의 a)를 떼면 기본 코드가 됩니다.</p>
    <textarea id="sFwCsv" rows="14" style="font-family:ui-monospace,monospace;font-size:12px">${esc(frameworksToCSV(c.frameworks))}</textarea>

    <h3>입력 목록</h3>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px">
      <div><div class="sub">내용 요소 (한 줄에 하나)</div><textarea id="sCe" rows="10">${esc(c.contentElements.join('\n'))}</textarea></div>
      <div><div class="sub">위치 (한 줄에 하나)</div><textarea id="sPos" rows="10">${esc(c.positions.join('\n'))}</textarea></div>
      <div><div class="sub">성취기준 (한 줄에 하나)</div><textarea id="sStd" rows="10">${esc(c.stdList.join('\n'))}</textarea></div>
      <div><div class="sub">통계적 소양 (한 줄에 하나)</div><textarea id="sLit" rows="6">${esc(litList().join('\n'))}</textarea></div>
    </div>

    <h3>기본으로 포함할 유형</h3>
    <div class="bar">${Object.entries(KINDS).map(([k, v]) => `<label><input type="checkbox" data-dk="${k}" ${c.defaultKinds.includes(k) ? 'checked' : ''}> ${v}</label>`).join(' ')}</div>
    <p class="note">여기서 고른 유형은 코드 입력이 필수이고(진행률에 포함), 비교·통계 화면에서 처음부터 체크되어 있습니다. 나머지 유형도 박스는 남고 코드 입력은 선택입니다.<br>
    현재 기본값(10/20 조 회의): 본 과제 + 도입 질문 + 예제 포함, 이전 학년 복습 제외.</p>

    <div class="bar"><button id="sSave" class="primary">설정 저장</button></div>

    <h3>교과서</h3>
    <table class="t"><tr><th>ID</th><th>시기</th><th>출판사</th><th>제목</th><th>쪽 수</th><th>분석 단위</th><th></th></tr>
      ${c.books.map((id) => { const m = S.metas[id] || {}; return `<tr><td>${esc(id)}</td><td><input data-bm="${esc(id)}" data-k="period" value="${esc(m.period)}" size="6"></td><td><input data-bm="${esc(id)}" data-k="publisher" value="${esc(m.publisher)}" size="10"></td><td><input data-bm="${esc(id)}" data-k="title" value="${esc(m.title)}" size="24"></td><td>${(m.pages || []).length}</td><td>${id === S.book ? S.units.length : ''}</td><td><button data-bsave="${esc(id)}">저장</button> <button data-bdel="${esc(id)}" class="danger">목록에서 빼기</button></td></tr>`; }).join('')}
    </table>
    <h3>교과서 묶음 올리기</h3>
    <p class="note">Claude가 만들어 준 교과서 묶음(.zip: 쪽 이미지 + 1차 박스)을 올립니다. 쪽 이미지는 저장소(GitHub)가 아닌 비공개 저장공간에만 보관됩니다.</p>
    <div id="dropZone" class="dropzone">zip 파일을 여기에 끌어다 놓으세요 (여러 개 한 번에 가능)</div>
    <div class="bar"><input type="file" id="pkgFile" accept=".zip" multiple><button id="pkgGo" class="primary">올리기</button><span id="pkgMsg" class="hint"></span></div>`;
  $('#pkgGo').onclick = () => uploadMany($('#pkgFile').files);
  const dz = $('#dropZone');
  ['dragenter', 'dragover'].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.add('over'); }));
  ['dragleave', 'drop'].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.remove('over'); }));
  dz.addEventListener('drop', (e) => uploadMany(e.dataTransfer.files));

  $('#copyLink').onclick = () => { navigator.clipboard.writeText(link).then(() => toast('복사했습니다')); };
  $('#sSave').onclick = async () => {
    const next = { ...S.cfg };
    next.coders = $('#sCoders').value.split(',').map((x) => x.trim()).filter(Boolean);
    const fws = parseFrameworks($('#sFwCsv').value);
    if (!Object.keys(fws).length) return toast('분석틀 CSV를 읽지 못했습니다');
    next.frameworks = fws;
    next.activeFramework = fws[$('#sFw').value] ? $('#sFw').value : Object.keys(fws)[0];
    next.contentElements = $('#sCe').value.split('\n').map((x) => x.trim()).filter(Boolean);
    next.positions = $('#sPos').value.split('\n').map((x) => x.trim()).filter(Boolean);
    next.stdList = $('#sStd').value.split('\n').map((x) => x.trim()).filter(Boolean);
    next.litList = $('#sLit').value.split('\n').map((x) => x.trim()).filter(Boolean);
    next.defaultKinds = [...B.querySelectorAll('[data-dk]:checked')].map((x) => x.dataset.dk);
    const r = await putStore('config/app.json', next, S.cfgEtag);
    if (!r.ok) { toast('다른 사람이 먼저 설정을 바꿨습니다. 새로고침 후 다시 저장하세요.', 4000); return; }
    S.cfg = next; S.cfgEtag = r.etag; CMP.kinds = null; ST.kinds = null;
    fillHeader(); toast('설정을 저장했습니다'); renderSettings();
  };
  B.querySelectorAll('[data-bdel]').forEach((b) => b.onclick = async () => {
    const id = b.dataset.bdel;
    if (!confirm(`'${bookName(id)}'을(를) 목록에서 뺄까요?\n(저장된 박스·코딩은 지워지지 않고 목록에서만 사라집니다)`)) return;
    const next = { ...S.cfg, books: S.cfg.books.filter((x) => x !== id) };
    const r = await putStore('config/app.json', next, S.cfgEtag);
    if (!r.ok) return toast('저장 충돌 — 새로고침 후 다시 해 주세요');
    S.cfg = next; S.cfgEtag = r.etag; fillHeader(); if (S.book === id) await selectBook(S.cfg.books[0]); renderSettings(); toast('목록에서 뺐습니다');
  });
  B.querySelectorAll('[data-bsave]').forEach((b) => b.onclick = async () => {
    const id = b.dataset.bsave;
    const cur = await getStore(`books/${id}/meta.json`, 0);
    const m = { ...(cur.data || {}) };
    B.querySelectorAll(`[data-bm="${id}"]`).forEach((el) => { m[el.dataset.k] = el.value.trim(); });
    const r = await putStore(`books/${id}/meta.json`, m, cur.etag);
    if (r.ok) { S.metas[id] = m; fillHeader(); $('#bookSel').value = S.book; toast('저장했습니다'); } else toast('저장 실패');
  });
}

// ───────── 처음 쓰는 사람 안내 ─────────
const TOUR = [
  { el: '#bookSel', title: '① 목록에서 분석할 것을 고르세요', text: '교육과정과 교과서 단원이 시기별로 묶여 있어요. 괄호 안 숫자는 내가 끝낸 개수예요.' },
  { el: () => isCur() ? '#curView' : '#stageWrap', title: '② 박스(교육과정은 문장)를 누르세요', text: '주황색 박스가 아직 안 한 것, 초록색이 다 한 것이에요. 쪽은 왼쪽 번호로 넘기고, 화면은 잡고 끌어서 움직여요.' },
  { el: '#unitPanel', title: '③ 오른쪽에서 코드와 소양을 고르세요', text: '① 문제해결 코드와 ② 통계적 소양이 필수예요. 코드에 마우스를 올리면 설명이 나와요. 고르면 자동 저장되고, [다음 ▶]으로 안 한 단위로 넘어가요.' },
  { el: '#doneBtn', title: '④ 다 했으면 \'코딩 완료\'', text: '세 명이 모두 누르면 비교·일치율 탭에서 서로의 코드를 보고 최종 코드를 정해요. 그 전에는 서로 안 보여요.' },
  { el: '#helpBtn', title: '다시 보고 싶으면 ?', text: '이 안내는 위쪽 ? 버튼으로 언제든 다시 볼 수 있어요.' },
];
function startTour() {
  if (!$('#tab-code').classList.contains('on')) $('#tabs [data-tab=code]').click();
  if (!S.sel && S.units.length) select(S.units[0].id, false);
  let i = 0;
  const box = $('#tour'), hole = $('#tourHole'), card = $('#tourCard');
  const show = () => {
    const st = TOUR[i];
    const sel = typeof st.el === 'function' ? st.el() : st.el;
    const el = $(sel); if (!el) { next(); return; }
    const r = el.getBoundingClientRect();
    Object.assign(hole.style, { left: r.left - 6 + 'px', top: r.top - 6 + 'px', width: r.width + 12 + 'px', height: r.height + 12 + 'px' });
    card.innerHTML = `<button id="tourX" class="tour-x" title="안내 건너뛰기">✕</button><div class="tour-step">${i + 1} / ${TOUR.length}</div><h3>${st.title}</h3><p>${st.text}</p>
      <div class="tour-btns"><button id="tourSkip">안내 건너뛰기</button><button id="tourNext" class="primary">${i === TOUR.length - 1 ? '시작하기' : '다음'}</button></div>`;
    const cw = 330, ch = card.offsetHeight || 170;
    let left = r.left, top = r.bottom + 14;
    if (top + ch > window.innerHeight - 10) top = Math.max(10, r.top - ch - 14);
    if (top < 10 || r.height > window.innerHeight * 0.6) { top = Math.min(window.innerHeight - ch - 20, r.top + 20); left = r.left - cw - 20 > 10 ? r.left - cw - 20 : r.right - cw - 20; }
    card.style.left = Math.max(10, Math.min(window.innerWidth - cw - 10, left)) + 'px';
    card.style.top = Math.max(10, Math.min(window.innerHeight - (card.offsetHeight || ch) - 10, top)) + 'px'; // 화면 밖으로 안 나가게
    $('#tourNext').onclick = next; $('#tourSkip').onclick = end; $('#tourX').onclick = end;
  };
  const next = () => { i++; if (i >= TOUR.length) end(); else show(); };
  const end = () => { box.classList.add('hidden'); ls.set('tourDone', '1'); };
  box.onclick = (e) => { if (e.target === box) end(); }; // 어두운 바깥을 누르면 닫힘
  box.classList.remove('hidden'); show();
}

// ───────── 교과서 묶음(.zip) 올리기 ─────────
function loadScript(src) {
  return new Promise((ok, bad) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = bad; document.head.appendChild(s); });
}
async function uploadMany(files) {
  const list = [...(files || [])].filter((f) => /\.zip$/i.test(f.name)).sort((a, b) => a.name.localeCompare(b.name));
  if (!list.length) return toast('zip 파일을 고르세요');
  for (const f of list) await uploadPackage(f, true);
  fillHeader(); renderSettings();
  toast(`${list.length}개 묶음을 올렸습니다`);
}
async function uploadPackage(file, many = false) {
  const msg = (t) => { $('#pkgMsg').textContent = t; };
  if (!file) return toast('zip 파일을 고르세요');
  if (!window.JSZip) await loadScript('https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js');
  const zip = await JSZip.loadAsync(file);
  const bookFile = zip.file('book.json');
  if (!bookFile) return toast('book.json이 없는 묶음입니다');
  const { meta, units } = JSON.parse(await bookFile.async('string'));
  const id = meta.id;
  if (!/^[\w-]+$/.test(id || '')) return toast('교과서 ID가 올바르지 않습니다');
  const cur = await getStore(`books/${id}/units.json`, 0);
  let writeUnits = true;
  if (cur.data && (cur.data.units || []).length) {
    writeUnits = confirm(`${id}에는 이미 박스 ${cur.data.units.length}개가 있습니다.\n[확인] 묶음의 박스로 바꾸기 (조원이 추가한 박스·수정은 사라짐)\n[취소] 기존 박스 유지, 쪽 이미지와 정보만 올리기`);
  }
  meta.v = Date.now(); // 쪽 이미지 버전: 다시 올리면 브라우저가 새로 받음
  const pages = meta.pages || [];
  const up = async (path, body, type) => {
    const res = await fetch('/api/upload?p=' + encodeURIComponent(path), { method: 'PUT', headers: { 'x-app-key': S.key, 'content-type': type }, body });
    if (!res.ok) throw new Error(path + ' 업로드 실패');
  };
  try {
    for (let i = 0; i < pages.length; i++) {
      msg(`쪽 이미지 ${i + 1}/${pages.length} 올리는 중…`);
      const f = zip.file('pages/' + pages[i].file);
      if (!f) throw new Error(pages[i].file + ' 없음');
      await up(`books/${id}/pages/${pages[i].file}`, await f.async('blob'), 'image/webp');
    }
    await up(`books/${id}/meta.json`, JSON.stringify(meta), 'application/json');
    if (writeUnits) await up(`books/${id}/units.json`, JSON.stringify({ units }), 'application/json');
    if (!S.cfg.books.includes(id)) {
      // 여러 개를 한꺼번에 올릴 때 설정 저장이 충돌하면 최신 설정을 다시 읽어서 한 번 더 시도
      for (let k = 0; k < 3; k++) {
        if (k) { const c = await getStore('config/app.json', 0); if (c.data) { S.cfg = { ...S.cfg, books: c.data.books }; S.cfgEtag = c.etag; } }
        if (S.cfg.books.includes(id)) break;
        const next = { ...S.cfg, books: [...S.cfg.books, id] };
        const r = await putStore('config/app.json', next, S.cfgEtag);
        if (r.ok) { S.cfg = next; S.cfgEtag = r.etag; break; }
      }
    }
    S.metas[id] = meta;
    msg(`완료: ${id} (${pages.length}쪽${writeUnits ? `, 박스 ${units.length}개` : ''})`);
    if (!many) { fillHeader(); await selectBook(id); renderSettings(); toast(`${id}을(를) 올렸습니다`); }
  } catch (e) { msg('실패: ' + e.message); }
}

init().catch((e) => { console.error(e); saveState('오류: ' + e.message, true); });

// ───────── 인쇄: 지금 고른 책 전체를 펼침면(두 쪽씩)으로. 상자 번호 + 상자 오른쪽 아래에 지금 코더의 코드·소양 ─────────
const litWord = (l) => (l === '통계·수학적 지식의 절차적 활용' ? '절차' : l === '비판적 태도' ? '비판' : l);
async function printBook() {
  if (!S.book || isCur()) { toast('교과서를 먼저 고르세요'); return; }
  const m = S.metas[S.book]; if (!m || !m.pages) return;
  toast('인쇄 준비 중… 쪽 이미지를 불러오고 있어요');
  const req = S.units.filter(isRequired);
  const byPage = new Map();
  req.forEach((u) => { if (!byPage.has(u.page)) byPage.set(u.page, []); byPage.get(u.page).push(u); });
  // 0-1, 2-3 … 순서로 두 쪽씩 묶고, 단위가 하나도 없는 펼침면은 건너뜀
  const spreads = [];
  for (let i = 0; i < m.pages.length; i += 2) { const ps = [i, i + 1].filter((p) => p < m.pages.length); if (ps.some((p) => byPage.has(p))) spreads.push(ps); }
  const need = [...new Set(spreads.flat())];
  const urlOf = {}; await Promise.all(need.map(async (p) => { urlOf[p] = await pageImage(S.book, m.pages[p].file).catch(() => ''); }));
  const head = `${esc(bookLabel(S.book))} · 코더 ${esc(S.coder || '-')} · ${new Date().toLocaleDateString('ko-KR')}`;
  const pageHtml = (p) => {
    const us = byPage.get(p) || [];
    const marks = us.map((u) => {
      const r = u.r || [0, 0, 0, 0]; const it = S.mine.items[u.id];
      const tag = `#${unitNo(u)} ${codesOf(it).join('+') || '—'} · ${litsOf(it).map(litWord).join('+') || '—'}`;
      return `<div class="pbox" style="left:${r[0] * 100}%;top:${r[1] * 100}%;width:${r[2] * 100}%;height:${r[3] * 100}%"><span>#${unitNo(u)}</span></div><div class="ptag" style="left:${(r[0] + r[2]) * 100}%;top:${(r[1] + r[3]) * 100}%">${esc(tag)}</div>`;
    }).join('');
    return `<div class="pimg"><img src="${urlOf[p]}">${marks}</div>`;
  };
  const html = spreads.map((ps) => `<section class="pp"><div class="phead">${head} · ${ps.map((p) => esc(m.pages[p].label)).join('–')}쪽</div><div class="pbody">${ps.map(pageHtml).join('')}${ps.length < 2 ? '<div class="pimg"></div>' : ''}</div></section>`).join('');
  let v = document.getElementById('printView'); if (v) v.remove();
  v = document.createElement('div'); v.id = 'printView'; v.innerHTML = html; document.body.appendChild(v);
  await Promise.all([...v.querySelectorAll('img')].map((im) => (im.complete ? 0 : new Promise((r) => { im.onload = im.onerror = r; }))));
  const done = () => { v.remove(); window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done);
  window.print();
}

// ───────── 합의 탭: 조 회의 합의(10/27)와 김형준 기준을 교과서 예시와 함께 보여 줌 (읽기 전용) ─────────
// ex: [책 id, 단위 id] — 쪽 이미지에서 그 상자만 잘라 보여 줌. 교육과정은 문장만.
const AGREE = {
  group: {
    title: '① 조 전체 합의', tag: '10/27 회의', cls: 'ok',
    note: '10/27 조 회의에서 합의 보드로 정한 내용. 아래 단위 표는 사이트의 최종 코드에서 바로 불러옴.',
    rules: [
      { t: "'말하시오'는 토의·토론이 없어도 의사소통, 앞에 토의가 있어도 의사소통. '이유를 설명하시오', '쓰시오'는 의사소통 아님", ex: [['M09-1', 'm091_023'], ['M15-1b', 'm151b_005']] },
      { t: "교과서 '보기'와 대단원 도입 질문은 분석 대상에서 제외. 소단원 생각열기는 포함", ex: [['M09-2', 'm092_067'], ['M09-2', 'm092_049'], ['M22-4', 'm224_004']] },
      { t: '상대도수 구하기 R2, 퍼센트 구하기 R3', ex: [['M09-2', 'm092_059']] },
      { t: '빈 도수 구하기는 도수분포표로 변환이라 R2', ex: [['M09-2', 'm092_072']] },
      { t: '유용성·필요성 인식은 X / 해당 없음', ex: [['C2022', 'c22014']] },
      { t: "'특성과 목적에 맞게'는 R1, '나타낸다'는 R2", ex: [['C2022', 'c22022']] },
      { t: "소양 '비판적 평가' → '통계적 추론(reasoning)'으로 이름 변경 (회의 땐 검토 중, 10/28 사이트 반영)", ex: [['M09-2', 'm092_061']] },
    ],
  },
  nov3: {
    title: '② 11/3 조 회의 합의', tag: '11/3 회의', cls: 'ok',
    note: '11/3 조 회의에서 실제 사례를 보고 정한 내용. 안건 3(교육과정 "뜻을 안다")은 이번에 정하지 않음.',
    rules: [
      { t: "(11/5 조 회의) 소양 '통계적 추론'을 '비판적 태도'로 이름만 바꿈. 판정 기준은 그대로이고, 아래 글의 '추론'은 비판적 태도를 뜻함", ex: [] },
      { t: '상대도수 그래프·분포에서 값을 읽어 도수(개수)를 구하는 발문, 두 집단의 분포를 비교하는 상황에서 상대도수를 다루는 진술은 R3 (사례로 합의, 일반 규칙은 미정)', ex: [['C2022', 'c22013'], ['M09-2', 'm092_097'], ['M15-1a', 'm151a_052']] },
      { t: '자료 수집(P) 단위도 소양은 절차적 활용. 배운 대로를 넘어 학생의 판단이 들어가면 통계적 추론 (예: 2022 "통계적 탐구 문제를 설정한다" = 추론)', ex: [['C2022', 'c22016'], ['C2022', 'c22015'], ['D15-1b', 'd151b_012']] },
      { t: '소양: 앞에서 배운 방법을 그대로 쓰면 절차, 이유·근거를 설명하거나 주장을 평가하거나 안 배운 상황을 스스로 해석하면 추론. 교육과정 "해석할 수 있다" = 절차, "분포의 특성을 설명할 수 있게 한다" = 추론', ex: [['C2022', 'c22009'], ['C2009', 'c09016'], ['M09-2', 'm092_077']] },
      { t: '발문에 드러난 활동을 모두 코딩: 구하고 비교 = R2+R3, 비교해 판단 = R3+I1', ex: [['M15-3a', 'm153a_025'], ['M22-5', 'm225_016'], ['D22-1e', 'd221e_011']] },
      { t: "'말하시오' = 의사소통 (10/27 합의 재확인)", ex: [['M22-1', 'm221_008'], ['D15-1d', 'd151d_000']] },
    ],
  },
  mine: {
    title: '③ 형준 기준', tag: '조원 확인 전', cls: 'wa',
    note: '김형준이 전체 코딩을 점검하며 정한 기준(10/29~11/1). 조원과 아직 합의하지 않음.',
    rules: [
      { t: '(11/3 조 합의로 채택) 절차 = 교과서에서 이미 가르친 방법을 그대로 적용 / 추론 = 이유·근거 설명, 남의 주장 평가, 아직 안 배운 상황에서 스스로 해석', ex: [['M22-3', 'm223_026']] },
      { t: "같은 발문도 앞에서 가르쳤는지로 판단. 생각열기도 이전 학년 방법으로 풀리면 절차, 새 방법을 스스로 만들어야 하면 추론", ex: [['M22-4', 'm224_004'], ['D22-1f', 'd221f_000']] },
      { t: '한 단위에 해당하는 소양을 모두 체크 (중복 코딩)', ex: [['M09-1', 'm091_012']] },
      { t: "'~다고 할 수 있는지' 맥락 속 결론 = R3+I1", ex: [['D22-1e', 'd221e_011']] },
      { t: "이미 구한 대푯값 중 고르기 = R1, '택하여 구하고' = R1+R2", ex: [['D22-1a', 'd221a_027']] },
      { t: '표·그래프를 잘못 만든 것 찾기 = R3, 남의 해석·설명 오류 찾기 = I2', ex: [['M22-3', 'm223_026'], ['M22-4', 'm224_008']] },
      { t: '자료 없이 배경지식만으로 상관관계 추측 = X / 해당 없음', ex: [['D15-3c', 'd153c_014']] },
      { t: '앞 활동 결과를 모아 보고서·발표 자료 만들기 = X (발표가 있으면 소양 의사소통)', ex: [['D15-3c', 'd153c_046']] },
      { t: "분석 범위: 산포도·상자그림·상관관계 포함 (노션 개요의 '산포도 제외'와 다름)", ex: [['D22-3b', 'd223b_028']] },
    ],
  },
};
const AG = { units: {}, final: {} };
const LIT_SHORT = (l) => ({ '통계·수학적 지식의 절차적 활용': '절차', '비판적 태도': '비판', '통계적 추론': '비판', '비판적 평가': '비판', '의사소통': '의사소통', '해당 없음': '해당 없음' }[l] || l);
function agBookLabel(id) { const m = S.metas[id] || {}; return isCur(id) ? bookName(id) : `${pubName(m.publisher) || ''} ${m.period || ''} ${m.title || id}`.trim(); }
async function agUnits(id) { if (!AG.units[id]) AG.units[id] = getStore(`books/${id}/units.json`).then((r) => ((r.data || {}).units) || []); return AG.units[id]; }
async function cropUnit(bookId, u, maxW = 420) {
  const m = S.metas[bookId]; if (!m || !m.pages || !m.pages[u.page] || !u.r) return null;
  const src = await pageImage(bookId, m.pages[u.page].file);
  const im = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  const pad = 0.012, [x, y, w, h] = u.r, W = im.naturalWidth, H = im.naturalHeight;
  const sx = Math.max(0, (x - pad) * W), sy = Math.max(0, (y - pad) * H), sw = Math.min(W - sx, (w + 2 * pad) * W), sh = Math.min(H - sy, (h + 2 * pad) * H);
  const k = Math.min(1, (maxW * 2) / sw), c = document.createElement('canvas'); c.width = sw * k; c.height = sh * k;
  c.getContext('2d').drawImage(im, sx, sy, sw, sh, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.85);
}
function agCodeText(it) { if (!it) return ''; const cs = (it.codes && it.codes.length ? it.codes : [it.code]).filter(Boolean).join('+'); const ls = (it.lits && it.lits.length ? it.lits : [it.lit]).filter(Boolean).map((l) => LIT_SHORT(LIT_RENAME[l] || l)).join('+'); return `${cs} / ${ls}`; }
function agExHtml(bookId, u, key) {
  const fin = (AG.final[bookId] || {})[u.id];
  const cur = isCur(bookId);
  const head = `<b>${esc(agBookLabel(bookId))} #${u.n}</b> <span class="hint">${esc(cur ? (u.std || '') : where(bookId, u))}</span>`;
  const state = u.kind === 'excl' ? '<span class="ag-tg bd">분석 제외</span>' : (fin ? `최종 코드: <b>${esc(agCodeText(fin))}</b>` : '');
  const body = cur ? `<div class="ag-cur">${esc(u.orig || u.summary || '')}</div>` : `<div class="ag-img" data-crop="${key}"><span class="hint">이미지 불러오는 중…</span></div>`;
  return `<div class="ag-ex">${body}<div class="ag-cap">${head}<br>${esc(u.summary || '')}<br>${state}${fin && fin.memo ? `<br><span class="hint">회의 메모: ${esc(fin.memo)}</span>` : ''}</div></div>`;
}
// ───────── 코드북 탭: 선행연구와 조 합의(10/20 코딩 규칙, 10/27 회의, 11/2 제외 기준)만 담음 (읽기 전용) ─────────
// 조원 확인 전 기준과 아직 정하지 않은 경계는 넣지 않음. 코드 정의는 지금 분석틀 설정에서 바로 불러옴
function renderCodebook() {
  const B = $('#codebookBody');
  const stageOf = (c) => (c.stage || '')[0];
  const rows = fw().map((c) => `<tr class="cb-${stageOf(c)}"><td class="cb-code">${esc(c.code)}</td><td>${esc(c.name)}</td><td>${esc(c.desc || '')}${c.def ? `<div class="hint">원 정의: ${esc(c.def)}</div>` : ''}</td><td>${esc(JK_TIPS[c.code] || '')}</td></tr>`).join('');
  const stageOnly = ['F', 'P', 'R', 'I'].map((k) => `<tr class="cb-${k}"><td class="cb-code">${k}</td><td>단계만</td><td colspan="2">${esc(JK_TIPS[k] || '')}</td></tr>`).join('');
  const LIT_SRC = {
    '통계·수학적 지식의 절차적 활용': "이지연·임해미(2021, pp. 198–199) 요소 C '수학적·통계적 지식'. Gal(2002, p. 4)의 지식 요소(통계적·수학적 지식). Ben-Zvi & Garfield(2004, p. 7)의 통계적 소양(기본 기능, 개념·어휘·기호 이해)",
    '비판적 태도': "이지연·임해미(2021, pp. 198–199) 요소 E '비판적 태도'(아이디어에 문제를 제기하거나 평가, 오류 판단). Gal(2002, pp. 2–3) '해석하고 비판적으로 평가'. 이름은 Ben-Zvi & Garfield(2004, p. 7)·delMas(2002)의 통계적 추론(자료·표현·요약에 근거한 해석, 결과가 왜·어떻게 나왔는지 설명)에 따라 '통계적 추론'으로 바꿨다가, 11/5 조 회의에서 '비판적 태도'로 이름만 다시 바꿈(통계적 추론 과정에는 비판적 태도가 필요). 판정: 과제가 비판적 태도를 발휘하도록 요구하는가",
    '의사소통': "이지연·임해미(2021, pp. 198–199) 요소 F '의사소통'(다른 사람과 의사소통하며 다양한 관점을 존중하고 토론). Gal(2002, pp. 2–3) '논하고 의사소통하는 능력'",
    '해당 없음': '세 요소 모두 해당하지 않을 때',
  };
  const lits = litList().map((l) => `<tr><td><b>${esc(litShort(l))}</b>${l !== litShort(l) ? `<div class="hint">${esc(l)}</div>` : ''}</td><td>${esc(LIT_DESC[l] || '')}</td><td class="hint">${esc(LIT_SRC[l] || '')}</td></tr>`).join('');
  const ag = (AGREE.group.rules || []).map((r) => `<li>${esc(r.t)}</li>`).join('');
  const ag3 = (AGREE.nov3.rules || []).map((r) => `<li>${esc(r.t)}</li>`).join('');
  B.innerHTML = `<h2>코드북</h2>
  <p class="hint">선행연구와 조 합의(10/20 코딩 규칙 · 10/27 회의 · 11/2 제외 기준 · 11/3 회의)만 담았습니다. 조원 확인 전 기준과 아직 정하지 않은 경계는 넣지 않았습니다. 읽기 전용이며 코딩은 바뀌지 않습니다. 교과서 예시는 '합의' 탭에서 볼 수 있습니다.</p>

  <div class="ag-box"><h3>1. 분석틀과 근거</h3>
    <ul class="cb-list">
      <li><b>통계적 문제해결 과정</b>: 전혜원·김래영(2019, pp. 432–433, 표 Ⅲ-1)의 4단계(문제 설정·자료 계획 및 수집·자료 표현 및 분석·결과 해석)와 9개 코드. 4단계는 Franklin et al.(2007, p. 11, GAISE)의 통계적 문제해결 과정을 따르고, 코드는 배혜진·이동환(2016)의 분석 기준에서 출발함. '해당 없음(X)'은 조에서 추가</li>
      <li><b>통계적 소양</b>: Gal(2002, pp. 2–3)의 정의(통계 정보를 해석하고 비판적으로 평가하는 능력 + 그에 대해 논하고 의사소통하는 능력)를 바탕으로, 이지연·임해미(2021, pp. 198–199)의 6요소 가운데 단계와 짝이 맞는 세 요소(수학적·통계적 지식, 비판적 태도, 의사소통)를 씀</li>
      <li><b>분석틀 구성의 선례</b>: 이지연·임해미(2021)는 통계적 문제해결 단계 × 통계적 소양 요소로 교과서 과제를 분석함(p. 200)</li>
    </ul></div>

  <div class="ag-box"><h3>2. 분석 대상과 단위 <span class="ag-tg ok">조 합의</span></h3>
    <ul class="cb-list">
      <li><b>내용</b>: 세 시기 공통 내용인 줄기와 잎 그림, 도수분포표(상대도수 포함), 히스토그램, 도수분포다각형, 대푯값</li>
      <li><b>자료</b>: 2009·2015·2022 개정 교육과정의 성취기준, 성취기준 해설, 교수·학습 유의사항 / 교과서 미래엔·비상·동아, 시기별 출판사당 1권(2009·2015는 중3 대푯값 단원 포함)</li>
      <li><b>단위</b>: 교육과정은 학생 행동(동사) 하나, 교과서는 발문(소문항) 하나. 개념 서술은 제외</li>
      <li><b>제외</b>: 교과서 [보기] 상자와 대단원 도입 질문은 분석에서 제외, 소단원 '생각열기'는 포함. 예외로 동아 2015 중1 8.1의 #8·#9는 포함(11/2)</li>
      <li><b>교육과정</b>: 하위 활동이 적혀 있지 않은 동사(예: "분석하고")는 단계(F·P·R·I)까지만 코딩</li>
    </ul></div>

  <div class="ag-box"><h3>3. 통계적 문제해결 코드</h3>
    <p class="hint">뜻 = 사이트 설명 · 원 정의 = 전혜원·김래영(2019) · 경계 규칙 = 조 코딩 규칙(10/20)</p>
    <div class="ov-wrap"><table class="t cb-t"><tr><th>코드</th><th class="l">이름</th><th class="l">뜻</th><th class="l">경계 규칙</th></tr>${rows}${stageOnly}</table></div></div>

  <div class="ag-box"><h3>4. 통계적 소양</h3>
    <p class="hint">'해당 없음'은 다른 요소와 함께 고를 수 없음. 소양은 문제해결 단계와 따로 판단</p>
    <div class="ov-wrap"><table class="t cb-t"><tr><th class="l">요소</th><th class="l">뜻</th><th class="l">근거</th></tr>${lits}</table></div></div>

  <div class="ag-box"><h3>5. 판정 규칙 <span class="ag-tg ok">조 합의 · 10/27</span></h3>
    <ol class="cb-list">${ag}</ol>
    <h3>11/3 조 회의 <span class="ag-tg ok">조 합의 · 11/3</span></h3>
    <ol class="cb-list">${ag3}</ol>
    <p class="hint">코딩 화면과 비교 화면에서 이 합의와 다른 코딩은 주황, 세 명이 모두 다른 단위는 노랑으로 칠합니다.</p></div>

  <div class="ag-box"><h3>6. 신뢰도</h3>
    <ul class="cb-list">
      <li>세 명이 독립적으로 코딩한 뒤 비교·일치율 탭에서 일치도를 계산하고, 불일치는 조 회의에서 합의해 최종 코드로 정함</li>
      <li>코드·소양을 여러 개 고를 수 있어, 코드(요소)마다 '골랐다/안 골랐다'로 Cohen κ(두 명)·Fleiss κ(세 명)·Krippendorff α를 구해 평균함</li>
      <li>κ 해석: Landis & Koch(1977) — 0.2 이하 낮음, 0.4 약간, 0.6 보통, 0.8 상당한 일치, 그 위 거의 완벽</li>
    </ul></div>

  <div class="ag-box"><h3>참고문헌</h3>
    <ul class="cb-list hint">
      <li>배혜진, 이동환 (2016). 통계적 문제해결 과정 관점에 따른 초등 수학교과서 통계 지도 방식 분석.</li>
      <li>이지연, 임해미 (2021). 통계적 문제해결과정 및 통계적 소양에 관한 &lt;확률과 통계&gt; 교과서 분석. 한국학교수학회논문집, 24(2), 191–216.</li>
      <li>전혜원, 김래영 (2019). 한국과 미국 중학교 수학 교과서의 통계적 문제해결과정 비교연구. 수학교육 논문집, 33(4), 425–444.</li>
      <li>Ben-Zvi, D., & Garfield, J. (2004). Statistical literacy, reasoning, and thinking: Goals, definitions, and challenges. In D. Ben-Zvi & J. Garfield (Eds.), The challenge of developing statistical literacy, reasoning and thinking (pp. 3–15). Kluwer.</li>
      <li>delMas, R. C. (2002). Statistical literacy, reasoning, and learning: A commentary. Journal of Statistics Education, 10(3).</li>
      <li>Franklin, C., et al. (2007). Guidelines for assessment and instruction in statistics education (GAISE) report: A pre-K–12 curriculum framework. American Statistical Association.</li>
      <li>Gal, I. (2002). Adults' statistical literacy: Meanings, components, responsibilities. International Statistical Review, 70(1), 1–25.</li>
      <li>Landis, J. R., & Koch, G. G. (1977). The measurement of observer agreement for categorical data. Biometrics, 33(1), 159–174.</li>
    </ul></div>`;
}

async function renderAgree() {
  const B = $('#agreeBody');
  B.innerHTML = '<p class="hint">불러오는 중…</p>';
  const books = [...new Set([...S.cfg.books, ...Object.values(AGREE).flatMap((g) => g.rules.flatMap((r) => r.ex.map((e) => e[0])))])].filter((id) => S.metas[id]);
  await Promise.all(books.map(async (id) => { AG.final[id] = ((await getStore(`final/${id}.json`)).data || {}).items || {}; }));
  const crops = []; let k = 0;
  const exOf = async (bookId, uid) => {
    const us = await agUnits(bookId); const i = us.findIndex((x) => x.id === uid); if (i < 0) return '';
    const u = { ...us[i], n: i + 1 }; const key = 'c' + (k++); if (!isCur(bookId)) crops.push([key, bookId, u]); return agExHtml(bookId, u, key);
  };
  let html = '<h2>코딩 기준과 합의</h2><p class="hint">읽기 전용 · 코딩은 바뀌지 않음</p>';
  for (const g of Object.values(AGREE)) {
    html += `<div class="ag-box"><h3>${esc(g.title)} <span class="ag-tg ${g.cls}">${esc(g.tag)}</span></h3><p class="hint">${esc(g.note)}</p><ol class="ag-rules">`;
    for (const r of g.rules) html += `<li><div class="ag-rule">${esc(r.t)}</div>${(await Promise.all(r.ex.map(([b, id]) => exOf(b, id)))).join('')}</li>`;
    html += '</ol>';
    if (g === AGREE.group) {
      const rows = [];
      for (const id of books) {
        const fin = AG.final[id]; const ids = Object.keys(fin || {}); if (!ids.length) continue;
        const us = await agUnits(id);
        us.forEach((u, i) => { if (fin[u.id]) rows.push([id, { ...u, n: i + 1 }, fin[u.id]]); });
      }
      html += `<h3>합의한 단위 (최종 코드 ${rows.length}개)</h3><details><summary>표 펼치기 · 행을 누르면 교과서 이미지</summary><table class="ag-tbl"><tr><th>목록</th><th>단위</th><th>쪽</th><th>발문 요약</th><th>코드 / 소양</th><th>회의 메모</th></tr>${rows.map(([id, u, f]) => `<tr data-row="${esc(id)}|${esc(u.id)}"><td>${esc(agBookLabel(id))}</td><td>#${u.n}</td><td>${esc(isCur(id) ? '' : where(id, u))}</td><td>${esc(u.summary || u.orig || '')}${u.kind === 'excl' ? ' <span class="ag-tg bd">지금 분석 제외</span>' : ''}</td><td><b>${esc(agCodeText(f))}</b></td><td class="hint">${esc(f.memo || '')}</td></tr>`).join('')}</table></details>`;
    }
    html += '</div>';
  }
  B.innerHTML = html;
  for (const [key, bookId, u] of crops) {
    const el = B.querySelector(`[data-crop="${key}"]`);
    cropUnit(bookId, u).then((d) => { el.innerHTML = d ? `<img src="${d}" alt="">` : '<span class="hint">이미지 없음</span>'; }).catch(() => { el.innerHTML = '<span class="hint">이미지 없음</span>'; });
  }
  B.querySelectorAll('[data-row]').forEach((tr) => tr.onclick = async () => {
    const nx = tr.nextElementSibling; if (nx && nx.classList.contains('ag-open')) { nx.remove(); return; }
    const [id, uid] = tr.dataset.row.split('|'); const us = await agUnits(id); const i = us.findIndex((x) => x.id === uid);
    const row = document.createElement('tr'); row.className = 'ag-open'; row.innerHTML = '<td colspan="6"><span class="hint">불러오는 중…</span></td>'; tr.after(row);
    if (isCur(id)) { row.firstChild.innerHTML = `<div class="ag-cur">${esc(us[i].orig || us[i].summary || '')}</div>`; return; }
    const d = await cropUnit(id, us[i], 600).catch(() => null); row.firstChild.innerHTML = d ? `<img src="${d}" style="max-width:600px">` : '<span class="hint">이미지 없음</span>';
  });
}
