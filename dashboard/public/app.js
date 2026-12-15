import { brains, aiName } from './brains.js'

const $ = (s, el = document) => el.querySelector(s)
const $$ = (s, el = document) => [...el.querySelectorAll(s)]
const esc = s => String(s ?? '').replace(/[&<>"']/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
const base = name => String(name ?? '').replace(/\s*\(.*\)\s*$/, '')
const ic = (id, cls = 'ic') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`
const VIEWS = ['inbox', 'brief', 'org', 'board', 'meet', 'ideas', 'metrics']
const GRADES = ['주력', '육성', '하위']
const rank = p => GRADES.includes(p.grade) ? GRADES.indexOf(p.grade) : GRADES.length

let S = null
let people = []
const board = { grade: '전체', dept: '전체', q: '' }

/* ---------- 데이터 ---------- */
async function load({ quiet } = {}) {
  const btn = $('#refresh')
  btn.classList.remove('spin'); void btn.offsetWidth; btn.classList.add('spin')
  try {
    const res = await fetch('/api/state', { cache: 'no-store' })
    if (!res.ok) throw Error('서버 응답 ' + res.status)
    S = await res.json()
  } catch (e) {
    if (!quiet) toast('상태를 불러오지 못했습니다. 서버(node dashboard/server.mjs)가 켜져 있는지 확인하세요.', true)
    $('#updated').textContent = '연결 끊김'
    if (!S) $('#view').innerHTML = `<div class="sheet"><div class="empty"><strong>서버에 연결하지 못했습니다</strong>
      <p>터미널에서 <code>node dashboard/server.mjs</code>를 실행한 뒤 새로 고침을 누르세요.</p></div></div>`
    return
  }
  const rules = S.org.seatRules
  people = [
    ...S.org.hq.map(p => ({ ...p, dept: '본부', team: null })),
    ...S.org.departments.flatMap(d => d.staff.map(p => ({ ...p, dept: d.name })))
  ].map(p => ({ ...p, brain: brains(p, rules, p.dept) }))
  const t = new Date(S.generatedAt)
  $('#updated').textContent = `${t.getHours()}:${String(t.getMinutes()).padStart(2, '0')} 갱신`
  const pending = S.approvals.filter(a => a.status === '대기').length
  const badge = $('#badge-inbox')
  badge.hidden = !pending
  badge.textContent = pending
  badge.setAttribute('aria-label', `결재 대기 ${pending}건`)
  render()
}

// 이름 앞 글자 = 두뇌 AI (C Claude, X Codex, G Gemini·Antigravity). 둘이 함께 맡는 자리는 기본 개발을 맡는 Claude 쪽
const PREFIX = { claude: 'C', codex: 'X', antigravity: 'G' }
const label = (p, full) => {
  const k = Object.keys(PREFIX).find(a => p.brain.ais.includes(a))
  return (k ? PREFIX[k] + '.' : '') + (full ? p.name : base(p.name))
}
const person = text => people.find(p => text && String(text).startsWith(base(p.name)))
const head = dept => people.find(p => p.dept === dept && p.role === '부서장')
const chief = () => people.find(p => p.role === '총괄 기획')
// 서비스 담당: 같은 이름의 팀장 → 부서 공용 팀의 개발 → 부서장 → (총괄 직속이면) 총괄 기획. 모두 조직 문서에서 읽은 사람만 쓴다
function owner(proj) {
  const staff = people.filter(p => p.dept === proj.dept)
  return staff.find(p => base(p.team) === proj.name && /메인 개발|팀장/.test(p.role))
    || staff.find(p => /공용/.test(p.team || '') && /개발/.test(p.role))
    || head(proj.dept) || (/총괄/.test(proj.dept) ? chief() : null)
}

/* ---------- 조각 ---------- */
function avatar(ais, size = '') {
  if (!ais?.length) return ''
  return `<span class="avs ${size}">${ais.map(a =>
    `<svg class="av av-${a}" role="img" aria-label="${aiName(a)}"><use href="#ai-${a}"/></svg>`).join('')}</span>`
}
function chip(p, { role = true } = {}) {
  if (!p) return ''
  return `<button type="button" class="chip" data-person="${esc(p.name)}">${avatar(p.brain.ais)}
    <span>${esc(label(p))}</span>${role ? `<span class="role">${esc(p.role)}</span>` : ''}</button>`
}
function requester(text) {
  const p = person(text)
  if (p) return chip(p)
  if (String(text).startsWith('대표')) return `<span class="chip"><span class="av-ceo" aria-hidden="true">대</span><span>대표</span></span>`
  return esc(text)
}
function tone(status = '') {
  if (/중지|멈/.test(status)) return 'bad'
  if (/운영|사용/.test(status)) return 'ok'
  if (/개발/.test(status)) return 'warn'
  return ''
}
const gradePill = g => g ? `<span class="pill ${{ 주력: 'main', 육성: 'grow', 하위: 'sub' }[g] || ''}">${esc(g)}</span>` : '<span class="blank">—</span>'
const apprPill = s => `<span class="pill ${{ 대기: 'wait', 보류: 'hold', 승인: 'ok', 반려: 'bad' }[s] || ''}">${esc(s)}</span>`
function when(d) {
  const days = Math.round((new Date(new Date().toDateString()) - new Date(d + 'T00:00')) / 864e5)
  if (!/^\d{4}-\d\d-\d\d$/.test(d || '') || isNaN(days)) return esc(d)
  const word = days === 0 ? '오늘' : days === 1 ? '어제' : days > 1 && days < 7 ? `${days}일 전` : d
  return `<time datetime="${esc(d)}" title="${esc(d)}">${word}</time>`
}
const empty = (title, ...lines) => `<div class="empty"><strong>${title}</strong>${lines.map(l => `<p>${l}</p>`).join('')}</div>`

function md(src = '') {
  const inline = s => esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
  let out = '', list = null, table = null, para = []
  const flush = () => {
    if (para.length) out += `<p>${para.map(inline).join('<br>')}</p>`
    para = []
    if (list) out += `</${list}>`
    list = null
    if (table) out += `<table>${table.map((r, i) => `<tr>${r.map(c => i ? `<td>${inline(c)}</td>` : `<th>${inline(c)}</th>`).join('')}</tr>`).join('')}</table>`
    table = null
  }
  for (const line of String(src).split(/\r?\n/)) {
    const h = /^(#{1,4})\s+(.*)/.exec(line)
    const li = /^\s*(?:[-*]|(\d+)\.)\s+(.*)/.exec(line)
    const cells = /^\s*\|(.*)\|\s*$/.exec(line)
    if (cells) {
      if (!table) { flush(); table = [] }
      const row = cells[1].split('|').map(c => c.trim())
      if (!row.every(c => /^:?-+:?$/.test(c))) table.push(row)
    } else if (li) {
      const kind = li[1] ? 'ol' : 'ul'
      if (list !== kind || para.length || table) { flush(); out += `<${kind}>`; list = kind }
      out += `<li>${inline(li[2])}</li>`
    } else if (h) {
      flush(); out += `<h${h[1].length + 2}>${inline(h[2])}</h${h[1].length + 2}>`
    } else if (!line.trim()) flush()
    else { if (list || table) flush(); para.push(line) }
  }
  flush()
  return out
}

/* ---------- 결재함 (대표 차례 / 직원 차례) ---------- */
function apprCard(a, open, focus) {
  return `<li><article class="appr${a.id === focus ? ' hl' : ''}" tabindex="0" data-id="${esc(a.id)}" aria-labelledby="t-${esc(a.id)}">
    <div class="appr-top">${apprPill(a.status)}<h3 id="t-${esc(a.id)}">${esc(a.title)}</h3></div>
    <div class="appr-meta"><span>요청</span>${requester(a.requester)}${a.dept && !String(a.requester).includes(a.dept) ? `<span>${esc(a.dept)}</span>` : ''}<span>${when(a.date)}</span>
      ${a.status === '보류' && a.decision ? `<span>보류 메모: ${esc(a.decision)}</span>` : ''}</div>
    <div class="appr-summary prose">${md(a.summary)}</div>
    ${a.body ? `<details${open ? ' open' : ''}><summary>${ic('chevron', 'ic chev')}전체 내용</summary><div class="prose">${md(a.body.replace(/^##\s*내용\s*\r?\n/, ""))}</div></details>` : ''}
    <div class="decide">
      <input class="note" type="text" maxlength="200" placeholder="한마디 남기기 (선택)" aria-label="${esc(a.title)}에 남길 한마디">
      <div class="btns">
        <button type="button" class="btn primary" data-decide="승인">승인 <kbd>A</kbd></button>
        <button type="button" class="btn" data-decide="보류">보류 <kbd>H</kbd></button>
        <button type="button" class="btn danger" data-decide="반려">반려 <kbd>R</kbd></button>
      </div>
    </div>
  </article></li>`
}

function inbox(focus) {
  const pend = S.approvals.filter(a => a.status === '대기')
  const held = S.approvals.filter(a => a.status === '보류')
  const done = S.approvals.filter(a => !['대기', '보류'].includes(a.status)).reverse()
  const staff = S.projects.filter(p => p.next)
  return `<div class="cols">
    <section aria-labelledby="t-mine">
      <div class="page-head"><h1 id="t-mine">대표 차례<span class="count ${pend.length ? 'hot' : ''}">${pend.length}</span></h1>
        <p class="hint"><kbd>↑</kbd><kbd>↓</kbd> 고르기 · <kbd>A</kbd> 승인 · <kbd>H</kbd> 보류 · <kbd>R</kbd> 반려 · <kbd>Enter</kbd> 확정</p></div>
      <p class="page-sub">대표가 눌러야 풀리는 일만 여기에 올라옵니다.</p>
      ${pend.length ? `<ol class="queue">${pend.map((a, i) => apprCard(a, i === 0 && pend.length === 1, focus)).join('')}</ol>`
        : empty('결재할 일이 없습니다', '직원이 approvals/ 폴더에 결재를 올리면 여기 맨 위에 뜹니다.')}
      ${held.length ? `<h2 class="sec">보류 중<span class="count">${held.length}</span></h2>
        <ol class="queue">${held.map(a => apprCard(a, false, focus)).join('')}</ol>` : ''}
      <h2 class="sec">직원 차례<span class="count">${staff.length}</span></h2>
      ${staff.length ? `<ul class="rows turn">${staff.map(p => `<li>
          <span>${chip(owner(p), { role: false }) || '<span class="muted">담당 미정</span>'}</span>
          <span class="text"><span class="name">${esc(p.name)}</span> ${esc(p.next)}</span>
          <span class="muted">${esc(p.dept)}</span></li>`).join('')}</ul>`
        : empty('직원이 맡은 다음 할 일이 없습니다', 'YC.md 현황판의 "다음 할 일" 칸이 채워지면 여기 모입니다.')}
      ${done.length ? `<details class="done-list"${done.some(a => a.id === focus) ? ' open' : ''}><summary>${ic('chevron', 'ic chev')}처리한 결재 ${done.length}건</summary>
        <ul class="rows">${done.map(a => `<li${a.id === focus ? ' class="hl"' : ''}>${apprPill(a.status)}<span class="text"><span class="name">${esc(a.title)}</span>${a.decision ? ` — ${esc(a.decision)}` : ''}</span>
          <span class="muted">${when(a.date)}</span></li>`).join('')}</ul></details>` : ''}
    </section>
    <aside class="side" aria-label="회사 상태">${hotPanel()}${limitsPanel()}${briefPanel()}</aside>
  </div>`
}

function hotPanel() {
  const stopped = S.projects.filter(p => tone(p.status) === 'bad')
  return `<section class="panel" aria-labelledby="t-hot"><h2 id="t-hot">핫리스트</h2><p class="sub">멈춘 서비스</p>
    ${stopped.length ? `<ul class="hot-list">${stopped.map(p => `<li><span class="dot bad" aria-hidden="true"></span>
        <span class="name">${esc(p.name)}</span><span class="why">${esc(p.status)} · ${esc(p.dept)}</span></li>`).join('')}</ul>`
      : '<p class="sub" style="margin-top:12px">멈춘 서비스가 없습니다.</p>'}
    <a class="more" href="#/board">현황판 전체 ${ic('arrow')}</a></section>`
}

function bar(label, value, cap) {
  if (value == null) return `<div class="bar-row"><span>${label}</span><div class="bar"></div><b class="blank">—</b></div>`
  const level = value >= 90 ? 'bad' : value >= cap ? 'warn' : ''
  return `<div class="bar-row"><span>${label}</span>
    <div class="bar" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${value}" aria-label="${label} 사용량">
      <i class="${level}" style="width:${Math.min(value, 100)}%"></i>${cap ? `<span class="cap" style="left:${cap}%"></span>` : ''}</div>
    <b>${value}%</b></div>`
}
function limitsPanel() {
  const r = S.resources
  const ai = (key, u) => `<div class="meter-ai">${avatar([key], 'm')}<span class="who">${aiName(key)}</span>
    <div class="bars">${bar('5시간', u?.session, 70)}${bar('주간', u?.weekly)}</div></div>`
  return `<section class="panel" aria-labelledby="t-lim"><h2 id="t-lim">AI 한도</h2>
    ${r ? `<div class="meter">${ai('claude', r.claude)}${ai('codex', r.codex)}
        <div class="meter-ai">${avatar(['antigravity'], 'm')}<span class="who">Antigravity</span>
          <p class="sub" style="grid-column:1/-1;margin:0">한도를 보여 주지 않음 · 로그인 계정 ${r.antigravity?.accounts ?? 0}개</p></div></div>
      <p class="meter-note"><span class="capkey" aria-hidden="true"><i></i></span>세로선은 70%. 5시간 한도가 이 선을 넘으면 자동 업무를 멈춥니다</p>`
      : '<p class="sub" style="margin-top:12px">한도를 읽지 못했습니다. Orca가 켜져 있는지 확인하세요.</p>'}
  </section>`
}
function briefPanel() {
  const b = S.briefing
  const secretary = people.find(p => p.role === '비서')
  return `<section class="panel" aria-labelledby="t-bp"><h2 id="t-bp">오늘 브리핑</h2>
    ${b ? `<p class="sub">${esc(b.date)} · ${secretary ? esc(label(secretary)) : '비서'} 보고</p>
        <a class="more" href="#/brief">읽기 ${ic('arrow')}</a>`
      : `<p class="sub" style="margin-top:6px">${secretary ? chip(secretary) : ''}</p>
        <p class="sub" style="margin-top:8px">아직 보고가 없습니다. 매일 보고는 자동 운영(4단계)부터 reports/ 폴더에 쌓입니다.</p>`}
  </section>`
}

/* ---------- 브리핑 ---------- */
function brief() {
  const b = S.briefing
  return `<div class="page-head"><h1>브리핑</h1></div>
    ${b ? `<p class="page-sub">${esc(b.date)} 보고 · reports/ 폴더의 가장 최근 파일</p><div class="prose">${md(b.markdown)}</div>`
      : `<p class="page-sub">비서가 매일 회사 상황을 정리해 올리는 곳입니다.</p>
        ${empty('아직 올라온 브리핑이 없습니다', '비서 Dana가 reports/YYYY-MM-DD.md로 보고를 쓰면 가장 최근 것이 여기 뜹니다.', '매일 보고는 자동 운영(4단계)에서 시작합니다. 그 전까지는 비워 둡니다.')}`}`
}

/* ---------- 조직도 (Who's Who) ---------- */
function reportsTo(p) {
  if (!p) return []
  const c = chief()
  // 회사/조직.md: 비서와 총괄 기획은 대표 직속
  if (['총괄 기획', '비서'].includes(p.role)) return []
  if (p.dept === '본부' || p.role === '부서장') return [c].filter(Boolean)
  const h = head(p.dept)
  return (h && h !== p ? [h, c] : [c]).filter(Boolean)
}
function org(sel, focus) {
  const groups = [{ name: '본부', staff: people.filter(p => p.dept === '본부'), summary: '대표 바로 아래. 총괄 기획, 비서, 글로벌 리서치팀.' },
    ...S.org.departments.map(d => ({ name: d.name, staff: people.filter(p => p.dept === d.name), summary: d.summary }))]
  const g = groups.find(x => x.name === sel) || groups[0]
  const h = g.name === '본부' ? chief() : head(g.name)
  const teams = []
  for (const p of g.staff) {
    const key = p.team || ''
    let t = teams.find(x => x.key === key)
    if (!t) teams.push(t = { key, list: [] })
    t.list.push(p)
  }
  const row = p => `<li class="${focus && p.name === focus ? 'hl' : ''}">${avatar(p.brain.ais, 'm')}
    <span class="who"><strong>${esc(label(p, true))}</strong><span>${esc(p.role)}</span></span>
    <span class="att">${esc(p.attitude)}</span>
    <span class="brain">${p.brain.ais.map(aiName).join(' · ') || '배정 없음'}</span></li>`
  return `<div class="org">
    <nav class="org-index" aria-label="부서">${groups.map(x => `<a href="#/org/${encodeURIComponent(x.name)}" ${x === g ? 'aria-current="true"' : ''}>
      <span>${esc(x.name)}</span><span class="n">${x.staff.length}명</span></a>`).join('')}</nav>
    <section aria-labelledby="t-org">
      <div class="page-head"><h1 id="t-org">${esc(g.name)}</h1></div>
      <div class="chain" aria-label="보고 라인"><span class="chip"><span class="av-ceo" aria-hidden="true">대</span><span>대표</span></span>
        ${g.name === '본부' ? '' : `${ic('arrow')}${chip(chief())}`}${h && g.name !== '본부' ? `${ic('arrow')}${chip(h)}` : ''}</div>
      <p class="page-sub">${esc(g.summary || '')}</p>
      ${teams.map(t => `${t.key ? `<h2 class="team-head">${esc(t.key)}<span class="count">${t.list.length}</span></h2>` : ''}<ul class="dir">${t.list.map(row).join('')}</ul>`).join('')}
      ${g.name === '본부' ? `<h2 class="sec">자리 규칙 <span class="page-sub" style="margin:0;font-weight:400;font-size:13px">직책마다 앉는 AI</span></h2>
        <div class="table-wrap" style="max-height:none"><table class="rules"><thead><tr><th>직책</th><th>맡는 AI</th></tr></thead><tbody>
        ${S.org.seatRules.map(r => `<tr><td>${esc(r.role)}</td><td>${avatar(brains({ role: r.role.split(',')[0] }, S.org.seatRules, r.role).ais)}${esc(r.ai)}</td></tr>`).join('')}
        </tbody></table></div>` : ''}
    </section></div>`
}

/* ---------- 현황판 ---------- */
function board_(focus) {
  const depts = [...new Set(S.projects.map(p => p.dept))]
  const q = board.q.trim().toLowerCase()
  const rows = S.projects
    .filter(p => board.grade === '전체' || p.grade === board.grade)
    .filter(p => board.dept === '전체' || p.dept === board.dept)
    .filter(p => !q || [p.name, p.status, p.folder, p.url, p.next, p.dept].join(' ').toLowerCase().includes(q))
    .sort((a, b) => rank(a) - rank(b))
  // 주소 칸에 "서버 saru"처럼 주소가 아닌 메모도 있어서, 호스트 모양일 때만 링크로 만든다
  const urls = u => u ? u.split(/,\s*/).map(h => /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(h)
    ? `<a href="https://${esc(h)}" target="_blank" rel="noopener">${esc(h)}${ic('link')}</a>` : esc(h)).join('<br>') : '<span class="blank">—</span>'
  return `<div class="page-head"><h1>현황판</h1><span class="board-count">${rows.length} / ${S.projects.length}개</span></div>
    <p class="page-sub">YC.md 프로젝트 현황판을 그대로 읽습니다. 고치려면 YC.md를 고치세요.</p>
    <div class="filters" role="group" aria-label="거르기">
      ${['전체', ...GRADES].map(g => `<button type="button" class="fchip" data-grade="${g}" aria-pressed="${board.grade === g}">${g}</button>`).join('')}
      <span class="fsep" aria-hidden="true"></span>
      <select class="fselect" id="f-dept" aria-label="부서">${['전체', ...depts].map(d => `<option ${board.dept === d ? 'selected' : ''}>${esc(d)}</option>`).join('')}</select>
      <input class="fsearch" id="f-q" type="search" placeholder="이름, 상태, 주소로 찾기" value="${esc(board.q)}" aria-label="찾기">
    </div>
    <div class="table-wrap"><table class="board">
      <thead><tr><th>등급</th><th>서비스</th><th>부서</th><th>상태</th><th>주소</th><th>폴더</th><th>다음 할 일</th></tr></thead>
      <tbody>${rows.map(p => `<tr class="${focus && p.name === focus ? 'hl' : ''}">
        <td>${gradePill(p.grade)}</td><td class="svc">${esc(p.name)}</td><td class="dept">${esc(p.dept)}</td>
        <td><span class="status"><span class="dot ${tone(p.status)}" aria-hidden="true"></span><span>${esc(p.status || '—')}${p.estimated ? '<span class="est" title="직접 확인 전 추정">추정</span>' : ''}</span></span></td>
        <td class="urls">${urls(p.url)}</td><td class="path">${esc(p.folder || '—')}</td><td class="next">${esc(p.next || '')}</td></tr>`).join('')
        || `<tr><td colspan="7" class="blank" style="padding:24px">조건에 맞는 서비스가 없습니다.</td></tr>`}</tbody>
    </table></div>`
}

/* ---------- 회의실 · 아이디어 · 실적 ---------- */
function meet() {
  const steps = [['각자 의견', '서로 보지 않고 먼저 쓴다'], ['반박', '다른 AI의 의견을 따진다'], ['결론 A·B·C', '선택지를 여러 개 세운다'], ['대표 결정', '결재함으로 올라온다'], ['기록', 'meetings/ 폴더에 남긴다']]
  return `<div class="page-head"><h1>회의실</h1></div>
    <p class="page-sub">세 AI를 섞어 앉혀 회의합니다. 진행 순서:</p>
    <ol class="steps">${steps.map(([t, d]) => `<li><b>${t}</b>${d}</li>`).join('')}</ol>
    <h2 class="sec">회의록<span class="count">${S.meetings.length}</span></h2>
    ${S.meetings.length ? `<ul class="rows">${S.meetings.map(m => `<li><span class="name">${esc(m.topic)}</span><span class="text">${esc(m.decision || '')}</span><span class="muted">${esc(m.date)}</span></li>`).join('')}</ul>`
      : empty('아직 연 회의가 없습니다', '첫 주간 회의는 자동 운영(4단계)에서 시작합니다. 회의록은 meetings/README.md 목록에 적히면 여기 뜹니다.')}`
}
function ideas() {
  return `<div class="page-head"><h1>아이디어</h1></div>
    <p class="page-sub">직원들이 낸 새 서비스와 개선 제안을 모으는 곳입니다.</p>
    ${empty('아직 모인 아이디어가 없습니다', '제안을 받는 통로는 자동 운영(4단계)에서 만듭니다. 그 전까지 지어낸 예시는 넣지 않습니다.')}`
}
function metrics() {
  const live = S.projects.filter(p => tone(p.status) === 'ok' && p.url)
  const gate = S.approvals.find(a => /nginx/i.test(a.id))
  const days = (S.visits || []).filter(d => d.date >= '2026-12-16') // 12-15는 기록 형식을 바꾼 날이라 하루치가 아니다
  const last = days.at(-1), week = days.slice(-7)
  const hosts = p => p.url.split(/,\s*/).map(h => h.toLowerCase())
  const sum = (d, p) => hosts(p).reduce((n, h) => n + (d.visitors[h] || 0), 0)
  const cell = p => last ? `<td>${sum(last, p).toLocaleString()}</td><td>${week.reduce((n, d) => n + sum(d, p), 0).toLocaleString()}</td>`
    : '<td class="blank">집계 전</td><td class="blank">집계 전</td>'
  return `<div class="page-head"><h1>실적·자원</h1></div>
    <p class="page-sub">실적은 서비스별 방문자 수, 가입자 수, 활동 사용자 수입니다. 방문자는 하루 동안 온 (IP, 브라우저) 수에서 봇을 뺀 값입니다.</p>
    ${gate?.status === '승인' && !last ? `<div class="notice" role="note"><span class="dot warn" aria-hidden="true"></span>
      <p>${S.visits ? '서버 기록에 사이트 이름을 남기기 시작했습니다(2026-12-15). 첫 하루치는 2026-12-16 자정 넘어 00:30에 집계됩니다.' : '서버에서 방문자 집계를 읽지 못했습니다. SSH 연결을 확인하세요.'}</p></div>` : ''}
    ${gate && gate.status !== '승인' ? `<div class="notice" role="note"><span class="dot warn" aria-hidden="true"></span>
      <p>서버 접속 기록에 사이트 이름이 없어 아직 서비스별로 셀 수 없습니다. <a href="#/inbox">${esc(gate.title)}</a> 결재가 승인되면 다음 날부터 채워집니다.</p></div>` : ''}
    <div class="table-wrap" style="max-height:none"><table class="board">
      <thead><tr><th>서비스</th><th>등급</th><th>주소</th><th>방문자 ${last ? `(${when(last.date)})` : ''}</th><th>최근 ${week.length || 7}일 합</th><th>가입자</th><th>활동 사용자</th></tr></thead>
      <tbody>${live.map(p => `<tr><td class="svc">${esc(p.name)}</td><td>${gradePill(p.grade)}</td><td class="path">${esc(p.url)}</td>
        ${cell(p)}<td class="blank" title="앱마다 DB를 연결해야 셀 수 있습니다">연결 전</td><td class="blank" title="앱마다 DB를 연결해야 셀 수 있습니다">연결 전</td></tr>`).join('')}</tbody>
    </table></div>
    <h2 class="sec">AI 자원</h2>
    <div style="max-width:520px">${limitsPanel()}</div>`
}

/* ---------- 화면 전환 ---------- */
function route() {
  const [, view = 'inbox', arg, focus] = location.hash.split('/').map(s => { try { return decodeURIComponent(s || '') } catch { return '' } })
  return { view: VIEWS.includes(view) ? view : 'inbox', arg, focus }
}
function render() {
  if (!S) return
  const { view, arg, focus } = route()
  const html = { inbox: () => inbox(arg), brief, org: () => org(arg, focus), board: () => board_(arg), meet, ideas, metrics }[view]()
  const drafts = new Map($$('.appr').map(c => [c.dataset.id, $('.note', c).value]))
  $('#view').innerHTML = `<div class="sheet">${html}</div>`
  $$('.appr').forEach(c => { if (drafts.get(c.dataset.id)) $('.note', c).value = drafts.get(c.dataset.id) })
  $$('.rail a').forEach(a => a.dataset.view === view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'))
  document.title = `${$(`.rail a[data-view="${view}"] span`).textContent} · YC 회사 콘솔`
  const hl = $('.hl')
  if (hl) hl.scrollIntoView({ block: 'center' })
}
addEventListener('hashchange', () => { hideCard(); render(); $('#view').focus({ preventScroll: true }) })

/* ---------- 결재 ---------- */
const sending = new Set()
async function decide(card, decision) {
  const id = card.dataset.id
  if (sending.has(id)) return
  sending.add(id)
  const note = $('.note', card).value.trim()
  disarm(card)
  $$('.btn, .note', card).forEach(b => { b.disabled = true })
  try {
    const res = await fetch('/api/approvals/' + encodeURIComponent(id), {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ decision, note })
    })
    if (!res.ok) throw Error(res.status)
    card.classList.add('leaving')
    toast(`${decision}했습니다. approvals/${id}.md에 적었습니다.`)
    setTimeout(() => { sending.delete(id); load() }, 320)
  } catch (e) {
    sending.delete(id)
    $$('.btn, .note', card).forEach(b => { b.disabled = false })
    toast(`결재를 적지 못했습니다 (${e.message}). 파일 머리말의 상태·결정 줄을 확인하세요.`, true)
  }
}
function arm(card, decision) {
  card.dataset.choice = decision
  $$('[data-decide]', card).forEach(b => b.setAttribute('aria-pressed', b.dataset.decide === decision))
  const note = $('.note', card)
  note.placeholder = `${decision} — 한마디를 적고 Enter (없으면 그냥 Enter) · Esc 취소`
  note.focus()
}
function disarm(card) {
  delete card.dataset.choice
  $$('[data-decide]', card).forEach(b => b.removeAttribute('aria-pressed'))
  $('.note', card).placeholder = '한마디 남기기 (선택)'
}

document.addEventListener('click', e => {
  const btn = e.target.closest('[data-decide]')
  if (btn) return decide(btn.closest('.appr'), btn.dataset.decide)
  const g = e.target.closest('[data-grade]')
  if (g) { board.grade = g.dataset.grade; render() }
})
document.addEventListener('focusout', e => {
  const c = e.target.closest?.('.appr')
  if (c && !c.contains(e.relatedTarget)) disarm(c)
})
document.addEventListener('change', e => {
  if (e.target.id === 'f-dept') { board.dept = e.target.value; render() }
})
document.addEventListener('input', e => {
  if (e.target.id !== 'f-q') return
  board.q = e.target.value
  const next = document.createElement('div')
  next.innerHTML = board_(route().arg)
  for (const sel of ['.table-wrap', '.board-count']) $(sel).replaceWith($(sel, next))
})

document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); return openJump() }
  const card = e.target.closest?.('.appr')
  if (e.target.classList?.contains('note') && card) {
    if (e.key === 'Escape') { disarm(card); card.focus() }
    if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault()
      if (card.dataset.choice) decide(card, card.dataset.choice)
      else toast('먼저 승인(A)·보류(H)·반려(R) 중 하나를 누르세요.')
    }
    return
  }
  if (e.target.matches('input, textarea, select') || e.altKey || e.ctrlKey || e.metaKey) return
  if (e.key === '/') { e.preventDefault(); return openJump() }
  if (route().view !== 'inbox') return
  const cards = $$('.appr')
  if (!cards.length) return
  const i = cards.indexOf(card)
  if (['ArrowDown', 'j'].includes(e.key)) { e.preventDefault(); cards[Math.min(i + 1, cards.length - 1)].focus() }
  if (['ArrowUp', 'k'].includes(e.key)) { e.preventDefault(); cards[Math.max(i - 1, 0)].focus() }
  const pick = { a: '승인', h: '보류', r: '반려' }[e.key.toLowerCase()]
  if (pick && card) { e.preventDefault(); arm(card, pick) }
})

/* ---------- 사람 호버카드 ---------- */
const card = $('#hovercard')
let showT, hideT
function showCard(el) {
  const p = people.find(x => x.name === el.dataset.person)
  if (!p) return
  const line = reportsTo(p)
  card.innerHTML = `<div class="hc-top">${avatar(p.brain.ais, 'l')}<div><div class="hc-name">${esc(label(p, true))}</div>
      <div class="hc-role">${esc(p.role)} · ${esc(p.team || p.dept)}</div></div></div>
    ${p.attitude ? `<p class="hc-quote">${esc(p.attitude)}</p>` : ''}
    <dl class="hc-rows">
      <dt>두뇌</dt><dd>${p.brain.ais.map(aiName).join(' · ') || '배정 없음'}</dd>
      ${p.brain.rule && p.brain.ais.length > 1 ? `<dt>자리 규칙</dt><dd>${esc(p.brain.rule)}</dd>` : ''}
      <dt>보고</dt><dd class="hc-chain">${line.length ? line.map(x => esc(label(x))).join(` ${ic('arrow')} `) + ` ${ic('arrow')} 대표` : '대표'}</dd>
    </dl>`
  card.hidden = false
  const r = el.getBoundingClientRect()
  const w = card.offsetWidth, h = card.offsetHeight
  let top = r.bottom + 8
  if (top + h > innerHeight - 8) top = r.top - h - 8
  card.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + 'px'
  card.style.top = Math.max(8, top) + 'px'
  requestAnimationFrame(() => card.classList.add('on'))
  el.setAttribute('aria-describedby', 'hovercard')
}
function hideCard() {
  clearTimeout(showT)
  card.classList.remove('on')
  card.hidden = true
  $$('[aria-describedby="hovercard"]').forEach(x => x.removeAttribute('aria-describedby'))
}
document.addEventListener('pointerover', e => {
  const el = e.target.closest('.chip[data-person]')
  if (el) { clearTimeout(hideT); clearTimeout(showT); showT = setTimeout(() => showCard(el), 280) }
  else if (e.target.closest('#hovercard')) clearTimeout(hideT)
})
document.addEventListener('pointerout', e => {
  if (e.target.closest('.chip[data-person], #hovercard')) { clearTimeout(showT); hideT = setTimeout(hideCard, 160) }
})
document.addEventListener('focusin', e => {
  const el = e.target.closest('.chip[data-person]')
  el ? showCard(el) : hideCard()
})
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !card.hidden) hideCard() })
addEventListener('scroll', () => card.hidden || hideCard(), { passive: true })
document.addEventListener('click', e => {
  const el = e.target.closest('.chip[data-person]')
  if (!el) return
  const p = people.find(x => x.name === el.dataset.person)
  if (p) location.hash = `#/org/${encodeURIComponent(p.dept)}/${encodeURIComponent(p.name)}`
})

/* ---------- go/ 점프 ---------- */
const jump = $('#jump'), jin = $('#jump-input'), jlist = $('#jump-list')
let hits = [], sel = 0
function targets() {
  const views = [['inbox', '결재함', '결재 대기 내차례'], ['brief', '브리핑', '보고 비서'], ['org', '조직도', '직원 사람 부서'],
    ['board', '현황판', '서비스 프로젝트'], ['meet', '회의실', '회의록'], ['ideas', '아이디어', '제안'], ['metrics', '실적·자원', '한도 방문자 실적 자원 ai']]
  return [
    ...views.map(([v, t, k]) => ({ kind: '화면', icon: `<span class="ji">${ic({ inbox: 'inbox', brief: 'brief', org: 'org', board: 'board', meet: 'meet', ideas: 'idea', metrics: 'chart' }[v])}</span>`, title: t, keys: t + ' ' + k + ' ' + v, href: `#/${v}` })),
    ...S.approvals.map(a => ({ kind: '결재 · ' + (a.status || '?'), icon: `<span class="ji">${ic('inbox')}</span>`, title: a.title || a.id, keys: (a.title || '') + ' 결재 ' + a.id, href: `#/inbox/${encodeURIComponent(a.id)}` })),
    ...S.projects.map(p => ({ kind: '서비스', icon: `<span class="ji">${ic('board')}</span>`, title: p.name, sub: p.dept, keys: [p.name, p.dept, p.url, p.folder].join(' '), href: `#/board/${encodeURIComponent(p.name)}` })),
    ...people.map(p => ({ kind: '직원', icon: avatar(p.brain.ais) || `<span class="ji">${ic('org')}</span>`, title: label(p, true), sub: p.role, keys: [label(p, true), p.role, p.dept, p.team, p.brain.ais.join(' ')].join(' '), href: `#/org/${encodeURIComponent(p.dept)}/${encodeURIComponent(p.name)}` }))
  ]
}
function drawJump() {
  const q = jin.value.trim().toLowerCase().replace(/^go\//, '')
  const all = targets()
  hits = (q ? all.filter(t => t.keys.toLowerCase().includes(q))
    .sort((a, b) => !a.title.toLowerCase().startsWith(q) - !b.title.toLowerCase().startsWith(q)) : all.slice(0, 7)).slice(0, 40)
  sel = Math.min(sel, Math.max(hits.length - 1, 0))
  jlist.innerHTML = hits.length ? hits.map((t, i) => `<li role="option" id="j-${i}" data-i="${i}" aria-selected="${i === sel}">
      ${t.icon}<span class="t">${esc(t.title)}${t.sub ? `<small>${esc(t.sub)}</small>` : ''}</span><span class="k">${esc(t.kind)}</span></li>`).join('')
    : `<li class="jump-empty">“${esc(jin.value)}”에 맞는 곳이 없습니다.</li>`
  jin.setAttribute('aria-activedescendant', hits.length ? `j-${sel}` : '')
  $(`#j-${sel}`)?.scrollIntoView({ block: 'nearest' })
}
function openJump() {
  if (!S || jump.open) return
  hideCard()
  jin.value = ''; sel = 0
  jump.showModal(); drawJump(); jin.focus()
}
function go(i) {
  const t = hits[i]
  if (!t) return
  jump.close()
  if (t.href.startsWith('#/board/')) Object.assign(board, { grade: '전체', dept: '전체', q: '' })
  location.hash === t.href ? render() : (location.hash = t.href)
}
$('#go-open').addEventListener('click', openJump)
jin.addEventListener('input', () => { sel = 0; drawJump() })
jin.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, hits.length - 1); drawJump() }
  if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); drawJump() }
  if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); go(sel) }
})
jlist.addEventListener('click', e => { const li = e.target.closest('[data-i]'); if (li) go(+li.dataset.i) })
jump.addEventListener('click', e => { if (e.target === jump) jump.close() })

/* ---------- 알림 ---------- */
let toastT
function toast(text, err) {
  const t = $('#toast')
  t.textContent = text
  t.classList.toggle('err', !!err)
  t.hidden = false
  t.style.animation = 'none'; void t.offsetWidth; t.style.animation = ''
  clearTimeout(toastT)
  toastT = setTimeout(() => { t.hidden = true }, err ? 7000 : 4000)
}

$('#refresh').addEventListener('click', () => load())
// 돌아왔을 때 새로 읽되, 적던 한마디가 있으면 지우지 않게 건너뛴다
addEventListener('focus', () => { if (!$$('.note').some(n => n.value) && !$('.fsearch:focus') && !jump.open) load({ quiet: true }) })
load()
