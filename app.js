"use strict";

/* ============================================================
   Dados da galeria — troque as URLs pelas suas fotos
   e o "mensagem" pela nota que você quer mostrar ao virar a foto
   ============================================================ */
const FOTOS = [
  { src: "i3.jpeg", caption: "A primeira vez", mensagem: "Nunca vou esquecer a primeira vez que fui a sua república, lembro que estava nervoso porque tudo era novo para mim, sem imaginar que aquelas pessoas se tornariam tão importantes." },
  { src: "i1.jpeg", caption: "Casa dos Contos", mensagem: "Naquele dia, me senti tão bem, mas ainda não sabia o que você significaria para mim." },
  { src: "i2.jpeg", caption: "Maluca Sushi", mensagem: "A pessoa que amo e a comida que adoro, foi o melhor." },
  { src: "i4.jpeg", caption: "Minha maluca", mensagem: "Desde aquele dia, só quero te amar cada vez mais, ate que você me permita, perdi o medo ao ver a pessoa tão linda que tenho a sorte de ter ao meu lado." },
  { src: "i5.jpeg", caption: "O melhor sexo da minha vida", mensagem: "Não tenho nada a dizer, só pedir que isso se repita, junto com o momento em que ficamos juntos durmindo." },
];

/* ============================ Galería: revelar al pulsar "Explorar galería" ============================ */
const galeria = document.getElementById("galeria");
const botonGaleria = document.querySelector('a[href="#galeria"]');
if (botonGaleria) {
  botonGaleria.addEventListener("click", (e) => {
    e.preventDefault();
    galeria.classList.add("abierta");
    galeria.scrollIntoView({ behavior: "smooth" });
  });
}

/* ============================ Galería ============================ */
const grid = document.getElementById("grid");
const lightbox = document.getElementById("lightbox");

function construirGrid() {
  grid.innerHTML = "";

  FOTOS.forEach((foto, i) => {
    const figura = document.createElement("figure");
    figura.className = "item entra";
    figura.dataset.indice = i;

    const img = document.createElement("img");
    img.src = foto.src;
    img.alt = foto.caption;
    img.loading = "lazy";
    img.draggable = false;

    const cap = document.createElement("figcaption");
    cap.textContent = foto.caption;

    figura.append(img, cap);
    figura.addEventListener("click", () => abrirLightbox(i));
    grid.appendChild(figura);
  });
}

/* ============================ Lightbox ============================ */
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCap = document.getElementById("lightbox-caption");
const lightboxMensaje = document.getElementById("lightbox-mensaje");
const tarjeta = document.getElementById("tarjeta");
const girarHint = document.getElementById("girar-hint");
let indice = 0;

function abrirLightbox(i) {
  indice = i;
  volverAtras();
  actualizarLightbox();
  lightbox.classList.add("abierto");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function cerrarLightbox() {
  lightbox.classList.remove("abierto");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function actualizarLightbox() {
  const foto = FOTOS[indice];
  lightboxImg.src = foto.src;
  lightboxImg.alt = foto.caption;
  lightboxCap.textContent = foto.caption;
  lightboxMensaje.textContent = foto.mensagem;
}

function volverAtras() {
  tarjeta.classList.remove("dado-vuelta");
  girarHint.hidden = false;
}

function girarTarjeta() {
  tarjeta.classList.toggle("dado-vuelta");
  girarHint.hidden = true;
}

function navegar(dir) {
  const siguiente = (indice + dir + FOTOS.length) % FOTOS.length;
  abrirLightbox(siguiente);
}

tarjeta.addEventListener("click", girarTarjeta);

document.querySelector(".lightbox-close").addEventListener("click", cerrarLightbox);
document.querySelector(".lightbox-prev").addEventListener("click", () => navegar(-1));
document.querySelector(".lightbox-next").addEventListener("click", () => navegar(1));

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) cerrarLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("abierto")) return;
  if (e.key === "Escape") cerrarLightbox();
  if (e.key === "ArrowLeft") navegar(-1);
  if (e.key === "ArrowRight") navegar(1);
});

/* ============================ Scroll: sombra del nav + reveals ============================ */
const nav = document.querySelector(".nav");
const revelables = document.querySelectorAll(".reveal");
const observador = new IntersectionObserver(
  (entradas) =>
    entradas.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observador.unobserve(e.target);
      }
    }),
  { threshold: 0.15 }
);
revelables.forEach((el) => observador.observe(el));

function onScroll() {
  nav.classList.toggle("compact", window.scrollY > 24);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ============================ PWA: instalación ============================ */
let promptInstalacion = null;
let aperturaId = "instalar";

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  promptInstalacion = e;
  if (!localStorage.getItem("instalar-visto")) {
    const boton = document.createElement("button");
    boton.className = "instalar";
    boton.id = aperturaId;
    boton.textContent = "⬇  Instalar o app";

    boton.addEventListener("click", async () => {
      promptInstalacion.prompt();
      await promptInstalacion.userChoice;
      promptInstalacion = null;
      boton.remove();
    });
    document.body.appendChild(boton);
    requestAnimationFrame(() => boton.classList.add("mostrar"));
    setTimeout(() => boton.classList.remove("mostrar"), 6000);
    localStorage.setItem("instalar-visto", "1");
  }
});

window.addEventListener("appinstalled", () => {
  document.getElementById(aperturaId)?.remove();
});

/* iOS: mostrar botão "Adicionar à tela de início" */
const esIos = /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
const enSafari = navigator.standalone === true;
if (esIos && !enSafari && !sessionStorage.getItem("ios-aviso")) {
  const aviso = document.createElement("button");
  aviso.className = "instalar";
  aviso.id = aperturaId;
  aviso.textContent = "⬇  Adicionar à tela de início: Compartilhar → “Adicionar à tela de início”";
  aviso.addEventListener("click", () => aviso.remove());
  document.body.appendChild(aviso);
  requestAnimationFrame(() => aviso.classList.add("mostrar"));
  setTimeout(() => { aviso.classList.remove("mostrar"); sessionStorage.setItem("ios-aviso", "1"); }, 8000);
}

/* ============================ Pie de página ============================ */
document.getElementById("anio").textContent = new Date().getFullYear();

/* ============================ Service Worker ============================ */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

/* ============================ Inicio ============================ */
construirGrid();