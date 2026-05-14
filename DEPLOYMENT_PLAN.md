# 문제 분석 및 수정 계획

## 현재 구조의 문제점

### 1. **혼합된 배포 구조**
- `.next` 폴더: Next.js 빌드 산출물 (실제 서버가 사용)
- `dist` 폴더: 복제된 빌드 산출물 (불필요, 혼란 야기)
- 두 개가 공존하면서 어느 것을 배포할지 불명확

### 2. **Next.js API 라우트 사용 중**
- `app/api/chat` 및 `app/api/upload` 존재
- 이는 Node.js 서버 런타임이 필수 (정적 export 불가)
- Next.js의 내장 서버(`npm start`)가 필요

### 3. **환경변수 미처리**
- PORT, HOST, RENDER_EXTERNAL_URL 미설정
- 로컬과 Render 환경의 포트 불일치 가능성

### 4. **메모리 저장소 문제**
- Zustand + localStorage (브라우저 저장소)
- 서버 재시작 시 모든 게시물 데이터 소실
- 프로덕션 환경에서 작동 불가

### 5. **Build/Start 명령어 문제**
- Render: `npm install` + `npm start` 고정
- 현재 package.json 설정은 맞지만, dist 폴더 위치가 불명확

### 6. **정적 파일 경로 불일치**
- 빌드 후 `.next` 폴더의 실제 구조와 서버 기대값 확인 필요

## 수정 계획

### 단계 1: 배포 폴더 정리
- `dist` 폴더 제거 (혼란 제거)
- 루트의 `.next` + `package.json` + `package-lock.json`만 사용
- Render Root Directory를 루트로 설정

### 단계 2: 환경변수 처리
- `.env.production` 생성
- PORT, NODE_ENV 설정
- next.config.mjs에서 환경변수 로드

### 단계 3: 메모리 저장소 전환
- Zustand localStorage → 파일 기반 저장소
- `data/` 폴더에 JSON 파일로 저장
- 서버 재시작 후에도 데이터 유지

### 단계 4: 로컬 테스트
- `npm run build` 성공 확인
- `npm start` 실행 후 http://localhost:3000 접속 확인
- API 라우트 작동 확인

### 단계 5: 배포 설정 문서화
- Render 설정값 명확화
- 배포 전 체크리스트 작성
