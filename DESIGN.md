---
name: YC 회사 콘솔
description: 대표 차례인 결재부터 읽히는 1인 가상회사의 업무 콘솔
colors:
  surface-bg: "#F0F4F9"
  surface-low: "#F8FAFD"
  surface-high: "#E9EEF6"
  panel: "#FFFFFF"
  line: "#C4C7C5"
  line-soft: "#DDE3EA"
  ink: "#1F1F1F"
  ink-2: "#444746"
  ink-3: "#5E6368"
  action-blue: "#0B57D0"
  action-blue-ink: "#0842A0"
  blue-tint: "#D3E3FD"
  blue-wash: "#EAF1FC"
  ok: "#146C2E"
  ok-dot: "#1E8E3E"
  ok-tint: "#E6F4EA"
  warn: "#7A4F01"
  warn-dot: "#F9AB00"
  warn-tint: "#FEF7E0"
  bad: "#B3261E"
  bad-dot: "#D93025"
  bad-tint: "#FCE8E6"
  idle-dot: "#8E918F"
  go-hover: "#E1E7F0"
  chip-hover-line: "#9AA0A6"
  scrollbar: "#B7BCC2"
  toast-surface: "#303030"
  toast-ink: "#F2F2F2"
typography:
  headline:
    fontFamily: "Google Sans Flex, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Google Sans Flex, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.4
  brand:
    fontFamily: "Google Sans Flex, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 500
  section:
    fontFamily: "Google Sans Flex, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 600
  panel-title:
    fontFamily: "Google Sans Flex, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
  body:
    fontFamily: "Google Sans Flex, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
    fontFeature: "tnum"
  meta:
    fontFamily: "Google Sans Flex, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
  label:
    fontFamily: "Google Sans Flex, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
  micro:
    fontFamily: "Google Sans Flex, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 500
  initial:
    fontFamily: "Google Sans Flex, Noto Sans KR, Malgun Gothic, system-ui, sans-serif"
    fontSize: "10px"
    fontWeight: 700
  mono:
    fontFamily: "Cascadia Mono, Consolas, ui-monospace, monospace"
    fontSize: "12.5px"
    lineHeight: 1.4
rounded:
  hairline: "1px"
  key-swatch: "3px"
  xs: "4px"
  kbd: "5px"
  md: "8px"
  pill-18: "9px"
  lg: "12px"
  pill-26: "13px"
  pill-28: "14px"
  sheet: "16px"
  pill-40: "20px"
  pill-46: "23px"
  dialog: "24px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  xxl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.action-blue}"
    textColor: "{colors.panel}"
    rounded: "{rounded.pill-40}"
    padding: "0 18px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.action-blue-ink}"
  button-secondary:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.action-blue}"
    rounded: "{rounded.pill-40}"
    padding: "0 18px"
    height: "40px"
  button-secondary-hover:
    backgroundColor: "{colors.blue-wash}"
  button-danger:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.bad}"
    rounded: "{rounded.pill-40}"
    padding: "0 18px"
    height: "40px"
  button-danger-hover:
    backgroundColor: "{colors.bad-tint}"
  chip-person:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.meta}"
    rounded: "{rounded.pill-28}"
    padding: "0 10px 0 4px"
    height: "28px"
  chip-person-hover:
    backgroundColor: "{colors.surface-low}"
  pill-wait:
    backgroundColor: "{colors.warn-tint}"
    textColor: "{colors.warn}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0 10px"
    height: "24px"
  pill-ok:
    backgroundColor: "{colors.ok-tint}"
    textColor: "{colors.ok}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0 10px"
    height: "24px"
  pill-bad:
    backgroundColor: "{colors.bad-tint}"
    textColor: "{colors.bad}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0 10px"
    height: "24px"
  pill-main:
    backgroundColor: "{colors.blue-tint}"
    textColor: "{colors.action-blue-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0 10px"
    height: "24px"
  card-approval:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "18px 20px 16px"
  input-note:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "40px"
  go-field:
    backgroundColor: "{colors.surface-high}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill-46}"
    padding: "0 12px 0 16px"
    height: "46px"
  nav-rail-item-active:
    backgroundColor: "{colors.blue-tint}"
    textColor: "{colors.action-blue-ink}"
    rounded: "{rounded.sheet}"
    size: "56px x 32px"
  filter-chip:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.md}"
    padding: "0 14px"
    height: "32px"
  filter-chip-selected:
    backgroundColor: "{colors.blue-tint}"
    textColor: "{colors.action-blue-ink}"
    rounded: "{rounded.sheet}"
---

# Design System: YC 회사 콘솔

## Overview

**Creative North Star: "지금 누구 차례인가"**

구글 사내 도구 같은 M3 업무 콘솔이다. 화면의 첫 질서는 장식이 아니라 차례다. 대표 차례인 결재 → 회사 상태(멈춘 서비스, AI 한도) → 사람 순으로 읽힌다. 카드 격자와 KPI 타일을 늘어놓는 흔한 관리자 대시보드는 쓰지 않는다.

연한 청회색 바탕 위에 흰 종이 한 장(sheet)이 놓이고, 그 위의 내용은 1px 선과 얇은 구분선으로 나뉜다. 색은 거의 없고, 행동은 파랑 하나, 상태는 빨강·노랑·초록 점과 알약으로만 말한다. 사람 자리에는 직원의 두뇌 AI 공식 아이콘이 든 작은 아바타가 들어가는데, 이 아바타가 이 세계에서 유일하게 자기 색을 가진 그림이다.

밀도는 높되 조용하다. 숫자는 고정폭, 한국어는 낱말 단위로 줄을 바꾼다(`word-break: keep-all`). 키보드로 모든 결정을 할 수 있다.

**Key Characteristics:**
- 바탕(#F0F4F9) 위 흰 시트 한 장, 내부는 선으로 나눔
- 행동 색은 파랑 하나, 상태 색은 상태에만
- 알약형 버튼·칩, 8px/12px 모서리
- AI 공식 아이콘 3종(Claude·OpenAI·Gemini)이 사람 칩의 얼굴
- 키보드 우선: Ctrl K go/ 점프, A/H/R 결재

## Colors

M3 업무 콘솔의 차가운 중성색 위에 파랑 하나, 상태 3색이 얹힌 팔레트.

### Primary
- **행동 파랑** (`action-blue`): 주 버튼(승인), 링크, 포커스 테두리, 결재 대기 건수 배지, 한도 막대의 정상 채움, 입력 커서. 화면에서 "누를 수 있는 것"만 칠한다.
- **눌린 파랑** (`action-blue-ink`): 주 버튼 호버, 선택된 레일·필터·인덱스의 글자색.
- **파랑 틴트** (`blue-tint`): 선택 상태의 배경(레일 현재 항목, 눌린 필터 칩, 조직도 인덱스 현재 팀), 텍스트 선택 영역.
- **파랑 워시** (`blue-wash`): 보조 버튼 호버, go/ 목록의 선택 행, 딥링크로 강조된 행.

### Secondary
상태 전용 3색. 각각 진한 글자(`ok`/`warn`/`bad`), 점(`*-dot`), 옅은 배경(`*-tint`) 세 단계로 쓴다.
- **운영 초록** (`ok`, `ok-dot`, `ok-tint`): 운영 중, 승인됨, 육성 등급.
- **대기 노랑** (`warn`, `warn-dot`, `warn-tint`): 결재 대기, 70% 넘은 한도, `(추정)` 표시, 알림 띠.
- **멈춤 빨강** (`bad`, `bad-dot`, `bad-tint`): 중지됨, 반려, 90% 넘은 한도, 반려 버튼 글자, 오류 토스트.
- **쉬는 회색** (`idle-dot`): 구상·보관 등 움직이지 않는 상태의 점.

### Neutral
- **콘솔 바탕** (`surface-bg`): 페이지 바탕, 위 막대, 모바일 하단 레일.
- **가장 옅은 면** (`surface-low`): 빈 상태 상자, 표 머리, 행 호버, 호버카드 인용.
- **눌린 면** (`surface-high`): go/ 입력창, 아이콘 버튼 호버, 중립 알약, 막대의 빈 홈, `code` 배경.
- **종이** (`panel`): 시트, 카드, 입력, 버튼 바탕.
- **선** (`line`): 카드·표·입력·버튼의 1px 테두리.
- **옅은 선** (`line-soft`): 행 사이, 결재 버튼 위 구분선, 옆 열 구분.
- **잉크 3단** (`ink`, `ink-2`, `ink-3`): 본문, 보조 글, 메타·자리표시자.
- **go/ 호버 면** (`go-hover`): go/ 입력의 호버 바탕 한 곳. 눌린 면보다 한 단계 진하다.
- **칩 호버 선** (`chip-hover-line`): 사람 칩 호버·포커스 때의 테두리. `line`보다 진해 칩이 살아난다.
- **스크롤바** (`scrollbar`): 얇은 스크롤바 손잡이.
- **토스트 면 / 토스트 글자** (`toast-surface`, `toast-ink`): 화면 아래 알림. 밝은 세계 안의 유일한 어두운 면이라 눈에 띈다. 오류 토스트는 `bad` 바탕에 흰 글자.

### Named Rules
**The One Blue Rule.** 누를 수 있는 것과 선택된 것만 파랑이다. 제목, 장식, 그래프 강조에 파랑을 쓰지 않는다.

**The Status-Only Rule.** 빨강·노랑·초록은 상태를 말할 때만 쓴다. 상태는 반드시 글자(알약 문구, 상태 이름)와 함께 나오고, 색만으로 구분하지 않는다. AI 아바타 안의 색은 이 규칙의 예외다(아바타는 그림이지 상태가 아니다).

## Typography

**본문 글꼴:** Google Sans Flex (한글은 Noto Sans KR, 대체 Malgun Gothic, system-ui)
**고정폭:** Cascadia Mono (대체 Consolas)

**Character:** 한 가족으로 끝까지 간다. 크기와 굵기 차이만으로 위계를 만들고, 큰 표시용 글꼴은 없다. 모든 숫자는 `tabular-nums`.

### Hierarchy
- **Headline** (600, 24px, 1.3, -0.01em): 화면 제목("대표 차례" 등) 하나.
- **Title** (600, 17px, 1.4): 결재 카드 제목.
- **Brand** (500, 18px): 위 막대의 "회사 콘솔" 이름 한 곳.
- **Section** (600, 16px): 화면 안 구역 제목, 호버카드 이름, go/ 입력 글자.
- **Panel title** (600, 15px): 옆 열 패널 제목, 빈 상태 굵은 줄, 긴 글 안의 소제목.
- **Body** (400, 14px, 1.55): 본문. 긴 글은 72~75ch로 자른다.
- **Meta** (400, 13px): 요청자·날짜·표 칸·힌트, 주로 `ink-3`.
- **Label** (500~600, 12px): 알약, 레일 이름, 막대 이름.
- **Micro** (500~700, 11px): `kbd` 단축키, 레일 배지 숫자, 모바일 레일 이름.
- **Initial** (700, 10px): 대표 아바타 원 안의 글자.
- **Mono** (12.5px, 1.4; 표 안 경로는 12px): 파일 경로와 `code`만.

### Named Rules
**The No-Display Rule.** 24px보다 큰 글자는 없다. 위계는 굵기 600과 색 단계로 만든다.

## Layout

틀은 세 부분이다. 위 막대(높이 64px: 200px 브랜드 칸, 최대 640px go/ 입력, 오른쪽 갱신 시각), 왼쪽 88px 고정 레일(7칸), 본문 시트(최대 1360px, 모서리 16px, 안쪽 28px 32px 36px).

결재함은 2열이다: 넓은 주 열과 340px 옆 열(32px 간격). 옆 열은 화면에 붙어 있고(`sticky`, top 80px) 왼쪽 옅은 선으로만 나뉘며, 그 안 패널은 테두리 없이 위 선으로만 구분한다. 조직도는 220px 인덱스 + 본문.

간격은 4px 배수(4·8·12·16·24·32)로 맞춘다. 카드 목록 사이 12px, 구역 제목 위 32px.

반응형: 1100px 이하에서 옆 열이 본문 아래로 내려가 가로 격자가 된다. 760px 이하에서 레일이 화면 아래 68px 막대로 바뀌고(안전 영역 포함), 브랜드 이름·키 힌트·갱신 시각을 숨기고, 결재 버튼이 한 줄을 꽉 채운다.

## Elevation & Depth

기본은 평평하다. 층은 바탕(#F0F4F9)과 종이(#FFFFFF)의 명도 차이, 그리고 1px 선으로 만든다. 그림자는 화면 위에 떠야 하는 것(호버카드, go/ 대화상자, 토스트)과 상태 반응(주 버튼 호버, go/ 입력 포커스)에만 쓴다.

### Shadow Vocabulary
- **낮은 그림자** (`--shadow`): 주 버튼 호버, go/ 입력 포커스.
- **뜬 그림자** (`--shadow-lift`): 호버카드, go/ 점프 대화상자, 토스트.
- **고리 그림자** (`0 0 0 2px panel, 0 0 0 4px currentColor`): 결재 버튼이 골라졌음(`aria-pressed`)을 보이는 고리. 겹친 아바타 사이의 흰 테두리도 같은 방식.

### Named Rules
**The Flat-At-Rest Rule.** 쉬고 있는 카드에는 그림자가 없다. 결재 카드는 포커스 때 파랑 1px 테두리가 2px처럼 두꺼워질 뿐이다.

## Shapes

부드러운 직사각형과 알약 두 가지 모양만 쓴다.

- **직사각형:** `code`·한도 막대 4px(`xs`), `kbd` 5px(`kbd`, 아래 테두리 2px로 눌리는 키처럼), 입력·필터·작은 아이콘 상자·토스트 8px(`md`), 카드·패널·표 테두리·호버카드 12px(`lg`), 시트 16px(`sheet`), go/ 대화상자 24px(`dialog`).
- **알약:** 모서리는 언제나 높이의 절반이다. 배지 18px→9px(`pill-18`), 상태 알약 24px→12px(`lg`), 건수 26px→13px(`pill-26`), 사람 칩 28px→14px(`pill-28`), 레일 아이콘·눌린 필터 32px→16px(`sheet`), 버튼·조직도 인덱스 40px→20px(`pill-40`), go/ 입력 46px→23px(`pill-46`). 새 알약을 만들면 높이의 절반을 쓴다.
- **가는 표식:** 한도 막대의 70% 세로선은 2px 폭에 1px 모서리(`hairline`), 범례의 작은 막대는 6px 높이에 3px(`key-swatch`).

필터 칩은 눌리면 8px에서 16px 알약으로 모서리가 바뀐다. 점과 아바타는 원.

## Components

### Buttons
담백하고 단단하다. 높이 40px 알약, 굵기 600.
- **Primary (승인):** 행동 파랑 바탕, 흰 글자. 호버 때 눌린 파랑 + 낮은 그림자.
- **Secondary (보류):** 종이 바탕, 1px 선, 파랑 글자. 호버 때 파랑 워시.
- **Danger (반려):** 보조 버튼과 같은 모양, 빨강 글자. 호버 때 빨강 틴트.
- **선택됨:** `aria-pressed="true"`면 2px 띄운 고리. 버튼 안에 단축키 `kbd`(A/H/R)를 같이 보인다(모바일에선 숨김).
- **아이콘 버튼:** 40px 원, 투명, 호버 때 눌린 면.

### Chips
- **사람 칩:** 28px 알약, 1px 선, 왼쪽에 20px AI 아바타(여러 개면 -6px 겹침) + 이름 + `ink-3` 직책. 호버·포커스 때 가장 옅은 면 + 진한 테두리.
- **상태 알약:** 24px 알약, 12px 600. 대기=노랑 틴트, 승인·운영=초록 틴트, 반려·중지=빨강 틴트, 주력=파랑 틴트, 그 밖=눌린 면.
- **필터 칩:** 32px, 8px 모서리. 눌리면 16px 알약 + 파랑 틴트.

### Cards / Containers
- **결재 카드:** 12px 모서리, 종이 바탕, 1px 선, 안쪽 18px 20px 16px. 위에 상태 알약 + 제목, 아래 메타 줄(요청자 칩·부서·날짜), 요약, "전체 내용" 펼침(쉐브론이 90° 회전), 맨 아래 옅은 선 위에 한마디 입력 + 버튼 셋. 처리되면 오른쪽으로 24px 밀리며 사라진다.
- **목록 상자:** 1px 선, 12px 모서리, 행 사이 옅은 선. 강조 행은 파랑 워시.
- **빈 상태:** 점선 1px, 가장 옅은 면, 굵은 한 줄 + 설명. 없는 숫자는 지어내지 않고 이유를 쓴다.

### Inputs / Fields
- **한마디 입력:** 40px, 8px 모서리, 1px 선, 파랑 커서. 포커스 때 테두리가 사라지고 파랑 2px 외곽선.
- **go/ 입력:** 46px 알약, 눌린 면 바탕, 파랑 `go/` 접두어, 오른쪽 `Ctrl K`. 포커스 때 종이 + 낮은 그림자.

### Navigation
- **레일:** 88px 세로 막대, 20px 선 아이콘(직접 그린 SVG, 선 굵기 1.75) 위 12px 500 이름. 아이콘을 감싼 56×32 알약이 호버 때 눌린 면, 현재 화면은 파랑 틴트 + 진한 이름. 결재 대기 건수는 파랑 배지(18px 알약).
- **모바일:** 하단 68px 가로 막대로 바뀐다.

### AI 아바타 (Signature)
직원의 두뇌 AI를 공식 아이콘으로 보여 주는 24×24 원형 SVG 심볼: Claude는 크림 원 안의 오렌지 스파크(`#D97757`), Codex는 검은 원 안의 흰 OpenAI 매듭(ChatGPT 앱 아이콘 방식), Antigravity는 흰 원 안의 Gemini 스파클(gemini.google.com 원본 그라데이션). 2026-12-15 대표 결정: 대표 혼자 쓰는 로컬 화면이라 공식 아이콘을 쓴다. 대시보드를 외부에 공개하게 되면 직접 그린 아이콘으로 되돌린다(design/ai-아바타.md). 크기는 20px(칩), 28px(한도 패널), 40px(호버카드). 여러 AI가 한 자리를 맡으면 겹치고 종이색 고리로 가른다. 대표는 잉크색 원에 흰 글자.

### 사람 호버카드 (Signature)
사람 칩에 280ms 머물거나 포커스하면 뜨는 320px 카드. 12px 모서리, 뜬 그림자, 아래로 4px·98%에서 제자리로 들어온다. 40px 아바타 + 이름·직책, 태도 인용(가장 옅은 면), `두뇌 / 자리 규칙 / 보고` 정의 목록(보고 줄은 화살표 아이콘으로 대표까지 이음). Esc·스크롤로 닫힌다.

### go/ 점프 (Signature)
Ctrl K 또는 `/`로 여는 640px 대화상자. 24px 모서리, 뜬 그림자, 32% 잉크 배경막. 56px 입력 줄(파랑 `go/` 접두어, `Esc` 키), 아래 목록은 28px 아이콘 상자 + 제목 + 종류. 선택 행은 파랑 워시, ↑↓ Enter로 이동.

### 결재 키보드 흐름
↑↓(또는 j/k)로 카드 사이를 옮기고, A/H/R로 승인·보류·반려를 고르면(버튼에 고리) 한마디 칸으로 가고, Enter로 확정, Esc로 취소. 고르지 않고 Enter를 누르면 토스트로 알려 준다.

### 한도 막대
8px 홈(눌린 면) 위 채움 막대. 정상은 파랑, 70% 이상 노랑, 90% 이상 빨강. 5시간 막대에는 70% 위치에 2px `ink-2` 세로선(cap)을 긋고, 패널 아래 작은 범례로 그 선의 뜻을 적는다. 값이 없으면 막대를 비우고 "—".

### 상태 점
8px 원. `ok-dot`/`warn-dot`/`bad-dot`/`idle-dot`. 항상 상태 이름 글자 옆에 둔다.

## Do's and Don'ts

### Do:
- **Do** 화면마다 "지금 누구 차례인가"를 맨 위, 가장 넓게 둔다.
- **Do** 행동은 행동 파랑 하나로, 선택은 파랑 틴트로 표시한다.
- **Do** 상태는 점·알약 색과 글자를 함께 쓴다.
- **Do** 사람이 나오는 자리에는 AI 아바타가 든 사람 칩을 쓰고, 호버카드를 붙인다.
- **Do** 새 결정 흐름에는 키보드 단축키를 주고 버튼 안 `kbd`로 보인다.
- **Do** 없는 데이터는 빈칸과 이유로 보인다.
- **Do** 움직임은 `--ease`(cubic-bezier(.16, 1, .3, 1)) 150~350ms로, `prefers-reduced-motion`에서는 끈다.

### Don't:
- **Don't** 카드 격자나 KPI 숫자 타일을 늘어놓는 관리자 대시보드로 만든다.
- **Don't** 상태 색(빨강·노랑·초록)을 장식이나 강조에 쓴다.
- **Don't** 공식 아이콘을 늘이거나 색을 바꾸거나 다른 그림과 합친다. 원 바탕 안에 원래 비율·색 그대로 둔다. 외부 공개 화면에는 쓰지 않는다.
- **Don't** 쉬고 있는 카드에 그림자를 준다.
- **Don't** 24px보다 큰 표시용 제목이나 다른 글꼴 가족을 들인다.
- **Don't** 가짜 숫자나 예시 데이터로 빈자리를 채운다.
