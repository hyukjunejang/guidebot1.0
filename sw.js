const CACHE_NAME = "v6.5.1";
const APP_FILES = [
"./",
"./index.html",
"./manifest.webmanifest",
"./robot-avatar-192.png",
"./robot-avatar-512.png"
];

self.addEventListener("install", event => {
event.waitUntil(
caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES))
);
self.skipWaiting();
});

self.addEventListener("activate", event => {
event.waitUntil(
caches.keys().then(keys =>
Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))
)
);
self.clients.claim();
});

self.addEventListener("fetch", event => {
const request = event.request;
const url = new URL(request.url);

// 외부 사이트 및 Google Apps Script 요청은 캐시하지 않습니다.
if (url.origin !== self.location.origin || request.method !== "GET") return;

// HTML 및 매니페스트는 네트워크 우선(실패 시 캐시)으로 최신 버전 반영을 보장합니다.
const isDocOrManifest =
request.mode === "navigate" ||
url.pathname.endsWith("/index.html") ||
url.pathname.endsWith("/manifest.webmanifest");

if (isDocOrManifest) {
event.respondWith(
fetch(request)
.then(response => {
if (response && response.ok) {
const copy = response.clone();
caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
}
return response;
})
.catch(() => caches.match(request))
);
return;
}

event.respondWith(
caches.match(request).then(cached => {
if (cached) return cached;
return fetch(request).then(response => {
if (response && response.ok) {
const copy = response.clone();
caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
}
return response;
});
})
);
});
