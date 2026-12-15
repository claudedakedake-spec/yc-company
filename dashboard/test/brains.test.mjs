import test from 'node:test'
import assert from 'node:assert/strict'
import { brains } from '../public/brains.js'

const rules = [
  { role: '총괄 기획, 부서장', ai: 'Claude' },
  { role: '메인 개발 (팀장 겸임)', ai: 'Codex·Claude 공동. 일마다 pick-agent.ps1이 고른다 (지금 설정: Codex 우선, 한도가 차면 Claude)' },
  { role: '백엔드, 보조 개발', ai: 'Codex' },
  { role: '디자인', ai: '조사는 Antigravity, 화면 제작은 메인 개발이 맡는다' },
  { role: '검수', ai: '만든 AI의 반대쪽: Codex가 만들면 Claude, Claude가 만들면 Codex' },
  { role: '비서, 글로벌 리서치팀, 경쟁 조사', ai: 'Antigravity' },
  { role: 'AI과학실험부 실무', ai: '실험 코드는 Codex, 기술 조사는 Antigravity' }
]
const ais = (role, dept) => brains({ role }, rules, dept).ais.sort().join(',')

test('직책마다 자리 규칙의 AI를 고른다', () => {
  assert.equal(ais('총괄 기획'), 'claude')
  assert.equal(ais('부서장', 'AI과학실험부'), 'claude')
  assert.equal(ais('팀장 겸 메인 개발'), 'claude,codex')
  assert.equal(ais('개발 (공용)'), 'claude,codex')
  assert.equal(ais('백엔드'), 'codex')
  assert.equal(ais('디자인'), 'antigravity')
  assert.equal(ais('검수'), 'claude,codex')
  assert.equal(ais('리서치 (영어권)'), 'antigravity')
  assert.equal(ais('실험 개발', 'AI과학실험부'), 'codex')
  assert.equal(ais('기술 조사', 'AI과학실험부'), 'antigravity')
  assert.equal(ais('모르는 직책'), '')
  // 2026-12-15 바뀐 문구: 조각에 '개발'이 있어도 직책으로 찾은 칸은 전체를 읽는다
  const now = [{ role: '메인 개발 (팀장 겸임)', ai: 'Claude가 기본 개발 대부분, 어려운 부분·고도의 개발은 Codex' }]
  assert.equal(brains({ role: '개발' }, now).ais.sort().join(','), 'claude,codex')
})
