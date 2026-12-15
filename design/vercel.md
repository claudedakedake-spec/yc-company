# Vercel Dashboard (Geist Design System)

> 1. **3줄 요약**: 스위스 타이포그래피 영감의 무채색(흑·백·회색) 기반 위에 `Geist Sans`/`Mono`와 극단적으로 절제된 상태 표시를 결합한 개발자 콘솔이다.
> 2. **핵심 강점**: '경계선은 한 번만 그린다(Draw each border once)', 굵기 상한 600, `Status Dot`과 `Badge`의 엄격한 역할 분리가 화면을 극도로 깨끗하게 만든다.
> 3. **YC 적용 포인트**: 37개 서비스 현황판에서 `Status Dot`(실행 생애주기)과 `Badge`(등급·부서)를 분리하고, 겹치는 테두리·탁한 그림자를 제거한다.

![Vercel Geist Status Dot 공식 문서 참고 캡처](img/vercel-geist.png)
*참고 캡처: Vercel Geist Design System 공식 문서 — Status Dot([vercel.com/geist/status-dot](https://vercel.com/geist/status-dot), 640×400 축소본)*

## 1. 색 (Color)
- **무채색 중심 + P3 10단계 스케일**: 기본 UI는 철저히 흑·백·회색(`Gray`, `Gray alpha`)으로 구성하고, 10개 색상 스케일(Gray, Gray alpha, Blue, Red, Amber, Green, Teal, Purple, Pink)이 P3 색역을 지원한다.
- **엄격한 표면·경계 규칙(공식 문서 명시)**:
  - `Background 1`(기본 요소 배경)과 `Background 2`(미세한 구분이 필요한 보조 배경만 제한적 사용) 2단 구조.
  - 컴포넌트 배경 `Color 1~3` = 기본(1) / 호버(2) / 활성(3).
  - **경계선은 한 번만 그린다(Draw each border once)**: 반투명(alpha) 테두리가 모서리나 구분선에서 서로 겹쳐 진해지지 않도록 구분선을 외곽선 안쪽에 맞춘다.
  - **그림자는 반투명하게**: 불투명 그림자(회색 후광 현상)를 피하고 배경에 스며드는 반투명 그림자 또는 `box-shadow: 0 0 0 1px` 링을 쓴다.
  - 주요 인터랙션 강조색: `#0070F3` / `#0072F5` (링크·포커스·핵심 버튼).

## 2. 글꼴 (Typography)
- **전용 서체**: `Geist Sans`(UI 본문·제목) + `Geist Mono`(로그 타임스탬프, 경로, 커밋 해시, 수치, 단축키).
- **굵기 상한 600**: `700(Bold)` 이상을 거의 쓰지 않고 최대 `600(Semibold)`까지만 사용해 기술 콘솔 특유의 가볍고 정밀한 인상을 유지한다.
- **음수 자간과 문맥 강조**: 제목은 `-0.02em ~ -0.04em`으로 조이고, 문장 안에서는 `Subtle`·`Strong`(`<strong>`) 조합만으로 계층을 나눈다.

## 3. 여백과 밀도 (Spacing & Density)
- **4px 격자(`--geist-space-*`)**: 여백과 표면 명도 차이로 구역을 나누고 불필요한 `<hr>` 선을 줄인다.
- **표준 목록 행 프리미티브(`<Entity>` & `<Description>`)**:
  - `<Entity>`: 좌측(아바타/아이콘 + Title Case 주 라벨 + sentence-case 보조 메타) + 우측(동사+명사 형태의 액션 최대 1~2개)으로 행 밀도를 통일한다.
  - `<Description>`: 상세 정보는 `<dl>/<dt>/<dd>` 키-값 쌍(예: `Last Deployed: 2m ago`)으로 깔끔하게 정렬한다.

## 4. 정보 배치 (무엇을 맨 위에 두나)
- **상단 전역 바 + 검색(`Ctrl/Cmd+K`) + 3단 테마 스위치**: 최상단에 프로젝트/팀 컨텍스트와 통합 검색, 우측 끝에 시스템/라이트/다크 전환을 둔다.
- **배포/운영 상태 최우선**: 프로젝트 카드·목록에서 서비스명 바로 옆이나 아래에 최신 배포 상태와 도메인 주소(`docs.example.com`)를 즉시 배치한다.

## 5. 상태 표시 방식 (배지·점·색)
- **`Status Dot`과 `Badge`의 엄격한 분리(공식 가이드)**:
  - **`Status Dot`(약 10px 원형 점)**: 오직 생애주기 상태(`QUEUED`, `BUILDING`, `READY`, `ERROR`, `CANCELED`, `DELETED`)에만 쓴다. `BUILDING`/`QUEUED`일 때만 미세하게 움직이고 완료되면 정지한다.
  - **`Badge`**: 요금제·등급(`Hobby`, `Pro`), 환경(`Production`) 같은 정적 메타데이터에만 쓰며 **클릭 이벤트(`onClick`)를 달지 않는다** + **한 행에 배지 1개 제한**을 권장한다.

## 6. 움직임 (Motion)
- **의미 있는 상태 전환만 애니메이션**: 진행 중인 빌드(`BUILDING`) 점에만 펄스/전환 움직임을 허용하고, 일반 메뉴·배지·카드는 100ms대의 단정한 hover/active 배경 전환(Color 1→2→3)만 쓴다.
- **로딩 스켈레톤 내장**: `<Entity>` 자체에 스켈레톤 상태(`entity-with-skeleton`)를 내장해 레이아웃 튐(CLS)을 막는다.

## 7. YC 대시보드에 가져올 원리 3가지
1. **`Status Dot` vs `Badge` 역할 분리**: 프로젝트 37개 표에서 `운영 중/개발 중/중지됨`은 10px **상태 점**, `주력/육성/하위`는 **정적 배지(행당 1개)**로 분리해 색상 충돌을 없앤다.
2. **경계선 한 번만 그리기 규칙**: 표와 패널 테두리가 겹쳐 두꺼워 보이지 않게 1px 외곽선과 내부 구분선을 깔끔히 맞물리게 설계한다.
3. **`<Entity>` 구조로 조직·프로젝트 행 통일**: 직원 33명이나 서비스 행을 `[아이콘/이름 + 부서/설명]`(좌)과 `[상태 + 액션 1~2개]`(우)로 통일해 화면 흔들림을 없앤다.

## 출처
- [Vercel Geist Design System — Introduction](https://vercel.com/geist/introduction)
- [Vercel Geist Design System — Colors](https://vercel.com/geist/colors)
- [Vercel Geist Design System — Status Dot](https://vercel.com/geist/status-dot)
- [Vercel Geist Design System — Badge](https://vercel.com/geist/badge) · [Entity](https://vercel.com/geist/entity) · [Typography](https://vercel.com/geist/typography)
