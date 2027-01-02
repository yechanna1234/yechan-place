/* 예찬플레이스 v1.3.0 — PWA 서비스 워커 (오프라인 앱 셸 캐시)
   · 앱 셸(HTML·CSS·JS·아이콘)만 미리 캐시해 오프라인에서도 열려요.
   · Supabase / Groq / NEIS 같은 외부 API 응답과 요청 URL(키 포함)은 캐시하지 않아요.
   · 일기 평문·API 키 같은 민감정보는 서비스 워커 캐시에 저장하지 않아요. (일기는 암호문만, 키는 요청 URL 밖 헤더) */
const CACHE = 'yp-shell-v1.3.0';
const SHELL = [
  './', 'index.html', 'config.js', 'manifest.webmanifest',
  'css/base.css', 'css/bento.css', 'css/app.css',
  'js/data.js',
  'js/lib/core.js', 'js/lib/todo.js', 'js/lib/crypto.js', 'js/lib/neis.js', 'js/lib/groq.js', 'js/lib/poses.js', 'js/lib/gym.js', 'js/lib/quiz.js', 'js/lib/misc.js', 'js/lib/supabase.js',
  'js/app-core.js', 'js/app-pose.js', 'js/app-views.js', 'js/app-views-study.js', 'js/app-views-gym.js', 'js/app-views-settings.js', 'js/app-events.js', 'js/app-init.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png', 'icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())
  );
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // 외부 API(Supabase, NEIS, Groq 등)는 서비스 워커가 가로채지 않고 브라우저 기본 처리(네트워크)로 둔다 → 캐시에 남지 않음
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put('index.html', copy)).catch(() => {});
        return res;
      }).catch(() => caches.match('index.html').then((r) => r || caches.match('./')))
    );
    return;
  }
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => {
      if (hit) {
        // 캐시 히트 시에도 백그라운드에서 최신 파일로 갱신 시도 (다음 오프라인 대비)
        fetch(req).then((res) => { if (res && res.ok) caches.open(CACHE).then((c) => c.put(req, res.clone())).catch(() => {}); }).catch(() => {});
        return hit;
      }
      return fetch(req).then((res) => {
        if (res && res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {}); }
        return res;
      }).catch(() => new Response('', { status: 504, statusText: 'offline' }));
    })
  );
});
