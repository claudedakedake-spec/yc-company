#!/bin/bash
# 맥미니에서 YC 본사와 프로젝트 저장소를 노트북과 같은 폴더 구조로 받는다.
#
# 처음 한 번 (터미널):
#   xcode-select --install
#   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
#   brew install git gh node
#   gh auth login            # GitHub.com → HTTPS → 브라우저로 로그인
#   gh auth setup-git        # git도 gh 로그인을 쓰게 함
#   gh repo clone claudedakedake-spec/yc-company ~/YC
#   bash ~/YC/mac-setup.sh
#
# 다시 돌리면 이미 받은 저장소는 pull만 한다(로컬에서 바꾼 게 있으면 그 저장소는 건너뜀).
set -uo pipefail
cd "$(dirname "$0")"
OWNER=claudedakedake-spec

# 폴더|저장소|가지 (노트북에서 지금 쓰는 가지)
# 게임(MP/Game)은 노트북에서만 개발한다(대표 결정, 회사/운영.md)라서 받지 않는다.
REPOS='BP/Leorn|AI|main
BP/my-app|my-app|main
BP/nihongo|nihongo|records-foundation
SP/NP|NP|feature/three-modes
SP/기숙사앱|dorm-app|2026-12-15-기숙사앱
Others/claude-mindmap|claude-mindmap|main
Others/claude-model-router|claude-model-router|main
Others/ai-youtube-project|ai-youtube-project|main'

git pull --ff-only || echo "!! YC 본사 pull 실패 — 직접 확인"

while IFS='|' read -r dir repo branch; do
  if [ -d "$dir/.git" ]; then
    echo "== $dir: pull"
    git -C "$dir" pull --ff-only || echo "!! $dir pull 실패 — 직접 확인"
  else
    echo "== $dir: clone ($repo, $branch)"
    mkdir -p "$(dirname "$dir")"
    gh repo clone "$OWNER/$repo" "$dir" -- -b "$branch" || echo "!! $dir clone 실패"
  fi
done <<< "$REPOS"

# 전역 Claude 설정(스킬·에이전트)은 ~/claude-config 에 받아 둔다.
# settings.json·CLAUDE.md는 윈도우 경로가 들어 있어 그대로 덮어쓰지 않는다.
if [ -d ~/claude-config/.git ]; then git -C ~/claude-config pull --ff-only
else gh repo clone "$OWNER/claude-config" ~/claude-config; fi
mkdir -p ~/.claude
cp -R ~/claude-config/skills ~/claude-config/agents ~/.claude/ 2>/dev/null
echo "끝. 비밀 파일(.env, client_secret 등)은 저장소에 없으니 따로 옮겨야 한다."
