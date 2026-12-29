"use strict";

const VERSION = "nossa-historia-v6";
const ARCHIVOS = ["./", "./index.html", "./estilos.css", "./app.js", "./banderas.png", "./manifest.webmanifest", "./icono.png", "./icono-512.png", "./apple-touch-icon.png", ...Array.from({ length: 21 }, (_, i) => `./i${i + 1}.jpeg`)];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Primero la red; si no hay conexión, la copia guardada */
self.addEventListener("fetch", (e) => {
  const { request } = e;
  if (request.method !== "GET" || new URL(request.url).origin !== location.origin) return;
  if (/\.(mp4|webm)$/i.test(new URL(request.url).pathname)) return; /* los videos no se guardan */

  e.respondWith(
    fetch(request)
      .then((resp) => {
        if (resp.ok) {
          const copia = resp.clone();
          caches.open(VERSION).then((c) => c.put(request, copia));
        }
        return resp;
      })
      .catch(() => caches.match(request).then((r) => r || (request.mode === "navigate" ? caches.match("./index.html") : Response.error())))
  );
});
