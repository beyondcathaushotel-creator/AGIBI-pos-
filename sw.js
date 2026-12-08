// เปลี่ยนเลขรุ่นทุกครั้งที่แก้โค้ดแล้วอัปขึ้นเว็บใหม่ เช่น pos-v4, pos-v5
const CACHE = "pos-v3";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "./index.html", "./manifest.json"])));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

// ใช้ของในเครื่องก่อน ถ้าไม่มีค่อยโหลดจากเน็ต แล้วเก็บไว้ (รวมฟอนต์) เผื่อเน็ตหลุด
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok || res.type === "opaque") {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
    }
    return res;
  })));
});
