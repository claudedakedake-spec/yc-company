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
# 넘기는 것: 주력 서비스(일본어 마스터, 구클 알리미) + 맥에서 개발할 것(Leorn = 자체 모델 첫 사용처)
#           + 모든 세션의 훅이 쓰는 마인드맵. 나머지는 노트북에만 둔다(대표 결정 2026-12-19).
# 게임(MP/Game)은 노트북에서만 개발한다(회사/운영.md).
REPOS='BP/nihongo|nihongo|records-foundation
BP/my-app|my-app|main
BP/구글클래스룸|gc-alimi|main
BP/Leorn|AI|main
Others/claude-mindmap|claude-mindmap|main'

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
echo "스킬·플러그인·MCP는 ~/claude-config/MAC-SETUP.md 를 따라 깐다."
echo "끝. 비밀 파일(.env, client_secret 등)은 저장소에 없으니 따로 옮겨야 한다."
