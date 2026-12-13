// Post-build éco-conception : le CV est 100 % statique (aucune interactivité),
// le JavaScript d'hydratation React/Next n'est donc pas nécessaire côté client.
// Ce script, lancé après `next build`, allège les pages HTML exportées :
//   1. supprime les <script> et les préchargements JS (~175 Ko gzip en moins)
//   2. intègre la feuille CSS directement dans le HTML (1 requête en moins)
//   3. remplace le favicon .ico (15 Ko) par une icône SVG inline (1 requête en moins)
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const basePath = process.env.GITHUB_ACTIONS ? "/CV-projet-ecologie" : "";

const icon =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#174b38"/><text x="16" y="21" font-family="Arial" font-size="13" font-weight="700" fill="#dcebe1" text-anchor="middle">MG</text></svg>'
  );

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (name === "_next") return [];
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return name.endsWith(".html") ? [path] : [];
  });
}

for (const file of htmlFiles(OUT)) {
  let html = readFileSync(file, "utf8");
  const before = html.length;

  // 1. Retire tout le JavaScript
  html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  html = html.replace(/<link\b[^>]*\bas="script"[^>]*\/?>/g, "");
  html = html.replace(/<link\b[^>]*rel="modulepreload"[^>]*\/?>/g, "");

  // 2. CSS inline
  html = html.replace(
    /<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*\/?>/g,
    (_, href) => {
      const css = readFileSync(join(OUT, href.slice(basePath.length)), "utf8");
      return `<style>${css}</style>`;
    }
  );

  // 3. Favicon SVG inline
  html = html.replace(/<link\b[^>]*rel="icon"[^>]*\/?>/g, "");
  html = html.replace("</head>", `<link rel="icon" href="${icon}"/></head>`);

  writeFileSync(file, html);
  console.log(`eco-postbuild: ${file} ${before} -> ${html.length} octets`);
}
