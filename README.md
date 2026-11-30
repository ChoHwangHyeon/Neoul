# 너울 (족구 팀 짜기)

회원은 **보기만**, 집행부는 **비밀번호로 로그인해서 수정**하는 구조예요.
데이터는 Neon(Postgres)에 저장되고, PC를 켜둘 필요가 없어요.

## 폴더 구조
- `public/index.html` : 화면
- `api/state.js` : 명단 읽기(누구나) / 저장(집행부만)
- `api/login.js` : 집행부 비밀번호 확인
- `api/_db.js` : DB 연결 + 비밀번호 검사
- `package.json`, `vercel.json`

## 배포 순서
1. GitHub 저장소에 위 구조 그대로 올려요. (기존 루트의 `index.html`, `players.json`은 삭제)
2. Vercel 프로젝트의 **Storage → Neon (Postgres)** 를 연결해요. (`DATABASE_URL` 자동 등록)
3. **Settings → Environment Variables** 에 `ADMIN_PASSWORD` 를 추가해요.
4. **Deployments → 최신 배포 → Redeploy** 로 반영해요.
