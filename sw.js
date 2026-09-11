"use strict";

const VERSION = "atardeceres-v12";
const CACHE_PAGINAS = ["./", "./index.html", "./estilos.css", "./app.js", "./manifest.webmanifest", "./icono.png", "./apple-touch-icon.png", "./i1.jpeg", "./i2.jpeg", "./i3.jpeg", "./i4.jpeg", "./i5.jpeg"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(VERSION).then((c) => c.addAll(CACHE_PAGINAS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((claves) =>
        Promise.all(claves.filter((k) => k !== VERSION).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const { request } = e;
  const url = new URL(request.url);

  if (url.origin !== location.origin) return;

  if (request.mode === "navigate") {
    e.respondWith(
      fetch(request)
        .then((resp) => {
          const copia = resp.clone();
          caches.open(VERSION).then((c) => c.put(request, copia));
          return resp;
        })
        .catch(() => caches.match("./index.html"))
    );
    return;
  }

  e.respondWith(
    fetch(request)
      .then((resp) => {
        const copia = resp.clone();
        caches.open(VERSION).then((c) => c.put(request, copia));
        return resp;
      })
      .catch(() => caches.match(request))
  );
});