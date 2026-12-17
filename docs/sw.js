/* Vizi in viaggio (in sicurezza) — service worker.
   Cache dell'app shell per apertura rapida e uso offline di base.
   Le mappe online (tile e servizi esterni) restano sempre da rete:
   qui si intercettano solo le richieste GET della stessa origine.
   Nota di scope: un service worker controlla solo le pagine sotto la
   sua cartella. In questo prototipo vive in assets/; per il controllo
   completo del sito va servito anche dalla radice come /sw.js
   (stesso file: i percorsi qui sotto si adattano da soli). */
"use strict";

var CACHE = "vizi-in-viaggio-shell-v18";
var RUNTIME = "vizi-in-viaggio-runtime-v18";
var SCOPE = self.registration.scope;
var ROOT = SCOPE;

var SHELL = [
  "",
  "index.html",
  "manifest.webmanifest",
  "icon.svg"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      /* un file mancante non deve bloccare tutta l'installazione */
      return Promise.all(SHELL.map(function (path) {
        return cache.add(ROOT + path).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key !== CACHE && key !== RUNTIME) return caches.delete(key);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; /* mappe e font: rete */

  /* navigazioni: prima la rete (dati sempre freschi), cache se offline */
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put(ROOT + "index.html", copy); });
        return res;
      }).catch(function () {
        return caches.match(ROOT + "index.html", { ignoreSearch: true });
      })
    );
    return;
  }

  /* file statici dell'app: cache subito, aggiornamento in sottofondo */
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (cached) {
      var network = fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(RUNTIME).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});
