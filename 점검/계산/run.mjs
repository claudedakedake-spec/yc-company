// GitHub main의 코드를 점검 전용 복사본(~/.ydeb/apps)에 받아 "ydeb test"을 돌린다. 작업 폴더는 건드리지 않는다.
// 종료 코드: 0 모두 지켜짐, 1 깨졌거나 모름, 2 준비 실패
import { execFileSync, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const HOME = process.env.YDEB_DIR ?? path.join(process.env.HOME, '.ydeb')
const APPS = {
  // promises: 약속 파일이 아직 main에 없을 때 가져올 가지
  구클: { repo: 'https://github.com/claudedakedake-spec/gc-alimi.git', promises: 'ydeb-calc', files: ['admission.ydeb', 'ydeb/calc.ts'] },
  일본어: { repo: 'https://github.com/claudedakedake-spec/nihongo.git', promises: 'ydeb', files: ['learning.ydeb', 'ydeb/calc.ts'], install: true },
}
const name = process.argv[2]
const app = APPS[name]
if (!app) { console.error(`이름: ${Object.keys(APPS).join(', ')}`); process.exit(2) }

const dir = path.join(HOME, 'apps', name)
const report = path.join(HOME, 'reports', `계산-${name}.txt`)
fs.mkdirSync(path.dirname(report), { recursive: true })
const save = (text) => { fs.writeFileSync(report, `${new Date().toISOString()}\n${text}\n`); console.log(text) }
const git = (...a) => execFileSync('git', ['-C', dir, ...a], { encoding: 'utf8', env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } }).trim()

try {
  if (!fs.existsSync(path.join(dir, '.git'))) execFileSync('git', ['clone', '-q', app.repo, dir], { env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } })
  git('fetch', '-q', 'origin')
  git('checkout', '-qf', '--detach', 'origin/main')
  const missing = app.files.filter((f) => spawnSync('git', ['-C', dir, 'cat-file', '-e', `origin/main:${f}`]).status !== 0)
  if (missing.length) git('checkout', `origin/${app.promises}`, '--', ...app.files)
  if (app.install) {
    const lock = fs.readFileSync(path.join(dir, 'package-lock.json'), 'utf8')
    const mark = path.join(dir, 'node_modules', '.ydeb-lock')
    if (!fs.existsSync(mark) || fs.readFileSync(mark, 'utf8') !== lock) {
      execFileSync('npm', ['ci', '--ignore-scripts', '--no-audit', '--no-fund', '--silent'], { cwd: dir })
      fs.writeFileSync(mark, lock)
    }
  }
} catch (e) { save(`준비하지 못했습니다: ${e.message}`); process.exit(2) }

const r = spawnSync(process.execPath, [path.join(HOME, 'ydeb/bin/ydeb.mjs'), 'test', dir], { encoding: 'utf8' })
save(`${name} main ${git('rev-parse', '--short', 'origin/main')}\n${r.stdout}${r.stderr}`)
process.exit(r.status ?? 2)
