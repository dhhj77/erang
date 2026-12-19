# 이랑 스케줄 관리 (Firebase 실시간 동기화 + GitHub Pages)

일정, 입출금, 일기(사진 첨부), 월별 카드 사용내역을 한눈에 관리하는 웹 앱입니다.  
**Firebase Firestore** 실시간 동기화와 **GitHub Pages** 자동 배포가 미리 구성되어 있습니다.

---

## 파일 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 메인 앱 (UI + 로컬 저장 + Firebase Firestore 실시간 동기화) |
| `firebase-config.js` | Firebase 웹 앱 설정값 및 기본 동기화 키 입력 파일 |
| `firestore.rules` | Firebase Firestore 보안 규칙 (복사해서 콘솔에 적용) |
| `.nojekyll` | GitHub Pages 정적 파일 직접 배포 설정 |

---

## 1단계: GitHub 저장소 연결 & GitHub Pages 배포

1. 원격 저장소 연결 및 푸시:
   ```bash
   cd ~/Desktop/이랑
   git remote add origin https://github.com/dhhj77/erang.git
   git push -u origin main
   ```
2. GitHub 저장소 페이지에서 **Settings → Pages**로 이동합니다.
   - **Build and deployment → Source**를 **Deploy from a branch**로 선택합니다.
   - **Branch**를 **`main`** / **`/ (root)`** 로 선택하고 **Save**를 클릭합니다.
3. 1~2분 뒤 아래 주소로 PC·모바일 어디서든 접속할 수 있으며, 이후 `main`에 push할 때마다 자동 배포됩니다:
   - `https://dhhj77.github.io/erang/`

---

## 2단계: Firebase Firestore 실시간 동기화 연결

1. [Firebase 콘솔](https://console.firebase.google.com)에서 **프로젝트 추가**를 클릭해 새 프로젝트를 생성합니다.
2. 좌측 메뉴 **빌드 → Firestore Database → 데이터베이스 만들기** 클릭:
   - 위치: `asia-northeast3 (Seoul)` 권장
   - 시작 모드: 아무 모드나 선택 후 생성
3. 생성된 Firestore 상단 **규칙(Rules)** 탭으로 이동해, 이 프로젝트의 `firestore.rules` 내용을 그대로 붙여넣고 **게시**를 클릭합니다:
   ```text
   rules_version = '2';

   service cloud.firestore {
     match /databases/{database}/documents {
       match /irang_spaces/{syncKey}/{subcollection}/{docId} {
         allow read, write: if syncKey.size() >= 4
                            && (subcollection == 'items' || subcollection == 'cards');
       }
     }
   }
   ```
4. 좌측 상단 **프로젝트 설정(톱니바퀴) → 일반 → 내 앱 → 웹 앱(`</>`) 추가**를 클릭해 앱을 등록하고, 화면에 표시되는 `firebaseConfig` 코드를 복사합니다.
5. 아래 **두 가지 방법 중 편한 방법**으로 연결하세요:

### 방법 A. `firebase-config.js`에 저장 (권장 — 모든 기기 자동 연결)
`firebase-config.js` 파일에 복사한 값을 넣고 나만의 동기화 키(`IRANG_DEFAULT_SYNC_KEY`, 4자 이상)를 지정한 뒤 GitHub에 푸시합니다:
```bash
git add firebase-config.js
git commit -m "chore: Firebase 설정 연결"
git push
```
이후 GitHub Pages 주소로 접속하는 모든 PC·스마트폰이 자동으로 실시간 동기화됩니다.

### 방법 B. 앱 설정 화면에서 바로 붙여넣기
1. 앱 우측 상단의 **`로컬` 배지** 또는 **설정(⚙)** 아이콘을 클릭합니다.
2. **동기화 키** (4자 이상, 예: `irang-2026-secret`)와 복사한 **`firebaseConfig` 코드 그대로**를 붙여넣고 **연결 및 저장**을 누릅니다.
3. 다른 기기(스마트폰 등)에는 설정 화면의 **다른 기기 자동 연결 링크 복사** 버튼을 눌러 링크를 보내 열면 즉시 동기화됩니다.

---

## 참고 사항

- **오프라인 안전**: 모든 데이터는 브라우저 `localStorage`에도 함께 저장되므로 Firebase 연결 전에도 바로 사용할 수 있습니다.
- **첫 연결 시 데이터 보호**: 로컬에 이미 기록해둔 데이터가 있는 상태에서 빈 클라우드 공간에 처음 연결하면 기존 로컬 데이터가 자동으로 클라우드에 업로드됩니다.
- **보안 팁**: 로그인 없이 동기화 키로 구분하는 방식이므로, `irang-main` 같은 기본값 대신 본인만 아는 추측하기 어려운 동기화 키(예: `irang-94k2-private`)를 사용하는 것을 권장합니다.
