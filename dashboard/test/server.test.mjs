import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtemp, readFile, readdir, mkdir, copyFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer } from '../server.mjs'

const root = fileURLToPath(new URL('../../', import.meta.url))

async function start(t, directory) {
  const server = createServer(directory)
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(() => {
    server.close()
    server.closeAllConnections()
  })
  return (route, options) => fetch('http://127.0.0.1:' + server.address().port + route, options)
}

test('YC 현황판, 부서와 결재 대기함', async t => {
  const get = await start(t, root)
  const { projects, org, approvals } = await (await get('/api/state')).json()
  assert.ok(projects.some(p => p.name === '일본어 마스터' && p.dept === '교육사업부' && p.grade === '주력'))
  assert.ok(projects.some(p => p.name === '야미우치' && p.dept === '게임사업부' && p.estimated && p.status === '운영 중'))
  assert.equal(org.departments.length, 5)
  const education = org.departments.find(d => d.name === '교육사업부')
  assert.equal(education.staff.find(s => s.name === 'Justin').team, '일본어 마스터 (주력)')
  assert.ok(approvals.some(a => a.id.includes('nginx') && ['대기', '승인', '반려', '보류'].includes(a.status)))
})

test('임시 결재 파일의 두 줄만 수정하고 경로 이탈과 줄 삽입을 거부', async t => {
  const dir = await mkdtemp(path.join(tmpdir(), 'yc-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const source = path.join(root, 'approvals')
  const name = (await readdir(source)).find(n => n.includes('nginx'))
  await mkdir(path.join(dir, 'approvals'))
  const file = path.join(dir, 'approvals', name)
  await copyFile(path.join(source, name), file)
  // 복사본을 늘 '대기'에서 시작시킨다 (실제 파일은 대표가 이미 처리했을 수 있음)
  const before = (await readFile(file, 'utf8')).replace(/^상태:[^\r\n]*/m, '상태: 대기')
  await writeFile(file, before)
  const request = await start(t, dir)
  const id = name.slice(0, -3)
  const post = (target, note) => request('/api/approvals/' + target, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ decision: '보류', note })
  })
  assert.equal((await request('/')).status, 404)
  for (const bad of ['..%2Foutside', '..%5Coutside', 'README']) {
    assert.equal((await post(bad, '확인')).status, 400)
  }
  assert.equal((await post(id, '줄\n삽입')).status, 400)
  assert.equal((await post(id, '검토 $&')).status, 200)
  assert.equal(await readFile(file, 'utf8'), before.replace('상태: 대기', '상태: 보류')
    .replace(/^결정:[^\r\n]*/m, () => '결정: 검토 $&'))
  assert.equal((await (await request('/api/state')).json()).approvals[0].status, '보류')
})
