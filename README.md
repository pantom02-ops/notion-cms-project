# 북로그 (Booklog)

Notion을 CMS로 활용한 개인 독서 기록 블로그입니다. Notion 데이터베이스에 책을 기록하면 웹사이트에 자동으로 반영됩니다.

## 주요 기능

- **독서 목록**: 완독한 책을 카드 형태로 표시 (제목, 저자, 별점, 한줄평)
- **책 상세 페이지**: 상세 감상문 및 인상 깊은 인용구 표시
- **독서 통계**: 연도별/장르별 독서 수 및 평균 별점 시각화
- **장르 필터**: 소설, 자기계발, 기술, 에세이 등 장르별 필터링

## 기술 스택

- **Frontend**: Next.js 15, TypeScript
- **CMS**: Notion API (`@notionhq/client`)
- **Styling**: Tailwind CSS, shadcn/ui
- **Icons**: Lucide React

## 시작하기

### 1. 패키지 설치

```bash
npm install
```

### 2. 환경변수 설정

`.env.local` 파일을 생성하고 아래 값을 입력합니다.

```env
NOTION_TOKEN=your_notion_integration_token
NOTION_DATABASE_ID=your_notion_database_id
```

- `NOTION_TOKEN`: [Notion Integrations](https://www.notion.so/my-integrations)에서 생성한 Internal Integration Token
- `NOTION_DATABASE_ID`: 연결할 Notion 데이터베이스 URL의 ID 부분

### 3. Notion 데이터베이스 구조

아래 속성으로 Notion 데이터베이스를 구성하세요.

| 필드명 | 타입 | 설명 |
|--------|------|------|
| `title` | Title | 책 제목 |
| `author` | Rich Text | 저자명 |
| `cover` | Files & Media | 책 표지 이미지 |
| `rating` | Number | 별점 (1~5) |
| `genre` | Select | 장르 |
| `status` | Select | 독서 상태 (완독 / 읽는 중 / 읽고 싶음) |
| `summary` | Rich Text | 한줄 감상평 |
| `review` | Rich Text | 상세 감상문 |
| `quotes` | Rich Text | 인상 깊은 인용구 |
| `finished_at` | Date | 완독 날짜 |
| `published` | Checkbox | 웹 공개 여부 |

### 4. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 프로젝트 구조

```
src/
├── app/
│   ├── books/
│   │   ├── [id]/page.tsx    # 책 상세 페이지
│   │   └── page.tsx         # 독서 목록 페이지
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx             # 홈 (최근 독서 + 통계)
├── components/
│   └── ui/                  # shadcn/ui 컴포넌트
└── lib/
    ├── notion.ts            # Notion API 연동
    └── utils.ts
docs/
└── PRD.md                   # 제품 요구사항 문서
```

## 빌드

```bash
npm run build
```
