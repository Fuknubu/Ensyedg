const intro = document.getElementById("intro");
const gameContainer = document.getElementById("gameContainer");
const final = document.getElementById("final");
const video = document.getElementById("video");

const startBtn = document.getElementById("startBtn");
const openVideo = document.getElementById("openVideo");

const character = document.getElementById("character");
const obstacle = document.getElementById("obstacle");
const scoreEl = document.getElementById("score");
const bgMusic = document.getElementById("bgMusic");

let score = 0;
let finished = false;
let gameStarted = false;

/* BAŞLAT */
startBtn.onclick = () => {
  intro.style.display = "none";
  gameContainer.style.display = "block";
  bgMusic.currentTime = 0;
  bgMusic.play();
  gameStarted = true;
  startGameIntervals();
};

/* ZIPLA */
document.addEventListener("keydown", () => {
  if (!character.classList.contains("jump") && !finished) {
    character.classList.add("jump");
    setTimeout(() => character.classList.remove("jump"), 600);
  }
});

/* SKOR */
setInterval(() => {
  if (!finished && gameStarted) {
    score++;
    scoreEl.textContent = score;

    if (score >= 100) {
      finished = true;
      gameContainer.style.display = "none";
      final.style.display = "flex";
      // ❌ MÜZİK BURADA DURMUYOR
    }
  }
}, 100);

/* ÇARPIŞMA */
setInterval(() => {
  if (!finished && gameStarted) {
    const obsLeft = obstacle.offsetLeft;
    const charBottom = parseInt(getComputedStyle(character).bottom);

    if (obsLeft < 160 && obsLeft > 80 && charBottom < 60) {
      alert("Ahmet'e yakalandın, tekrar dene!");
      location.reload();
    }
  }
}, 10);

/* VİDEO */
openVideo.onclick = () => {
  fadeOutMusic(bgMusic, 1500); // müzik fade out

  final.style.display = "none";
  const container = document.getElementById("videoContainer");
  container.style.display = "block";

  // iframe ekle
  const iframe = document.createElement("iframe");
  iframe.width = "100%";
  iframe.height = "500px";
  iframe.src = "https://www.youtube.com/embed/X18P7VXziiY?autoplay=1&rel=0";
  iframe.frameBorder = "0";
  iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
  iframe.allowFullscreen = true;

  container.appendChild(iframe);
};
function fadeOutMusic(audio, duration = 1500) {
  const step = audio.volume / (duration / 50);

  const fadeInterval = setInterval(() => {
    if (audio.volume > step) {
      audio.volume -= step;
    } else {
      audio.volume = 0;
      audio.pause();
      clearInterval(fadeInterval);
    }
  }, 50);
}
openVideo.addEventListener("click", function (e) {
  const rect = this.getBoundingClientRect();
  const ripple = document.createElement("span");

  const size = Math.max(rect.width, rect.height);
  const x = e.clientX - rect.left - size / 2;
  const y = e.clientY - rect.top - size / 2;

  ripple.className = "ripple";
  ripple.style.width = ripple.style.height = size + "px";
  ripple.style.left = x + "px";
  ripple.style.top = y + "px";

  this.appendChild(ripple);

  setTimeout(() => ripple.remove(), 600);
});