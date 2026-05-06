# 백엔드 API 문서

## 📍 API 위치
`app/api/`

## 🔗 엔드포인트

### 1. 챗봇 API
**경로**: `POST /api/chat`

**설명**: Gemini API를 활용한 AI 챗봇 엔드포인트. 작가 어시스턴트 역할을 수행합니다.

**요청 바디**:
```json
{
  "message": "사용자 메시지",
  "history": [
    {
      "role": "user",
      "content": "이전 사용자 메시지"
    },
    {
      "role": "assistant",
      "content": "이전 어시스턴트 응답"
    }
  ],
  "apiKey": "Google Gemini API Key"
}
```

**응답 예시**:
```json
{
  "reply": "어시스턴트 응답 메시지"
}
```

**에러 응답**:
- `400 Bad Request`: API key 누락
- `500 Internal Server Error`: 처리 중 오류

**기술 스택**:
- Google Gemini API 2.0 Flash
- Next.js Route Handlers
- TypeScript

---

### 2. 파일 업로드 API
**경로**: `POST /api/upload`

**설명**: 이미지 파일을 업로드하고 Base64로 변환하는 엔드포인트.

**요청**:
- Form Data
- Field name: `files` (multiple files 지원)
- File type: 이미지 파일 (jpg, png, webp 등)

**응답 예시**:
```json
{
  "images": [
    "data:image/webp;base64,iVBORw0KGgoAAAANS...",
    "data:image/webp;base64,iVBORw0KGgoAAAANS..."
  ]
}
```

**에러 응답**:
- `500 Internal Server Error`: 업로드 실패

**기술 스택**:
- FormData 처리
- Base64 인코딩
- Next.js Route Handlers

**주의**: 현재 Base64로 반환하고 있으며, 프로덕션에서는 클라우드 스토리지(AWS S3, GCS 등)로 저장 권장

---

## 🔄 프론트엔드와 백엔드 통신

### 챗봇 호출 예시
```typescript
// frontend/components/chatbot.tsx
const response = await fetch('/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    message: userMessage,
    history: conversationHistory,
    apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY
  })
})

const data = await response.json()
const reply = data.reply
```

### 파일 업로드 호출 예시
```typescript
// frontend/components/post-upload-form.tsx
const formData = new FormData()
formData.append('files', file)

const response = await fetch('/api/upload', {
  method: 'POST',
  body: formData
})

const data = await response.json()
const imageBase64 = data.images[0]
```

---

## 🚀 향후 마이그레이션 계획

### Python/FastAPI 마이그레이션

```
현재 구조:
app/
├── api/
│   ├── chat/route.ts
│   └── upload/route.ts
├── (frontend)/
└── ...

목표 구조:
backend/  (별도 리포지토리 - Python/FastAPI)
├── api/
│   ├── chat.py
│   └── upload.py
└── ...

frontend/ (현재 프로젝트)
├── app/(frontend)/
├── components/
└── ...
```

### 마이그레이션 체크리스트
- [ ] Python/FastAPI 백엔드 프로젝트 생성
- [ ] API 엔드포인트 Python으로 재구현
- [ ] 데이터베이스 통합 (SQLAlchemy/Alembic)
- [ ] 인증 시스템 추가 (JWT/OAuth)
- [ ] CORS 설정
- [ ] Docker 컨테이너화
- [ ] CI/CD 파이프라인 구성
- [ ] app/api 폴더 제거 (프론트엔드 영역만 유지)

---

## 📊 API 통계

| 항목 | 값 |
|------|-----|
| 현재 엔드포인트 | 2개 |
| 언어 | TypeScript |
| 프레임워크 | Next.js |
| 상태 | 활성 |
| 마이그레이션 예정 | Python/FastAPI |

---

## 🔐 보안 고려사항

1. **API Key 관리**
   - 환경 변수에서 로드
   - 클라이언트 사이드에서 직접 노출 금지
   - 백엔드에서만 사용

2. **파일 업로드**
   - 파일 크기 제한 필요
   - 파일 형식 검증 필요
   - 안티바이러스 스캔 권장

3. **CORS**
   - 허용된 도메인 명시
   - 크레덴셜 전송 설정

---

## 📝 개발 가이드

새로운 API 엔드포인트 추가 시:

1. `app/api/[기능명]/route.ts` 파일 생성
2. `POST`, `GET` 등 필요한 메서드 구현
3. `NextRequest`, `NextResponse` 사용
4. 타입스크립트 타입 정의
5. 에러 핸들링 구현
6. 이 문서에 추가 사항 기록

예시:
```typescript
// app/api/example/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // 비즈니스 로직
    
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    )
  }
}
```

