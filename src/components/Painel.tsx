"use client";

import { useCallback, useEffect, useState } from "react";
import type { Caso } from "@/content/casos";
import { completar, type Config } from "@/content/conteudo";
import type { Unidade } from "@/content/unidades";
import { Logo } from "./Base";

type Eu = { email: string; principal: boolean };
type Usuario = { email: string; principal: number };
type Convite = { email: string; expira: number };
type Linha = { dia: string; evento: string; unidade: string; total: number };
type Dados = { eu: Eu; config: Partial<Config> | null; usuarios: Usuario[]; convites: Convite[] };
type Aba = "unidades" | "midia" | "contatos" | "cliques" | "acessos";

const campo =
  "h-12 w-full rounded-xl border border-gold/25 bg-white/[0.04] px-4 text-ivory placeholder:text-mist/50 focus:border-gold focus:outline-none";
const rotuloCls = "mb-2 block text-[0.7rem] font-bold uppercase tracking-[0.18em] text-gold-soft/90";
const mini = "rounded-full border border-gold/25 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-ivory/75 transition-colors hover:border-gold hover:text-gold-soft disabled:opacity-30";

class Falha extends Error {
  constructor(mensagem: string, public status: number) {
    super(mensagem);
  }
}

async function chamar<T>(caminho: string, opcoes?: RequestInit): Promise<T> {
  const r = await fetch(caminho, { credentials: "same-origin", cache: "no-store", ...opcoes });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Falha(d.error || "Não foi possível concluir agora.", r.status);
  return d as T;
}
const emJson = (corpo: unknown, method = "POST"): RequestInit => ({
  method,
  headers: { "content-type": "application/json" },
  body: JSON.stringify(corpo),
});
const textoErro = (e: unknown) => (e instanceof Error ? e.message : "Não foi possível concluir agora.");

/** "(62) 99999-9999" → "5562999999999" (formato usado nos links do WhatsApp). */
function numeroWhats(exibicao: string) {
  let d = exibicao.replace(/\D/g, "");
  if (d.length === 10 || d.length === 11) d = "55" + d;
  return d.length >= 12 && d.length <= 13 ? d : "";
}
const exibirWhats = (n: string) => {
  const d = n.replace(/^55/, "");
  return d.length >= 10 ? `(${d.slice(0, 2)}) ${d.slice(2, d.length - 4)}-${d.slice(-4)}` : n;
};

const paraSlug = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);

/** Reduz a foto no navegador antes de enviar (lado maior de até 1920 px). */
async function reduzir(arquivo: File): Promise<Blob> {
  const img = await createImageBitmap(arquivo);
  const f = Math.min(1, 1920 / Math.max(img.width, img.height));
  const tela = document.createElement("canvas");
  tela.width = Math.round(img.width * f);
  tela.height = Math.round(img.height * f);
  tela.getContext("2d")?.drawImage(img, 0, 0, tela.width, tela.height);
  const gerar = (tipo: string, q?: number) => new Promise<Blob | null>((ok) => tela.toBlob(ok, tipo, q));
  const webp = await gerar("image/webp", 0.86);
  if (webp && webp.type === "image/webp") return webp;
  // Navegadores que não geram WebP: PNG preserva transparência (logo); JPG para fotos.
  const saida = await gerar(arquivo.type === "image/png" ? "image/png" : "image/jpeg", 0.88);
  if (!saida) throw new Error("Não foi possível preparar a imagem.");
  return saida;
}

async function enviarArquivo(arquivo: File): Promise<string> {
  const video = arquivo.type === "video/mp4";
  if (!video && !arquivo.type.startsWith("image/")) throw new Error("Envie uma imagem (JPG, PNG ou WebP) ou um vídeo MP4.");
  const corpo = video ? arquivo : await reduzir(arquivo);
  const r = await chamar<{ url: string }>("/api/admin/media", { method: "POST", headers: { "content-type": corpo.type }, body: corpo });
  return r.url;
}

function Campo({ rotulo, valor, onChange, dica, tipo = "text", ...resto }: {
  rotulo: string;
  valor: string;
  onChange: (v: string) => void;
  dica?: string;
  tipo?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "type">) {
  return (
    <label className="block">
      <span className={rotuloCls}>{rotulo}</span>
      <input type={tipo} value={valor} onChange={(e) => onChange(e.target.value)} className={campo} {...resto} />
      {dica && <span className="mt-1.5 block text-xs text-mist/80">{dica}</span>}
    </label>
  );
}

function Envio({ rotulo, valor, onChange, video = false, dica }: {
  rotulo: string;
  valor: string;
  onChange: (v: string) => void;
  video?: boolean;
  dica?: string;
}) {
  const [estado, setEstado] = useState("");
  const escolher = async (arquivo?: File) => {
    if (!arquivo) return;
    setEstado("Enviando…");
    try {
      onChange(await enviarArquivo(arquivo));
      setEstado("Enviado. Clique em Salvar para publicar.");
    } catch (e) {
      setEstado(textoErro(e));
    }
  };
  return (
    <div>
      <span className={rotuloCls}>{rotulo}</span>
      <div className="flex items-center gap-4">
        <div className="flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gold/20 bg-white/[0.03] text-[0.65rem] uppercase tracking-widest text-mist/60">
          {valor ? (
            video ? (
              <video src={valor} muted playsInline preload="metadata" className="h-full w-full object-cover" />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={valor} alt="" className="h-full w-full object-cover" />
            )
          ) : (
            "vazio"
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <label className={`${mini} cursor-pointer`}>
            {valor ? "Trocar" : "Enviar"}
            <input type="file" accept={video ? "video/mp4" : "image/jpeg,image/png,image/webp"} className="sr-only" onChange={(e) => { void escolher(e.target.files?.[0]); e.target.value = ""; }} />
          </label>
          {valor && <button type="button" className={mini} onClick={() => { onChange(""); setEstado(""); }}>Remover</button>}
        </div>
      </div>
      <p className="mt-1.5 min-h-4 text-xs text-mist/80" aria-live="polite">{estado || dica}</p>
    </div>
  );
}

/* ---------- entrada ---------- */

function Entrada({ convite, aoEntrar }: { convite: string; aoEntrar: () => void }) {
  const [msg, setMsg] = useState("");
  const [ocupado, setOcupado] = useState(false);
  const enviar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setMsg("");
    if (convite && f.get("password") !== f.get("confirm")) return setMsg("As senhas precisam ser iguais.");
    setOcupado(true);
    try {
      await chamar("/api/auth", emJson({ action: convite ? "setup" : "login", email: f.get("email"), password: f.get("password"), token: convite || undefined }));
      if (convite) window.history.replaceState(null, "", window.location.pathname);
      aoEntrar();
    } catch (err) {
      setMsg(textoErro(err));
    } finally {
      setOcupado(false);
    }
  };
  return (
    <div className="flex min-h-screen items-center justify-center px-5 py-16">
      <div className="card w-full max-w-md p-8 sm:p-10">
        <Logo />
        <p className="eyebrow mt-10">Área administrativa</p>
        <h1 className="display mt-4 text-4xl">{convite ? "Crie a sua senha." : "Bem-vindo de volta."}</h1>
        <p className="mt-3 text-sm leading-relaxed text-mist">
          {convite ? "Informe o e-mail convidado e escolha uma senha com pelo menos 10 caracteres." : "Entre com o e-mail e a senha cadastrados pela administração."}
        </p>
        <form onSubmit={enviar} className="mt-8 space-y-5">
          <label className="block">
            <span className={rotuloCls}>E-mail</span>
            <input name="email" type="email" required autoComplete="username" className={campo} />
          </label>
          <label className="block">
            <span className={rotuloCls}>{convite ? "Nova senha" : "Senha"}</span>
            <input name="password" type="password" required minLength={convite ? 10 : 1} autoComplete={convite ? "new-password" : "current-password"} className={campo} />
          </label>
          {convite && (
            <label className="block">
              <span className={rotuloCls}>Repita a senha</span>
              <input name="confirm" type="password" required minLength={10} autoComplete="new-password" className={campo} />
            </label>
          )}
          <p className="min-h-5 text-sm text-gold-soft" role="alert">{msg}</p>
          <button type="submit" disabled={ocupado} className="btn btn-gold w-full disabled:opacity-60">{ocupado ? "Aguarde…" : convite ? "Criar senha e entrar" : "Entrar"}</button>
        </form>
        <p className="mt-6 text-xs leading-relaxed text-mist/80">Novos acessos e senhas esquecidas são resolvidos pelo administrador principal.</p>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <p className="mt-4"><a href="/" className="link-gold">Voltar ao site</a></p>
      </div>
    </div>
  );
}

/* ---------- abas ---------- */

function AbaUnidades({ lista, mudar }: { lista: Unidade[]; mudar: (l: Unidade[]) => void }) {
  const [novas, setNovas] = useState<string[]>([]);
  const editar = (i: number, p: Partial<Unidade>) => mudar(lista.map((u, k) => (k === i ? { ...u, ...p } : u)));
  const mover = (i: number, d: number) => {
    const l = [...lista];
    [l[i], l[i + d]] = [l[i + d], l[i]];
    mudar(l);
  };
  const slugLivre = (base: string, proprio: string) => {
    let s = base || "unidade";
    for (let n = 2; lista.some((u) => u.slug === s && u.slug !== proprio); n++) s = `${base || "unidade"}-${n}`;
    return s;
  };
  const adicionar = () => {
    const slug = slugLivre("nova-unidade", "");
    setNovas([...novas, slug]);
    mudar([...lista, { slug, nome: "", cidade: "", bairro: "", endereco: "", mapa: "", foto: "", horario: "" }]);
  };
  const nomear = (i: number, nome: string) => {
    const u = lista[i];
    if (!novas.includes(u.slug)) return editar(i, { nome });
    const slug = slugLivre(paraSlug(nome), u.slug);
    setNovas(novas.map((s) => (s === u.slug ? slug : s)));
    editar(i, { nome, slug });
  };
  return (
    <div className="space-y-5">
      {lista.map((u, i) => (
        <details key={i} className="card group p-5 sm:p-6" open={novas.includes(u.slug)}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
            <span>
              <span className="display block text-2xl">{u.nome || "Nova unidade"}</span>
              <span className="mt-1 block text-sm text-mist">
                {[u.cidade, u.oculta ? "oculta no site" : "", !u.endereco ? "sem endereço" : "", !u.horario ? "sem horário" : ""].filter(Boolean).join(" · ")}
              </span>
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold group-open:hidden">Editar</span>
            <span className="hidden text-xs font-bold uppercase tracking-[0.18em] text-gold group-open:inline">Fechar</span>
          </summary>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <Campo rotulo="Nome da unidade" valor={u.nome} onChange={(v) => nomear(i, v)} placeholder="Ex.: Setor Bueno" />
            <Campo rotulo="Cidade e estado" valor={u.cidade} onChange={(v) => editar(i, { cidade: v })} placeholder="Ex.: Goiânia - GO" />
            <Campo rotulo="Bairro" valor={u.bairro} onChange={(v) => editar(i, { bairro: v })} />
            <Campo rotulo="Horário de atendimento" valor={u.horario} onChange={(v) => editar(i, { horario: v })} placeholder="Ex.: Seg. a sex., 8h às 18h · Sáb., 8h às 12h" />
            <div className="md:col-span-2">
              <Campo rotulo="Endereço completo" valor={u.endereco} onChange={(v) => editar(i, { endereco: v })} placeholder="Rua, número, bairro, cidade - UF, CEP" />
            </div>
            <Campo rotulo="WhatsApp da unidade" valor={u.whatsapp ? exibirWhats(u.whatsapp) : ""} onChange={(v) => editar(i, { whatsapp: v.replace(/\D/g, "").length >= 10 ? numeroWhats(v) : v.replace(/\D/g, "") })} placeholder="(62) 99999-9999" dica="Vazio = usa o WhatsApp da central." inputMode="tel" />
            <Campo rotulo="Link do Google Maps" valor={u.mapa} onChange={(v) => editar(i, { mapa: v.trim() })} placeholder="https://maps.app.goo.gl/…" dica="Vazio = o site busca pelo endereço." inputMode="url" />
            <Envio rotulo="Foto principal (fachada)" valor={u.foto} onChange={(v) => editar(i, { foto: v, posicao: "" })} />
            <Envio rotulo="Segunda foto (opcional)" valor={u.fotoExtra || ""} onChange={(v) => editar(i, { fotoExtra: v })} />
            <label className="flex items-center gap-3 text-sm text-ivory/85">
              <input type="checkbox" checked={!u.enderecoConfirmar} onChange={(e) => editar(i, { enderecoConfirmar: !e.target.checked })} className="h-5 w-5 accent-[#c9a24b]" />
              Endereço conferido (tira o aviso “confirmar endereço”)
            </label>
            <label className="flex items-center gap-3 text-sm text-ivory/85">
              <input type="checkbox" checked={!!u.oculta} onChange={(e) => editar(i, { oculta: e.target.checked })} className="h-5 w-5 accent-[#c9a24b]" />
              Ocultar esta unidade do site
            </label>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 border-t border-gold/12 pt-5">
            <button type="button" className={mini} disabled={i === 0} onClick={() => mover(i, -1)}>Subir</button>
            <button type="button" className={mini} disabled={i === lista.length - 1} onClick={() => mover(i, 1)}>Descer</button>
            {novas.includes(u.slug) && <button type="button" className={mini} onClick={() => mudar(lista.filter((_, k) => k !== i))}>Descartar</button>}
          </div>
        </details>
      ))}
      <button type="button" className="btn btn-ghost" onClick={adicionar}>+ Nova unidade</button>
    </div>
  );
}

function AbaMidia({ c, mudar }: { c: Config; mudar: (c: Config) => void }) {
  const foto = (k: keyof Config["site"]["fotos"], v: string) => mudar({ ...c, site: { ...c.site, fotos: { ...c.site.fotos, [k]: v } } });
  const editar = (i: number, p: Partial<Caso>) => mudar({ ...c, casos: c.casos.map((x, k) => (k === i ? { ...x, ...p } : x)) });
  const adicionar = () => {
    let n = c.casos.length + 1;
    while (c.casos.some((x) => x.id === `caso-${n}`)) n++;
    mudar({ ...c, casos: [...c.casos, { id: `caso-${n}`, titulo: "", tipo: "video", capa: "", instagramUrl: "" }] });
  };
  return (
    <div className="space-y-10">
      <section className="card p-5 sm:p-6">
        <h2 className="display text-2xl">Fotos do site</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <Envio rotulo="Foto da capa" valor={c.site.fotos.destaque} onChange={(v) => foto("destaque", v)} />
          <Envio rotulo="Foto da página Nossa história" valor={c.site.fotos.historia} onChange={(v) => foto("historia", v)} />
          <Envio rotulo="Logo oficial" valor={c.site.fotos.logo} onChange={(v) => foto("logo", v)} dica="PNG ou WebP com fundo transparente. Vazio = marca desenhada." />
        </div>
      </section>
      <section>
        <h2 className="display text-2xl">Casos e vídeos</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mist">
          Cole o link do reel ou da publicação do Instagram: ele toca dentro do site. Publique apenas casos com autorização de imagem do paciente e com o aviso do CFO na legenda.
        </p>
        <div className="mt-6 space-y-5">
          {c.casos.map((k, i) => (
            <div key={k.id} className="card grid gap-5 p-5 sm:p-6 md:grid-cols-2">
              <Campo rotulo="Título" valor={k.titulo} onChange={(v) => editar(i, { titulo: v })} placeholder="Ex.: Reabilitação do sorriso" />
              <Campo rotulo="Profissional e CRO" valor={k.credito || ""} onChange={(v) => editar(i, { credito: v })} placeholder="Ex.: Dra. Fulana · CRO/GO 00000" />
              <div className="md:col-span-2">
                <Campo rotulo="Link do Instagram" valor={k.instagramUrl} onChange={(v) => editar(i, { instagramUrl: v.trim().split("?")[0] })} placeholder="https://www.instagram.com/reel/…" inputMode="url" />
              </div>
              <Envio rotulo="Capa (foto vertical)" valor={k.capa} onChange={(v) => editar(i, { capa: v })} />
              <Envio rotulo="Vídeo próprio (opcional)" valor={k.video || ""} onChange={(v) => editar(i, { video: v })} video dica="MP4 de até 20 MB. Se houver, toca no lugar do Instagram." />
              <div className="flex flex-wrap items-center gap-2 md:col-span-2">
                <label className="flex items-center gap-2 text-sm text-ivory/85">
                  <input type="checkbox" checked={k.tipo === "post"} onChange={(e) => editar(i, { tipo: e.target.checked ? "post" : "video" })} className="h-5 w-5 accent-[#c9a24b]" />
                  É uma publicação de foto (não vídeo)
                </label>
                <span className="flex-1" />
                <button type="button" className={mini} disabled={i === 0} onClick={() => { const l = [...c.casos]; [l[i], l[i - 1]] = [l[i - 1], l[i]]; mudar({ ...c, casos: l }); }}>Subir</button>
                <button type="button" className={mini} onClick={() => mudar({ ...c, casos: c.casos.filter((_, x) => x !== i) })}>Remover</button>
              </div>
            </div>
          ))}
        </div>
        <button type="button" className="btn btn-ghost mt-5" disabled={c.casos.length >= 12} onClick={adicionar}>+ Novo caso</button>
      </section>
    </div>
  );
}

function AbaContatos({ c, mudar }: { c: Config; mudar: (c: Config) => void }) {
  const s = c.site;
  const set = (p: Partial<Config["site"]>) => mudar({ ...c, site: { ...s, ...p } });
  return (
    <div className="space-y-6">
      <section className="card grid gap-5 p-5 sm:p-6 md:grid-cols-2">
        <h2 className="display text-2xl md:col-span-2">Atendimento</h2>
        <Campo rotulo="WhatsApp da central" valor={s.whatsappCentralExibicao} onChange={(v) => set({ whatsappCentralExibicao: v, whatsappCentral: numeroWhats(v) })} placeholder="(62) 99999-9999" inputMode="tel" dica={s.whatsappCentralExibicao && !s.whatsappCentral ? "Digite com DDD: 10 ou 11 números." : "É o número de todos os botões “Agendar”."} />
        <Campo rotulo="WhatsApp do SAC" valor={s.whatsappSacExibicao} onChange={(v) => set({ whatsappSacExibicao: v, whatsappSac: numeroWhats(v) })} placeholder="(62) 99999-9999" inputMode="tel" dica={s.whatsappSacExibicao && !s.whatsappSac ? "Digite com DDD: 10 ou 11 números." : "Vazio = usa o da central."} />
        <Campo rotulo="Instagram (sem @)" valor={s.instagram} onChange={(v) => set({ instagram: v.replace(/^@/, "").trim() })} placeholder="studiooralgold" />
      </section>
      <section className="card grid gap-5 p-5 sm:p-6 md:grid-cols-2">
        <h2 className="display text-2xl md:col-span-2">Dados legais (rodapé)</h2>
        <Campo rotulo="Razão social" valor={s.razaoSocial} onChange={(v) => set({ razaoSocial: v })} />
        <Campo rotulo="CNPJ" valor={s.cnpj} onChange={(v) => set({ cnpj: v })} placeholder="00.000.000/0000-00" />
        <div className="md:col-span-2">
          <Campo rotulo="Responsável técnico e CRO" valor={s.responsavelTecnico} onChange={(v) => set({ responsavelTecnico: v })} placeholder="Ex.: Dr. Fulano de Tal · CRO/GO 00000" />
        </div>
      </section>
    </div>
  );
}

const nomesEventos: [string, string][] = [["visita", "Visitas"], ["whatsapp", "WhatsApp / Agendar"], ["rota", "Ver rota"], ["instagram", "Instagram"]];

function AbaCliques({ unidades }: { unidades: Unidade[] }) {
  const [linhas, setLinhas] = useState<Linha[] | null>(null);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    chamar<{ linhas: Linha[] }>("/api/admin/eventos").then((d) => setLinhas(d.linhas)).catch((e) => setMsg(textoErro(e)));
  }, []);
  if (msg) return <p className="text-gold-soft">{msg}</p>;
  if (!linhas) return <p className="text-mist">Carregando…</p>;
  const soma = (f: (l: Linha) => boolean) => linhas.filter(f).reduce((t, l) => t + l.total, 0);
  const nome = (slug: string) => (slug ? unidades.find((u) => u.slug === slug)?.nome || slug : "Site em geral");
  const grupos = Array.from(new Set(["", ...unidades.map((u) => u.slug), ...linhas.map((l) => l.unidade)]));
  const dias = Array.from(new Set(linhas.map((l) => l.dia))).sort().reverse();
  const maior = Math.max(1, ...dias.map((d) => soma((l) => l.dia === d && l.evento === "visita")));
  return (
    <div className="space-y-8">
      <p className="text-sm text-mist">Últimos 30 dias. Conta apenas o tipo de clique e a unidade, sem identificar quem clicou.</p>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {nomesEventos.map(([k, r]) => (
          <div key={k} className="card p-5">
            <p className="text-[0.7rem] font-bold uppercase tracking-[0.18em] text-gold-soft/90">{r}</p>
            <p className="display mt-2 text-5xl">{soma((l) => l.evento === k)}</p>
          </div>
        ))}
      </div>
      <div className="card overflow-x-auto p-5 sm:p-6">
        <h2 className="display text-2xl">Por unidade</h2>
        <table className="mt-5 w-full min-w-[32rem] text-left text-sm">
          <thead>
            <tr className="text-[0.68rem] uppercase tracking-[0.16em] text-gold-soft/90">
              <th className="pb-3 font-bold">Unidade</th>
              {nomesEventos.map(([k, r]) => <th key={k} className="pb-3 text-right font-bold">{r}</th>)}
            </tr>
          </thead>
          <tbody>
            {grupos.map((g) => (
              <tr key={g || "geral"} className="border-t border-gold/10">
                <td className="py-3 text-ivory/90">{nome(g)}</td>
                {nomesEventos.map(([k]) => <td key={k} className="py-3 text-right tabular-nums text-ivory/80">{soma((l) => l.unidade === g && l.evento === k)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="card p-5 sm:p-6">
        <h2 className="display text-2xl">Por dia</h2>
        {dias.length === 0 && <p className="mt-4 text-sm text-mist">Ainda não há registros.</p>}
        <ul className="mt-5 space-y-2.5 text-sm">
          {dias.map((d) => {
            const v = soma((l) => l.dia === d && l.evento === "visita");
            const cl = soma((l) => l.dia === d && l.evento !== "visita");
            return (
              <li key={d} className="grid grid-cols-[5.5rem_1fr_auto] items-center gap-3">
                <span className="tabular-nums text-mist">{d.split("-").reverse().slice(0, 2).join("/")}</span>
                <span className="h-2 overflow-hidden rounded-full bg-white/[0.06]"><span className="block h-full rounded-full bg-gold" style={{ width: `${(v / maior) * 100}%` }} /></span>
                <span className="tabular-nums text-ivory/80">{v} {v === 1 ? "visita" : "visitas"} · {cl} {cl === 1 ? "clique" : "cliques"}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function AbaAcessos({ dados, recarregar }: { dados: Dados; recarregar: () => Promise<void> }) {
  const [email, setEmail] = useState("");
  const [link, setLink] = useState("");
  const [msg, setMsg] = useState("");
  const [senha, setSenha] = useState({ atual: "", nova: "" });
  const [msgSenha, setMsgSenha] = useState("");
  const convidar = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    setLink("");
    try {
      const r = await chamar<{ token: string }>("/api/admin/convites", emJson({ email }));
      setLink(`${window.location.origin}/admin/?convite=${r.token}`);
      setEmail("");
      await recarregar();
    } catch (err) {
      setMsg(textoErro(err));
    }
  };
  const remover = async (alvo: string) => {
    setMsg("");
    try {
      await chamar(`/api/admin/usuarios?email=${encodeURIComponent(alvo)}`, { method: "DELETE" });
      await recarregar();
    } catch (err) {
      setMsg(textoErro(err));
    }
  };
  const trocar = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await chamar("/api/auth", emJson({ action: "senha", ...senha }));
      setSenha({ atual: "", nova: "" });
      setMsgSenha("Senha alterada.");
    } catch (err) {
      setMsgSenha(textoErro(err));
    }
  };
  return (
    <div className="space-y-6">
      {dados.eu.principal && (
        <section className="card p-5 sm:p-6">
          <h2 className="display text-2xl">Quem tem acesso</h2>
          <ul className="mt-5 divide-y divide-gold/10">
            {dados.usuarios.map((u) => (
              <li key={u.email} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <span className="break-all text-ivory/90">{u.email}{u.principal ? <span className="ml-2 text-xs uppercase tracking-widest text-gold">principal</span> : null}</span>
                {!u.principal && <button type="button" className={mini} onClick={() => void remover(u.email)}>Remover</button>}
              </li>
            ))}
            {dados.convites.map((v) => (
              <li key={"c" + v.email} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <span className="break-all text-mist">{v.email} <span className="ml-2 text-xs uppercase tracking-widest">convite pendente</span></span>
                <button type="button" className={mini} onClick={() => void remover(v.email)}>Cancelar</button>
              </li>
            ))}
          </ul>
          <form onSubmit={convidar} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex-1"><Campo rotulo="Novo acesso (e-mail)" valor={email} onChange={setEmail} tipo="email" required /></div>
            <button type="submit" className="btn btn-ghost">Gerar link de primeiro acesso</button>
          </form>
          {link && (
            <div className="mt-5 rounded-xl border border-gold/30 bg-white/[0.03] p-4">
              <p className="text-sm text-ivory/85">Envie este link à pessoa. Ele vale 7 dias, serve uma única vez e não será mostrado de novo:</p>
              <p className="mt-2 select-all break-all font-mono text-xs text-gold-soft">{link}</p>
            </div>
          )}
          <p className="mt-3 min-h-5 text-sm text-gold-soft" role="alert">{msg}</p>
        </section>
      )}
      <section className="card p-5 sm:p-6">
        <h2 className="display text-2xl">Trocar a minha senha</h2>
        <form onSubmit={trocar} className="mt-5 grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
          <Campo rotulo="Senha atual" valor={senha.atual} onChange={(v) => setSenha({ ...senha, atual: v })} tipo="password" required autoComplete="current-password" />
          <Campo rotulo="Nova senha (10+ caracteres)" valor={senha.nova} onChange={(v) => setSenha({ ...senha, nova: v })} tipo="password" required minLength={10} autoComplete="new-password" />
          <button type="submit" className="btn btn-ghost">Trocar</button>
        </form>
        <p className="mt-3 min-h-5 text-sm text-gold-soft" role="alert">{msgSenha}</p>
      </section>
    </div>
  );
}

/* ---------- painel ---------- */

const abas: [Aba, string][] = [["unidades", "Unidades"], ["midia", "Fotos e vídeos"], ["contatos", "Contatos e dados legais"], ["cliques", "Cliques e acessos"], ["acessos", "Acessos"]];

export function Painel() {
  const [fase, setFase] = useState<"carregando" | "entrada" | "painel">("carregando");
  const [convite, setConvite] = useState("");
  const [dados, setDados] = useState<Dados | null>(null);
  const [config, setConfig] = useState<Config | null>(null);
  const [aba, setAba] = useState<Aba>("unidades");
  const [mudou, setMudou] = useState(false);
  const [msg, setMsg] = useState("");
  const [salvando, setSalvando] = useState(false);

  const carregar = useCallback(async (manterEdicao = false) => {
    try {
      const d = await chamar<Dados>("/api/admin/dados");
      setDados(d);
      if (!manterEdicao) {
        setConfig(completar(d.config));
        setMudou(false);
      }
      setFase("painel");
    } catch (e) {
      if (e instanceof Falha && e.status !== 401) setMsg(e.message);
      setFase("entrada");
    }
  }, []);

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("convite") || "";
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (c) { setConvite(c); setFase("entrada"); } else void carregar();
  }, [carregar]);

  useEffect(() => {
    if (!mudou) return;
    const avisar = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", avisar);
    return () => window.removeEventListener("beforeunload", avisar);
  }, [mudou]);

  const mudar = (c: Config) => {
    setConfig(c);
    setMudou(true);
    setMsg("");
  };

  const salvar = async () => {
    if (!config) return;
    setSalvando(true);
    setMsg("");
    try {
      const r = await chamar<{ config: Config }>("/api/admin/dados", emJson(config, "PUT"));
      setConfig(completar(r.config));
      setMudou(false);
      setMsg("Salvo. As mudanças aparecem no site em até 1 minuto.");
    } catch (e) {
      if (e instanceof Falha && e.status === 401) setFase("entrada");
      setMsg(textoErro(e));
    } finally {
      setSalvando(false);
    }
  };

  const sair = async () => {
    await chamar("/api/auth", emJson({ action: "logout" })).catch(() => {});
    setDados(null);
    setConfig(null);
    setFase("entrada");
  };

  if (fase === "carregando") return <div data-admin className="flex min-h-screen items-center justify-center text-mist">Carregando…</div>;
  if (fase === "entrada" || !dados || !config) {
    return (
      <div data-admin>
        <Entrada convite={convite} aoEntrar={() => { setConvite(""); void carregar(); }} />
      </div>
    );
  }

  const comSalvar = aba === "unidades" || aba === "midia" || aba === "contatos";
  return (
    <div data-admin className="min-h-screen pb-32">
      <div className="border-b border-gold/15 bg-ink/90">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <Logo />
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="break-all text-mist">{dados.eu.email}</span>
            <a href="/" target="_blank" rel="noopener" className={mini}>Ver site</a>
            <button type="button" className={mini} onClick={() => void sair()}>Sair</button>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8">
        <p className="eyebrow">Área administrativa</p>
        <h1 className="display mt-4 text-5xl">Painel do <em className="gold-text italic">site.</em></h1>
        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Seções do painel">
          {abas.map(([k, r]) => (
            <button key={k} type="button" role="tab" aria-selected={aba === k} onClick={() => setAba(k)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${aba === k ? "border-gold bg-gold text-ink" : "border-gold/25 text-ivory/70 hover:border-gold/70 hover:text-gold-soft"}`}>
              {r}
            </button>
          ))}
        </div>
        <div className="mt-8">
          {aba === "unidades" && <AbaUnidades lista={config.unidades} mudar={(l) => mudar({ ...config, unidades: l })} />}
          {aba === "midia" && <AbaMidia c={config} mudar={mudar} />}
          {aba === "contatos" && <AbaContatos c={config} mudar={mudar} />}
          {aba === "cliques" && <AbaCliques unidades={config.unidades} />}
          {aba === "acessos" && <AbaAcessos dados={dados} recarregar={() => carregar(true)} />}
        </div>
      </div>
      {comSalvar && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/20 bg-coal/95 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
            <p className="text-sm text-ivory/85" aria-live="polite">{msg || (mudou ? "Há alterações não salvas." : "Tudo salvo.")}</p>
            <button type="button" className="btn btn-gold disabled:opacity-50" disabled={!mudou || salvando} onClick={() => void salvar()}>{salvando ? "Salvando…" : "Salvar e publicar"}</button>
          </div>
        </div>
      )}
    </div>
  );
}
