import { existsSync } from 'node:fs'
import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const fallback = 'C:\\Users\\lugie\\AppData\\Local\\Programs\\orca\\resources\\bin\\orca.exe'
let expires = 0, cached
let visitsExpire = 0, visitsCached
// 서버(VPS)가 매일 00:30 KST에 쌓는 서비스별 방문자 수. 숫자만 있고 IP는 없다. YC_VPS로 바꿀 수 있다
async function visits() {
  const host = process.env.YC_VPS || 'root@72.60.193.223'
  const { stdout } = await promisify(execFile)('ssh', ['-o', 'BatchMode=yes', '-o', 'ConnectTimeout=5', host,
    'tail -n 60 /var/lib/yc/visitors.jsonl 2>/dev/null || true'], { timeout: 10000, windowsHide: true })
  return stdout.split('\n').filter(Boolean).map(line => JSON.parse(line))
}
async function resources() {
  const cli = process.env.ORCA_CLI_COMMAND || (existsSync(fallback) ? fallback : 'orca')
  const { stdout } = await promisify(execFile)(cli, ['account', 'list', '--json'],
    { timeout: 5000, windowsHide: true })
  const { rateLimits, antigravity } = JSON.parse(stdout).result
  const usage = provider => ({
    session: provider?.session?.usedPercent ?? null,
    weekly: provider?.weekly?.usedPercent ?? null
  })
  return { claude: usage(rateLimits.claude), codex: usage(rateLimits.codex),
    antigravity: { accounts: antigravity.accounts.length } }
}

function tables(markdown) {
  const rows = []
  let section, heading, headers
  const lines = markdown.split(/\r?\n/)
  const cells = line => line.trim().slice(1, -1).split('|').map(s =>
    s.replace(/[\x60]|\*\*/g, '').trim().normalize('NFC'))
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()
    if (line.startsWith('## ')) {
      section = line.slice(3)
      heading = null
    }
    if (line.startsWith('### ')) heading = line.slice(4).split('(')[0].trim()
    if (!line.startsWith('|') || !line.endsWith('|')) {
      headers = null
      continue
    }
    const next = lines[i + 1]?.trim()
    if (next?.startsWith('|') && cells(next).every(s => /^:?-+:?$/.test(s))) {
      headers = cells(line)
      i++
    } else if (headers) {
      const values = cells(line)
      if (values.length !== headers.length) continue
      const row = Object.fromEntries(headers.map((key, j) => [key, values[j] === '-' ? null : values[j]]))
      rows.push({ section, heading, row })
    }
  }
  return rows
}

function projects(md) {
  return tables(md).filter(({ section, heading }) =>
    section === '프로젝트 현황판' && heading && heading !== '미분류')
    .map(({ heading, row: r }) => ({
      dept: heading, name: r.서비스 ?? r.실험 ?? r.도구, grade: r.등급 ?? null,
      status: r.상태?.replace('(추정)', '').trim() ?? null,
      estimated: !!r.상태?.includes('(추정)'), folder: r.폴더 ?? r.위치 ?? null,
      url: r.주소 ?? null, next: r['다음 할 일'] ?? null
    })).filter(p => p.name)
}

const person = r => ({ name: r.이름, role: r.직책, attitude: r.태도 })
function department(name, md) {
  let team = null
  const staff = tables(md).filter(t => t.section === '직원').map(({ row }) => {
    if (row.팀 !== '') team = row.팀 ?? null
    return { team, ...person(row) }
  })
  return { name: name.normalize('NFC'), summary: md.match(/^>[ \t]*(.*)/m)?.[1] ?? null, staff }
}

export function approvalParts(md) {
  const match = /^(\uFEFF?---[ \t]*\r?\n)([\s\S]*?)^---[ \t]*(?:\r?\n|$)/m.exec(md)
  if (!match || match.index !== 0) throw Error('Invalid header')
  const [, prefix, header] = match
  return { prefix, header, suffix: md.slice(prefix.length + header.length), content: md.slice(match[0].length) }
}

function approval(id, md) {
  const { header, content } = approvalParts(md)
  const fields = Object.fromEntries([...header.matchAll(/^([^:\r\n]+):(.*)$/gm)]
    .map(([, k, v]) => [k, v.trim()]))
  const text = content.trim()
  const summary = text.split(/\r?\n[ \t]*\r?\n/, 1)[0]
  return { id, status: fields.상태, title: fields.제목, requester: fields.요청,
    dept: fields.부서, date: fields.날짜, options: (fields.선택지 || '').split(',').map(s => s.trim()).filter(Boolean),
    decision: fields.결정 ?? '', summary, body: text.slice(summary.length).trimStart() }
}

export async function files(dir) {
  const entries = await readdir(dir, { withFileTypes: true }).catch(() => [])
  return entries.filter(e => e.isFile() && e.name.endsWith('.md') && !/^readme\.md$/i.test(e.name))
    .map(e => e.name).sort()
}

export async function state(root) {
  if (Date.now() >= expires) {
    expires = Date.now() + 60000
    cached = resources().catch(() => null)
  }
  if (Date.now() >= visitsExpire) {
    visitsExpire = Date.now() + 10 * 60000
    visitsCached = visits().catch(() => null)
  }
  const read = (...parts) => readFile(path.join(root, ...parts), 'utf8')
  async function documents(dir, parse) {
    const names = await files(path.join(root, dir))
    const items = await Promise.all(names.map(name => read(dir, name)
      .then(md => parse(name.slice(0, -3), md)).catch(() => null)))
    return items.filter(Boolean)
  }
  const org = tables(await read('회사', '조직.md').catch(() => ''))
  const reports = await files(path.join(root, 'reports'))
  let briefing = null
  for (const name of reports.reverse()) {
    if (!/^\d{4}-\d{2}-\d{2}.*\.md$/.test(name)) continue
    const markdown = await read('reports', name).catch(() => null)
    if (markdown) {
      briefing = { date: name.slice(0, 10), markdown }
      break
    }
  }
  return {
    generatedAt: new Date().toISOString(), approvals: await documents('approvals', approval), briefing,
    org: {
      hq: org.filter(t => t.section === '본부 직원 명부').map(t => person(t.row)),
      seatRules: org.filter(t => t.section?.startsWith('자리 규칙')).map(({ row }) => ({ role: row.직책, ai: row.AI })),
      departments: await documents('부서', department)
    },
    projects: projects(await read('YC.md').catch(() => '')),
    meetings: tables(await read('meetings', 'README.md').catch(() => ''))
      .filter(t => t.section === '목록').map(({ row }) => ({ date: row.날짜, topic: row.주제, decision: row.결정 })),
    resources: await cached,
    visits: await visitsCached
  }
}
