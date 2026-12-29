"use strict";

/* Para agregar fotos, añade una línea aquí (y en sw.js).
   Cada 4 fotos se crea una página nueva automáticamente. */
const FOTOS = [
  { src: "i3.jpeg", caption: "A primeira vez", mensagem: "Nunca vou esquecer a primeira vez que fui à sua república, lembro que estava nervoso porque tudo era novo para mim, sem imaginar que aquelas pessoas se tornariam tão importantes." },
  { src: "i1.jpeg", caption: "Casa dos Contos", mensagem: "Naquele dia, me senti tão bem, mas ainda não sabia o que você significaria para mim." },
  { src: "i2.jpeg", caption: "Maluca Sushi", mensagem: "A pessoa que amo e a comida que adoro, foi o melhor." },
  { src: "i4.jpeg", caption: "Minha maluca", mensagem: "Desde aquele dia, só quero te amar cada vez mais, até que você me permita, perdi o medo ao ver a pessoa tão linda que tenho a sorte de ter ao meu lado." },
  { src: "i5.jpeg", caption: "Ñam Ñam", mensagem: "Não tenho nada a dizer, só pedir que isso se repita, junto com o momento em que ficamos juntos dormindo." },
  { src: "i6.jpeg", caption: "Foto iconic", mensagem: "Lembro que você mandou aquela foto para sua família, fiquei tão feliz." },
  { src: "i7.jpeg", caption: "Nossos anéis", mensagem: "Ainda não acredito que isso esteja acontecendo amor." },
  { src: "i8.jpeg", caption: "Um dos dias mais felizes", mensagem: "Eu estava tão nervoso por te dar um dos anéis que vou te dar na vida." },
  { src: "i9.jpeg", caption: "Dorminhoca v1", mensagem: "Sempre fico feliz em ter você no meu peito." },
  { src: "i10.jpeg", caption: "Maluc@", mensagem: "Cada momento/loucura com você é muito bonito." },
  { src: "i11.jpeg", caption: "Dona do meu celular", mensagem: "Se dependesse de mim, eu teria 1278361897723891 fotos suas no meu celular." },
  { src: "i12.jpeg", caption: "A história completa", mensagem: "Que loucura como encontramos a vovozinha." },
  { src: "i13.jpeg", caption: "Nossas fantasias", mensagem: "Que possamos passar muitos outros Halloweens juntos, amor, sendo sempre nós mesmos." },
  { src: "i14.jpeg", caption: "Minha motorista", mensagem: "Sempre confiando em você, sempre...." },
  { src: "i15.jpeg", caption: "Linda demais", mensagem: "É tão bom ver você sorrir." },
  { src: "i16.jpeg", caption: "Minha heroína", mensagem: "Obrigado por sempre me ajudar quando preciso, fico feliz por ter você como companheira de vida." },
  { src: "i17.jpeg", caption: "Você e eu somos um caso sério", mensagem: "Nosso primeira história, fiquei feliz que todo mundo tenha ficado sabendo o quanto eu te amo." },
  { src: "i18.jpeg", caption: "Bonitinha", mensagem: "Sempre que te vejo, fico com vontade de te abraçar e te beijar muito." },
  { src: "i19.jpeg", caption: "Dorminhoca v2", mensagem: "Você dorme, dorme e dorme, como a Bela Adormecida." },
  { src: "i20.jpeg", caption: "A melhor foto da minha vida", mensagem: "Sempre que vejo essa foto, me sinto tão amado e querido, nunca imaginei que pudesse te trazer tanta felicidade, e tenha certeza de que você me traz a mesma felicidade, minha maluca." },
  { src: "i21.jpeg", caption: "As gatas", mensagem: "Fico feliz em ver como você é com sua irmã, vocês são muito legais (uma mais do que a outra)." },
  { src: "i22.jpeg", caption: "Natal v1", mensagem: "Obrigado por me fazer parte da sua família. Te amo muito Laura Becker" },
  /* Videos */
  { video: "v1.mp4", caption: "Minha fofinha ", mensagem: "Nós, sempre nós." },
  { video: "v2.mp4", caption: "Doideras", mensagem: "Sempre fazendo loucuras com você." },
];

const POR_PAGINA = 4;
const libro = document.getElementById("libro");
const anterior = document.getElementById("anterior");
const proxima = document.getElementById("proxima");
const contador = document.getElementById("contador");
const visor = document.getElementById("visor");
const tarjeta = document.getElementById("tarjeta");
const visorVideo = document.getElementById("visor-video");

/* ================= Construir el libro ================= */
function crear(tag, clase, texto) {
  const el = document.createElement(tag);
  if (clase) el.className = clase;
  if (texto) el.textContent = texto;
  return el;
}

function crearPortada() {
  const portada = crear("button", "lado portada");
  const banderas = crear("img", "banderas");
  banderas.src = "banderas.png";
  banderas.alt = "Bandeiras do Brasil e do Peru";
  banderas.draggable = false;
  portada.append(crear("h1", "", "Nossa História"), banderas, crear("p", "", "toque para abrir"));
  portada.addEventListener("click", () => irA(1));
  return portada;
}

function crearPagina(fotos) {
  const pagina = crear("div", "pagina");

  fotos.forEach((foto) => {
    const boton = crear("button", "polaroid");
    let miniatura;
    if (foto.video) {
      /* El primer cuadro del video sirve de miniatura */
      miniatura = crear("div", "miniatura");
      const previa = crear("video");
      previa.src = foto.video + "#t=0.1";
      previa.preload = "metadata";
      previa.muted = true;
      previa.playsInline = true;
      miniatura.append(previa, crear("b", "play", "▶"));
    } else {
      miniatura = crear("img");
      miniatura.src = foto.src;
      miniatura.alt = foto.caption;
      miniatura.draggable = false;
    }
    boton.append(miniatura, crear("span", "", foto.caption));
    boton.addEventListener("click", () => abrirFoto(foto));
    pagina.appendChild(boton);
  });

  for (let i = fotos.length; i < POR_PAGINA; i++) {
    const hueco = crear("div", "polaroid");
    hueco.append(crear("div", "vacio", "♡"), crear("span", "", "em breve…"));
    pagina.appendChild(hueco);
  }
  return pagina;
}

/* Pantalla ancha: libro abierto con dos páginas. Celular: una página. */
const ancha = window.matchMedia("(min-width: 960px)");
let hojas = [];
let actual = 0;

function crearLado(contenido, atras) {
  if (contenido && contenido.classList.contains("portada")) return contenido;
  const lado = crear("div", atras ? "lado atras" : "lado");
  if (contenido) lado.appendChild(contenido);
  return lado;
}

function construirLibro() {
  const contenidos = [crearPortada()];
  for (let i = 0; i < FOTOS.length; i += POR_PAGINA) {
    contenidos.push(crearPagina(FOTOS.slice(i, i + POR_PAGINA)));
  }
  const porHoja = ancha.matches ? 2 : 1;
  if (contenidos.length % porHoja === 0) contenidos.push(crear("div", "final", "Continua…"));

  libro.replaceChildren();
  hojas = [];
  for (let i = 0; i < contenidos.length; i += porHoja) {
    const hoja = crear("div", "hoja");
    hoja.append(
      crearLado(contenidos[i], false),
      crearLado(porHoja === 2 ? contenidos[i + 1] : null, true)
    );
    libro.appendChild(hoja);
    hojas.push(hoja);
  }
}

/* ================= Pasar páginas ================= */
function irA(n) {
  actual = Math.max(0, Math.min(n, hojas.length - 1));
  hojas.forEach((hoja, i) => {
    const pasada = i < actual;
    hoja.classList.toggle("pasada", pasada);
    hoja.style.zIndex = pasada ? i : hojas.length * 2 - i;
    /* Solo se pueden tocar las páginas que están a la vista */
    const [frente, dorso] = hoja.children;
    frente.inert = i !== actual;
    dorso.inert = i !== actual - 1;
  });
  libro.classList.toggle("abierto", actual > 0);
  anterior.disabled = actual === 0;
  proxima.disabled = actual === hojas.length - 1;
  contador.textContent = actual === 0 ? "Capa" : `${actual} de ${hojas.length - 1}`;
}

/* Si cambia el tamaño de la pantalla, se arma de nuevo */
ancha.addEventListener("change", () => {
  construirLibro();
  irA(0);
});

anterior.addEventListener("click", () => irA(actual - 1));
proxima.addEventListener("click", () => irA(actual + 1));

/* Deslizar con el dedo */
let inicioX = null;
let deslizo = false;
libro.addEventListener("pointerdown", (e) => { inicioX = e.clientX; deslizo = false; });
libro.addEventListener("pointerup", (e) => {
  if (inicioX === null) return;
  const dx = e.clientX - inicioX;
  inicioX = null;
  if (Math.abs(dx) < 45) return;
  deslizo = true;
  irA(actual + (dx < 0 ? 1 : -1));
});
libro.addEventListener("pointercancel", () => { inicioX = null; });
libro.addEventListener("click", (e) => {
  if (deslizo) { e.stopPropagation(); deslizo = false; }
}, true);

/* ================= Foto ampliada ================= */
function abrirFoto(foto) {
  const img = document.getElementById("visor-img");
  img.hidden = Boolean(foto.video);
  visorVideo.hidden = !foto.video;
  if (foto.video) {
    img.removeAttribute("src");
    visorVideo.src = foto.video;
    visorVideo.play().catch(() => {}); /* si el navegador lo bloquea, queda el botón de play */
  } else {
    img.src = foto.src;
    img.alt = foto.caption;
  }
  document.getElementById("visor-titulo").textContent = foto.caption;
  document.getElementById("visor-mensaje").textContent = foto.mensagem;
  tarjeta.classList.remove("virada");
  visor.hidden = false;
}

function detenerVideo() {
  visorVideo.pause();
  visorVideo.removeAttribute("src");
  visorVideo.load();
}

function cerrarFoto() {
  detenerVideo();
  visor.hidden = true;
}

/* Tocar los controles del video no voltea la tarjeta */
visorVideo.addEventListener("click", (e) => e.stopPropagation());

tarjeta.addEventListener("click", () => {
  if (tarjeta.classList.toggle("virada")) visorVideo.pause();
});
document.getElementById("fechar").addEventListener("click", cerrarFoto);
visor.addEventListener("click", (e) => { if (e.target === visor) cerrarFoto(); });

document.addEventListener("keydown", (e) => {
  if (!visor.hidden) {
    if (e.key === "Escape") cerrarFoto();
    return;
  }
  if (e.key === "ArrowRight") irA(actual + 1);
  if (e.key === "ArrowLeft") irA(actual - 1);
});

/* ================= Service Worker ================= */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

construirLibro();
irA(0);

/* Prepara las imágenes antes de abrir el libro, para que el primer giro no se trabe */
Array.from(libro.querySelectorAll("img")).slice(0, 10).forEach((img) => img.decode().catch(() => {}));
