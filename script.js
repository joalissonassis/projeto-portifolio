document.addEventListener("DOMContentLoaded", () => {
  /* ================== ESTRELAS ================== */
  const starsContainer = document.querySelector(".stars");

  if (starsContainer) {
    const STAR_COUNT = 120;

    for (let i = 0; i < STAR_COUNT; i++) {
      const orbit = document.createElement("div");
      orbit.classList.add("orbit");

      const star = document.createElement("div");
      star.classList.add("star");

      const size = Math.random() * 2 + 1;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;

      const radius = Math.random() * 600 + 50;
      orbit.style.top = `${Math.random() * 100}%`;
      orbit.style.left = `${Math.random() * 100}%`;

      star.style.transform = `translateX(${radius}px)`;

      orbit.style.animationDuration = `${Math.random() * 40 + 20}s`;
      orbit.style.animationDelay = `${Math.random() * 10}s`;

      orbit.appendChild(star);
      starsContainer.appendChild(orbit);
    }
  }

  /* ================== TYPING CONTROLADO POR SCROLL ================== */
  const typingElement = document.querySelector(".typing");
  if (!typingElement) return;

  const texts = ["sou Desenvolvedor Full Stack", "crio experiências digitais"];

  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingStarted = false;

  function typeEffect() {
    const currentText = texts[textIndex];

    if (!isDeleting) {
      typingElement.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentText.length) {
        setTimeout(() => {
          isDeleting = true;
        }, 400);
      }
    } else {
      typingElement.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length; // 🔁 LOOP INFINITO
      }
    }

    setTimeout(typeEffect, isDeleting ? 50 : 20);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !typingStarted) {
          typingStarted = true;
          typeEffect();
        }
      });
    },
    { threshold: 0.6 },
  );

  observer.observe(typingElement);
});

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navMenu.classList.toggle("active");
});
