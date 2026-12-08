document.addEventListener("DOMContentLoaded", () => {
  const welcomeScreen = document.getElementById("welcome-screen");
  const openBtn = document.getElementById("open-btn");
  const letterContent = document.getElementById("letter-content");
  const bgMusic = document.getElementById("bg-music");
  const musicToggle = document.getElementById("music-toggle");
  const musicIcon = document.getElementById("music-icon");
  const musicLabel = document.getElementById("music-label");

  // Elementos del visor de collage
  const collageItems = document.querySelectorAll(".collage-item");
  const photoModal = document.getElementById("photo-modal");
  const modalImg = document.getElementById("modal-img");
  const modalCaption = document.getElementById("modal-caption");

  // Volumen objetivo suave (20%)
  const TARGET_VOLUME = 0.2;
  bgMusic.volume = TARGET_VOLUME;

  // Abrir carta e iniciar música con entrada gradual
  openBtn.addEventListener("click", () => {
    welcomeScreen.classList.add("fade-out");
    letterContent.classList.remove("hidden");
    musicToggle.classList.remove("hidden");

    bgMusic.volume = 0.02;
    bgMusic
      .play()
      .then(() => {
        const fadeInterval = setInterval(() => {
          if (bgMusic.volume + 0.02 < TARGET_VOLUME) {
            bgMusic.volume = Number((bgMusic.volume + 0.02).toFixed(2));
          } else {
            bgMusic.volume = TARGET_VOLUME;
            clearInterval(fadeInterval);
          }
        }, 120);
      })
      .catch(() => {
        bgMusic.volume = TARGET_VOLUME;
        musicIcon.textContent = "▶";
        musicLabel.textContent = "Reproducir música";
      });

    setTimeout(() => {
      welcomeScreen.classList.add("hidden");
      initScrollAnimations();
    }, 600);
  });

  // Botón flotante para pausar / reanudar
  musicToggle.addEventListener("click", () => {
    if (bgMusic.paused) {
      bgMusic.play();
      musicIcon.textContent = "❚❚";
      musicLabel.textContent = "Pausar música";
    } else {
      bgMusic.pause();
      musicIcon.textContent = "▶";
      musicLabel.textContent = "Reproducir música";
    }
  });

  // Ampliar fotos del collage al tocarlas
  collageItems.forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const caption = item.getAttribute("data-caption") || "";
      modalImg.src = img.src;
      modalCaption.textContent = caption;
      photoModal.classList.remove("hidden");
    });
  });

  // Cerrar visor al tocar fuera, sobre la foto o presionar Escape
  photoModal.addEventListener("click", () => {
    photoModal.classList.add("hidden");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !photoModal.classList.contains("hidden")) {
      photoModal.classList.add("hidden");
    }
  });

  // Animación suave de aparición al hacer scroll
  function initScrollAnimations() {
    const elements = document.querySelectorAll(".fade-in");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
  }
});
