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

  // Volumen inicial suave (35%)
  bgMusic.volume = 0.2;

  // Abrir carta e iniciar música
  openBtn.addEventListener("click", () => {
    welcomeScreen.classList.add("fade-out");
    letterContent.classList.remove("hidden");
    musicToggle.classList.remove("hidden");

    bgMusic.play().catch(() => {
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

  // Cerrar visor al tocar fuera o sobre la foto
  photoModal.addEventListener("click", () => {
    photoModal.classList.add("hidden");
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
      { threshold: 0.12 },
    );

    elements.forEach((el) => observer.observe(el));
  }
});
