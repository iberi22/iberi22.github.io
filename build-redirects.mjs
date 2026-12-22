// Regenerates the redirect pages for URLs that lived on this site before the
// portfolio moved to /portfolio-iberi22/. Usage: node build-redirects.mjs
import { mkdirSync, writeFileSync } from 'node:fs';

const TARGET = 'https://iberi22.github.io/portfolio-iberi22/';
const PATHS = [
  '',
  'agenda/',
  'blog/',
  'blog/1-ano-usando-jules/',
  'blog/anti-drift-coding-agent-architecture/',
  'blog/benchmarking-ai-agent-token-economics-2026/',
  'blog/multi-agent-orchestration-gestalt/',
  'blog/offline-first-architecture/',
  'blog/protocolo-issues-contrato-xavier-codegraph/',
  'blog/waves-oleadas-sprints-30min-gestalt-vfs/',
  'blog/worldexams-evolucion-arquitectura-3d/',
  'blog/xavier2-memory-core/',
  'contact/',
  'projects/',
  'resources/',
  'simulator/',
  'worldexams-timeline/',
];

const page = (head, body) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Brahyan Belalcazar — Portfolio</title>
${head}
  </head>
  <body>
${body}
  </body>
</html>
`;

for (const path of PATHS) {
  const url = TARGET + path;
  if (path) mkdirSync(path, { recursive: true });
  writeFileSync(
    `${path}index.html`,
    page(
      `    <link rel="canonical" href="${url}" />
    <script>location.replace(${JSON.stringify(url)} + location.search + location.hash);</script>
    <meta http-equiv="refresh" content="0; url=${url}" />`,
      `    <p>This page has moved to <a href="${url}">${url.replace('https://', '')}</a>.</p>`,
    ),
  );
}

writeFileSync(
  '404.html',
  page(
    '    <meta name="robots" content="noindex" />',
    `    <h1>Page not found</h1>
    <p>The portfolio and blog live at <a href="${TARGET}">${TARGET.replace('https://', '')}</a>.</p>`,
  ),
);
console.log(`${PATHS.length} redirects written`);
