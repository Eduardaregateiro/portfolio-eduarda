import data from "./pixel-art-data.json";

type Rect = [number, number, number, number, string];

/**
 * Pixel art desenhada em código: cada retângulo é um "pixel" (ou uma
 * fileira deles) numa grade 32×32. A mesma fonte de dados gera o
 * pixel-art.svg do perfil do GitHub, então site e perfil combinam.
 */
export function pixelArtSvg(withBackground = true): string {
  const rects = (data.rects as Rect[])
    .map(
      ([x, y, w, h, fill]) =>
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`,
    )
    .join("");
  const bg = withBackground
    ? `<rect width="${data.grid}" height="${data.grid}" rx="4" fill="${data.background}"/>`
    : "";
  return `<svg viewBox="0 0 ${data.grid} ${data.grid}" shape-rendering="crispEdges" aria-hidden="true" focusable="false">${bg}${rects}</svg>`;
}
