# SmartHR Design System

> 1. **3줄 요약**: 일본의 복잡한 인사·노무 SaaS를 위해 만들어진 공개 디자인 시스템으로, 따뜻한 스톤(Stone) 회색조와 엄격한 `StatusLabel`·`Table` 규율로 유명하다.
> 2. **핵심 강점**: 브랜드 색(`#00C4CC`)과 실무 UI 주색(`#0077C7`)을 분리하고, "한 객체에 상태 라벨 1개"·"라벨 안에 숫자 넣지 않기" 같은 구체적 규칙을 문서화했다.
> 3. **YC 적용 포인트**: 37개 서비스 현황판의 표 설계에서 브랜드 색 남용을 막고, 상태 라벨과 수치 열의 정렬 규칙을 그대로 가져온다.

![SmartHR Design System StatusLabel 공식 문서 참고 캡처](img/smarthr-design.png)
*참고 캡처: SmartHR Design System 공식 문서 — StatusLabel([smarthr.design/products/components/status-label/](https://smarthr.design/products/components/status-label/), 640×400 축소본)*

## 1. 색 (Color)
- **브랜드 색과 제품 UI 주색의 의도적 분리**:
  - **Primary Brand Color (`SmartHR Blue #00c4cc`, `rgb(0,196,204)`)**: 로고·일러스트·차트에 사용하되, 공식 문서에서 **"흰 배경 위 텍스트 사용 비권장"**을 명시한다(명도 대비 부족).
  - **Product UI Main (`#0077c7`) / Text Link (`#0071c1`)**: 실제 제품 화면의 버튼, 활성 상태, 링크에는 대비가 확보된 진한 파랑을 쓴다.
  - **Secondary Brand Colors**: 본문 텍스트 권장 `Black #23221f` (`rgb(35,34,31)`), 강조 `Orange #ff9900`, `White #ffffff`.
  - **따뜻한 중립 색(Stone/Warm Gray)**: 차가운 회색 대신 사람 중심·노무 업무의 긴장감을 낮추는 따뜻한 스톤 계열(예: 배경 `#f8f7f6`, 표 헤더 `#edebe8`, 보조 텍스트 `#706d65`, 본문 `#23221e`)과 경고(`#ffcc17`), 위험(`#e01e5a`)을 조합한다.

## 2. 글꼴 (Typography)
- **시스템 폰트 우선 전략(`游ゴシック体`, Yu Gothic)**:
  - 공식 가이드에서 macOS·Windows에 기본 탑재된 유고딕(권장 굵기 `M`, `B`)을 채택한 이유를 **"웹폰트 로딩으로 무거워지는 것을 막고, 전 직원·업무 환경에서 동일한 속도와 긴 문장 판독성을 보장하기 위함"**으로 밝힌다.
- **컴포넌트 강제(`Text` & `Formatter`)**: 크기·행간(`leading`)·줄바꿈·날짜/시간/숫자 표기를 토큰과 포매터(`DateFormatter`, `CurrencyInput`)로 통일한다.

## 3. 여백과 밀도 (Spacing & Density)
- **업무용 테이블(`Table`, `SpreadsheetTable`) 최적화**:
  - 인사·급여·전자계약처럼 열이 많은 데이터를 다루므로 표가 화면을 넘어가면 기본 가로 스크롤 컨테이너(`Reel`)로 처리해 레이아웃 붕괴를 막는다.
  - **숫자 열 우측 정렬**: 열을 세로로 내려다보며 자릿수를 비교할 수 있게 숫자는 우측 정렬을 원칙으로 한다.
  - 표 헤더 배경(`#edebe8` 계열)과 행 구분을 명확히 해 수십 개 행을 훑어도 줄을 놓치지 않는다.

## 4. 정보 배치 (무엇을 맨 위에 두나)
- **페이지 제목(`PageHeading`) + 핵심 상태 + 필터바**: 화면 상단에 대상/업무 제목과 주요 액션 버튼, 그 바로 아래에 `FilterDropdown`·`SortDropdown`·검색창·일괄 선택 바를 두어 대량 레코드를 즉시 좁혀 보게 한다.

## 5. 상태 표시 방식 (배지·점·색)
SmartHR 공식 문서의 **`StatusLabel` 사용 금지·주의 규칙**은 대시보드 설계에 매우 실용적이다:
1. **객체 이름을 `StatusLabel`로 쓰지 말 것**: 부서명·분류명 같은 명사는 상태가 아니다.
2. **링크나 버튼 대용 금지**: 클릭 동작이 필요하면 버튼/링크로 분리한다.
3. **객체 하나에 `StatusLabel`은 주요 1개만**: 정렬·필터 기준이 되는 가장 중요한 상태 1개만 붙인다(무지개색 표 방지).
4. **인스턴스별 가변 수치 넣지 말 것**: `남은 일수 3일`, `12건` 같은 숫자를 라벨에 넣지 말고, 모든 항목이 공유하는 고정 상태명(`승인 대기`, `운영 중`, `중지됨`)만 쓴다.

## 6. 움직임 (Motion)
- **움직임 최소화 접근성 토큰(`MOTION_REDUCED`)**: `prefers-reduced-motion: reduce` 감지 토큰을 디자인 토큰 수준에서 기본 제공하며, 모션 로고 외의 제품 UI에서는 과도한 애니메이션을 자제하고 즉각적인 필터·대화상자 전환을 우선한다.

## 7. YC 대시보드에 가져올 원리 3가지
1. **'객체당 상태 라벨 1개 & 숫자 금지' 규칙**: 프로젝트 37개 표와 결재함에서 상태 배지에 건수나 경과일(`D-3`)을 섞지 않고, 순수 상태(`운영 중/중지됨/결재 대기`) 1개만 표시한다.
2. **따뜻한 뉴트럴 톤 + 브랜드 색과 UI 액션 색 분리**: 밝은 배경에서 시인성이 약한 장식용 하늘색/연보라 대신, 본문·버튼에는 대비가 확실한 색만 쓴다.
3. **숫자 열 우측 정렬 + 무거운 웹폰트 배제**: 방문자·가입자·한도 수치는 표 우측 정렬로 자릿수 비교를 쉽게 하고, 로컬 대시보드 속도를 해치는 무거운 자산을 쓰지 않는다.

## 출처
- [SmartHR Design System 메인](https://smarthr.design/)
- [SmartHR Design System — 色 (Color)](https://smarthr.design/basics/colors/)
- [SmartHR Design System — タイポグラフィ (Typography)](https://smarthr.design/basics/typography/)
- [SmartHR Design System — StatusLabel](https://smarthr.design/products/components/status-label/) · [Table](https://smarthr.design/products/components/table/)
