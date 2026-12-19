/**
 * Firebase 웹 앱 설정 파일 (이랑 스케줄 관리)
 *
 * [설정 방법]
 * 1. https://console.firebase.google.com 에서 프로젝트 생성
 * 2. 프로젝트 설정(톱니바퀴) > 일반 > 내 앱 > 웹 앱(</>) 추가
 * 3. 발급된 firebaseConfig 값을 아래에 붙여넣고 저장 후 GitHub에 push하세요.
 *
 * ※ 이 파일이 비어 있어도 앱 우측 상단 설정(⚙) 화면에서 직접 붙여넣어 연결할 수 있습니다.
 * ※ Firebase 웹 앱 설정값(apiKey 등)은 클라이언트 식별용 공개 정보입니다.
 */
window.IRANG_FIREBASE_CONFIG = {
  apiKey: "AIzaSyBSvQ9wMGG9cN_xeDzAew_GufniXOiW1yk",
  authDomain: "erang-351f3.firebaseapp.com",
  projectId: "erang-351f3",
  storageBucket: "erang-351f3.firebasestorage.app",
  messagingSenderId: "317850132790",
  appId: "1:317850132790:web:8f7713070c81e616011397"
};

// 기본 동기화 키 (4자 이상, 모든 기기가 같은 키로 자동 실시간 동기화됩니다)
window.IRANG_DEFAULT_SYNC_KEY = "erang-main-2026";
