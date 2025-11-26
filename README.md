# Hiring Flow – Responsive Hiring Kanban Board

React + TypeScript 기반의 채용 프로세스 단계별 지원자 관리 보드입니다.  
Drag & Drop을 통해 전형 단계를 이동시키고, 카드 삭제 및 상세 페이지 이동 기능을 제공합니다.  
모바일 환경에서도 UI가 깨지지 않도록 반응형 최적화가 적용되어 있습니다.

---

## Tech Stack

- React
- TypeScript
- @hello-pangea/dnd (Drag & Drop)
- CSS (Custom responsive layout)
- Mock Data (REST API 구조 가정)

---

## Features

### Kandidaten 관리 기능
- 지원자 카드를 전형 단계별 컬럼에서 Drag & Drop 이동
- 카드 삭제 및 즉시 반영
- 카드 클릭 시 상세 페이지 외부 링크 오픈

### UI & UX
- 반응형 레이아웃 (Mobile / Tablet / Desktop)
- 컬럼 내부 스크롤 처리 (10명 이상 데이터 대응)
- 컬럼 가로 스크롤 (보드 영역 유지)

### 구조 설계
src
├─ components
│ └─ Board
│ ├─ Board.tsx
│ ├─ Column.tsx
│ └─ Card.tsx
├─ mocks
├─ types
└─ styles

## Execution

```bash
npm install
npm start

