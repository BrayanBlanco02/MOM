const slideImages = [
  "./img/1.jpeg",
  "./img/2.jpeg",
  "./img/3.jpeg",
  "./img/4.jpeg",
  "./img/5.jpeg",
  "./img/6.jpeg",
  "./img/7.jpeg"
];

const slideInfo = [
  { title: "¡Te amo, madrecita Hermosa!", text: "Esta es la primera foto. Cada una representa un momento especial."},
  { title: "Mis primeros pasos", text: "Me enseñaste a caminar y a seguir de pie. Gracias por tu paciencia." },
  { title: "Recuerdos felices", text: "Momentos que atesoraré por siempre a tu lado." },
  { title: "Mi confidente", text: "Gracias por siempre escucharme y por ser mi mejor amiga." },
  { title: "Mi gran inspiración", text: "Eres mi guía y mi gran ejemplo a seguir en la vida." },
  { title: "En las buenas y en las malas", text: "Siempre estuviste para mí, en cada paso del camino." },
  { title: "Por la vida que me das", text: "Este carrusel es un pequeño gesto para agradecer todo tu amor." }
];

// Letra sincronizada
const songLyrics = [
  [68000, "nunca podré olvidar"],
  [73500, "que tú me enseñaste a valorar"],
  [77000, "nunca podré olvidar"],
  [82500, "que tú me enseñaste a caminar."],
  [88000, "Siempre te he amado 'mother'"],
  [91500, "por orar por mi todas las noches"],
  [93500, "cuando con mis enemigos tenía bonches"],
  [96000, "mientras me perdia de carnaval y de derroche"],
  [98000, "cuando la policía me llevaba en coche"],
  [101000, "me perdonas así mil veces me equivoque"],
  [103500, "andas pendiente para que nadie me toque"],
  [106500, "me defiendes así sea a punta de bloque"],
  [109500, "Tú tienes esa virtud"],
  [110500, "de ayudar a cualquiera cuando se pueda algo que ya no es común"],
  [114000, "dizque los hombres somos imágenes ejemplares"],
  [116000, "mayoría de las mujeres levantan solas sus hogares"],
  [118000, "porque ser madre es una gran vocación"],
  [120000, "24 horas diarias sin descanso ni pensión"],
  [122000, "todo lo que haces es pensando en mí"],
  [125000, "arriesgas sacrificas sin temor a sufrir"],
  [128000, "mi papá no tuvo los pantalones"],
  [131000, "siempre lo he imaginado viendo a mi madre con bigote"],
  [133000, "estando con ella divinamente lo tengo todo"],
  [136000, "trataré de sacarte adelante sin importar el modo"],
  [139000, "eres la mejor madre del mundo"],
  [141000, "si no estuvieras aquí quién sabe cuál sería mi rumbo"],
  [144000, "quiero ser un padre ejemplar como tú"],
  [146000, "en los caminos oscuros a mi hijo poder darle luz."],
  [149000, "Por que eres tú, por que eres tú"],
  [152000, "Por que eres tú, por que eres tú"],
  [154000, "la artífice de mi existir"],
  [158000, "por que eres tú, por que eres tú"],
  [160000, "por que eres tú, por que eres tú"],
  [162000, "la que se sacrificó por mí"],
  [167000, "por que eres tú, por que eres tú"],
  [169000, "por que eres tú, por que eres tú"],
  [173000, "la base de mi inspiración"],
  [177000, "por que eres tú, por que eres tú"],
  [178000, "eres mi bendición"],
  [220000, "ESTE DETALLE FUE HECHO CON MUCHISIMO AMOR Y CARIÑO PORQUE TE LO MERECES, LA AMO MADRECITA"]
];

const slideshow = document.getElementById("slideshow");
const carousel = document.getElementById("carousel");
const infoTitle = document.getElementById("info-title");
const infoText = document.getElementById("info-text");
const backgroundMusic = document.getElementById("backgroundMusic");
const lyricsContainer = document.getElementById("lyricsContainer");
const lyricsPre = document.getElementById("lyrics");
const playPauseBtn = document.getElementById("playPauseBtn");
const letterBtn = document.getElementById("letterBtn");
const overlay = document.getElementById("overlay");
const closeLetterBtn = document.getElementById("closeLetterBtn");
const size = 70;

let currentSlide = 0;
let isAnimating = false;
let isPlaying = false;

// ----- Carrusel -----
const slides = slideImages.map(img => {
  const div = document.createElement("div");
  div.className = "slide";
  div.style.backgroundImage = `url(${img})`;
  carousel.appendChild(div);
  return div;
});

function getSlideTransform(position) {
  const radius = size/2;
  const angle = position*47 + 141;
  const scale = position === 0 ? 5 : (position === -1 || position === 1 ? 3 : 1);
  return `rotate(${angle}deg) translateY(${radius}rem) rotate(${-angle}deg) scale(${scale})`;
}

function updateSlides() {
  const positions = [-2, -1, 0, 1, 2];
  slides.forEach((slide,i)=>{
    let offset = (i - currentSlide + slides.length) % slides.length;
    if(offset > slides.length / 2) offset -= slides.length;
    if(positions.includes(offset)) {
      slide.style.display = "block";
      slide.style.transform = getSlideTransform(offset);
      slide.style.opacity = "1";
    } else {
      slide.style.display = "none";
      slide.style.opacity = "0";
    }
  });
  infoTitle.textContent = slideInfo[currentSlide].title;
  infoText.textContent = slideInfo[currentSlide].text;
}

function moveToSlide(target){
  if(isAnimating) return;
  isAnimating = true;
  let diff = (target - currentSlide + slides.length) % slides.length;
  if(diff===0){ isAnimating=false; return; }
  const step = diff > slides.length/2 ? -1 : 1;
  let current = currentSlide;
  function animate(){
    current = (current + step + slides.length) % slides.length;
    currentSlide = current;
    updateSlides();
    if(current !== target){
      setTimeout(animate,300);
    } else {
      isAnimating=false;
    }
  }
  animate();
}

document.querySelector(".arrow.left")
  .addEventListener("click", () => moveToSlide((currentSlide - 1 + slides.length) % slides.length));
document.querySelector(".arrow.right")
  .addEventListener("click", () => moveToSlide((currentSlide + 1) % slides.length));

// ----- Música y letra -----
function syncLyrics() {
  const current = backgroundMusic.currentTime * 1000;
  for (let i = 0; i < songLyrics.length; i++) {
    if (
      current >= songLyrics[i][0] &&
      (i === songLyrics.length - 1 || current < songLyrics[i + 1][0])
    ) {
      lyricsPre.textContent = songLyrics[i][1];
      break;
    }
  }
}

function togglePlayPause() {
  if (isPlaying) {
    backgroundMusic.pause();
    playPauseBtn.textContent = "Reproducir Música";
  } else {
    backgroundMusic.play();
    playPauseBtn.textContent = "Pausar Música";
    lyricsContainer.classList.add("visible");
  }
  isPlaying = !isPlaying;
}

backgroundMusic.addEventListener("timeupdate", syncLyrics);
playPauseBtn.addEventListener("click", togglePlayPause);

// ----- Carta -----
letterBtn.addEventListener("click", () => overlay.classList.add("visible"));
closeLetterBtn.addEventListener("click", () => overlay.classList.remove("visible"));

// Inicializar carrusel
updateSlides();

// Fondo estático inicial
slideshow.style.backgroundImage = "url('./img/Perfil.jpg')";
slideshow.style.backgroundSize = "cover";
slideshow.style.backgroundPosition = "center";
slideshow.style.backgroundAttachment = "fixed";

// Ventana emergente inicial
window.addEventListener("load", () => {
  setTimeout(() => {
    alert("🎵 Bienvenida Madrecita 💖\nPor favor dale clic en 'Reproducir Música' para escuchar la canción que te dedico.");
  }, 500);
});
