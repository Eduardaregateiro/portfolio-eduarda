import {
  AdditiveBlending,
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  IcosahedronGeometry,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  TorusGeometry,
  WebGLRenderer,
} from "three";

/**
 * Cena do hero: campo de partículas violeta/ciano + formas geométricas
 * em wireframe que acompanham o mouse com suavidade (parallax).
 *
 * Cuidados de performance/acessibilidade:
 * - quantidade de partículas e pixelRatio menores em telas pequenas;
 * - pausa quando o hero sai da tela ou a aba fica oculta;
 * - com prefers-reduced-motion, desenha um único quadro estático.
 */
export function initHeroScene(canvas: HTMLCanvasElement): void {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isSmallScreen = window.innerWidth < 720;

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: !isSmallScreen });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isSmallScreen ? 1.5 : 1.75));

  const scene = new Scene();
  const camera = new PerspectiveCamera(58, 1, 0.1, 100);
  camera.position.z = 13;

  const group = new Group();
  scene.add(group);

  // ---- Partículas ----
  const particleCount = isSmallScreen ? 420 : 1100;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const violet = [0.65, 0.55, 0.98];
  const cyan = [0.13, 0.83, 0.93];
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 30;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 17;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    const c = Math.random() < 0.55 ? violet : cyan;
    colors[i * 3] = c[0];
    colors[i * 3 + 1] = c[1];
    colors[i * 3 + 2] = c[2];
  }
  const particleGeometry = new BufferGeometry();
  particleGeometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  particleGeometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
  const particles = new Points(
    particleGeometry,
    new PointsMaterial({
      size: isSmallScreen ? 0.07 : 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: AdditiveBlending,
      depthWrite: false,
    }),
  );
  group.add(particles);

  // ---- Formas wireframe ----
  const core = new Mesh(
    new IcosahedronGeometry(2.1, 1),
    new MeshBasicMaterial({ color: 0x8b5cf6, wireframe: true, transparent: true, opacity: 0.5 }),
  );
  core.position.set(5.6, 1.6, -2.5);
  group.add(core);

  const ring = new Mesh(
    new TorusGeometry(3.1, 0.035, 10, 90),
    new MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.55 }),
  );
  ring.position.copy(core.position);
  ring.rotation.x = Math.PI / 2.6;
  group.add(ring);

  const smallCore = new Mesh(
    new IcosahedronGeometry(1.05, 0),
    new MeshBasicMaterial({ color: 0x22d3ee, wireframe: true, transparent: true, opacity: 0.4 }),
  );
  smallCore.position.set(-6.4, -2.4, -3.5);
  group.add(smallCore);

  // ---- Interação com o mouse (suavizada) ----
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener(
      "pointermove",
      (event) => {
        targetX = (event.clientX / window.innerWidth - 0.5) * 2;
        targetY = (event.clientY / window.innerHeight - 0.5) * 2;
      },
      { passive: true },
    );
  }

  // ---- Tamanho ----
  const resize = (): void => {
    const parent = canvas.parentElement;
    const width = parent?.clientWidth ?? window.innerWidth;
    const height = parent?.clientHeight ?? window.innerHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    // Em telas estreitas, empurra as formas para não brigarem com o texto.
    const narrow = width < 900;
    core.position.x = narrow ? 3.4 : 5.6;
    ring.position.x = core.position.x;
    smallCore.position.x = narrow ? -3.6 : -6.4;
  };
  resize();
  window.addEventListener("resize", resize, { passive: true });

  const renderFrame = (time: number): void => {
    const t = time * 0.001;
    currentX += (targetX - currentX) * 0.045;
    currentY += (targetY - currentY) * 0.045;

    group.rotation.y = currentX * 0.22 + t * 0.02;
    group.rotation.x = currentY * 0.14;
    particles.rotation.y = t * 0.012;
    core.rotation.y = t * 0.25;
    core.rotation.x = t * 0.16;
    core.position.y = 1.6 + Math.sin(t * 0.9) * 0.28;
    ring.position.y = core.position.y;
    ring.rotation.z = t * 0.18;
    smallCore.rotation.y = -t * 0.3;
    smallCore.position.y = -2.4 + Math.cos(t * 0.8) * 0.24;

    renderer.render(scene, camera);
  };

  if (reducedMotion) {
    renderFrame(1200); // quadro único, estático
    return;
  }

  // ---- Loop com pausa fora da tela / aba oculta ----
  let raf = 0;
  let running = false;
  const loop = (time: number): void => {
    if (!running) return;
    renderFrame(time);
    raf = requestAnimationFrame(loop);
  };
  const start = (): void => {
    if (running) return;
    running = true;
    raf = requestAnimationFrame(loop);
  };
  const stop = (): void => {
    running = false;
    cancelAnimationFrame(raf);
  };

  new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && !document.hidden) start();
        else stop();
      }
    },
    { threshold: 0.02 },
  ).observe(canvas);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  start();
}
