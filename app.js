// Medianoche hora Perú (UTC-5) para el 1 de enero de 2027
const UNLOCK_AT = new Date("2027-01-01T00:00:00-05:00").getTime();
const COUPLE_START = new Date("2026-04-15T00:00:00-05:00");
const IS_PREVIEW = new URLSearchParams(window.location.search).get("preview") === "1";

const LETTER_2026 = [
  "Mi amor,",
  "Llegamos al final del 2026 y, aunque hoy la distancia nos separe, quería detenerme un segundo para escribirte esto y cerrar el año contigo como mereces.",
  "Si miro atrás, este año tuvo de todo. Hubo días luminosos, risas que se nos quedaron grabadas, esa clase de inglés virtual donde empezó nuestra historia, nuestra primera cita el 14 de marzo, el 15 de abril cuando decidimos caminar juntos y cada momento en el que compartimos metas, sueños, grabaciones, ideas y hasta el día a día de ROKO STREAMING. Pero también hubo días difíciles: peleas, discusiones, cansancio y momentos en los que no nos entendimos como hubiéramos querido.",
  "No quiero maquillar lo que costó, porque justamente ahí está lo valioso: en que, a pesar de los tropiezos y de no acertar siempre a la primera, elegimos quedarnos, hablar, aprender y volver a intentarlo. Cerrar el 2026 sabiendo que seguimos de la mano ya es un logro enorme para mí.",
  "Y lo que más ilusión me da es todo lo que tenemos en mente para lo que viene. Quiero seguir construyendo nuestro futuro, cumplir los viajes que hemos conversado, crecer en lo profesional y en lo personal, y seguir cuidando este equipo que formamos sin perder la ternura ni la paciencia.",
  "Gracias, mi amor, por este 2026 tan real, tan intenso y tan nuestro. Que el nuevo año nos encuentre más sabios, más unidos y con muchas más razones para celebrar.",
  "Con todo mi cariño,\nRoger"
];

const LETTER_2027 = [
  "Mi amor,",
  "Si la carta anterior fue para agradecer todo lo que nos trajo hasta aquí, esta es para mirar de frente al 2027 y escribir, con el corazón en la mano, el compromiso que quiero asumir contigo para lo que nos espera.",
  "Sabemos que el próximo año no va a ser fácil: la distancia seguirá ahí y los momentos para vernos no serán tan seguidos como este año. Precisamente por eso, quiero que nuestro acuerdo de ambos tenga como base algo que no puede faltar: La Comunicación. Para mí, hablar claro y a tiempo construye la confianza y alimenta el amor; tiene que ser lo primordial para mejorar, sostenernos y llevarnos bien en medio de todo.",
  "Por eso, para este 2027 quiero que hagamos un pacto real, de los dos, de esos que se cumplen en los días normales y no solo en la medianoche:",
  "Nunca faltarnos el respeto: Que sin importar cuán grande sea el enojo, el cansancio o la diferencia de opiniones, cuidemos nuestras palabras y nuestro tono. Podemos discutir y no estar de acuerdo, pero nunca herirnos.",
  "Comunicación como prioridad: Contarnos todo lo bueno, lo que nos pesa, lo que nos preocupa o nos entusiasma, sin guardar silencios que luego se vuelven distancia.",
  "Estar siempre en contacto y compartir el día: Enviarnos fotos y videos de lo que hacemos, de un café, de una calle, de una canción o de cualquier tontería, para que la ausencia se sienta un poco menos y sigamos presentes en la rutina del otro.",
  "Mejorar y cambiar juntos: Prometo hacer mi parte, escuchar con calma antes de reaccionar, reconocer cuando me equivoco y no dejar que el orgullo hable más fuerte que el cariño. Y también sé que ambos vamos a seguir puliendo esas cosas que este 2026 nos enseñó que debemos cambiar.",
  "Salir adelante y cumplir todo: El 2027 nos espera con metas grandes en tus estudios, en mis proyectos y en lo que construimos juntos. Quiero que sigamos apoyándonos para crecer, que trabajemos en equipo con ROKO STREAMING y que empecemos a tachar de nuestra lista cada plan y cada viaje pendiente hasta hacerlos realidad.",
  "No te prometo un año perfecto ni sin tropiezos, porque la vida real no funciona así. Lo que sí te prometo y lo que te pido que nos prometamos ambos es comunicación sincera, respeto absoluto, lealtad y las ganas intactas de elegirte y cuidar nuestra relación para que siga funcionando y haciéndonos bien.",
  "Vamos por un 2027 en el que cumplamos todo lo que nos proponemos, pero sobre todo, en el que nunca dejemos de hablar, de acompañarnos y de amar.",
  "Siempre contigo,\nRoger"
];

const PLANS_2027 = [
  "Despertar a tu lado un domingo, abrir los ojos, abrazarte y quedarnos otro ratito sin prisa.",
  "Conocer lugares nuevos contigo y guardar fotos de ambos en cada destino que soñamos visitar.",
  "Tener la paz de contarnos absolutamente todo, incluso aquello que cuesta admitirse a uno mismo.",
  "Verte cumplir tus sueños con ilusión y estar ahí para darte el primer abrazo cuando lo logres.",
  "Estar juntos en mi graduación de bachiller y celebrar esa felicidad a tu lado.",
  "Amarnos sobre todas las cosas, cuidando el cariño para evitar que las peleas ganen terreno.",
  "Trabajar y esforzarnos con constancia para hacer realidad todo lo que deseamos.",
  "Hacer crecer ROKO STREAMING en equipo, celebrando cada meta alcanzada juntos.",
  "Grabar más música y covers con tu mirada y crédito detrás de cámara (@K).",
  "Convertir cada videollamada larga y cada audio diario en un refugio contra la distancia.",
  "Cuidar nuestra salud, descanso y mente para llegar enteros a cada reencuentro.",
  "Regresar a fin de año sabiendo que elegimos quedarnos y volver a intentarlo cada día."
];

const COUPONS = [
  { label: "Cupón 1", prize: "Cena romántica", rule: "Válido muchas veces" },
  { label: "Cupón 2", prize: "Noche de pelis", rule: "Válido muchas veces" },
  { label: "Cupón 3", prize: "Día de skincare", rule: "Válido muchas veces" },
  { label: "Cupón 4", prize: "Día de picnic", rule: "Válido muchas veces" },
  { label: "Cupón 5", prize: "Cocinar juntos", rule: "Válido muchas veces" },
  { label: "Cupón 6", prize: "Noche de pasión", rule: "Válido muchas veces" },
  { label: "Cupón 7", prize: "Besos y abrazos", rule: "Válido muchas veces" },
  { label: "Cupón 8", prize: "Ir a Popeyes juntos", rule: "Válido muchas veces" },
  { label: "Cupón 9 · Especial", prize: "Te compro lo que quieras", rule: "1 solo uso · Máx. S/ 500" }
];

function renderLetter(containerId, paragraphs) {
  const el = document.getElementById(containerId);
  el.innerHTML = paragraphs
    .map((p, idx) => {
      const html = p.replace(/\n/g, "<br />");
      const cls = idx === paragraphs.length - 1 ? ' class="signature"' : "";
      return `<p${cls}>${html}</p>`;
    })
    .join("");
}
renderLetter("letter2026Body", LETTER_2026);
renderLetter("letter2027Body", LETTER_2027);

document.getElementById("plansList").innerHTML = PLANS_2027
  .map((plan, i) => `<li><strong>${i + 1}.</strong> ${plan}</li>`)
  .join("");

const now = new Date();
const daysTogether = Math.max(1, Math.floor((Date.now() - COUPLE_START.getTime()) / 86400000));
const hoursTogether = daysTogether * 24 + now.getHours();

const slides = [
  {
    type: "stats",
    title: "Nuestro 2026 en números",
    note: "Desde nuestra primera cita el 14 de marzo y oficiales desde el 15 de abril de 2026."
  },
  {
    title: "Cuando te pedí que seas mi enamorada",
    note: "El inicio oficial de todo. Donde cambió la historia y empezó lo nuestro.",
    media: [
      { type: "image", src: "assets/01-pedida-1.jpg", pos: "50% 20%" },
      { type: "image", src: "assets/01-pedida-2.jpg", pos: "58% 25%" },
      { type: "video", src: "assets/01-pedida-3.mp4", pos: "50% 25%" }
    ]
  },
  {
    title: "Cuando me acompañas a hacer música",
    note: "Ensayos, guitarras, covers y tú siempre sumando con tu presencia.",
    media: [
      { type: "image", src: "assets/02-musica-1.jpg", pos: "50% 25%" },
      { type: "video", src: "assets/02-musica-2.mp4", pos: "50% 25%" },
      { type: "image", src: "assets/02-musica-3.jpg", pos: "50% 25%" }
    ]
  },
  {
    title: "Cuando celebramos tu cumpleaños",
    note: "Un día especial para celebrar quién eres y todo lo que me alegras.",
    media: [
      { type: "image", src: "assets/03-cumple-kori-1.jpg", pos: "50% 25%" },
      { type: "image", src: "assets/03-cumple-kori-2.jpg", pos: "50% 25%" },
      { type: "video", src: "assets/03-cumple-kori-3.mp4", pos: "50% 25%" }
    ]
  },
  {
    title: "Cuando celebramos mi cumpleaños",
    note: "Tenerte ahí haciendo ese día mucho más memorable.",
    media: [
      { type: "video", src: "assets/04-cumple-roger-1.mp4", pos: "50% 25%" },
      { type: "image", src: "assets/04-cumple-roger-2.jpg", pos: "50% 25%" },
      { type: "video", src: "assets/04-cumple-roger-3.mp4", pos: "50% 25%" }
    ]
  },
  {
    title: "El día de tus flores amarillas",
    note: "Un detalle simple con todo el significado del mundo.",
    media: [
      { type: "video", src: "assets/05-flores-1.mp4", pos: "50% 25%" },
      { type: "image", src: "assets/05-flores-2.jpg", pos: "50% 25%" },
      { type: "video", src: "assets/05-flores-3.mp4", pos: "50% 25%" }
    ]
  },
  {
    title: "El día de los carritos Hot Wheels",
    note: "Nuestro pequeño coleccionable y risas de siempre.",
    media: [
      { type: "video", src: "assets/06-hotwheels-1.mp4", pos: "50% 25%" }
    ]
  },
  {
    title: "Collares de Spider-Man y anillos de promesa",
    note: "Símbolos de lo que cuidamos y de lo que nos prometimos.",
    media: [
      { type: "image", src: "assets/07-spiderman-1.jpg", pos: "50% 25%" },
      { type: "image", src: "assets/07-promesa-2.jpg", pos: "50% 25%" },
      { type: "image", src: "assets/07-promesa-3.jpg", pos: "50% 25%" }
    ]
  },
  {
    title: "Todas las veces que fuimos a engordar jajaja",
    note: "Salidas a comer sin culpa, antojos improvisados y risas en la mesa.",
    media: [
      { type: "image", src: "assets/08-comer-1.jpg", pos: "50% 25%" },
      { type: "image", src: "assets/08-comer-2.jpg", pos: "50% 25%" },
      { type: "image", src: "assets/08-comer-3.jpg", pos: "50% 25%" }
    ]
  },
  {
    title: "Fotos y momentos aleatorios",
    note: "Capturas sin pose, guiños internos y días normales que se volvieron favoritos.",
    media: [
      { type: "image", src: "assets/09-random-1.jpg", pos: "50% 25%" },
      { type: "image", src: "assets/09-random-2.jpg", pos: "50% 25%" },
      { type: "image", src: "assets/09-random-3.jpg", pos: "50% 25%" }
    ]
  },
  {
    title: "Nuestra primera Navidad",
    note: "Cerrar el año sabiendo que el mejor regalo ya lo teníamos. ¡Rumbo al 2027!",
    media: [
      { type: "image", src: "assets/10-navidad-1.jpg", pos: "50% 25%" },
      { type: "video", src: "assets/10-navidad-2.mp4", pos: "50% 25%" },
      { type: "image", src: "assets/10-navidad-3.jpg", pos: "50% 25%" }
    ]
  }
];

const CHAPTER_COUNT = slides.length - 1;

// Estrellas
(function initStars() {
  const canvas = document.getElementById("starfield");
  const ctx = canvas.getContext("2d");
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.4,
      a: Math.random() * 0.8 + 0.2
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      ctx.fillStyle = `rgba(251, 246, 238, ${s.a})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
})();

// Confeti
function launchConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = Array.from({ length: 120 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 180,
    w: Math.random() * 8 + 4,
    h: Math.random() * 5 + 3,
    vy: Math.random() * 3 + 2,
    vx: (Math.random() - 0.5) * 2.2,
    rot: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.14,
    color: Math.random() > 0.35 ? "#f0c978" : "#e37b98"
  }));

  let frames = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of pieces) {
      p.y += p.vy;
      p.x += p.vx;
      p.rot += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    frames += 1;
    if (frames < 180) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  tick();
}

// Cuenta regresiva y desbloqueo Sobre 2
const env2Card = document.getElementById("envelope2Card");
const env2Pill = document.getElementById("env2Pill");
const env2Status = document.getElementById("env2Status");
const openEnv2Btn = document.getElementById("openEnv2Btn");
const env2Seal = document.getElementById("env2Seal");
let unlockedOnce = false;

if (IS_PREVIEW) document.getElementById("previewBadge").classList.remove("hidden");

function unlockEnvelope2() {
  env2Card.classList.remove("locked");
  env2Pill.classList.remove("lock");
  env2Pill.textContent = "Desbloqueado";
  env2Status.textContent = IS_PREVIEW
    ? "Abierto por modo prueba (?preview=1)."
    : "¡Llegó la medianoche! Ya puedes abrir tu carta.";
  openEnv2Btn.disabled = false;
  openEnv2Btn.textContent = "Abrir Sobre 2";
  env2Seal.classList.remove("lock-seal");
  env2Seal.innerHTML = "<span>27</span>";
  if (!unlockedOnce && !IS_PREVIEW) {
    unlockedOnce = true;
    launchConfetti();
  }
}

function updateClock() {
  const diff = Math.max(0, UNLOCK_AT - Date.now());
  document.getElementById("cdDays").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
  document.getElementById("cdHours").textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
  document.getElementById("cdMins").textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
  document.getElementById("cdSecs").textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
  if (diff <= 0 || IS_PREVIEW) unlockEnvelope2();
}
setInterval(updateClock, 1000);
updateClock();

// Sobre 1 -> Carta 2026 -> Wrapped
const letter2026Panel = document.getElementById("letter2026Panel");
const wrappedPanel = document.getElementById("wrappedPanel");

function showLetter2026() {
  document.getElementById("env1Wrapper").classList.add("is-open");
  letter2026Panel.classList.remove("hidden");
  letter2026Panel.scrollIntoView({ behavior: "smooth" });
}

document.getElementById("openEnv1Btn").addEventListener("click", showLetter2026);
document.getElementById("env1Wrapper").querySelector(".envelope").addEventListener("click", showLetter2026);

let currentSlide = 0;

function renderSegments() {
  const segs = document.getElementById("progressSegments");
  segs.style.gridTemplateColumns = `repeat(${slides.length}, minmax(0, 1fr))`;
  segs.innerHTML = slides
    .map((_, i) => `<div class="seg ${i <= currentSlide ? "active" : ""}"></div>`)
    .join("");
}

function renderSlide() {
  const s = slides[currentSlide];
  renderSegments();
  document.getElementById("chapterTag").textContent =
    `${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  document.getElementById("slideCounter").textContent = `${currentSlide + 1} / ${slides.length}`;

  if (s.type === "stats") {
    document.getElementById("slideContent").innerHTML = `
      <p class="tag">Inicio del Wrapped</p>
      <h2>${s.title}</h2>
      <div class="stats-row">
        <div class="mini-stat"><strong>${daysTogether}</strong><span>Días juntos</span></div>
        <div class="mini-stat"><strong>${hoursTogether.toLocaleString("es-PE")}</strong><span>Horas aprox.</span></div>
        <div class="mini-stat"><strong>${CHAPTER_COUNT}</strong><span>Capítulos</span></div>
      </div>
      <p>${s.note}</p>
    `;
    return;
  }

  const gridClass = s.media.length === 1 ? "media-grid-1" : "media-grid-3";
  const slotsHtml = s.media
    .map((m, idx) =>
      m.type === "video"
        ? `<div class="media-slot"><video src="${m.src}" controls playsinline preload="metadata"></video></div>`
        : `<div class="media-slot" data-full="${m.src}">
             <img src="${m.src}" alt="${s.title} ${idx + 1}" style="--pos: ${m.pos || "50% 22%"}" onload="this.nextElementSibling.style.display='none'" onerror="this.style.display='none'" />
             <span class="media-placeholder">Slot ${idx + 1} (foto/video)</span>
           </div>`
    )
    .join("");

  document.getElementById("slideContent").innerHTML = `
    <div class="${gridClass}">${slotsHtml}</div>
    <h2>${s.title}</h2>
    <p>${s.note}</p>
  `;

  document.querySelectorAll(".media-slot[data-full]").forEach((slot) => {
    slot.addEventListener("click", () => openLightbox(slot.dataset.full));
  });
}

// Lightbox
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
function openLightbox(src) {
  lightboxImg.src = src;
  lightbox.classList.remove("hidden");
}
document.getElementById("closeLightboxBtn").addEventListener("click", () => lightbox.classList.add("hidden"));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.classList.add("hidden");
});

document.getElementById("goToWrappedBtn").addEventListener("click", () => {
  currentSlide = 0;
  wrappedPanel.classList.remove("hidden");
  renderSlide();
  wrappedPanel.scrollIntoView({ behavior: "smooth" });
});

document.getElementById("closeWrappedBtn").addEventListener("click", () => wrappedPanel.classList.add("hidden"));
document.getElementById("prevSlide").addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  renderSlide();
});
document.getElementById("nextSlide").addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % slides.length;
  renderSlide();
});

// Sobre 2 -> Carta 2027 + 12 Promesas + Raspa y Gana 3x3
const letter2027Panel = document.getElementById("letter2027Panel");

function showLetter2027() {
  if (env2Card.classList.contains("locked")) return;
  env2Card.classList.add("is-open");
  letter2027Panel.classList.remove("hidden");
  buildScratchCards();
  launchConfetti();
  letter2027Panel.scrollIntoView({ behavior: "smooth" });
}

openEnv2Btn.addEventListener("click", showLetter2027);
env2Card.querySelector(".envelope").addEventListener("click", showLetter2027);

function buildScratchCards() {
  const grid = document.getElementById("scratchGrid");
  grid.innerHTML = COUPONS.map(
    (c, i) => `
      <div class="scratch-card">
        <span class="scratch-label">${c.label}</span>
        <div class="scratch-box">
          <div class="scratch-prize">
            <span>${c.prize}</span>
            <small>${c.rule}</small>
          </div>
          <canvas class="scratch-canvas" data-idx="${i}" width="260" height="122"></canvas>
        </div>
      </div>
    `
  ).join("");

  grid.querySelectorAll(".scratch-canvas").forEach((canvas) => {
    const ctx = canvas.getContext("2d");
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#d4af37";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#1a1406";
    ctx.font = "bold 14px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("RASPA AQUÍ", canvas.width / 2, canvas.height / 2 + 5);

    let drawing = false;
    const scratch = (e) => {
      if (!drawing) return;
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const x = ((clientX - rect.left) / rect.width) * canvas.width;
      const y = ((clientY - rect.top) / rect.height) * canvas.height;
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2);
      ctx.fill();
    };

    canvas.onpointerdown = () => (drawing = true);
    window.onpointerup = () => (drawing = false);
    canvas.onpointermove = scratch;
    canvas.ontouchstart = () => (drawing = true);
    canvas.ontouchmove = scratch;
  });
}

document.getElementById("resetScratchBtn").addEventListener("click", buildScratchCards);