/* 🍉 과일 머지 v10.4 (✨ 2027 새해 스페셜 UR 2종 #59·#60 추가 — 🛳️ 햇살 요트 캐빈 · 실크 파자마 · 🧧 새해 페스티벌 · 크림슨 여신 (540×960 WebP q88 assets · 정적 UR · 카드 58장 → 60장 · 관리자 60장) · 🍉 과일 머지 v10.3 (✨ 소프트 글래머 UR 15장 v10.3 2D 셀 애니 상향 피라미드 재촬영 — 540×960 WebP q88 data URI · 🎬 LIVE 6종 AI 재생성 — ch_valk·ch_bunny·ch_encore·ch_5·ch_10·ch_15 · v10.1 정지 카드 기준 3초 LIVE · 🎨 38장 역동 구도 재촬영 — 유지 5장(ch_rashguard·ch_santorini·ch_maid_tea·ch_maid_parlor·ch_pool) 제외 38장 전면 교체 · 2D 셀 애니 · 줌인 로우/하이 앵글 · 🔑 비밀 관리자 미리보기 모드 — 타이틀 3초 5연속 탭 → PIN 2690 · 세션 메모리 전용 · 60장 임시 해금 · 카드 ID 배지 · 실제 저장값 무변 · 🎬 2D 셀 애니 리뉴얼 43장 + 스마트 1.35x 줌인 · 🌸 여신 화보 전용 — 남신 제거 · 📱 Android 뒤로가기 popstate 가드 · ✨ 소프트 글래머 UR 15종 — 1기 8 LIVE + 2기 5 LIVE + 정적 UR 2 · 🔥 하드코어 챌린지 모드 — 60초 상한 · 아이템 제한 · 앵두 ×1.5 · 🇨🇳 치파오 해금 완화 · 👑 여신 R~UR 10장 마스터 바디 2.5D 리마스터 — f_1~f_10 전면 교체 · ☕ 티 살롱 메이드 UR · 🕯️ 앤틱 팔러 메이드 UR — 2.5D 반실사 정적 고해상도 UR 2종 · 👑 스페셜 · 마스터 쇼케이스 9종 · 🔥 화보 파바방 3종 풀콤보 — 콤보 팝 카드 · 스테이지업 화보 슬래시 · 피버 워터마크 · ✨ 화보 연출 ON/OFF · 🌈 점수별 8단계 스테이지 진화 — ST.1 스위트 모찌 카페 → ST.2 🌸 벚꽃 피크닉 → ST.3 🌊 에메랄드 리조트 → ST.4 💎 크리스탈 보석 → ST.5 🌅 산토리니 석양 → ST.6 ⚡ 사이버 네온 아레나 → ST.7 👑 로열 골드 팔레스 → ST.8 🌌 갤럭시 코스믹 EX · STAGE UP! 배너 · 스테이지별 머지 버스트 · 💎 AAA 리마스터 20장 · ⚡ LIVE 2D 화보 22종 · 👑 스페셜 · 마스터 쇼케이스 9종 · 🏆 세트 도감 보상) — Service Worker
 * - 셸(index.html·manifest.json·내비게이션)은 network-first로 최신 파일을 우선 받고, 오프라인일 때 캐시를 씁니다.
 * - 이미지·영상·아이콘(assets/*, icons/*)은 cache-first로 미리 받아 둔 파일을 바로 씁니다.
 * - 앱을 새로 배포할 때는 아래 CACHE_NAME 버전을 올려 주세요 (예: fruit-merge-v10-4).
 */
const CACHE_NAME = 'fruit-merge-v10-4';
const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './assets/app_icon.png',
  './assets/e_50k.jpg',
  './assets/e_100k.jpg',
  './assets/e_200k.jpg',
  './assets/e_500k.jpg',
  './assets/c_300k.jpg',
  './assets/c_400k.jpg',
  './assets/c_750k.jpg',
  './assets/c_1m.jpg',
  './assets/x_1500k.jpg',
  './assets/x_2m.jpg',
  './assets/x_3m.jpg',
  './assets/x_5m.jpg',
  './assets/x_10m.jpg',
  './assets/w_hanbok.jpg',
  './assets/w_kimono.jpg',
  './assets/w_qipao.jpg',
  './assets/w_aodai.jpg',
  './assets/w_chutthai.jpg',
  './assets/s_stripe.jpg',
  './assets/s_surfer.jpg',
  './assets/s_splash.jpg',
  './assets/ch_5.jpg',
  './assets/ch_5_live.mp4',
  './assets/ch_10.jpg',
  './assets/ch_10_live.mp4',
  './assets/ch_15.jpg',
  './assets/ch_15_live.mp4',
  './assets/ch_valk.jpg',
  './assets/ch_valk_live.mp4',
  './assets/ch_bunny.jpg',
  './assets/ch_bunny_live.mp4',
  './assets/ch_santorini.jpg',
  './assets/ch_santorini_live.mp4',
  './assets/ch_rashguard.jpg',
  './assets/ch_rashguard_live.mp4',
  './assets/ch_pool.jpg',
  './assets/ch_pool_live.mp4',
  './assets/ch_encore.jpg',
  './assets/ch_encore_live.mp4',
  './assets/ch_purple.jpg',
  './assets/ch_maid_tea.jpg',
  './assets/ch_maid_parlor.jpg',
  './assets/sg01_live.mp4',
  './assets/sg02_live.mp4',
  './assets/sg03_live.mp4',
  './assets/sg04_live.mp4',
  './assets/sg05_live.mp4',
  './assets/sg06_live.mp4',
  './assets/sg07_live.mp4',
  './assets/sg08_live.mp4',
  './assets/sg09_live.mp4',
  './assets/sg10_live.mp4',
  './assets/sg11_live.mp4',
  './assets/sg13_live.mp4',
  './assets/sg14_live.mp4',
  './assets/f_1.jpg',
  './assets/f_2.jpg',
  './assets/f_3.jpg',
  './assets/f_4.jpg',
  './assets/f_5.jpg',
  './assets/f_6.jpg',
  './assets/f_7.jpg',
  './assets/f_8.jpg',
  './assets/f_9.jpg',
  './assets/f_10.jpg',
  './assets/ny_cabin.webp',
  './assets/ny_festival.webp'
];
/* 새 버전 설치 중 미리 받을 때는 HTTP 캐시(max-age=600)보다 네트워크를 우선해 최신 파일을 받는다 */
const PRECACHE_REQUESTS = PRECACHE_URLS.map(function (url) {
  return new Request(url, { cache: 'reload' });
});

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function (cache) { return cache.addAll(PRECACHE_REQUESTS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(
          keys.filter(function (key) { return key !== CACHE_NAME; })
              .map(function (key) { return caches.delete(key); })
        );
      })
      .then(function () { return self.clients.claim(); })
  );
});

function isShellRequest(request, url) {
  if (request.mode === 'navigate') return true;
  const path = url.pathname;
  return path.endsWith('/') || path.endsWith('/index.html') || path.endsWith('/manifest.json');
}

self.addEventListener('fetch', function (event) {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  /* network-first: HTML 셸과 manifest */
  if (isShellRequest(request, url)) {
    event.respondWith(
      fetch(request).then(function (response) {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      }).catch(function () {
        return caches.match(request, { ignoreSearch: true }).then(function (cached) {
          return cached || caches.match('./index.html');
        });
      })
    );
    return;
  }

  /* cache-first: 이미지·영상·아이콘 등 정적 자산 */
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then(function (cached) {
      if (cached) return cached;

      return fetch(request).then(function (response) {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      }).catch(function () {
        return Response.error();
      });
    })
  );
});
