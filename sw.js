"use strict";

const VERSION = "nossa-historia-v7";

/* Solo lo básico: las fotos se guardan solas al verlas, así no hay que contarlas */
const ARCHIVOS = ["./", "./index.html", "./estilos.css", "./app.js", "./banderas.png", "./manifest.webmanifest", "./icono.png", "./icono-512.png", "./apple-touch-icon.png"];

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

/* Primero la red (preguntando si hay versión nueva); sin conexión, la copia guardada */
self.addEventListener("fetch", (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin) return;
  if (/\.(mp4|webm)$/i.test(url.pathname)) return; /* los videos no se guardan */

  e.respondWith(
    fetch(request, { cache: "no-cache" })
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
