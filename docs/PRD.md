# PRD: 독서 기록 블로그

## 프로젝트 개요

- **프로젝트명**: 북로그 (Booklog)
- **목적**: Notion을 CMS로 활용한 개인 독서 기록 및 감상 공유 블로그
- **CMS 선택 이유**: Notion API를 활용하여 비개발자도 콘텐츠 관리 가능. 책을 읽고 Notion에 기록하면 웹사이트에 자동 반영되어 별도 배포 없이 콘텐츠 업데이트 가능

---

## 주요 기능

1. **독서 목록 페이지**: Notion DB에서 완독한 책 목록을 카드 형태로 표시 (제목, 저자, 별점, 한줄평)
2. **책 상세 페이지**: 선택한 책의 상세 감상문 및 주요 인용구 표시
3. **독서 통계**: 연도별/장르별 독서 수 요약 및 평균 별점 시각화

---

## 기술 스택

- **Frontend**: Next.js 15, TypeScript
- **CMS**: Notion API (`@notionhq/client`)
- **Styling**: Tailwind CSS, shadcn/ui
- **Icons**: Lucide React

---

## Notion 데이터베이스 구조

| 필드명 | 타입 | 설명 |
|--------|------|------|
| `title` | Title | 책 제목 |
| `author` | Rich Text | 저자명 |
| `cover` | Files & Media | 책 표지 이미지 |
| `rating` | Number | 별점 (1~5) |
| `genre` | Select | 장르 (소설, 자기계발, 기술, 에세이 등) |
| `status` | Select | 독서 상태 (완독, 읽는 중, 읽고 싶음) |
| `summary` | Rich Text | 한줄 감상평 |
| `review` | Rich Text | 상세 감상문 |
| `quotes` | Rich Text | 인상 깊은 인용구 |
| `finished_at` | Date | 완독 날짜 |
| `published` | Checkbox | 웹 공개 여부 |

---

## 화면 구성

- **홈 (`/`)**: 최근 완독한 책 6권 카드 그리드 + 독서 통계 요약 (총 독서 수, 평균 별점)
- **목록 (`/books`)**: 전체 책 목록, 장르 필터 탭, 별점 정렬 기능
- **상세 (`/books/[id]`)**: 책 표지, 저자, 별점, 상세 감상문, 인용구 섹션

---

## MVP 범위

- Notion DB 연동 및 책 목록 카드 렌더링
- 책 상세 페이지 (감상문 표시)
- 장르별 필터링
- `published: true` 인 항목만 노출하는 공개 제어
- 반응형 레이아웃 (모바일 대응)

> **MVP 제외 항목**: 검색 기능, 댓글, 사용자 인증, 다크모드

---

## 구현 단계

1. **환경 설정**: Next.js 15 프로젝트 생성, Notion API 키 및 DB ID 환경변수 설정 (`.env.local`)
2. **Notion 연동**: `@notionhq/client`로 DB 쿼리 함수 작성, 응답 데이터를 TypeScript 타입으로 변환하는 유틸 함수 구현
3. **페이지 구현**: 홈(카드 그리드) → 목록(필터) → 상세(감상문) 순서로 화면 구현 및 shadcn/ui 컴포넌트 적용
