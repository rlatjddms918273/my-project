# 프로젝트 구조 - 백엔드와 프론트엔드 분리

## 📂 전체 구조

```
project/
├── app/
│   ├── (frontend)/          ← 프론트엔드 라우트 (UI 페이지)
│   │   ├── page.tsx         # 메인 홈페이지 (/)
│   │   ├── illustration/    # 일러스트 갤러리
│   │   ├── novel/           # 웹소설 연재
│   │   ├── profile/         # 작가 프로필
│   │   ├── sns/             # SNS 게시물
│   │   └── webtoon/         # 웹툰 연재
│   │
│   ├── api/                 ← 백엔드 API 라우트
│   │   ├── chat/           # 챗봇 API (/api/chat)
│   │   └── upload/         # 파일 업로드 API (/api/upload)
│   │
│   ├── layout.tsx           # 루트 레이아웃 (모든 페이지 공통)
│   └── globals.css          # 전역 스타일
│
├── components/              ← 공유 UI 컴포넌트
│   ├── ui/                 # shadcn UI 컴포넌트
│   ├── sidebar.tsx         # 사이드바
│   ├── chatbot.tsx         # 챗봇 컴포넌트
│   └── ...
│
├── hooks/                   ← 커스텀 React 훅
│   └── use-toast.ts
│
├── lib/                     ← 유틸리티 함수
│   ├── store.ts            # Zustand 상태 관리
│   └── utils.ts
│
├── public/                  ← 정적 파일
├── styles/                  ← 스타일 시트
│
├── package.json             ← 의존성 관리
├── tsconfig.json            ← TypeScript 설정
├── next.config.mjs          ← Next.js 설정
└── STRUCTURE.md             ← 이 파일
```

## 🎨 프론트엔드 (Frontend)

**위치**: `app/(frontend)/`

### 라우트 맵
- `/` - 메인 홈페이지
- `/illustration` - 일러스트 갤러리
- `/novel` - 웹소설 연재
- `/profile` - 작가 프로필 + AI 챗봇
- `/sns` - SNS 게시물
- `/webtoon` - 웹툰 연재

### 구성 요소
- **UI 컴포넌트**: `components/ui/` (shadcn/ui 기반)
- **페이지 컴포넌트**: `app/(frontend)/*/page.tsx`
- **레이아웃**: `app/layout.tsx` (루트 레이아웃, 모든 페이지에 적용)
- **상태 관리**: `lib/store.ts` (Zustand)
- **커스텀 훅**: `hooks/`

---

## 🔧 백엔드 (Backend)

**위치**: `app/api/`

### API 엔드포인트
- `POST /api/chat` - 챗봇 API (메시지 처리)
- `POST /api/upload` - 파일 업로드 API

### 기술 스택
- **프레임워크**: Next.js API Routes (Route Handlers)
- **언어**: TypeScript
- **현재 상태**: Node.js 기반 API

### 향후 계획
- Python/FastAPI로 마이그레이션 예정
- 별도의 Backend 리포지토리로 분리 예정

---

## 📦 공유 리소스 (Shared)

### 컴포넌트
- `components/` - 모든 페이지에서 사용할 수 있는 UI 컴포넌트
- `components/ui/` - shadcn UI로 생성된 기본 컴포넌트

### 유틸리티
- `lib/utils.ts` - 공유 유틸리티 함수
- `lib/store.ts` - Zustand 상태 관리 저장소
- `hooks/` - 커스텀 React 훅

### 스타일
- `app/globals.css` - 전역 스타일
- `styles/` - 추가 스타일 파일
- `postcss.config.mjs` - PostCSS 설정 (Tailwind CSS)

---

## 🚀 개발 명령어

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 운영 서버 시작
npm start

# 린트 검사
npm run lint
```

---

## 📝 파일별 역할

| 파일/폴더 | 역할 | 타입 |
|---------|-----|-----|
| `app/(frontend)/` | 모든 UI 페이지 라우트 | Frontend |
| `app/api/` | REST API 엔드포인트 | Backend |
| `components/` | 재사용 가능한 UI 컴포넌트 | Frontend |
| `components/ui/` | shadcn UI 기본 컴포넌트 | Frontend |
| `lib/store.ts` | Zustand 상태 관리 | Frontend |
| `lib/utils.ts` | 공유 유틸리티 | Shared |
| `hooks/` | 커스텀 React 훅 | Frontend |
| `public/` | 정적 파일 (이미지, 폰트 등) | Frontend |

---

## 🔗 라우팅 규칙 (Next.js Route Groups)

- `(frontend)` 폴더는 **라우트 그룹**입니다.
- **URL에 나타나지 않습니다** (괄호 생략됨)
- 구조적 재구성 시에만 필요합니다.

**예:**
- `app/(frontend)/page.tsx` → URL: `/`
- `app/(frontend)/profile/page.tsx` → URL: `/profile`
- `app/api/chat/route.ts` → URL: `/api/chat`

---

## 🎯 Next Steps (향후 계획)

1. **백엔드 분리**: Python/FastAPI 기반 별도 리포지토리로 이동
2. **환경 변수 분리**: `.env.frontend`와 `.env.backend` 분리
3. **Monorepo 구성**: Turborepo 등을 활용한 멀티 패키지 관리
4. **Docker 컨테이너화**: Frontend와 Backend 독립적 배포

