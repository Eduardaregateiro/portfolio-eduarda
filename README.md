# Portfólio — Eduarda Regateiro

Site pessoal interativo de Eduarda Regateiro (São José do Rio Preto/SP),
desenvolvedora em formação com foco em back-end **C#/.NET** e front-end **Angular**,
em busca de estágio em TI.

> “Depois de anos organizando dados, contas e processos, hoje aplico essa mesma
> precisão para transformar lógica em código.”

## Tecnologias

- **Vite** + **TypeScript** — build rápido e tipado
- **Three.js** — cena 3D do hero (partículas violeta/ciano e formas em wireframe
  que reagem ao mouse), carregada sob demanda e pausada fora da tela
- **HTML/CSS puros** — sem framework de UI, responsivo e acessível
  (`prefers-reduced-motion`, foco visível, contraste, navegação por teclado)
- **Pixel art em código** — a personagem é gerada a partir de
  `src/pixel-art-data.json` (grade 32×32); a mesma fonte gera o
  `pixel-art.svg` do perfil do GitHub

## Como rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera a pasta dist/
npm run preview  # prévia do build
```

## Publicação (Netlify)

O `netlify.toml` já está configurado:

- **Build command:** `npm run build`
- **Publish directory:** `dist`

Depois de publicar, troque a constante `NETLIFY_URL` em `src/config.ts` pela URL
pública — o botão do projeto “Portfólio interativo” passa a apontar para ela
automaticamente.

## Estrutura

```
index.html              conteúdo e seções (hero, sobre, stack, projetos, trajetória, contato)
netlify.toml            configuração de build/publicação e cabeçalhos
src/
  main.ts               entrada: pixel art, reveal on scroll, carga da cena 3D
  three-scene.ts        cena Three.js do hero
  pixel-art.ts          gera o SVG da pixel art a partir dos dados
  pixel-art-data.json   grade de pixels (fonte única site + GitHub)
  config.ts             NETLIFY_URL (placeholder fácil de trocar)
  style.css             tema dark violeta/ciano, responsivo e acessível
```

## Contato

- E-mail: eduardaregateiro@gmail.com
- LinkedIn: https://www.linkedin.com/in/eduarda-regateiro-74865617b
- GitHub: https://github.com/Eduardaregateiro
