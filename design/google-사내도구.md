# 구글 사내 도구 & 업무 화면 디자인 조사

> 1. **3줄 요약**: 구글 사내 도구(Moma·Who's Who·Buganizer·Critique·Ariane)는 화려한 장식 대신 **검색 중심 탐색, 1인/1건 단위 상태 추적(Attention Set·P0~P4), 역할별 승인 게이트**로 "회사가 굴러가는 감각"을 만든다.
> 2. **디자인·글꼴 핵심**: Google Workspace/Cloud/Admin 콘솔은 M3 톤 표면(`#F0F4F9` 바탕 위 `#FFFFFF` 패널, `#C4C7C5` 1px 경계선)과 **구글 블루(`#0B57D0`/`#1A73E8`) 주축 + 나머지 3색은 상태·시각화 전용** 절제 원칙을 쓴다. **`Google Sans`와 `Google Sans Flex`는 2025년 SIL OFL 1.1로 공개되어 웹 무료 사용이 가능하지만 한글을 미지원**하므로 `Noto Sans KR` 또는 [`대시보드-방향.md`](대시보드-방향.md)의 `Pretendard`/`SUIT`와 조합해야 한다.
> 3. **YC 적용 포인트**: YC 대시보드는 구글 사내의 **Attention Set(지금 누구 차례인가)**, **단축 주소(`go/`) 스타일 빠른 점프**, **인물 카드 + 사람 칩(People Chip)**, **0.0~1.0 OKR**, **P0~P4 우선순위**, **승인 게이트 구분** 6가지 원리를 가져오면 1인 가상회사도 진짜 회사처럼 작동한다.

> **안내**: 구글 사내 도구는 외부 비공개(`corp.google.com`)이므로, 아래 내용은 구글 공식 공개 문서(*Software Engineering at Google*, Google Issue Tracker 공식 가이드, Material Design 3 문서)와 전·현직 직원 공개 글·인터뷰를 근거로 정리했다. 공개 자료로 세부 화면 배치가 확인되지 않는 부분은 **`(추측)`**으로 구분했다.

---

## 1. 구글 사내 도구의 화면과 구조

### 1) 사내 포털 Moma (`Inside Google`) & `go/` 링크
- **역할**: 전 직원이 하루를 시작하는 사내 통합 포털이자 사내 검색 엔진이다. 사내 뉴스, HR 자료, 프로젝트 데이터베이스, 구내식당 메뉴·셔틀 시간표, 팀 디렉터리로 연결되는 관문 역할을 한다.
- **화면 특징**:
  - **검색 중심(`Universal Search`)**: 구글 검색처럼 상단 중앙 또는 최상단 검색창이 1순위 진입점이며, 사내 문서·프로젝트·메일링 리스트·사람 프로필을 한 번에 인덱싱해 찾는다. *(추측: 위젯/카드형 대시보드보다 검색창 + 내 업무 링크·공지 피드 중심의 실무형 포털 배치에 가까울 것으로 보인다.)*
  - **`go/` 단축 링크**: `go/hr`, `go/launch`, `go/promo-guidelines`처럼 브라우저 주소창에 짧은 별칭을 치면 100자짜리 사내 문서·도구로 즉시 리다이렉트된다. 구두 회의나 채팅에서도 경로를 설명하는 대신 `go/` 이름을 부르는 것이 사내 공용어다.

### 2) 사내 인물·조직 검색 (`Who's Who` / `Teams` / LDAP 프로필)
- **역할**: Moma와 연동된 사내 인명부이자 조직도 탐색 도구다.
- **사람 카드(프로필)에 나오는 요소**(공개 글·전 직원 회고 기준):
  - 얼굴 사진, 이름·LDAP 아이디(`username@`), 직함·역할, 소속 팀·프로젝트 이력
  - 근무지(오피스/빌딩)·현지 시각, 연락처(이메일·채팅)
  - **보고 라인(Manager & Direct Reports)**: 누구에게 보고하고 누구를 이끄는지
  - 사내 배지·신뢰 지표*(일부 공개 회고 기준)*: 예) Readability 보유 여부, 면접관 자격, 별명이나 간단한 자기소개 등
- **조직도 표시 방식**: 전체 수만 명 트리를 한 화면에 다 펼치는 대신, **특정 인물·팀을 검색하면 위로 보고 라인(상위 매니저 체인 → CEO까지)과 아래로 직속 팀원(Direct Reports) 목록**을 연결해 보여 주는 방식이다. *(추측: 좌측에 부서/상위 체인, 본문에 팀원 카드 목록이 배치되는 형태)*

### 3) 버그·일감 추적 (`Buganizer` / 외부 공개판 `Google Issue Tracker`)
- **역할**: 구글 내부 이슈·작업·프로젝트 관리의 표준 백본. 외부에도 동일한 골격의 **Google Issue Tracker**가 공개되어 있어 화면 구조를 직접 확인할 수 있다.
- **화면 배치와 밀도**:
  - **고밀도 3단/분할 구조**: 상단 검색 바(고급 쿼리 `assignee:me`, `component:ID`) + 좌측 내비게이션(대시보드, 저장된 검색, 별표, **Hotlist**) + 중앙 목록 표(ID, 제목, 상태, 담당자, 우선순위, 컴포넌트).
  - **이슈 상세(2열 분할)**: 좌/중앙 넓은 영역에는 본문·댓글 활동 로그·코드 변경(CL) 링크·차단 관계(`Blocked By / Blocking`)가 오고, **우측 좁은 패널(Issue Fields)**에 유형·우선순위·심각도·상태·컴포넌트·담당자·CC가 세로로 촘촘히 정렬된다. 대부분 인라인 드롭다운이나 호버 편집으로 바로 바꾼다.
- **핵심 개념 3가지**:
  - **Components**: 계층형 소속 폴더(예: `제품 > 하위기능`). 여기에 속한 이슈의 기본 템플릿·권한·커스텀 필드가 자동 결정된다.
  - **Hotlists**: 컴포넌트 경계를 넘나드는 유연한 묶음(트리아지 큐, 릴리스 백로그). UI에서 드래그 앤 드롭으로 우선순위를 직접 재배열한다.
  - **우선순위 체계(`P0`~`P4`)**: `P0`(서비스 중단/즉시 대응) → `P1`(핵심 기능 장애/현 스프린트 해결) → `P2`(중간 영향/우회 가능) → `P3/P4`(사소한 개선).

### 4) 코드 리뷰 (`Critique`)
- **역할**: 모노레포(Piper)에 코드를 넣기 전 반드시 거치는 웹 기반 사전 리뷰(Pre-commit review) 도구. *Software Engineering at Google*(19장)에 UI 설계 원리가 공개되어 있다.
- **공개된 UI 설계 원리**:
  - **속도와 키보드 중심**: 설정 군더더기를 덜어내고, 키보드 단축키만으로 파일·줄·댓글을 빠르게 넘긴다.
  - **Attention Set(시선/차례 집합)**: "지금 이 변경(CL)을 처리해야 할 사람(Authors vs Reviewers)"을 상태 기계로 명시한다. 리뷰어가 댓글을 달면 공이 작성자에게 넘어가고, 작성자가 수정하면 다시 리뷰어의 Attention Set 대시보드에 뜬다. *"내 차례인지 남 차례인지"* 헷갈리지 않게 만든 핵심 장치다.
  - **LGTM과 Readability의 분리**: 단순 의견 댓글과 **승인 투표(`LGTM`)**, **언어 가독성 인증(`Readability`)**, **코드 오너 승인(`OWNERS`)**이 별도 UI 상태 배지로 구분된다. 사소한 지적(`nit`)을 남기면서도 `LGTM`을 줄 수 있어 흐름이 막히지 않는다.
  - **증분 Diff("지난 리뷰 이후 변경")**: 리베이스나 수정이 일어나도 리뷰어가 이미 본 부분은 건너뛰고 새로 바뀐 부분만 바로 비교한다.

### 5) OKR · 공지 · 소통 (`OKR`, `TGIF`, `Dory`, `Snippets`, `Peer Bonus`)
- **OKR (0.0~1.0 채점)**: 목표(Objective, 정성)와 핵심 결과(Key Results 3~5개, 정량)를 사내에 투명하게 공개해 동료부터 경영진까지 서로의 분기 목표를 찾아볼 수 있다. `1.0`만 계속 맞히면 목표가 너무 낮았다고 본다.
- **TGIF & Dory**: 전사 타운홀(`TGIF`)의 질문을 미리 모아 투표하는 도구가 `Dory`다. 추천수가 많은 질문이 자동으로 상단에 올라와 대표/임원이 불편한 질문도 피하지 않고 답하게 만든다.
- **Snippets**: 직원이 매주 "이번 주 한 일 / 다음 주 할 일"을 짧게 적는 주간 보고 도구다.
- **Peer Bonus**: 동료가 소액 보너스($150~175 수준)와 감사 메모를 추천하고 매니저 승인으로 확정하는 동료 인정 흐름(본인·직속 부하·맞추천 방지 규칙 내장).
- **출시 결재 (`Ariane` / `LaunchCal`)**: 제품·API 출시 전 법무·보안·프라이버시·UX·테크리드 등 여러 부서 승인자가 체크리스트마다 `Pending Review → Approved`를 찍어야 통과되는 다중 게이트 승인 도구.

---

## 2. 구글의 공개 디자인 언어 (M3 · 업무 콘솔 기준)

구글의 **Google Workspace 관리 콘솔(Google Admin)**, **Google Cloud 콘솔**, **Google Analytics(GA4)**, **Issue Tracker**는 소비자용 Material Design 3(M3 / Material You, 2025년 M3 Expressive 확장 포함)를 그대로 넓게 쓰지 않고, **업무·고밀도 데이터에 맞게 조여 쓴다**.

### 1) 색 (Color): 4색의 절제와 톤 표면 팔레트
- **구글 4색의 사용 위치**:
  - 소비자 브랜드·마케팅·Gemini 아이콘에는 4색(`#4285F4` Blue, `#EA4335`/`#DB4437` Red, `#FBBC04` Yellow, `#34A853`/`#0F9D58` Green)이 함께 등장하지만, **업무 콘솔 화면에서는 4색을 장식으로 섞어 쓰지 않는다**.
  - **주 인터랙션 색은 블루 1종**: Workspace·M3 웹 콘솔의 버튼·활성 탭·링크·포커스에는 **`#0B57D0`**(`md.sys.color.primary`)과 **`#1A73E8`**(링크·Cloud 계열)만 쓴다.
  - **나머지 3색은 시맨틱·카테고리 전용**: 빨강(오류·중단·DB 카테고리), 초록(정상·활성·스토리지·상승 델타), 노랑(주의·대기)으로만 제한한다.
- **톤 팔레트와 표면 계층 (`Surface Containers`)**:
  - M3는 각 핵심 색을 `0`(검정)~`100`(흰색)의 13단계 톤 팔레트로 펼친 뒤, 그림자 대신 **표면 명도 차이**로 영역을 나눈다.
  - 실제 Google Workspace M3 웹 기준 토큰:
    - 기본 캔버스/사이드 패널(`surface-container`): **`#F0F4F9`** (또는 Cloud 콘솔 `#F8F9FA`)
    - 저강도/고강도 컨테이너: `#F8FAFD`(low) / `#E9EEF6`(high) / `#DDE3EA`(highest)
    - 작업 카드·표·입력창(`surface`): **`#FFFFFF`**
    - 본문/보조 잉크: `#1F1F1F` (`on-surface`) / `#444746` (`on-surface-variant`)
    - 구분선(`outline-variant`): **`#C4C7C5`** 또는 **`#DADCE0`** (1px 얇은 선)

### 2) 글꼴 (Typography) & 웹 무료 라이선스 검증 결과
과거와 달리 **2025년 구글이 `Google Sans`와 `Google Sans Flex`를 오픈소스로 풀면서 상황이 달라졌다**. 정확히 구분해야 할 핵심은 아래와 같다.

| 폰트 | 라이선스 (확인됨) | 웹/상업 무료 여부 | 한글 지원 및 YC 적용 판정 |
|---|---|---|---|
| **Product Sans** | **독점(Proprietary)** | **불가** (구글 사내·브랜드 로고 전용) | 사용 금지 |
| **Google Sans** | **SIL OFL v1.1** *(2025 공개)* | **무료 가능** (Google Fonts) | 영문·숫자 중심. **한글 미지원** |
| **Google Sans Flex** | **SIL OFL v1.1** *(2025 공개, `googlefonts/googlesans-flex`)* | **무료 가능** (가변 폰트: 굵기·너비·둥글기·광학 크기 축 지원; 폰트 자체 단독 판매·Google 상표 오인만 금지) | 영문·라틴·그리스·키릴 중심, **공개판은 한글 미지원**. 영문/숫자 제목·배지 보조로는 활용 가능 |
| **Roboto** | **Apache License 2.0** *(일부 최신 파생은 SIL OFL)* | **무료 가능** (Google Fonts) | 영문·숫자 표준. **한글 미지원** |
| **Noto Sans KR** | **SIL OFL v1.1** *(Adobe 공동 개발, 예약 폰트명 `"Source"`)* | **무료 가능** (Google Fonts) | **한글 완벽 지원**. Google Cloud/Admin 한국어판에서 Roboto/Google Sans와 짝지어 쓰는 기본 서체 |

- **결론**: 로컬 웹 대시보드에서 **영문·숫자만 `Google Sans Flex`를 쓰는 것은 법적으로 무료 가능**하다. 다만 **한글 UI 전체는 `Noto Sans KR`이나 이미 [`대시보드-방향.md`](대시보드-방향.md)에서 고른 `Pretendard` / `SUIT`(모두 SIL OFL v1.1)가 필수**다. 코드·서버 주소·ID는 `Roboto Mono` 또는 `JetBrains Mono`/`Geist Mono`를 쓴다.

### 3) 모양 (Shape): 모서리·칩·탭
- **모서리 스케일 (M3 → M3 Expressive)**:
  - M3 기본 7단계(`0dp` none / `4dp` extraSmall / `8dp` small / `12dp` medium / `16dp` large / `28dp` extraLarge / `full`)에 **M3 Expressive에서 `20dp`·`32dp`·`48dp`가 추가**되었다.
  - 단, **Cloud/Admin/GA4 같은 업무 콘솔은 장식적인 28~48dp 큰 둥글기를 피하고** 주로 **`4~8dp`(입력창·버튼·작은 표 패널)**와 **`12~16dp`(카드)**를 쓴다.
- **칩 (Chips)**:
  - **Filter / Input 칩**: M3 Expressive에서는 비선택 상태 약 `12dp`(또는 `8dp`) 둥근 사각형이었다가 **선택되면 완전한 알약(Pill, `full`)**으로 모양이 바뀌어 선택 여부를 즉시 구분하게 한다.
  - **Assist / Suggestion 칩**: M3 최신 가이드에서는 데이터 밀집 화면에서 클릭 명료성을 위해 초소형(XS) 버튼으로 대체하는 쪽을 권고한다.
- **탭 (Tabs)**: Primary(상단 주 전환)와 Secondary(하위 묶음 전환) 2계층으로 제한하고, 활성 탭은 `#0B57D0` 얇은 하단 바 또는 필 인디케이터로 표시한다.

### 4) 밀도 · 상태 표시 · 아바타/사람 칩
- **밀도 (`Comfortable` ~ `Compact`)**: 모바일 M3의 넉넉한 여백(48dp 터치 영역)을 데스크톱 콘솔에서는 낮추고, **GA4·Cloud 콘솔처럼 상단 KPI 카드 스트립(라벨 + 큰 숫자 + `↑ +12%` 델타 칩 + 미니 스파크라인) + 하단 고정 헤더 표(행 hover 강조, 셀 내 가로 비율 막대)** 구성을 쓴다.
- **아바타 & 사람 칩 (`People Chip` / `Smart Chip`)**:
  - Google Workspace의 대표 UI 부품으로, **완전한 원형 끝(`full` pill) 캡슐 안에 `[좌측 원형 마이크로 아바타] + [이름]`**이 들어간다.
  - 마우스를 올리거나 클릭하면 **호버카드(Hovercard)**가 떠서 직책·소속 부서·매니저·현재 상태·바로 실행할 액션을 보여 준다.

---

## 3. YC 대시보드에 가져올 원리 6가지

1. **Critique의 `Attention Set`("지금 내 차례인가")를 결재함·보고에 적용**
   - 결재 대기함이나 프로젝트 줄에 단순히 상태만 띄우지 않고, **"대표 결정 대기(내 차례)" / "직원 실행 중(담당자 차례)" / "검수 대기(교차검수 AI 차례)"**를 명확히 분리한다. 대표가 열었을 때 "내가 눌러야 풀리는 일"만 맨 위에 걸린다.
2. **Critique식 승인 분리: 의견/메모 vs 공식 `승인(LGTM)` 게이트**
   - 대표가 "반려"하지 않고 짧은 지시·코멘트만 남기면서 승인할 수도 있고, 중요한 출시/서버 변경(`Ariane` 방식)은 체크리스트(예: 테스트 통과 + 교차검수 완료)가 채워져야 최종 승인 버튼이 활성화되게 만든다.
3. **Buganizer의 `P0~P4` + `Hotlist` 개념 차용**
   - 37개 서비스 현황판의 상태(`운영 중/중지됨` 등)와 별개로, 긴급 장애(`공영 노트 중지됨`)나 오늘 꼭 볼 서비스는 `P0/P1` 또는 상단 "오늘의 핫리스트" 묶음으로 바로 꽂아 둔다. 우측 상세 패널(`Issue Fields`형)에 등급·부서·실행 위치·다음 할 일을 인라인 편집/열람 가능하게 두면 좋다.
4. **Moma `Who's Who` + Workspace `People Chip`으로 조직도 구현**
   - 36명 직원을 거대한 트리 선으로 그리지 않고, 목록·회의록·결재함 어디서든 **`[작은 AI 아바타 + 이름(직책)]` 알약형 사람 칩**을 쓰고, 클릭 시 **호버카드/상세 드로어**(담당 부서·태도 한 줄·보고 대상(총괄/대표)·최근 맡은 일)를 띄운다. 조직도 탭에서는 부서별 인원과 보고 라인(대표 → 총괄 → 부서장 → 팀원)을 깔끔하게 계층 리스트로 보여 준다.
5. **`go/` 링크식 `Cmd+K` 점프**
   - 구글 직원이 `go/launch`를 치듯, YC 대시보드 상단 검색창·`Cmd+K`에서 `결재`, `공영`, `한도`, `Dana`, `일본어` 같은 짧은 별칭만 쳐도 해당 패널·문서(`YC.md`, `부서/*.md`)로 0초 이동한다.
6. **구글 업무 콘솔의 색·표면 규칙 (기존 [`대시보드-방향.md`](대시보드-방향.md) 보강)**
   - `#F0F4F9`(또는 `#F8F9FB`) 연한 미색 바탕 + `#FFFFFF` 순백 카드 + `#C4C7C5`/`#E5E7EB` 1px 선 구조 위에, 주 액션 색은 블루(`#0B57D0` 또는 `#2563EB`) 1종으로 누르고 빨강·노랑·초록은 오직 상태·실적 델타(`↑`/`↓`)·AI 한도 경고선에만 쓴다.
   - 추가로 **OKR 0.0~1.0 분기 진척 바**나 **Snippets식 3줄 주간/일일 요약**을 브리핑·프로젝트 상세에 붙이면 "진짜 회사가 목표를 가지고 돌아간다"는 느낌을 크게 높일 수 있다.

---

## 출처
- [Google — Material Design 3 (Color Roles & Surface Containers, Shape Scale, Chips, Tabs)](https://m3.material.io/)
- [Google Open Source / Google Fonts — Google Sans Flex (`github.com/googlefonts/googlesans-flex`, SIL OFL 1.1)](https://github.com/googlefonts/googlesans-flex)
- [Google Fonts — Noto Sans KR & Roboto](https://fonts.google.com/)
- [Google — Software Engineering at Google, Ch. 19: Critique (abseil.io)](https://abseil.io/resources/swe-book/html/ch19.html)
- [Google Issue Tracker (Buganizer 공개 문서) — UI, Components, Hotlists, Priority](https://developers.google.com/issue-tracker)
- [Google Open Source Docs — Launching & Ariane/LaunchCal](https://opensource.google/documentation/reference/releasing)
- [Google Workspace / Analytics 4 & Cloud Console 디자인 토큰 분석 참고](https://m3.material.io/styles/color/roles)
