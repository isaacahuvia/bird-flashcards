/* Keeps the app itself available offline. Photos and recordings are stored separately by the page
   (cache "bf-media-v1"); this worker leaves that cache alone and never touches API requests. */
const SHELL = "bf-shell-v22";
const FONTS = "bf-fonts-v2";
const SHELL_FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(SHELL_FILES.map(f => new Request(f, { cache:"no-cache" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => (k.startsWith("bf-shell-") && k !== SHELL) || (k.startsWith("bf-fonts-") && k !== FONTS)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request; if(req.method !== "GET") return;
  const url = new URL(req.url);
  // App files: network first so updates arrive at once, but never wait more than 3 seconds. A network that is
  // connected but has no internet (a plane, a captive portal) can leave a request hanging; then the saved copy is used,
  // and the network answer, if it comes, still refreshes the saved copy for next time.
  if(url.origin === location.origin){
    const saved = () => caches.match(req, { ignoreSearch:true }).then(r => r || caches.match("index.html")).catch(() => null);
    /* a server error (5xx) counts as no answer, so the saved copy is used; the copy is refreshed only from good answers */
    let stored = null, failed = null;
    const net = fetch(req, { cache:"no-cache" }).then(r => {
      if(r.ok){ const copy = r.clone(); stored = caches.open(SHELL).then(c => c.put(req, copy)).catch(() => {}); }
      else if(r.status >= 500){ failed = r; throw new Error("HTTP " + r.status); }
      return r;
    });
    e.respondWith(new Promise(resolve => {
      let done = false;
      const finish = r => { if(!done){ done = true; clearTimeout(timer); resolve(r); } };
      const fallback = () => saved().then(r => { if(r) finish(r); else net.then(finish, () => finish(failed || Response.error())); });
      const timer = setTimeout(fallback, 3000);
      net.then(finish, fallback);
    }));
    e.waitUntil(net.then(() => stored, () => {}));
    return;
  }
  // Google Fonts: cache first.
  if(url.host === "fonts.googleapis.com" || url.host === "fonts.gstatic.com"){
    e.respondWith(caches.open(FONTS).then(c => c.match(req).then(hit => hit || Promise.race([
      fetch(req).then(r => { if(r.ok) c.put(req, r.clone()); return r; }),   // only good answers are kept, so a failure is retried next time
      new Promise(res => setTimeout(() => res(Response.error()), 4000))
    ]))));
  }
});
