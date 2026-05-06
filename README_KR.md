# 🎨 Writer Portfolio - 프로젝트 가이드

> **상태**: ✅ 백엔드와 프론트엔드 분리 완료

## 📋 빠른 시작

```bash
# 종속성 설치
pnpm install

# 개발 서버 시작
pnpm dev

# 브라우저에서 열기
# http://localhost:3000
```

---

## 🏗️ 프로젝트 구조

### 폴더 체계

```
project-root/
│
├── 📁 app/                    ← Next.js App Router
│   ├── 📁 (frontend)/         ← [프론트엔드] 사용자 페이지
│   │   ├── 📄 page.tsx        └─ 메인 홈페이지 (/)
│   │   ├── 📁 illustration/   └─ 일러스트 갤러리
│   │   ├── 📁 novel/          └─ 웹소설 연재
│   │   ├── 📁 profile/        └─ 작가 프로필
│   │   ├── 📁 sns/            └─ SNS 게시물
│   │   └── 📁 webtoon/        └─ 웹툰 연재
│   │
│   ├── 📁 api/                ← [백엔드] REST API
│   │   ├── 📁 chat/           └─ 챗봇 API
│   │   └── 📁 upload/         └─ 파일 업로드 API
│   │
│   ├── 📄 layout.tsx          ← 루트 레이아웃
│   └── 📄 globals.css         ← 전역 스타일
│
├── 📁 components/             ← [프론트엔드] UI 컴포넌트
│   ├── 📁 ui/                 └─ shadcn/ui 기본 컴포넌트
│   ├── 📄 sidebar.tsx
│   ├── 📄 chatbot.tsx
│   ├── 📄 post-upload-form.tsx
│   └── ...
│
├── 📁 hooks/                  ← [프론트엔드] 커스텀 훅
│   └── 📄 use-toast.ts
│
├── 📁 lib/                    ← [공유] 유틸리티
│   ├── 📄 store.ts            └─ Zustand 상태 관리
│   └── 📄 utils.ts            └─ 유틸리티 함수
│
├── 📁 public/                 ← [프론트엔드] 정적 파일
├── 📁 styles/                 ← [프론트엔드] 스타일 시트
│
├── 📄 STRUCTURE.md            ← 📌 구조 상세 문서
├── 📄 API.md                  ← 📌 API 문서
├── .env.frontend.example      ← 프론트엔드 환경 변수 예시
├── .env.backend.example       ← 백엔드 환경 변수 예시
│
├── 📄 package.json
├── 📄 tsconfig.json
├── 📄 next.config.mjs
└── 📄 postcss.config.mjs
```

---

## 🎯 영역별 역할

### 🎨 프론트엔드 (Frontend)

**위치**: `app/(frontend)/` + `components/` + `hooks/`

**담당**:
- ✅ 사용자 인터페이스 (UI/UX)
- ✅ 페이지 렌더링 (Next.js Pages)
- ✅ 상태 관리 (Zustand)
- ✅ 클라이언트 사이드 로직

**주요 파일**:
- `app/(frontend)/page.tsx` - 메인 홈페이지
- `app/(frontend)/*/page.tsx` - 각 섹션 페이지
- `components/` - 재사용 가능한 UI 컴포넌트
- `lib/store.ts` - 전역 상태 관리

---

### 🔧 백엔드 (Backend)

**위치**: `app/api/`

**담당**:
- ✅ REST API 엔드포인트
- ✅ 비즈니스 로직 처리
- ✅ 외부 API 통합 (Google Gemini)

**현재 API 엔드포인트**:
1. `POST /api/chat` - AI 챗봇
2. `POST /api/upload` - 파일 업로드

**기술 스택**:
- Next.js Route Handlers (TypeScript)
- Google Gemini API 2.0 Flash

---

### 📦 공유 리소스 (Shared)

**위치**: `lib/`

**포함**:
- 공유 유틸리티 함수
- 전역 상태 관리 (Zustand)
- 타입 정의 (TypeScript)

---

## 📚 문서

| 문서 | 설명 |
|------|------|
| [STRUCTURE.md](./STRUCTURE.md) | 📌 **프로젝트 상세 구조 및 라우팅** |
| [API.md](./API.md) | 📌 **백엔드 API 문서** |
| [.env.frontend.example](./.env.frontend.example) | 프론트엔드 환경 변수 예시 |
| [.env.backend.example](./.env.backend.example) | 백엔드 환경 변수 예시 |

---

## 🚀 개발 워크플로우

### 페이지 추가하기

새로운 페이지를 추가하려면:

```bash
# 1. 새 폴더 생성
app/(frontend)/new-page/

# 2. page.tsx 생성
app/(frontend)/new-page/page.tsx

# 3. 작성
export default function NewPage() {
  return <div>New Page</div>
}

# 4. 라우트 확인
# URL: /new-page
```

### API 엔드포인트 추가하기

새로운 API를 추가하려면:

```bash
# 1. 새 폴더 생성
app/api/newfeature/

# 2. route.ts 생성
app/api/newfeature/route.ts

# 3. 작성
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  const body = await request.json()
  // 로직 구현
  return NextResponse.json({ success: true })
}

# 4. 호출
# URL: /api/newfeature
```

---

## 🔗 프론트엔드 ↔️ 백엔드 통신 예시

### 요청 보내기 (프론트엔드)

```typescript
// components/chatbot.tsx - 챗봇 메시지 전송
const response = await fetch('/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: userInput,
    history: conversationHistory,
    apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY
  })
})

const data = await response.json()
console.log(data.reply)
```

### 파일 업로드 (프론트엔드)

```typescript
// components/post-upload-form.tsx
const formData = new FormData()
formData.append('files', imageFile)

const response = await fetch('/api/upload', {
  method: 'POST',
  body: formData
})

const { images } = await response.json()
```

---

## 🔐 환경 변수 설정

### 프론트엔드 (.env.local)

```
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_GEMINI_API_KEY=your-gemini-api-key
```

### 백엔드 (.env.local)

```
# 현재는 없음 (향후 추가)
```

---

## 📊 기술 스택

| 계층 | 기술 | 버전 |
|------|------|------|
| **Framework** | Next.js | 14+ |
| **언어** | TypeScript | 5+ |
| **UI** | React | 18+ |
| **스타일** | Tailwind CSS | 3+ |
| **컴포넌트** | shadcn/ui | Latest |
| **상태 관리** | Zustand | 5+ |
| **외부 API** | Google Gemini | 2.0 Flash |
| **패키지 매니저** | pnpm | 8+ |

---

## 🎯 향후 계획

### 우선순위 1: 백엔드 분리
- [ ] Python/FastAPI 백엔드 프로젝트 생성
- [ ] API 엔드포인트 마이그레이션
- [ ] 데이터베이스 통합

### 우선순위 2: 배포 최적화
- [ ] Docker 컨테이너화
- [ ] GitHub Actions CI/CD
- [ ] 환경 분리 (개발/스테이징/운영)

### 우선순위 3: 기능 개선
- [ ] 사용자 인증 시스템
- [ ] 게시물 관리 기능
- [ ] 댓글/피드백 시스템

---

## 💡 개발 팁

### 상태 관리 사용하기

```typescript
// lib/store.ts
import { create } from 'zustand'

const useAppStore = create((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
}))

// 컴포넌트에서 사용
import { useAppStore } from '@/lib/store'

export function Component() {
  const { count, increment } = useAppStore()
  return <button onClick={increment}>Count: {count}</button>
}
```

### UI 컴포넌트 추가하기

```bash
# shadcn/ui 컴포넌트 추가
pnpx shadcn-ui@latest add [component-name]

# 예: 
pnpx shadcn-ui@latest add button
pnpx shadcn-ui@latest add dialog
```

---

## 🐛 문제 해결

### 개발 서버가 실행되지 않는 경우

```bash
# 1. 캐시 삭제
rm -rf .next

# 2. node_modules 재설치
pnpm install

# 3. 다시 시작
pnpm dev
```

### import 경로 오류

Next.js에서 `@/` 경로를 사용하세요:
```typescript
// ❌ 잘못된 방식
import Component from '../../../components/Component'

// ✅ 올바른 방식
import Component from '@/components/Component'
```

---

## 📞 지원

문제가 발생하면:
1. [STRUCTURE.md](./STRUCTURE.md) - 전체 구조 확인
2. [API.md](./API.md) - API 문서 확인
3. Next.js 공식 문서: https://nextjs.org/docs

---

**마지막 업데이트**: 2026년 4월 15일
**상태**: ✅ 백엔드/프론트엔드 분리 완료

