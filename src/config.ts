/**
 * Troque esta constante pela URL pública assim que o site for publicado
 * no Netlify (ex.: "https://eduarda-regateiro.netlify.app").
 * Enquanto estiver com o placeholder, o botão do projeto mostra
 * "Link do Netlify em breve" em vez de apontar para um endereço falso.
 */
export const NETLIFY_URL = "https://eduarda-regateiro.netlify.app";

export const IS_NETLIFY_PUBLISHED = !NETLIFY_URL.includes("SEU-SITE");
