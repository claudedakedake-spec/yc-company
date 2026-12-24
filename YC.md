# YC

> 대표(CEO)와 AI 직원이 운영하는 가상회사. 사업은 교육·게임·AI 도구·자동화·AI 연구.
> 이 파일은 뿌리 목차이자 프로젝트 현황판이다. 직원은 일을 시작할 때 이 파일과 자기 부서 파일만 먼저 읽는다.
> 설계 확정: 2026-12-15 대표 인터뷰.

## 회사의 목적
1. 실제로 돈을 버는 사업(앱 출시, 수익형 봇, 서비스 운영).
2. 대표의 프로젝트를 회사처럼 굴려서 더 빨리, 더 많이 끝내기.

직원은 시키는 일만 하지 않는다. 더 나은 프로젝트와 아이디어를 계속 제안하고, 경쟁 서비스와의 차이를 키워 회사의 성장을 끌어올린다.

## 문서 지도 (필요한 가지만 펼친다)
| 문서 | 언제 읽나 |
|---|---|
| [회사/조직.md](회사/조직.md) | 직책, AI 배치, 직원 명부가 필요할 때 |
| [회사/규칙.md](회사/규칙.md) | **무언가를 바꾸거나 공개하기 전에 반드시** (결재, 한도, 스킬 사용표, 문서 쓰는 법) |
| [회사/운영.md](회사/운영.md) | 보고·회의·조사 일정, 회의 절차, 알림, 기기, 세우는 순서 |
| [부서/교육사업부.md](부서/교육사업부.md) · [게임사업부](부서/게임사업부.md) · [AI도구사업부](부서/AI도구사업부.md) · [자동화사업부](부서/자동화사업부.md) · [AI과학실험부](부서/AI과학실험부.md) | 그 부서 일을 할 때 |
| [design/](design/README.md) | 화면을 만들기 전에 |
| [meetings/](meetings/README.md) · [reports/](reports/README.md) | 회의록, 비서 보고서 |

## 프로젝트 현황판
등급: **주력** · **육성** · **하위** (새 서비스는 하위에서 시작, 등급 변경은 대표 결재).
상태: 운영 중 / 개발 중 / 구상 / 중지됨 / 보관. `(추정)`은 문서만 보고 판단한 것, 확인되면 지운다.
실행 위치: 표시 없으면 본사(지금 노트북 → 맥미니 도착 후 맥미니). 게임은 **노트북 전용**.
직원은 일을 끝낼 때 자기 줄의 상태와 "다음 할 일"을 고친다.

### 교육사업부
| 서비스 | 등급 | 상태 | 폴더 | 주소 | 다음 할 일 |
|---|---|---|---|---|---|
| 일본어 마스터 | 주력 | 운영 중 | `BP/nihongo`, `BP/my-app` | jm.gomaru.cloud, japanesemaster.gomaru.cloud | 12-20 records-foundation(기록기반+쇼츠 피드) main 합침(b8a23ca), **12-24 대표: 완성되는 대로·묶어서 배포해도 됨** → 답 기록은 `JM_RECORDS`, 쇼츠는 `JM_FEED` 스위치로 꺼 둔 채 main 배포 가능(시험 90개 통과). 완성되면 바로 GitHub main에 올리고, 서버 배포는 대표가 노트북에서. 스위치 켜기는 처리방침 시행일·공지 띠 뒤에. jm은 옛 버전이라 올리기 전 공지 7일 필요, japanesemaster 먼저. 쇼츠: 대표가 고른 채널 12개+영상 6개 `server/feed-seed.json`, 자동 재생·소리·자막 끔·전체 화면(쇼츠/가로 다른 배치)·쇼츠 확대 잘림 고침·본 영상 다시 안 나옴+시청 기록 `/feed/history` (커밋·GitHub 올림 48289bf, 배포 안 함). 맥미니 SSH 키 서버 미등록 → 등록 뒤 공용 폴더 `/var/lib/jm-feed`·채널 넣기 / **메뉴 4칸(0c42b1e)과 유명 앱 비교로 다시 만든 디자인(2a706ad) GitHub 올림(12-24), 대표 화면 확인 → 노트북 배포 대기** / 다음: 측정 문제 100개(대표 검수 필요) |
| 구클 알리미 | 주력 | 운영 중 | `BP/구글클래스룸` (GitHub 비공개 claudedakedake-spec/gc-alimi, 12-19 첫 커밋) | gc.gomaru.cloud | 야자 신청 탭(계획: `yaja-plan.md`) |
| Leorn | 육성 | 개발 중 | `BP/Leorn` | leorn.gomaru.cloud | - |
| 사회 노트 | 하위 | 운영 중 | `SP/공부/사회` | sc.gomaru.cloud | - |
| 공영 노트 | 하위 | **중지됨** (서버 앱 꺼져 있음) | `SP/공부/공영` | eg.gomaru.cloud | 꺼진 이유 확인 |
| 노트필기 | 하위 | **보관** (없앤 프로젝트, 12-24 대표 확인) | `SP/공부/노트필기` | nt.gomaru.cloud | - |
| 워드마스터 | 하위 | 운영 중 | `SP/성우단어` | word.gomaru.cloud | - |
| python-lab | 하위 | 개발 중 (추정) | `SP/공부/정보` | - | - |
| 기숙사앱 | 하위 | **보관** (없앤 프로젝트, 12-24 대표 확인) | `SP/기숙사앱` (GitHub 비공개 claudedakedake-spec/dorm-app) | https://dorm.gomaru.cloud (12-17 배포, pm2 dorm·3050) | - |

my-app과 nihongo의 관계(옛판/새판인데 my-app이 아직 가장 많이 고쳐짐)는 확인 필요.

### 게임사업부 (노트북 전용)
| 서비스 | 등급 | 상태 | 폴더 | 주소 |
|---|---|---|---|---|
| 야미우치 | 하위 | 운영 중 (추정) | `MP/Game/야마우치` | yamiuchi.gomaru.cloud |
| SARU | 하위 | 운영 중 (추정) | `MP/Game/Game5`, `Game5_pixel` | 서버 `saru` |
| 잡동사니 대난투 (FPS) | 하위 | 개발 중 | `MP/Game/FPS` | - |
| 잔향 ECHOES OF 2200 | 하위 | 개발 중 | `MP/Game/lg` | - |
| 왕관과 단검 | 하위 | 개발 중 | `MP/Game/Game3` | - |
| FightLife | 하위 | 개발 중 | `MP/Game/MMA` | - |
| 호명 ROLL CALL | 하위 | 개발 중 | `MP/Game/Game4` | - |
| Realm | 하위 | 운영 중 (추정) | `MP/Game/Realm` | 서버 `realm` |
| Conquest | 하위 | 개발 중 | `Others/conquest` | - |
| BIG PROJECT | 하위 | 구상 | `MP/Game/BIG PROJECT` | - |
| 바체오 | 하위 | 구상 | `MP/Game/바체오` | - |

### AI도구사업부
| 서비스 | 등급 | 상태 | 폴더 |
|---|---|---|---|
| Nod 데스크 비서 | 하위 | 개발 중 | `MP/Bot` |
| 영비스 | 하위 | 개발 중 | `SP/자비스` |
| 겹 (교차검증 조사) | 하위 | 개발 중 | `SP/NP` |
| AI Terminal | 하위 | 개발 중 | `SP/screen-ask` |
| ai-secretary | 하위 | 개발 중 | `Others/ai-secretary` |
| file-cleaner | 하위 | 개발 중 | `Others/file-cleaner` |
| YDeb (약속 점검·계산 증명 언어) | 하위 | 개발 중, 맥 정기 점검 운영 중 | `Others/ydeb` (GitHub 비공개 claudedakedake-spec/ydeb, 계획 `docs/plan.md`). 12-24: `.ydeb`가 프로그래밍 언어가 됨 — 영어 코드 문법(`fn`·`ensure`)·Z3 증명·앱과 대조·TypeScript 만들기 끝(`stage-3` 가지). 맥에 정기 점검 설치(`점검/`: 첫 화면 7개 1시간마다, 구클·일본어 계산 1일 2번, 보고서 `~/.ydeb/reports`). 12-24 결재: 구클 알림·반올림 수정 main 합침(f8dc258, **서버 배포는 노트북에서 남음**), 일본어 복습 간격 main 합침(059a854, 노트북 배포 대기). 막힘: 맥 공개키 서버 등록(M3 나머지). 다음: 독립 검수, 효과 재기 3-7 |
| claude-mindmap | 하위 | 사용 중 | `Others/claude-mindmap` |
| claude-model-router | 하위 | 개발 중 | `Others/claude-model-router` |

### 자동화사업부
| 서비스 | 등급 | 상태 | 폴더 | 주소 |
|---|---|---|---|---|
| AI 이슈 유튜브 | 하위 | 구상 (2027-01 출시 목표) | `Others/ai-youtube-project` | - |
| 클로드 자동화 (텔레그램 알림) | 하위 | 사용 중 | `SP/클로드 자동화` | - |
| 유튜브 광고 새로고침 | 하위 | 개발 중 | `MP/Bot/youtube-refresh` | - |
| 움직이는 배경화면 | 하위 | 개발 중 | `MP/Bot/wallpaper` | - |
| 블로그·릴스 자동화 (OPENVIEW) | 하위 | 개발 중 | `Others/openview` (GitHub 비공개 claudedakedake-spec/openview, 클라우드판 openview-cloud) | openviewkr.blogspot.com, openview.tistory.com. 12-24 맥미니로 옮김(`mac-mini` 가지, 시험 27개 통과, 원고·릴스 제작 확인). 12-24 대표 결재로 맥 예약 켬(`yc.openview`), GitHub 예약 끔. 릴스는 일본어 마스터 홍보용으로 다시 설계 중(주소는 실제 사용자용 japanesemaster, jm은 우리 반용). 다음: 노트북 queue 받기, Blogger 연결됨(12-24, 테스트 상태라 12-31쯤 끊김 → 개인정보 안내 페이지 게시·앱 게시·재연결 필요), 티스토리는 로그인만 됨(자동 게시 기능 미제작), Threads 개발일지(일본어 마스터 역사·만든 이유) 초안. 릴스는 일본어 마스터가 어느 정도 완성되면 대표가 시작하자고 할 때까지 보류 |

### AI과학실험부
| 실험 | 상태 | 폴더 |
|---|---|---|
| YC 자체 AI 모델 (첫 모델 Y1 Berry, 첫 사용처 Leorn 멘토) | 1차 실험 준비, 맥미니 도착 후 실행 | `부서/실험/2026-12-17-yc-자체모델-1차.md` |
| Leorn 실험 | 자체 모델 실험과 함께 진행 | `부서/실험/` |
| AI 사고실험 탐구 | 주제 정하는 중 | `부서/실험/` |
| 영랭 (한국어 프로그래밍 언어) | 보류 (한참 뒤에, 대표 지시 2026-12-17) | `Others/OS_AI_LAN` |

### 총괄 직속 (회사 운영 도구)
| 도구 | 상태 | 위치 |
|---|---|---|
| 회사 대시보드 | 사용 중 (2단계 끝, 3단계 진행 중) | `dashboard/` — `node dashboard/server.mjs` 후 http://127.0.0.1:4777 |
| AI 배정 스크립트 | 사용 중 | `~/.claude/scripts/pick-agent.ps1` |

### 미분류 (서버에만 있고 YC 폴더에서 못 찾음, 대표 확인 필요)
notaryai, prison, los, anycase, ys.gomaru.cloud
