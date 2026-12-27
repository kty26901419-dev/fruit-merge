# 🍉 과일 머지 v7.1 PWA

`과일 머지` v7.1 미니앱을 휴대폰에 앱처럼 설치해 놀 수 있게 만든 독립 실행형 웹앱(PWA)입니다. 피클 앱 없이 아무 모바일 브라우저에서나 열 수 있습니다.

- 배포 주소: <https://kty26901419-dev.github.io/fruit-merge/>
- 저장소: <https://github.com/kty26901419-dev/fruit-merge>

## 폴더 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 게임 본체 (v7.1, 20장 화보 카드 + 스페셜 앙콜 4장·사이버 UR 4장·특수 과일·돌발 미션·4스킨 포함 단일 HTML) |
| `manifest.json` | 앱 이름·아이콘·테마 색상 등 PWA 설치 정보 |
| `sw.js` | Service Worker — 셸은 network-first, 이미지·아이콘은 cache-first (`CACHE_NAME = fruit-merge-v7-2`) |
| `assets/` | `app_icon.png`, 화보 카드 `f_1~10.jpg`·`m_1~10.jpg`, 스페셜 앙콜 `e_50k~e_500k.jpg`·사이버 UR `c_300k/c_400k/c_750k/c_1m.jpg` (29개) |
| `icons/` | `icon-192.png`, `icon-512.png` (2단 모찌 앱 아이콘) |
| `.nojekyll` | GitHub Pages에서 Jekyll 처리 없이 그대로 서빙 |

## 휴대폰에 설치하기

- **안드로이드 Chrome**: 위 주소를 연 뒤 주소창 옆 설치 아이콘 또는 메뉴(⋮) → **앱 설치** / **홈 화면에 추가**
- **아이폰 Safari**: 공유 → **홈 화면에 추가**
- 설치하면 주소창 없이 전체 화면(standalone)으로 열리고, 한 번 연 뒤에는 인터넷이 끊겨도 미리 받아 둔 파일로 열립니다.

## 참고

- 최고 점수·도감·화보 해금 기록은 이 브라우저의 `localStorage`에만 저장됩니다(서버 전송 없음). 피클 미니앱 안의 기록과는 별도로 시작합니다.
- 게임을 수정해 다시 배포할 때는 `sw.js`의 `CACHE_NAME` 버전을 올려 주세요. 이미 설치된 PWA는 새 버전을 받으려면 한 번 새로고침하거나 다시 열면 됩니다.
