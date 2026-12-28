/* Service worker: deja abrir la app sin señal. Los datos del usuario NO se guardan aquí (van a Supabase o a la cola del celular). */
var V = 'campo-b68';
var SHELL = ['./', 'index.html', 'app.js', 'nube.js', 'cuotas.js', 'config.js', 'styles.css', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
var LIBS = ['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2', 'https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(V).then(function (c) {
    return Promise.all(SHELL.map(function (u) { return c.add(new Request(u, { cache: 'reload' })).catch(function () {}); })
      .concat(LIBS.map(function (u) { return c.add(new Request(u, { mode: 'no-cors' })).catch(function () {}); })));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
function redPrimero(req, ms) {
  return new Promise(function (ok) {
    var listo = false;
    var t = setTimeout(function () { if (!listo) caches.match(req, { ignoreSearch: true }).then(function (r) { if (r) { listo = true; ok(r); } }); }, ms);
    fetch(req).then(function (r) {
      clearTimeout(t);
      if (r && (r.ok || r.type === 'opaque')) { var cp = r.clone(); caches.open(V).then(function (c) { c.put(req, cp); }); }
      if (!listo) { listo = true; ok(r); }
    }).catch(function () { clearTimeout(t); caches.match(req, { ignoreSearch: true }).then(function (r) { if (!listo) { listo = true; ok(r || Response.error()); } }); });
  });
}
self.addEventListener('fetch', function (e) {
  var req = e.request, u = new URL(req.url);
  if (req.method !== 'GET') return;
  if (u.hostname.endsWith('supabase.co')) return; /* datos y fotos: siempre directo */
  var propio = u.origin === self.location.origin;
  var lib = LIBS.indexOf(req.url) >= 0 || u.hostname === 'fonts.gstatic.com' || u.hostname === 'fonts.googleapis.com';
  if (!propio && !lib) return;
  if (req.mode === 'navigate') { e.respondWith(redPrimero(new Request('index.html'), 3500)); return; }
  e.respondWith(redPrimero(req, 3500));
});
