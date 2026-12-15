// 직원 직책 → 그 자리를 맡는 AI. 회사/조직.md의 "자리 규칙" 표(seatRules)에서 읽는다.
const NAMES = { claude: 'Claude', codex: 'Codex', antigravity: 'Antigravity' }
const core = s => (s || '').replace(/\s*\(.*?\)/g, '').trim()
const named = text => Object.keys(NAMES).filter(k => new RegExp(NAMES[k], 'i').test(text))

export const aiName = key => NAMES[key]

export function brains(person, rules = [], dept = '') {
  const role = core(person.role)
  const byRole = rules.find(r => r.role.split(/,\s*/).map(core).some(part =>
      part && role && (part === role || role.includes(part) || part.includes(role))))
  const rule = byRole || rules.find(r => dept && r.role.includes(dept))
  if (!rule) return { ais: [], rule: null }
  // 부서 전체 칸("실험 코드는 Codex, 기술 조사는 Antigravity")만 직책별 조각으로 나눠 읽는다
  const word = role.split(' ')[0]
  const piece = !byRole && rule.ai.split(/,\s*/).find(s => word && s.includes(word) && named(s).length)
  return { ais: named(piece || rule.ai), rule: rule.ai }
}
