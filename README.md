# 너울 (족구 팀 짜기) - Vercel 배포 안내

회원은 **보기만**, 총무는 **비밀번호로 로그인해서 수정**하는 구조예요.
선수 명단·참석 체크·팀 결과는 DB(Neon Postgres)에 저장돼서 모든 회원이 같은 화면을 봅니다.

## 폴더 구조
- `public/index.html` : 화면
- `api/state.js`  : 명단 읽기(누구나) / 저장(총무만)
- `api/login.js`  : 총무 비밀번호 확인
- `api/_db.js`    : DB 연결 + 비밀번호 검사
- `package.json`, `vercel.json`

## 배포 순서
1. GitHub에서 새 저장소(Private 권장)를 만들고 이 폴더의 파일을 그대로 올려요.
2. https://vercel.com 에 GitHub 계정으로 가입 → **Add New → Project** → 방금 만든 저장소 선택 → **Deploy**.
   (Framework Preset은 `Other` 그대로 두면 돼요.)
3. 배포된 프로젝트에서 **Storage(또는 Marketplace) → Neon (Postgres)** 를 추가하고 프로젝트에 연결해요.
   → `DATABASE_URL` 환경변수가 자동으로 등록돼요.
4. **Settings → Environment Variables** 에서 `ADMIN_PASSWORD` 를 추가해요. (총무 비밀번호, 길고 어렵게)
5. **Deployments → 최신 배포 → Redeploy** 로 환경변수를 반영해요.
6. 나온 주소(`xxxx.vercel.app`)를 단톡방에 공유해요.

## 사용법
- 회원: 링크만 열면 명단과 오늘 팀 결과를 볼 수 있어요. (15초마다 자동 새로고침)
- 총무: 화면 오른쪽 위 **🔒 총무 로그인** → 비밀번호 입력 → 선수 등록·참석 체크·팀 나누기 가능.
  팀을 나누면 결과가 저장돼서 회원 화면에도 바로 보여요.

## 주의
- 비밀번호는 서버(`ADMIN_PASSWORD`)에서만 확인해요. 코드에 직접 적지 마세요.
- Vercel Hobby(무료)는 비영리·개인용으로만 쓸 수 있어요.
- 처음 접속하면 DB 테이블은 자동으로 만들어져요.
