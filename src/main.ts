import "./style.css";
import { pixelArtSvg } from "./pixel-art";
import { IS_NETLIFY_PUBLISHED, NETLIFY_URL } from "./config";

// Pixel art gerada em código (src/pixel-art.ts + pixel-art-data.json)
const pixelArtEl = document.getElementById("pixel-art");
if (pixelArtEl) pixelArtEl.innerHTML = pixelArtSvg();

// Link público do Netlify: basta trocar a constante em src/config.ts
const liveLink = document.getElementById("portfolio-live-link");
if (liveLink instanceof HTMLAnchorElement && IS_NETLIFY_PUBLISHED) {
  liveLink.href = NETLIFY_URL;
  liveLink.textContent = "Acessar o site publicado ↗";
  liveLink.target = "_blank";
  liveLink.rel = "noopener noreferrer";
  liveLink.removeAttribute("aria-disabled");
}

// Ano atual no rodapé
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Animações de entrada ao rolar (desligadas via CSS em prefers-reduced-motion)
const revealEls = document.querySelectorAll<HTMLElement>(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  revealEls.forEach((el, i) => {
    el.style.transitionDelay = `${Math.min(i % 4, 3) * 70}ms`;
    observer.observe(el);
  });
} else {
  revealEls.forEach((el) => el.classList.add("visible"));
}

// Cena Three.js carregada sob demanda, sem travar a primeira pintura
const canvas = document.getElementById("hero-canvas");
if (canvas instanceof HTMLCanvasElement) {
  const loadScene = (): void => {
    import("./three-scene")
      .then(({ initHeroScene }) => initHeroScene(canvas))
      .catch(() => {
        // Sem WebGL o hero continua bonito só com o gradiente CSS.
        canvas.remove();
      });
  };
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(loadScene, { timeout: 1200 });
  } else {
    loadScene();
  }
}
