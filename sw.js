// Rede primeiro, cache como reserva: atualizações aparecem e o site abre sem internet.
var CACHE = 'treino-2027-v1';
var ARQUIVOS = [
  './', 'index.html', 'css/estilo.css', 'js/dados.js', 'js/plano.js', 'js/animacoes.js', 'js/app.js',
  'manifest.webmanifest', 'icones/icone.svg', 'icones/icone-180.png', 'icones/icone-192.png', 'icones/icone-512.png',
  'fontes/barlow-400.woff2', 'fontes/barlow-500.woff2', 'fontes/barlow-600.woff2',
  'fontes/barlow-condensed-600.woff2', 'fontes/barlow-condensed-700.woff2'
];
var ESPERA = 4000; // com sinal ruim, usa o cache depois deste tempo

self.addEventListener('install', function (ev) {
  ev.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ARQUIVOS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (ev) {
  ev.waitUntil(caches.keys().then(function (nomes) {
    return Promise.all(nomes.filter(function (n) { return n.indexOf('treino-2027-') === 0 && n !== CACHE; })
      .map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (ev) {
  var req = ev.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  var rede = fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(function (resp) {
    if (!resp.ok) return resp;
    var copia = resp.clone();
    return caches.open(CACHE).then(function (c) { return c.put(req.url, copia); }).then(function () { return resp; }, function () { return resp; });
  });
  ev.waitUntil(rede.catch(function () {}));
  ev.respondWith(new Promise(function (resolver, rejeitar) {
    function doCache() {
      return caches.match(req.url, { ignoreSearch: true }).then(function (r) {
        return r || (req.mode === 'navigate' ? caches.match('index.html') : undefined);
      });
    }
    var relogio = setTimeout(function () { doCache().then(function (r) { if (r) resolver(r); }); }, ESPERA);
    rede.then(function (r) { clearTimeout(relogio); resolver(r); }, function (erro) {
      clearTimeout(relogio);
      doCache().then(function (r) { if (r) resolver(r); else rejeitar(erro); });
    });
  }));
});
