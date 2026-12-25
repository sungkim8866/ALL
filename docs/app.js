{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
const num = n => Math.round(n).toLocaleString('ko-KR');
const won = man => { // 만 원 단위를 "3억 7,624만 원"으로
  const n = Math.round(man), eok = Math.floor(n / 1e4), rest = n % 1e4;
  return [eok && eok + '억', (rest || !eok) && num(rest) + '만'].filter(Boolean).join(' ') + ' 원';
};
const link = ([t, u]) => `<a href="${esc(encodeURI(decodeURI(u)))}">${esc(t)}</a>`;
const calm = matchMedia('(prefers-reduced-motion: reduce)');

// ---------- 상태 ----------
const S = {
  v: 2, has: ['quiet'], money: null, pick: '', start: '', checks: {}, goal: 100, // 계정에 저장되는 것
  tabs: {}, me: {name: '', area: '', phone: '', days: ''}, subject: 'rope', // 이 브라우저에만 저장되는 것
  cost: {price: 25000, make: 9000, pack: 1000, ship: 3000, fee: 13.2, fixed: 300000},
  save: {lump: 1000, month: 50, kind: 6, rate: 5}, army: {months: 18, month: 55},
};
const PLAN = ['v', 'has', 'money', 'pick', 'start', 'checks', 'goal'], KEY = 'moneykit-1';
let moved = false; // 말하기 조건이 없던 첫 판의 계획을 옮겨 왔는지. 다음에 저장할 때 함께 적는다
const isObj = v => v && typeof v === 'object' && !Array.isArray(v);

function load(d) { // 저장된 값에서 쓸 수 있는 것만 가져온다
  if (!isObj(d)) return;
  const old = Array.isArray(d.has) && !(d.v >= 2);
  if (Array.isArray(d.has)) S.has = CHIPS.map(c => c.k).filter(k => d.has.includes(k) || (old && k === 'quiet'));
  if (d.money === null || MONEY.some(m => m[0] === d.money)) S.money = d.money;
  if (d.pick === '' || ROUTES[d.pick]) S.pick = d.pick;
  if (old) { moved = true; if (['teach', 'birth', 'guide'].includes(S.pick)) S.pick = ''; }
  if (d.start === '' || /^\d{4}-\d\d-\d\d$/.test(d.start)) S.start = d.start;
  if (GOALS.includes(d.goal)) S.goal = d.goal;
  if (isObj(d.checks)) for (const k in d.checks) S.checks[k] = d.checks[k] === true;
  if (isObj(d.tabs)) Object.assign(S.tabs, d.tabs);
  if (d.subject === 'blank' || SUBJECTS[d.subject]) S.subject = d.subject;
  for (const g of ['me', 'cost', 'save', 'army']) if (isObj(d[g])) for (const k in S[g]) if (typeof d[g][k] === typeof S[g][k]) S[g][k] = d[g][k];
}

// ---------- 저장: 이 브라우저 + (되면) 내 계정 ----------
let ref = null, known = false, exists = false, busy = false, dirty = null, timer = 0, canStore = true;
const join = (a, b) => ({...a, ...b, ...(a?.checks || b?.checks ? {checks: {...a?.checks, ...b?.checks}} : {})});

function save(...keys) {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { canStore = false; }
  const part = {};
  for (const k of keys) if (PLAN.includes(k)) part[k] = S[k];
  if (Object.keys(part).length) { dirty = join(dirty, {v: S.v, ...part}); clearTimeout(timer); timer = setTimeout(flush, 700); }
}
async function flush() {
  if (!ref || !known || busy || !dirty) return;
  const part = moved ? {...dirty, has: S.has, pick: S.pick} : dirty; dirty = null; moved = false; busy = true;
  try {
    if (exists) await ref.update(part);
    else { await ref.set(Object.fromEntries(PLAN.map(k => [k, S[k]]))); exists = true; }
    place('account');
  } catch (e) {
    dirty = join(part, dirty);
    if (e?.code === 'unavailable' || e?.code === 'resource_exhausted') { clearTimeout(timer); timer = setTimeout(flush, 5000 + Math.random() * 3000); place('slow'); }
    else { ref = null; place('device'); }
  }
  busy = false;
  if (dirty && ref) { clearTimeout(timer); timer = setTimeout(flush, 1500); }
}
let placed = 'device';
function place(w) {
  placed = w;
  const el = $('#saved');
  if (el) el.textContent = w === 'account' ? '체크한 것은 내 계정에 저장됩니다. 다른 기기에서 열어도 이어집니다.'
    : w === 'slow' ? '계정 저장소에 아직 닿지 않아 이 브라우저에 저장해 두었습니다.'
    : canStore ? '체크한 것은 이 브라우저에만 저장됩니다.' : '이 브라우저에서는 저장되지 않습니다. 창을 닫으면 사라집니다.';
}
async function connect() {
  const c = window.claude;
  if (!c?.use) return;
  let db = null, id = null;
  try { const [d, u] = await Promise.all([c.use('db'), c.use('user')]); db = d; id = await u?.id(); } catch { db = null; }
  if (!db || !id) return;
  ref = db.doc('data/users/' + id + '/plan');
  const slow = setTimeout(() => place('slow'), 10000);
  ref.onSnapshot(snap => {
    const sure = !snap.metadata?.fromCache;
    if (sure) clearTimeout(slow);
    if (snap.exists && !busy && !snap.metadata?.hasPendingWrites) {
      const before = JSON.stringify(PLAN.map(k => S[k]));
      load(snap.data()); load(dirty);
      if (JSON.stringify(PLAN.map(k => S[k])) !== before) draw();
    }
    if (sure) { exists = snap.exists; known = true; place('account'); if (dirty) flush(); }
  }, () => { clearTimeout(slow); ref = null; place('device'); });
}

// ---------- 순위 ----------
function ranked() {
  const skill = CHIPS.some(c => c.skill && S.has.includes(c.k));
  return Object.entries(RANK).filter(([, r]) => !r.only || S.has.includes(r.only)).map(([k, r], i) => {
    let score = r.base; const good = [], bad = [];
    for (const c of S.has) if (r.on[c]) { score += r.on[c][0]; (r.on[c][0] < 0 ? bad : good).push(r.on[c][1]); }
    if (r.need && skill && ![r.need, ...(r.half || [])].some(h => S.has.includes(h))) { score -= 4; bad.push(r.miss); }
    if (S.money !== null && r.cost > S.money) { score -= 4; bad.push(`처음에 약 ${num(r.cost)}만 원 필요`); }
    return {k, score, good, bad, i};
  }).sort((a, b) => b.score - a.score || a.i - b.i);
}
const current = () => S.pick || ranked()[0].k;

// ---------- 전단지 ----------
const chip = (id, t) => `<button type="button" id="${id}" aria-pressed="false">${esc(t)}</button>`;
$('#skills').innerHTML = CHIPS.filter(c => c.skill).map(c => chip('has-' + c.k, c.t)).join('');
$('#situation').innerHTML = CHIPS.filter(c => !c.skill).map(c => chip('has-' + c.k, c.t)).join('');
$('#money').innerHTML = MONEY.map(m => chip('money-' + m[0], m[1])).join('');
$('#goals').innerHTML = GOALS.map(g => chip('goal-' + g, g + '만 원')).join('');

function drawFlyer() {
  const list = ranked(), top = list[0], pick = current();
  for (const c of CHIPS) $('#has-' + c.k).setAttribute('aria-pressed', S.has.includes(c.k));
  for (const [m] of MONEY) $('#money-' + m).setAttribute('aria-pressed', S.money === m);
  $('#reset').hidden = !S.has.length && S.money === null;
  $('#best').innerHTML = `<small>지금 1순위</small><strong>${esc(ROUTES[top.k].name)}</strong><p>${esc(ROUTES[top.k].line)}</p>` +
    (S.has.length || S.money !== null
      ? (top.good.length ? `<p class="plus"><b>맞는 점</b> ${esc(top.good.join(', '))}</p>` : '') + (top.bad.length ? `<p class="minus"><b>걸리는 점</b> ${esc(top.bad.join(', '))}</p>` : '')
      : '<p class="plus">아직 조건을 고르지 않아 조사 근거만으로 매긴 순위입니다.</p>');
  $('#strips').innerHTML = list.slice(0, 7).map((r, i) =>
    `<button type="button" data-go="${r.k}" aria-pressed="${r.k === pick}" aria-label="${i + 1}위 ${esc(ROUTES[r.k].name)}"><i>${i + 1}</i><span>${esc(ROUTES[r.k].tab)}</span></button>`).join('');
  const rest = list.slice(7).map(r => r.k);
  if (!S.has.includes('army')) rest.push('army');
  $('#rest').innerHTML = '<b>8위부터</b> ' + rest.map(k => `<button type="button" data-go="${k}">${esc(ROUTES[k].tab)}</button>`).join('');
  $('#switch').innerHTML = [...list.map(r => r.k), ...(S.has.includes('army') ? [] : ['army'])].map(k =>
    `<button type="button" data-pick="${k}" aria-pressed="${k === pick}">${esc(ROUTES[k].tab)}</button>`).join('');
}

// ---------- 고른 길 ----------
const startDay = () => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(S.start); return m ? new Date(+m[1], m[2] - 1, +m[3]) : new Date(); };
const iso = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
const md = n => { const s = startDay(), d = new Date(s.getFullYear(), s.getMonth(), s.getDate() + n); return `${d.getMonth() + 1}월 ${d.getDate()}일`; };
const weekly = r => r.steps[0][0] === '1주차';
const boxes = k => ROUTES[k].steps.flatMap((s, w) => s[2].map((t, i) => [`${k}-${w}-${i}`, t]));

const dayLeft = d => Math.round((Date.parse(d) - Date.parse(iso(new Date()))) / 864e5);
function due(d) { // 마감 날짜를 오늘과 견줘 [보여 줄 글, 모양]으로
  if (!/^\d/.test(d)) return [d === '상시' ? '늘 모집' : '뽑으면 닫힘', ''];
  const left = dayLeft(d), [, m, day] = d.split('-').map(Number);
  return left < 0 ? ['닫힘', 'shut'] : left === 0 ? ['오늘 닫힘', 'near'] : [`${m}월 ${day}일까지${left <= 7 ? ` (${left}일 남음)` : ''}`, left <= 3 ? 'near' : ''];
}
function jobList(r) { // 급여를 밝힌 곳이 먼저, 닫힌 곳은 맨 뒤
  const all = r.jobs.map(j => ({j, d: due(j[4])})), open = all.filter(x => x.d[1] !== 'shut').sort((a, b) => /\d/.test(b.j[3]) - /\d/.test(a.j[3])), rows = [...open, ...all.filter(x => x.d[1] === 'shut')];
  const item = ({j: [where, who, what, pay, , no], d}) => `<li class="${d[1]}"><b>${esc(where)}</b><span class="co"><a href="${typeof no === 'number' ? SARAMIN + no : esc(no)}">${esc(who)}</a> ${esc(what)}</span><span class="pay">${esc(pay)}</span><span class="due">${d[0]}</span></li>`;
  const more = rows.slice(5);
  return `<div class="jobs"><h3>${open.length ? '지금 지원할 수 있는 초보 공고' : '여기 적은 공고는 모두 닫혔습니다'}</h3>
    <p class="small">2026년 12월 25일에 공고 원문을 열어 확인했습니다. 급여는 공고에 적힌 금액이고, 사람을 구하면 더 일찍 닫힙니다. <a href="${esc(encodeURI('https://www.saramin.co.kr/zf_user/search/recruit?searchType=search&searchword=' + r.find))}">사람인에서 새 공고 찾기</a></p>
    <ul>${rows.slice(0, 5).map(item).join('')}</ul>${more.length ? `<details class="fold"><summary>${more.length}곳 더 보기</summary><ul>${more.map(item).join('')}</ul></details>` : ''}</div>`;
}

function drawDetail() {
  const k = current(), r = ROUTES[k], place0 = ranked().find(x => x.k === k);
  const tab = r.forms.some(f => f.id === S.tabs[k]) ? S.tabs[k] : r.forms[0].id;
  $('#detail').innerHTML = `
  <div class="top"><h2>${esc(r.name)}</h2><p class="lead">${esc(r.line)}</p>${place0?.bad.length ? `<p class="small">내 조건에서 걸리는 점: ${esc(place0.bad.join(', '))}</p>` : ''}</div>
  <dl class="facts">${[...r.facts, ['말하기 ' + r.talk[0], r.talk[1]]].map(f => `<div><dt>${esc(f[1])}</dt><dd><span>${esc(f[0])}</span></dd></div>`).join('')}</dl>
  <div class="two"><div><h3>돈이 되는 까닭</h3><p>${esc(r.why)}</p></div><div><h3>조심할 것</h3><p>${esc(r.risk)}</p></div></div>
  <div class="stop"><h3>멈출 때</h3><p>${esc(r.stop)}</p></div>
  ${r.jobs ? jobList(r) : ''}
  <div>
    <div class="planhead"><h3>${weekly(r) ? '4주 계획' : '때마다 할 일'}</h3>${weekly(r) ? `<label for="start">시작하는 날 <input type="date" id="start" value="${iso(startDay())}"></label>` : ''}</div>
    <p id="progress" aria-live="polite"></p><div class="bar" aria-hidden="true"><i id="barfill"></i></div><p class="small" id="saved"></p>
    <ol class="weeks">${r.steps.map((s, w) => `<li><h4>${esc(s[0])} <span data-week="${w}"></span>${esc(s[1])}</h4><ul>${s[2].map((t, i) => {
      const id = `${k}-${w}-${i}`;
      return `<li><label for="${id}"><input type="checkbox" id="${id}"${S.checks[id] ? ' checked' : ''}><span>${esc(t)}</span></label></li>`;
    }).join('')}</ul></li>`).join('')}</ol>
  </div>
  <div>
    <div class="formhead"><h3>바로 쓰는 글과 양식</h3><p class="small">아래 칸을 채우면 모든 글에 바로 들어갑니다. 적은 내용은 이 브라우저에만 저장됩니다.</p></div>
    <div class="me">
      <label for="me-name">이름<input id="me-name" autocomplete="name"></label>
      <label for="me-area">사는 동네<input id="me-area" placeholder="수원 권선동"></label>
      <label for="me-phone">연락처<input id="me-phone" type="tel" autocomplete="tel"></label>
      <label for="me-days">되는 요일과 시간<input id="me-days" placeholder="월·수·금 오후"></label>
    </div>
    <div class="forms"><div class="tabs" role="tablist" aria-label="양식 고르기">${r.forms.map(f =>
      `<button type="button" role="tab" id="tab-${f.id}" data-tab="${f.id}" aria-controls="sheet" aria-selected="${f.id === tab}" tabindex="${f.id === tab ? 0 : -1}">${esc(f.t)}</button>`).join('')}</div>
    <div class="sheet" id="sheet" role="tabpanel" aria-labelledby="tab-${tab}"></div></div>
  </div>
  <div class="two"><div><h3>확인하지 못한 것</h3><p>${esc(r.unknown)}</p></div></div>
  <div><h3>근거</h3><div class="links">${r.src.map(link).join('')}</div></div>`;
  for (const f in S.me) $('#me-' + f).value = S.me[f];
  drawWeeks(); drawProgress(); place(placed); drawSheet();
}
function drawWeeks() {
  if (weekly(ROUTES[current()])) $$('[data-week]').forEach(el => { const w = +el.dataset.week; el.textContent = `${md(w * 7)}~${md(w * 7 + 6)}`; });
}
function drawProgress() {
  const all = boxes(current()), done = all.filter(b => S.checks[b[0]]).length, next = all.find(b => !S.checks[b[0]]);
  $('#progress').innerHTML = !next ? `<b>${all.length}개를 모두 마쳤습니다.</b> 이제 위의 "멈출 때"를 보고 계속할지 정하세요.`
    : `<b>${all.length}개 가운데 ${done}개를 했습니다.</b> 다음 할 일: ${esc(next[1])}`;
  $('#barfill').style.width = done / all.length * 100 + '%';
}

// ---------- 양식 ----------
const batchim = c => (c.charCodeAt(0) - 0xac00) % 28;
function josa(t) { // "음악줄넘기을(를)" → "음악줄넘기를"
  return t.replace(/([가-힣])(을\(를\)|이\(가\)|은\(는\)|과\(와\)|\(으\)로)/g, (_, c, j) => {
    const b = batchim(c);
    return c + ({'을(를)': b ? '을' : '를', '이(가)': b ? '이' : '가', '은(는)': b ? '은' : '는', '과(와)': b ? '과' : '와', '(으)로': b && b !== 8 ? '으로' : '로'})[j];
  });
}
const blank = {name: '○○', who: '초등 ○~○학년, ○명 안팎', min: '○분', space: '교실', goal: '이 수업을 마친 학생이 할 수 있게 되는 일 세 가지를 씁니다.',
  content: '1학기와 2학기에 다루는 활동, 저학년과 고학년이 다르게 하는 활동을 씁니다.', method: '한 시간을 어떻게 나누는지, 학생이 얼마나 늘었는지 어떻게 확인하는지 씁니다.',
  tools: '쓰는 교재와 교구, 고른 까닭, 재료비를 씁니다.', weeks: Array.from({length: 40}, (_, i) => i ? '○○|○○' : '인사와 약속|안전 규칙, 수업 약속')};
const lesson = () => SUBJECTS[S.subject] || blank;
function fill(t) {
  const me = {name: S.me.name || '○○○', area: S.me.area || '○○동', phone: S.me.phone || '010-○○○○-○○○○', days: S.me.days || '○요일 오후', subject: lesson().name};
  return josa(t.replace(/\{(\w+)\}/g, (_, k) => me[k]));
}
const row = (t, d) => `<dt>${t}</dt><dd>${esc(d)}</dd>`;

let planOpen = innerWidth > 600;
function proposal() { // 화면용, 붙여넣기용(표 포함), 글자만
  const s = lesson(), name = S.me.name || '○○○';
  const parts = [
    ['프로그램 기본 정보', [['프로그램명', s.name], ['대상과 인원', s.who], ['한 번 수업 시간', s.min], ['장소', s.space]]],
    ['강사 정보', [['이름', name], ['자격', '○○ 자격증 (국가자격과 국가공인 민간자격만 적으라는 학교가 많습니다)'], ['경력', '20○○년 ○월~○월, ○○에서 ○○ 수업'], ['수상', '없으면 비워 둡니다'], ['학력', '○○'], ['관련 교육', '○○ 교육 ○시간 (20○○년)']]],
    ['운영 계획', [['운영 목표', s.goal], ['주요 교육 내용', s.content], ['강의 방법과 평가', s.method],
      ['학생 지도와 안전', '수업 전에 바닥과 교구를 살피고, 시작할 때 출석을 확인합니다. 오지 않은 학생은 학교가 정한 순서로 바로 연락합니다. 다치면 수업을 멈추고 보건실, 담당 선생님, 보호자 순서로 알립니다.'],
      ['학교, 보호자와 소통', '달마다 활동 내용과 다음 달 준비물을 한 장으로 알립니다. 학기마다 만족도를 묻고 다음 계획에 반영합니다. 공개수업을 한 해에 한 번 엽니다.'],
      ['교재, 교구, 재료', s.tools]]],
  ];
  const plan = s.weeks.map((w, i) => { const [a, b] = w.split('|'); return [MONTHS[i >> 2], i % 4 + 1 + '주', a, b]; });
  const cell = 'style="border:1px solid #888;padding:6px;vertical-align:top"';
  return {
    html: parts.map(([t, rows]) => `<div><h4>${t}</h4><dl>${rows.map(r => row(...r)).join('')}</dl></div>`).join('') +
      `<details class="fold plan40"${planOpen ? ' open' : ''}><summary>연간 활동 지도 계획 40주</summary><table class="stack year"><thead><tr><th scope="col">달</th>${[1, 2, 3, 4].map(n => `<th scope="col">${n}주</th>`).join('')}</tr></thead><tbody>${MONTHS.map((m, i) =>
        `<tr><th scope="row">${m}</th>${plan.slice(i * 4, i * 4 + 4).map(p => `<td><b>${esc(p[2])}</b> ${esc(p[3])}</td>`).join('')}</tr>`).join('')}</tbody></table></details>`,
    rich: `<h2>방과후학교 프로그램 운영 제안서</h2>` + parts.map(([t, rows]) => `<h3>${t}</h3><table style="border-collapse:collapse;width:100%">${rows.map(r => `<tr><th ${cell}>${r[0]}</th><td ${cell}>${esc(r[1])}</td></tr>`).join('')}</table>`).join('') +
      `<h3>연간 활동 지도 계획</h3><table style="border-collapse:collapse;width:100%"><tr>${['월', '주', '주제', '내용', '비고'].map(h => `<th ${cell}>${h}</th>`).join('')}</tr>${plan.map(p => `<tr>${p.map(c => `<td ${cell}>${esc(c)}</td>`).join('')}<td ${cell}></td></tr>`).join('')}</table>`,
    text: '방과후학교 프로그램 운영 제안서\n\n' + parts.map(([t, rows]) => `[${t}]\n` + rows.map(r => `${r[0]}: ${r[1]}`).join('\n')).join('\n\n') +
      '\n\n[연간 활동 지도 계획]\n월\t주\t주제\t내용\t비고\n' + plan.map(p => p.join('\t') + '\t').join('\n'),
  };
}

const cellLine = 'style="border:1px solid #888;padding:6px;vertical-align:top"';
const lines = t => esc(fill(t || '')).replace(/\n/g, '<br>');
const sheet = f => ({ // 표가 든 양식
  html: (f.body ? `<p>${lines(f.body)}</p>` : '') + `<div class="scroll" tabindex="0" role="group" aria-label="${esc(f.t)}"><table class="wide"><thead><tr>${f.table.head.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${f.table.rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div><p>${lines(f.tail)}</p>`,
  rich: (f.body ? `<p>${lines(f.body)}</p>` : '') + `<table style="border-collapse:collapse;width:100%">${[f.table.head, ...f.table.rows].map((r, i) => `<tr>${r.map(c => `<${i ? 'td' : 'th'} ${cellLine}>${esc(c)}</${i ? 'td' : 'th'}>`).join('')}</tr>`).join('')}</table><p>${lines(f.tail)}</p>`,
  text: [f.body && fill(f.body) + '\n', ...[f.table.head, ...f.table.rows].map(r => r.join('\t')), '\n' + fill(f.tail)].filter(Boolean).join('\n'),
});
const field = (group, id, label, attrs = '') => `<label for="${group}-${id}">${label}<input id="${group}-${id}" data-set="${group}.${id}" type="number" inputmode="decimal" min="0" value="${esc(S[group][id])}" ${attrs}></label>`;
const pickOne = (group, id, label, options) => `<label for="${group}-${id}">${label}<select id="${group}-${id}" data-set="${group}.${id}">${options.map(([v, t]) => `<option value="${v}"${v === S[group][id] ? ' selected' : ''}>${t}</option>`).join('')}</select></label>`;
const res = (b, t) => `<div><b>${b}</b><span>${t}</span></div>`;

const CALC = {
  cost: {
    form: () => `<div class="calc">${field('cost', 'price', '파는 값 (원)')}${field('cost', 'make', '만드는 값 (원)')}${field('cost', 'pack', '포장 (원)')}${field('cost', 'ship', '배송 (원)')}${field('cost', 'fee', '수수료 (%)', 'step="0.1"')}${field('cost', 'fixed', '한 번만 드는 돈 (원)')}</div>`,
    out() {
      const c = S.cost, cut = c.price * c.fee / 100, left = c.price - c.make - c.pack - c.ship - cut;
      if (left <= 0) return res('남지 않습니다', `하나 팔 때마다 ${num(-left)}원을 잃습니다. 값을 올리거나 만드는 값을 낮추세요.`);
      const even = Math.ceil(c.fixed / left);
      return res(num(left) + '원', `하나 팔 때 남는 돈 (수수료 ${num(cut)}원을 뺀 뒤)`) + res(num(even) + '개', '이만큼 팔아야 처음 쓴 돈을 되찾습니다') + res(num(left * 100 - c.fixed) + '원', '100개를 팔았을 때 남는 돈');
    },
  },
  save: {
    form: () => `<div class="calc">${field('save', 'lump', '예금할 돈 (만 원)')}${field('save', 'month', '청년미래적금, 한 달 (만 원)', 'max="50"')}${field('save', 'rate', '적금 금리 (%)', 'step="0.1"')}${pickOne('save', 'kind', '적금 종류', [[6, '일반형: 정부가 6% 더함'], [15, '우대형: 정부가 15% 더함'], [25, '지방 중소기업 재직자: 25% 더함']])}</div>`,
    out() {
      const s = S.save, m = Math.min(s.month, 50), gov = m * 36 * s.kind / 100, interest = (m + m * s.kind / 100) * s.rate / 1200 * 666, total = m * 36 + gov + interest;
      return res(num(s.lump * 377 * .846) + '원', `예금 1년 이자 (한 달로 나누면 ${num(s.lump * 377 * .846 / 12)}원)`) + res('약 ' + won(total), `적금 3년 뒤 받는 돈. 넣은 돈은 ${won(m * 36)}`) +
        res('약 ' + won(gov + interest), `그중 늘어난 돈. 정부가 더한 돈 ${won(gov)}과 이자`);
    },
  },
  army: {
    form: () => `<div class="calc">${pickOne('army', 'months', '복무', [[18, '육군·해병대 18개월'], [20, '해군 20개월'], [21, '공군·사회복무요원 21개월']])}${field('army', 'month', '한 달에 넣을 돈 (만 원, 55까지)', 'max="55"')}</div>`,
    out() {
      const n = S.army.months, m = Math.min(S.army.month, 55), pay = 75 * 2 + 90 * 6 + 120 * 6 + 150 * (n - 14), own = m * n, interest = m * .05 / 12 * n * (n + 1) / 2, left = pay - own;
      const all = own * 2 + interest + left, bar = (c, v) => `<i class="${c}" style="width:${v / all * 100}%"></i>`;
      return res('약 ' + won(own * 2 + interest), '만기에 받는 돈') + res(won(left), '적금을 넣고 남는 봉급의 합계') + res('약 ' + won(own + interest), '저축해서 늘어난 돈') +
        `<div class="pile" aria-hidden="true">${bar('c1', own)}${bar('c2', own)}${bar('c3', interest)}${bar('c4', left)}</div>
        <p class="key"><span><i class="c1"></i>내가 넣은 돈 ${won(own)}</span><span><i class="c2"></i>정부가 더한 돈 ${won(own)}</span><span><i class="c3"></i>이자 약 ${won(interest)}</span><span><i class="c4"></i>남는 봉급 ${won(left)}</span></p>`;
    },
  },
};

const rich = f => f.kind === 'proposal' ? proposal() : f.table ? sheet(f) : null;
const formNow = () => { const r = ROUTES[current()]; return r.forms.find(f => f.id === S.tabs[current()]) || r.forms[0]; };
function drawSheet() {
  const f = formNow(), calc = CALC[f.kind], subject = (f.body || '').includes('{subject}') || f.kind === 'proposal';
  $('#sheet').setAttribute('aria-labelledby', 'tab-' + f.id);
  $('#sheet').innerHTML = `<div class="sheethead"><p>${esc(f.note)}</p>${calc ? '' : `<button type="button" class="copy" id="copy">${rich(f) ? '표까지 복사' : '글 복사'}</button>`}<span class="said" id="said" role="status"></span></div>` +
    (subject ? `<div class="calc"><label for="subject">과목<select id="subject">${Object.entries(SUBJECTS).map(([k, s]) => `<option value="${k}"${k === S.subject ? ' selected' : ''}>${esc(s.name)}</option>`).join('')}<option value="blank"${S.subject === 'blank' ? ' selected' : ''}>다른 과목 (빈 양식)</option></select></label></div>` : '') +
    (calc ? calc.form() + '<div class="out" id="out" aria-live="polite"></div>' : `<div class="doc${rich(f) ? ' rich' : ''}" id="doc"></div>`);
  drawDoc();
}
function drawDoc() {
  const f = formNow();
  if (CALC[f.kind]) $('#out').innerHTML = CALC[f.kind].out();
  else if (rich(f)) { $('#doc').innerHTML = rich(f).html; label($('#doc')); }
  else $('#doc').textContent = fill(f.body);
}
async function copy() {
  const f = formNow(), p = rich(f) || {text: fill(f.body)}, said = $('#said');
  const plain = () => navigator.clipboard.writeText(p.text);
  try {
    if (p.rich && window.ClipboardItem && navigator.clipboard.write) {
      await navigator.clipboard.write([new ClipboardItem({'text/plain': new Blob([p.text], {type: 'text/plain'}), 'text/html': new Blob([p.rich], {type: 'text/html'})})]).catch(plain);
    } else await plain();
    said.textContent = p.rich ? '복사했습니다. 한글이나 워드, 구글 문서에 붙여 넣으면 표가 그대로 들어갑니다.' : '복사했습니다. ○○ 자리를 채운 뒤에 보내세요.';
  } catch {
    const range = document.createRange(); range.selectNodeContents($('#doc'));
    getSelection().removeAllRanges(); getSelection().addRange(range);
    said.textContent = '이 화면에서는 자동 복사가 막혀 있습니다. 글을 모두 골라 두었으니 복사를 눌러 주세요.';
  }
}

// ---------- 목표 금액 ----------
function drawGoal() {
  for (const g of GOALS) $('#goal-' + g).setAttribute('aria-pressed', g === S.goal);
  $('#needs').innerHTML = NEEDS.map(n => {
    if (n.deposit) return `<div><em>${n.t}</em><b>목돈 ${won(S.goal * 12 / .0318942)}</b><span>${n.note}</span></div>`;
    const v = S.goal / n.per, shown = n.digits ? v.toFixed(1) : num(Math.ceil(v)), lv = v <= n.easy ? '첫해에 해 볼 만함' : v <= n.hard ? '벅참' : '첫해에는 어려움';
    return `<div><em>${n.t}</em><b>${n.head} ${shown}${n.unit}</b><span class="lv">${lv}</span><span>${n.note}</span></div>`;
  }).join('');
}

// ---------- 한 번만 그리는 것 ----------
$('#askedrows').innerHTML = ASKED.map(([q, lead, more, diff, go, src]) => `<tr><th scope="row">${esc(q)}</th><td><b>${esc(lead)}</b>${esc(more)} ${
  go === 'dont' ? '<a class="go" href="#dont">까닭 보기</a>' : go ? `<button type="button" class="go" data-go="${go}">${esc(ROUTES[go].tab)} 계획 보기</button>` : src ? link(src) : ''}</td><td>${esc(diff)}</td></tr>`).join('');
const most = Math.max(...DEMAND.flatMap(([, rows]) => rows.map(([, p, q]) => q / p)));
$('#demand').innerHTML = DEMAND.map(([t, rows]) => `<h4>${esc(t)}</h4><ul>${rows.map(([n, p, q]) =>
  `<li><span>${esc(n)}</span><span class="track"><i style="width:${(q / p / most * 100).toFixed(2)}%"></i><b>${(q / p).toFixed(1)}건</b></span><em aria-hidden="true">업자 ${num(p)}명에게 요청 ${num(q)}건</em></li>`).join('')}</ul>`).join('');
$('#demandrows').innerHTML = DEMAND.flatMap(([, rows]) => rows).map(([n, p, q]) => `<tr><th scope="row">${esc(n)}</th><td>${num(p)}명</td><td>${num(q)}건</td><td>${(q / p).toFixed(1)}건</td></tr>`).join('');
$('#morerows').innerHTML = MORE.map(([t, lead, more, src]) => `<tr><th scope="row">${esc(t)}</th><td><b>${esc(lead)}</b>${esc(more)} ${link(src)}</td></tr>`).join('');
$('#years').innerHTML = DATES.map(([y, days]) => `<section><h3>${y}</h3><ul>${days.map(([w, t, state, go]) =>
  `<li><b>${esc(w)}</b><span><em class="${state === '확정' ? 'sure' : ''}">${state}</em>${esc(t)}</span>${Array.isArray(go) ? link(go).replace('<a ', '<a class="go" ') : go === 'tax' ? '<a class="go" href="#tax">세금과 신고</a>' : `<button type="button" class="go" data-go="${go}" aria-label="${esc(ROUTES[go].tab)} 계획 보기">${esc(ROUTES[go].tab)}</button>`}</li>`).join('')}</ul></section>`).join('');
$('#taxrows').innerHTML = TAX.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join('');
$('#donts').innerHTML = DONTS.map(([t, d, src]) => `<div><h3>${esc(t)}</h3><p>${esc(d)}</p><p>${src.map(link).join(', ')}</p></div>`).join('');
$('#unknown').innerHTML = UNKNOWN.map(t => `<li>${esc(t)}</li>`).join('');
function label(root) { // 휴대전화에서 칸 이름을 보여 준다
  for (const t of $$('table.stack', root)) for (const tr of $$('tbody tr', t)) [...tr.cells].forEach((c, i) => { if (c.tagName === 'TD') c.dataset.l = t.rows[0].cells[i].textContent; });
}
label(document);

// ---------- 동작 ----------
function draw() { drawFlyer(); drawDetail(); drawGoal(); }
function go(k, scroll) {
  S.pick = k; save('pick'); drawFlyer(); drawDetail();
  if (scroll) $('#way').scrollIntoView({behavior: calm.matches ? 'auto' : 'smooth', block: 'start'});
}
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const {id} = b;
  if (b.dataset.go) return go(b.dataset.go, true);
  if (b.dataset.pick) { const k = b.dataset.pick; go(k); $(`[data-pick="${k}"]`).focus(); return; }
  if (b.dataset.tab) return openTab(b.dataset.tab);
  if (id === 'copy') return copy();
  if (id === 'reset') { S.has = []; S.money = null; S.pick = ''; save('has', 'money', 'pick'); drawFlyer(); drawDetail(); $('#skills button').focus({preventScroll: true}); return; }
  if (id.startsWith('has-')) { const k = id.slice(4); S.has = S.has.includes(k) ? S.has.filter(x => x !== k) : [...S.has, k]; S.pick = ''; save('has', 'pick'); drawFlyer(); drawDetail(); }
  else if (id.startsWith('money-')) { const m = +id.slice(6); S.money = S.money === m ? null : m; S.pick = ''; save('money', 'pick'); drawFlyer(); drawDetail(); }
  else if (id.startsWith('goal-')) { S.goal = +id.slice(5); save('goal'); drawGoal(); }
});
function openTab(id, focus) {
  S.tabs[current()] = id; save();
  for (const t of $$('[data-tab]')) { const on = t.dataset.tab === id; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus(); }
  drawSheet();
}
document.addEventListener('keydown', e => {
  const t = e.target.closest?.('[data-tab]'), step = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[e.key];
  if (!t || !step) return;
  e.preventDefault();
  const all = $$('[data-tab]'); openTab(all[(all.indexOf(t) + step + all.length) % all.length].dataset.tab, true);
});
document.addEventListener('input', e => {
  const t = e.target, {id} = t;
  if (id.startsWith('me-')) { S.me[id.slice(3)] = t.value; save(); if (!CALC[formNow().kind]) drawDoc(); }
  else if (t.dataset.set) { const [g, k] = t.dataset.set.split('.'), v = parseFloat(t.value); S[g][k] = Number.isFinite(v) && v >= 0 ? v : 0; save(); drawDoc(); }
});
document.addEventListener('change', e => {
  const t = e.target, {id} = t;
  if (t.type === 'checkbox') {
    S.checks[id] = t.checked;
    if (!S.start) S.start = iso(new Date());
    save('start'); dirty = join(dirty, {checks: {[id]: t.checked}}); drawProgress();
  } else if (id === 'start' && t.value) { S.start = t.value; save('start'); drawWeeks(); }
  else if (id === 'subject') { S.subject = t.value; save(); drawDoc(); }
});
document.addEventListener('toggle', e => { if (e.target.matches?.('.plan40')) planOpen = e.target.open; }, true);
$('#ask').addEventListener('submit', e => e.preventDefault());

// ---------- 시작 ----------
try { load(JSON.parse(localStorage.getItem(KEY))); } catch { canStore = false; }
draw();
const hot = window.claude?.hot;
hot?.snapshot?.(() => S);
const start = d => { if (d && Object.keys(d).length) { load(d); draw(); } };
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
connect();
}
