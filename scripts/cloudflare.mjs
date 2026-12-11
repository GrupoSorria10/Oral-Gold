// Empacota a pasta out/ dentro de um Worker da Cloudflare (arquivos embutidos no código).
// Uso: npm run build && node scripts/cloudflare.mjs && npx wrangler deploy
import { cpSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { extname, join, relative } from "node:path";

const origem = "out";
const destino = ".cf";
const tipos = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".mp4": "video/mp4",
};

function listar(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? listar(p) : [p];
  });
}

rmSync(destino, { recursive: true, force: true });
mkdirSync(join(destino, "f"), { recursive: true });

const arquivos = listar(origem).sort();
const imports = [];
const mapa = [];
arquivos.forEach((arq, i) => {
  cpSync(arq, join(destino, "f", `${i}.bin`));
  const rota = "/" + relative(origem, arq).split("\\").join("/");
  imports.push(`import a${i} from "./f/${i}.bin";`);
  mapa.push(`  ${JSON.stringify(rota)}: [a${i}, ${JSON.stringify(tipos[extname(arq)] || "application/octet-stream")}],`);
});

cpSync("worker/api.js", join(destino, "api.js"));

writeFileSync(
  join(destino, "worker.js"),
  `import { api } from "./api.js";
${imports.join("\n")}

const arquivos = {
${mapa.join("\n")}
};

function responder(rota, status, metodo) {
  const [corpo, tipo] = arquivos[rota];
  const fixo = rota.startsWith("/_next/static/");
  return new Response(metodo === "HEAD" ? null : corpo, {
    status,
    headers: {
      "content-type": tipo,
      "cache-control": fixo ? "public, max-age=31536000, immutable" : "public, max-age=300",
      "x-content-type-options": "nosniff",
      "referrer-policy": "strict-origin-when-cross-origin",
      ...(rota.startsWith("/admin") ? { "x-robots-tag": "noindex, nofollow", "cache-control": "no-cache" } : {}),
    },
  });
}

export default {
  fetch(pedido, env) {
    if (new URL(pedido.url).pathname.startsWith("/api/")) return api(pedido, env);
    if (pedido.method !== "GET" && pedido.method !== "HEAD") return new Response("Método não permitido", { status: 405 });
    const url = new URL(pedido.url);
    let rota;
    try {
      rota = decodeURIComponent(url.pathname);
    } catch {
      rota = url.pathname;
    }
    if (arquivos[rota]) return responder(rota, 200, pedido.method);
    if (rota.endsWith("/") && arquivos[rota + "index.html"]) return responder(rota + "index.html", 200, pedido.method);
    if (arquivos[rota + "/index.html"]) return Response.redirect(url.origin + rota + "/" + url.search, 308);
    return responder("/404.html", 404, pedido.method);
  },
};
`,
);
console.log(`${arquivos.length} arquivos empacotados em ${destino}/`);
