// API do site Studio Oral Gold (roda no Worker da Cloudflare).
// Guarda o conteúdo editado no painel (/admin), os acessos, as fotos enviadas e a contagem de cliques.
// Ligações esperadas (wrangler.jsonc): DB = banco D1, MIDIA = armazenamento KV.

const COOKIE = "sog_s";
const SESSAO_S = 12 * 60 * 60;
const CONVITE_S = 7 * 24 * 60 * 60;
const ITERACOES = 100000;
const EVENTOS = ["visita", "whatsapp", "rota", "instagram"];
const TIPOS_MIDIA = { "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png", "video/mp4": "mp4" };
const MAX_IMAGEM = 5 * 1024 * 1024;
const MAX_VIDEO = 20 * 1024 * 1024;

const agora = () => Math.floor(Date.now() / 1000);
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
const aleatorio = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha256 = async (texto) => hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(texto)));

function json(dados, status = 200, cabecalhos = {}) {
  return new Response(JSON.stringify(dados), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", ...cabecalhos },
  });
}
const erro = (mensagem, status = 400) => json({ error: mensagem }, status);

function iguais(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

async function hashSenha(senha, sal) {
  const chave = await crypto.subtle.importKey("raw", new TextEncoder().encode(senha), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: new TextEncoder().encode(sal), iterations: ITERACOES }, chave, 256);
  return hex(bits);
}

let tabelasProntas = false;
async function prepararTabelas(db) {
  if (tabelasProntas) return;
  await db.batch(
    [
      "CREATE TABLE IF NOT EXISTS dados (k TEXT PRIMARY KEY, v TEXT NOT NULL)",
      "CREATE TABLE IF NOT EXISTS usuarios (email TEXT PRIMARY KEY, sal TEXT NOT NULL, hash TEXT NOT NULL, principal INTEGER NOT NULL DEFAULT 0, criado INTEGER NOT NULL)",
      "CREATE TABLE IF NOT EXISTS convites (hash TEXT PRIMARY KEY, email TEXT NOT NULL, principal INTEGER NOT NULL DEFAULT 0, expira INTEGER NOT NULL)",
      "CREATE TABLE IF NOT EXISTS sessoes (hash TEXT PRIMARY KEY, email TEXT NOT NULL, expira INTEGER NOT NULL)",
      "CREATE TABLE IF NOT EXISTS tentativas (chave TEXT PRIMARY KEY, n INTEGER NOT NULL, ate INTEGER NOT NULL)",
      "CREATE TABLE IF NOT EXISTS eventos (dia TEXT NOT NULL, evento TEXT NOT NULL, unidade TEXT NOT NULL, total INTEGER NOT NULL, PRIMARY KEY (dia, evento, unidade))",
    ].map((s) => db.prepare(s)),
  );
  tabelasProntas = true;
}

/* ---------- validação do conteúdo salvo pelo painel ---------- */

const texto = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const digitos = (v, max) => texto(v, 40).replace(/\D/g, "").slice(0, max);
const slug = (v) => (typeof v === "string" && /^[a-z0-9][a-z0-9-]{0,39}$/.test(v) ? v : "");
/** Aceita caminho do próprio site ("/fotos/x.webp") ou endereço https. */
function endereco(v, prefixo = "https://") {
  const s = texto(v, 400);
  if (!s) return "";
  if (s.startsWith("/") && !s.startsWith("//") && !/[\s"'<>\\]/.test(s)) return s;
  if (s.startsWith(prefixo) && !/[\s"'<>\\]/.test(s)) return s;
  return "";
}

function limparConfig(c) {
  if (!c || typeof c !== "object") throw new Error("Conteúdo inválido.");
  const s = c.site && typeof c.site === "object" ? c.site : {};
  const f = s.fotos && typeof s.fotos === "object" ? s.fotos : {};
  const site = {
    whatsappCentral: digitos(s.whatsappCentral, 15),
    whatsappCentralExibicao: texto(s.whatsappCentralExibicao, 30),
    whatsappSac: digitos(s.whatsappSac, 15),
    whatsappSacExibicao: texto(s.whatsappSacExibicao, 30),
    instagram: texto(s.instagram, 40).replace(/[^A-Za-z0-9._]/g, ""),
    razaoSocial: texto(s.razaoSocial, 120),
    cnpj: texto(s.cnpj, 20),
    responsavelTecnico: texto(s.responsavelTecnico, 120),
    fotos: { logo: endereco(f.logo), destaque: endereco(f.destaque), historia: endereco(f.historia) },
  };
  const vistos = new Set();
  const unidades = (Array.isArray(c.unidades) ? c.unidades : []).slice(0, 40).map((u) => {
    const id = slug(u && u.slug);
    if (!id || vistos.has(id)) throw new Error("Cada unidade precisa de um identificador único (letras minúsculas, números e hífen).");
    vistos.add(id);
    const nome = texto(u.nome, 80);
    if (!nome) throw new Error("Há uma unidade sem nome.");
    return {
      slug: id,
      nome,
      cidade: texto(u.cidade, 80),
      bairro: texto(u.bairro, 80),
      endereco: texto(u.endereco, 240),
      enderecoConfirmar: u.enderecoConfirmar === true,
      mapa: endereco(u.mapa),
      foto: endereco(u.foto),
      fotoExtra: endereco(u.fotoExtra),
      posicao: typeof u.posicao === "string" && /^object-\[[0-9%_.]{1,16}\]$/.test(u.posicao) ? u.posicao : "",
      horario: texto(u.horario, 200),
      whatsapp: digitos(u.whatsapp, 15),
      pendente: u.pendente === true,
      oculta: u.oculta === true,
    };
  });
  const idsCasos = new Set();
  const casos = (Array.isArray(c.casos) ? c.casos : []).slice(0, 12).map((k) => {
    const id = slug(k && k.id);
    if (!id || idsCasos.has(id)) throw new Error("Cada caso precisa de um identificador único.");
    idsCasos.add(id);
    return {
      id,
      titulo: texto(k.titulo, 80) || "Caso",
      tipo: k.tipo === "post" ? "post" : "video",
      capa: endereco(k.capa),
      instagramUrl: endereco(k.instagramUrl, "https://www.instagram.com/").replace(/^\/.*/, ""),
      video: endereco(k.video),
      credito: texto(k.credito, 120),
    };
  });
  return { site, unidades, casos };
}

/* ---------- sessão ---------- */

function cookieDe(pedido) {
  const m = (pedido.headers.get("cookie") || "").match(new RegExp("(?:^|;\\s*)" + COOKIE + "=([a-f0-9]{64})"));
  return m ? m[1] : "";
}
const cookieSessao = (token, vida) => `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${vida}`;

async function usuarioDaSessao(pedido, db) {
  const token = cookieDe(pedido);
  if (!token) return null;
  const linha = await db
    .prepare("SELECT u.email, u.principal FROM sessoes s JOIN usuarios u ON u.email = s.email WHERE s.hash = ? AND s.expira > ?")
    .bind(await sha256(token), agora())
    .first();
  return linha ? { email: linha.email, principal: linha.principal === 1 } : null;
}

async function abrirSessao(db, email) {
  const token = aleatorio(32);
  await db.batch([
    db.prepare("DELETE FROM sessoes WHERE expira <= ?").bind(agora()),
    db.prepare("INSERT INTO sessoes (hash, email, expira) VALUES (?, ?, ?)").bind(await sha256(token), email, agora() + SESSAO_S),
  ]);
  return token;
}

const senhaValida = (s) => typeof s === "string" && s.length >= 10 && s.length <= 200;
const emailValido = (e) => typeof e === "string" && e.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

/* ---------- rotas ---------- */

async function rotaAuth(pedido, db) {
  const corpo = await pedido.json().catch(() => ({}));
  const acao = corpo.action;

  if (acao === "logout") {
    const token = cookieDe(pedido);
    if (token) await db.prepare("DELETE FROM sessoes WHERE hash = ?").bind(await sha256(token)).run();
    return json({ ok: true }, 200, { "set-cookie": cookieSessao("", 0) });
  }

  if (acao === "senha") {
    const eu = await usuarioDaSessao(pedido, db);
    if (!eu) return erro("Entre novamente.", 401);
    if (!senhaValida(corpo.nova)) return erro("A nova senha precisa ter pelo menos 10 caracteres.");
    const u = await db.prepare("SELECT sal, hash FROM usuarios WHERE email = ?").bind(eu.email).first();
    if (!u || !iguais(await hashSenha(String(corpo.atual || ""), u.sal), u.hash)) return erro("A senha atual não confere.", 403);
    const sal = aleatorio(16);
    await db.batch([
      db.prepare("UPDATE usuarios SET sal = ?, hash = ? WHERE email = ?").bind(sal, await hashSenha(corpo.nova, sal), eu.email),
      db.prepare("DELETE FROM sessoes WHERE email = ? AND hash != ?").bind(eu.email, await sha256(cookieDe(pedido))),
    ]);
    return json({ ok: true });
  }

  const email = String(corpo.email || "").trim().toLowerCase();
  const ip = pedido.headers.get("cf-connecting-ip") || "sem-ip";
  const chave = "ip:" + ip;
  const t = await db.prepare("SELECT n, ate FROM tentativas WHERE chave = ?").bind(chave).first();
  if (t && t.ate > agora() && t.n >= 8) return erro("Muitas tentativas. Aguarde 15 minutos e tente de novo.", 429);
  const falhou = async (mensagem) => {
    const n = t && t.ate > agora() ? t.n + 1 : 1;
    await db.prepare("INSERT INTO tentativas (chave, n, ate) VALUES (?, ?, ?) ON CONFLICT(chave) DO UPDATE SET n = excluded.n, ate = excluded.ate").bind(chave, n, agora() + 900).run();
    return erro(mensagem, 403);
  };

  if (acao === "setup") {
    if (!emailValido(email) || typeof corpo.token !== "string") return falhou("Link de primeiro acesso inválido.");
    if (!senhaValida(corpo.password)) return erro("A senha precisa ter pelo menos 10 caracteres.");
    const hash = await sha256(corpo.token);
    const convite = await db.prepare("SELECT email, principal FROM convites WHERE hash = ? AND expira > ?").bind(hash, agora()).first();
    if (!convite || convite.email !== email) return falhou("Link de primeiro acesso inválido ou vencido, ou e-mail diferente do convidado.");
    const sal = aleatorio(16);
    await db.batch([
      db.prepare("INSERT INTO usuarios (email, sal, hash, principal, criado) VALUES (?, ?, ?, ?, ?) ON CONFLICT(email) DO UPDATE SET sal = excluded.sal, hash = excluded.hash, principal = MAX(principal, excluded.principal)")
        .bind(email, sal, await hashSenha(corpo.password, sal), convite.principal, agora()),
      db.prepare("DELETE FROM convites WHERE hash = ?").bind(hash),
      db.prepare("DELETE FROM sessoes WHERE email = ?").bind(email),
    ]);
    return json({ ok: true }, 200, { "set-cookie": cookieSessao(await abrirSessao(db, email), SESSAO_S) });
  }

  if (acao === "login") {
    const u = emailValido(email) ? await db.prepare("SELECT sal, hash FROM usuarios WHERE email = ?").bind(email).first() : null;
    // Calcula o hash mesmo sem usuário, para não revelar pelo tempo de resposta se o e-mail existe.
    const calculado = await hashSenha(String(corpo.password || ""), u ? u.sal : "sal-de-enchimento");
    if (!u || !iguais(calculado, u.hash)) return falhou("E-mail ou senha incorretos.");
    await db.prepare("DELETE FROM tentativas WHERE chave = ?").bind(chave).run();
    return json({ ok: true }, 200, { "set-cookie": cookieSessao(await abrirSessao(db, email), SESSAO_S) });
  }

  return erro("Ação desconhecida.");
}

async function lerConfig(db) {
  const linha = await db.prepare("SELECT v FROM dados WHERE k = 'config'").first();
  return linha ? JSON.parse(linha.v) : null;
}

async function rotaAdmin(pedido, env, url, eu) {
  const db = env.DB;
  const caminho = url.pathname.slice("/api/admin/".length);
  const metodo = pedido.method;

  if (caminho === "dados" && metodo === "GET") {
    const usuarios = eu.principal ? (await db.prepare("SELECT email, principal FROM usuarios ORDER BY criado").all()).results : [];
    const convites = eu.principal ? (await db.prepare("SELECT email, expira FROM convites WHERE expira > ? ORDER BY expira").bind(agora()).all()).results : [];
    return json({ eu, config: await lerConfig(db), usuarios, convites });
  }

  if (caminho === "dados" && metodo === "PUT") {
    let config;
    try {
      config = limparConfig(await pedido.json());
    } catch (e) {
      return erro(e instanceof Error ? e.message : "Conteúdo inválido.");
    }
    const v = JSON.stringify(config);
    if (v.length > 200000) return erro("Conteúdo grande demais.");
    await db.prepare("INSERT INTO dados (k, v) VALUES ('config', ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v").bind(v).run();
    return json({ ok: true, config });
  }

  if (caminho === "media" && metodo === "POST") {
    const tipo = (pedido.headers.get("content-type") || "").split(";")[0].trim();
    const ext = TIPOS_MIDIA[tipo];
    if (!ext) return erro("Envie imagem (JPG, PNG ou WebP) ou vídeo MP4.");
    const corpo = await pedido.arrayBuffer();
    const limite = ext === "mp4" ? MAX_VIDEO : MAX_IMAGEM;
    if (!corpo.byteLength) return erro("Arquivo vazio.");
    if (corpo.byteLength > limite) return erro(ext === "mp4" ? "O vídeo passa de 20 MB. Use o link do Instagram." : "A imagem passa de 5 MB.");
    const id = `${aleatorio(12)}.${ext}`;
    await env.MIDIA.put("m:" + id, corpo, { metadata: { tipo, por: eu.email, em: agora() } });
    return json({ ok: true, url: "/api/media/" + id });
  }

  if (caminho === "eventos" && metodo === "GET") {
    const desde = new Date(Date.now() - 29 * 86400000).toISOString().slice(0, 10);
    const linhas = (await db.prepare("SELECT dia, evento, unidade, total FROM eventos WHERE dia >= ? ORDER BY dia").bind(desde).all()).results;
    return json({ desde, linhas });
  }

  if (caminho === "convites" && metodo === "POST") {
    if (!eu.principal) return erro("Somente o administrador principal cadastra acessos.", 403);
    const corpo = await pedido.json().catch(() => ({}));
    const email = String(corpo.email || "").trim().toLowerCase();
    if (!emailValido(email)) return erro("Informe um e-mail válido.");
    const token = aleatorio(32);
    await db.batch([
      db.prepare("DELETE FROM convites WHERE email = ? OR expira <= ?").bind(email, agora()),
      db.prepare("INSERT INTO convites (hash, email, principal, expira) VALUES (?, ?, 0, ?)").bind(await sha256(token), email, agora() + CONVITE_S),
    ]);
    return json({ ok: true, email, token });
  }

  if (caminho === "usuarios" && metodo === "DELETE") {
    if (!eu.principal) return erro("Somente o administrador principal remove acessos.", 403);
    const email = (url.searchParams.get("email") || "").toLowerCase();
    if (email === eu.email) return erro("Você não pode remover o próprio acesso.");
    await db.batch([
      db.prepare("DELETE FROM usuarios WHERE email = ? AND principal = 0").bind(email),
      db.prepare("DELETE FROM sessoes WHERE email = ? AND email NOT IN (SELECT email FROM usuarios)").bind(email),
      db.prepare("DELETE FROM convites WHERE email = ?").bind(email),
    ]);
    return json({ ok: true });
  }

  return erro("Não encontrado.", 404);
}

async function rotaMedia(pedido, env, id) {
  if (!/^[a-f0-9]{24}\.(webp|jpg|png|mp4)$/.test(id)) return erro("Não encontrado.", 404);
  const { value, metadata } = await env.MIDIA.getWithMetadata("m:" + id, { type: "arrayBuffer" });
  if (!value) return erro("Não encontrado.", 404);
  const cabecalhos = {
    "content-type": (metadata && metadata.tipo) || "application/octet-stream",
    "cache-control": "public, max-age=31536000, immutable",
    "x-content-type-options": "nosniff",
    "accept-ranges": "bytes",
  };
  const faixa = (pedido.headers.get("range") || "").match(/^bytes=(\d*)-(\d*)$/);
  if (faixa && (faixa[1] || faixa[2])) {
    const total = value.byteLength;
    let ini = faixa[1] ? Number(faixa[1]) : Math.max(0, total - Number(faixa[2]));
    let fim = faixa[1] && faixa[2] ? Math.min(Number(faixa[2]), total - 1) : total - 1;
    if (ini >= total || ini > fim) return new Response(null, { status: 416, headers: { "content-range": `bytes */${total}` } });
    return new Response(pedido.method === "HEAD" ? null : value.slice(ini, fim + 1), {
      status: 206,
      headers: { ...cabecalhos, "content-range": `bytes ${ini}-${fim}/${total}`, "content-length": String(fim - ini + 1) },
    });
  }
  return new Response(pedido.method === "HEAD" ? null : value, { headers: cabecalhos });
}

async function rotaEventos(pedido, db) {
  const corpo = await pedido.json().catch(() => ({}));
  if (!EVENTOS.includes(corpo.event)) return erro("Evento desconhecido.");
  const unidade = slug(corpo.unitId) || "";
  const dia = new Date().toISOString().slice(0, 10);
  await db
    .prepare("INSERT INTO eventos (dia, evento, unidade, total) VALUES (?, ?, ?, 1) ON CONFLICT(dia, evento, unidade) DO UPDATE SET total = total + 1")
    .bind(dia, corpo.event, unidade)
    .run();
  return new Response(null, { status: 204 });
}

export async function api(pedido, env) {
  const url = new URL(pedido.url);
  const metodo = pedido.method;
  try {
    if (!env.DB || !env.MIDIA) return erro("Painel ainda não configurado.", 503);
    if (url.pathname.startsWith("/api/media/") && (metodo === "GET" || metodo === "HEAD")) {
      return await rotaMedia(pedido, env, url.pathname.slice("/api/media/".length));
    }
    await prepararTabelas(env.DB);

    if (url.pathname === "/api/site" && metodo === "GET") {
      return json({ config: await lerConfig(env.DB) }, 200, { "cache-control": "public, max-age=60" });
    }

    // Tudo o que altera dados só é aceito quando vem das páginas do próprio site.
    if (metodo !== "GET" && metodo !== "HEAD" && pedido.headers.get("origin") !== url.origin) return erro("Origem não permitida.", 403);

    if (url.pathname === "/api/events" && metodo === "POST") return await rotaEventos(pedido, env.DB);
    if (url.pathname === "/api/auth" && metodo === "POST") return await rotaAuth(pedido, env.DB);
    if (url.pathname.startsWith("/api/admin/")) {
      const eu = await usuarioDaSessao(pedido, env.DB);
      if (!eu) return erro("Entre para continuar.", 401);
      return await rotaAdmin(pedido, env, url, eu);
    }
    return erro("Não encontrado.", 404);
  } catch (e) {
    console.error("api", url.pathname, e && e.message);
    return erro("Não foi possível concluir agora. Tente de novo em instantes.", 500);
  }
}
