"use client";

import Link from "next/link";
import { casos } from "@/content/casos";
import { useConteudo } from "@/content/conteudo";
import { arquivo, diferenciais, linkInstagram, linkWhatsApp, mensagens, numerosHistoria, site, tratamentos } from "@/content/site";
import { cidades, linkUnidade, visiveis } from "@/content/unidades";
import { Foto, Pendente, TituloSecao } from "./Base";
import { Casos } from "./Casos";
import { IconeBalao, IconeCarta, IconeCoracao, IconeInstagram, IconeSeta, IconeTratamento, IconeWhatsApp, Losango } from "./Icones";
import { Contador, Paralaxe, Surgir, TituloRevela } from "./Movimento";
import { Unidades } from "./Unidades";

const caixa = "mx-auto max-w-7xl px-5 sm:px-8";

/** Pontos de luz da abertura: posição, tamanho, duração e atraso. */
const poeira: [string, string, string, string][] = [
  ["6%", "3px", "13s", "-2s"],
  ["17%", "2px", "17s", "-9s"],
  ["29%", "4px", "15s", "-5s"],
  ["41%", "2px", "19s", "-12s"],
  ["53%", "3px", "14s", "-7s"],
  ["64%", "2px", "18s", "-3s"],
  ["76%", "4px", "16s", "-10s"],
  ["87%", "2px", "20s", "-6s"],
  ["94%", "3px", "15s", "-13s"],
];

export function Destaque() {
  useConteudo();
  const foto = site.fotos.destaque;
  return (
    <section className="grain relative flex min-h-[100svh] items-end overflow-hidden pb-14 pt-32 sm:pb-20 lg:items-center lg:pb-24">
      {/* Fundo: no celular a foto ocupa a tela; no computador ela vai para a moldura ao lado */}
      <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_78%_30%,#241c0d_0%,#070605_45%,#000000_100%)]" />
      {foto && (
        <Paralaxe className="absolute inset-0 lg:hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={arquivo(foto)} alt="" className="kenburns h-full w-full object-cover object-top" />
        </Paralaxe>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/35 lg:bg-gradient-to-r lg:from-ink lg:via-ink/70 lg:to-transparent" />
      <span className="aura -right-40 top-10 hidden h-[34rem] w-[34rem] opacity-60 lg:block" />
      <span className="aura -left-52 bottom-0 h-[26rem] w-[26rem] opacity-30 [animation-delay:-6s]" />
      <span className="anel anel-gira right-[-14rem] top-1/2 hidden h-[52rem] w-[52rem] -translate-y-1/2 lg:block" />
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {poeira.map((p, i) => (
          <span key={i} className="poeira" style={{ left: p[0], width: p[1], height: p[1], animationDuration: p[2], animationDelay: p[3] }} />
        ))}
      </div>
      {!foto && <span className="pendente absolute right-5 top-28 sm:right-8">Foto a enviar: destaque</span>}

      <div className={`${caixa} relative grid w-full items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]`}>
        <div>
          <Surgir y={16}>
            <p className="eyebrow">Studio Oral Gold</p>
          </Surgir>
          <TituloRevela
            className="display mt-6 text-[3.3rem] sm:text-7xl xl:text-[6.2rem]"
            linhas={[
              <>O seu sorriso,</>,
              <>em seu</>,
              <em key="e" className="gold-text pr-3 font-medium italic">padrão ouro.</em>,
            ]}
          />
          <Surgir atraso={0.6}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ivory/80">
              Um studio de odontologia em que cada detalhe é pensado para você: atendimento reservado, planejamento individual e ambientes à altura do seu sorriso.
            </p>
          </Surgir>
          <Surgir atraso={0.75}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href={linkWhatsApp(mensagens.agendar)} target="_blank" rel="noopener" className="btn btn-gold">
                <IconeWhatsApp width={18} height={18} /> Agendar avaliação
              </a>
              <Link href="/#unidades" className="btn btn-ghost">
                Encontrar minha unidade <IconeSeta />
              </Link>
            </div>
          </Surgir>
          <Surgir atraso={0.9}>
            <p className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-ivory/55">
              {visiveis().map((u, i) => (
                <span key={u.slug} className="flex items-center gap-4">
                  {i > 0 && <span aria-hidden className="h-1 w-1 rotate-45 bg-gold" />}
                  {u.nome}
                </span>
              ))}
            </p>
          </Surgir>
        </div>

        {foto && (
          <Surgir atraso={0.35} y={48} className="relative hidden lg:block">
            <span className="absolute -inset-3 rounded-[2.6rem] border border-gold/25" />
            <span className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full border border-gold/40" />
            <div className="flutua relative aspect-[4/5] overflow-hidden rounded-[2.2rem] shadow-[0_50px_120px_-40px_rgba(201,162,75,.45)]">
              <Paralaxe className="h-full w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={arquivo(foto)} alt="Fachada de uma unidade Studio Oral Gold" className="kenburns h-full w-full object-cover" />
              </Paralaxe>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-2xl border border-gold/25 bg-ink/60 px-5 py-4 backdrop-blur-md">
                <span>
                  <span className="block text-[0.62rem] font-bold uppercase tracking-[0.26em] text-gold">Studio Oral Gold</span>
                  <span className="display mt-1 block text-2xl">Você merece o melhor cuidado.</span>
                </span>
                <Losango className="shrink-0 text-gold" />
              </div>
            </div>
          </Surgir>
        )}
      </div>
      <a href="#tratamentos" className="rolar absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:flex" aria-label="Rolar para os tratamentos">
        <span>Role</span>
        <i aria-hidden />
      </a>
    </section>
  );
}

export function Faixa() {
  useConteudo();
  const itens = ["Atendimento reservado", "Planejamento individual", "Ambientes de alto padrão", "Cuidado em cada detalhe", "Agendamento pelo WhatsApp"];
  const linha = [...itens, ...itens];
  const nomes = tratamentos.map((t) => t.nome);
  return (
    <div className="relative overflow-hidden border-y border-gold/15 bg-coal py-5" aria-hidden>
      <div className="marquee">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {linha.map((t, i) => (
              <span key={i} className="flex items-center gap-8 pr-8 font-display text-2xl italic text-ivory/70">
                {t} <Losango className="text-gold" />
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="marquee marquee-volta mt-3">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center">
            {nomes.map((t, i) => (
              <span key={i} className="contorno pr-10 font-sans text-3xl font-extrabold uppercase tracking-[0.04em] sm:text-4xl">
                {t}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Diferenciais() {
  useConteudo();
  return (
    <section className="relative bg-ink py-16 sm:py-20">
      <div className={caixa}>
        <Surgir>
          <TituloSecao num="04" sobre="A experiência Studio Oral Gold" texto="Do primeiro contato ao acompanhamento, você é recebido com tempo, atenção e clareza.">
            Uma experiência pensada <em className="gold-text italic">nos mínimos detalhes.</em>
          </TituloSecao>
        </Surgir>
        <ul className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-gold/15 bg-gold/15 grid-cols-2 lg:grid-cols-4">
          {diferenciais.map((d, i) => (
            <li key={d.titulo} className="group bg-ink transition-colors duration-500 hover:bg-coal-2">
              <Surgir atraso={i * 0.08} className="flex h-full flex-col p-5 sm:p-7">
                <span className="font-display text-3xl text-gold/50 transition-colors duration-500 group-hover:text-gold">0{i + 1}</span>
                <h3 className="display mt-4 text-2xl">{d.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist">{d.texto}</p>
              </Surgir>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Tratamentos() {
  useConteudo();
  return (
    <section id="tratamentos" className="relative bg-coal py-16 sm:py-20">
      <div className={caixa}>
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <Surgir>
            <TituloSecao num="01" sobre="Tratamentos">
              Excelência em cada <em className="gold-text italic">especialidade.</em>
            </TituloSecao>
          </Surgir>
          <Surgir atraso={0.1}>
            <a href={linkWhatsApp(mensagens.agendar)} target="_blank" rel="noopener" className="btn btn-gold">
              <IconeWhatsApp width={18} height={18} /> Agendar avaliação
            </a>
          </Surgir>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
          {tratamentos.map((t, i) => (
            <li key={t.nome}>
              <Surgir atraso={(i % 5) * 0.06} y={18} className="h-full">
                <a
                  href={linkWhatsApp(mensagens.tratamento(t.nome.toLowerCase()))}
                  target="_blank"
                  rel="noopener"
                  className="card card-hover inclina brilho-passa group flex h-full min-h-44 flex-col gap-4 p-5"
                >
                  <span className="flex items-start justify-between">
                    <IconeTratamento i={i} className="text-gold transition-transform duration-700 group-hover:-translate-y-1 group-hover:scale-110" />
                    <span className="font-display text-base text-gold/50">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <span className="mt-auto">
                    <span className="display block text-2xl leading-tight">{t.nome}</span>
                    <span className="mt-2 block text-[0.82rem] leading-snug text-mist transition-colors duration-500 group-hover:text-ivory/85">{t.texto}</span>
                  </span>
                </a>
              </Surgir>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Estrutura() {
  useConteudo();
  return (
    <section id="estrutura" className="relative overflow-hidden bg-ink py-16 sm:py-20">
      <span className="aura -left-40 top-20 h-[28rem] w-[28rem] opacity-25" />
      <div className={`${caixa} relative`}>
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_1fr]">
          <Surgir>
            <TituloSecao num="03" sobre="Nossa estrutura">
              Ambientes à altura <em className="gold-text italic">do seu sorriso.</em>
            </TituloSecao>
          </Surgir>
          <Surgir atraso={0.15}>
            <p className="text-lg leading-relaxed text-ivory/70">
              Em cada endereço, o mesmo padrão de cuidado. Conheça as nossas unidades e escolha a mais conveniente para a sua rotina.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
              <Link href="/#unidades" className="link-gold">Conheça nossas unidades <IconeSeta /></Link>
              <Link href="/historia/" className="link-gold">Nossa história <IconeSeta /></Link>
            </div>
          </Surgir>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {visiveis().map((u, i) => (
            <li key={u.slug} className="deriva">
              <Surgir atraso={i * 0.08} className="group relative aspect-[4/5] overflow-hidden rounded-2xl border border-gold/25 bg-coal">
                <Link href={linkUnidade(u.slug)} className="block h-full w-full" aria-label={`Unidade ${u.nome}, ${u.cidade}`}>
                  <div className="revela h-full w-full">
                    <Foto
                      src={u.foto}
                      alt={`Fachada da unidade ${u.nome}`}
                      rotulo={`fachada ${u.nome}`}
                      className={`${u.posicao ?? ""} brightness-[0.82] saturate-[0.9] transition duration-700 group-hover:scale-[1.04] group-hover:brightness-100 group-hover:saturate-100`}
                    />
                  </div>
                  <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-ink/25" />
                  <span aria-hidden className="pointer-events-none absolute inset-2 rounded-xl border border-gold/20" />
                  <span aria-hidden className="pointer-events-none absolute inset-x-5 bottom-4">
                    <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.26em] text-gold-soft/80">{u.cidade}</span>
                    <span className="display mt-1 block text-2xl sm:text-3xl">{u.nome}</span>
                  </span>
                </Link>
              </Surgir>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Numeros() {
  useConteudo();
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
      {numerosHistoria.map((n, i) => (
        <Surgir key={n.rotulo} atraso={i * 0.08} className="border-t border-gold/40 pt-6">
          <dd className="display text-6xl sm:text-7xl">
            {n.valor === null ? <span className="opacity-30">—</span> : <span className="gold-text"><Contador valor={n.valor} /></span>}
          </dd>
          <dt className="mt-3 text-sm font-semibold uppercase tracking-[0.16em] opacity-70">{n.rotulo}</dt>
          {n.valor === null && <div className="mt-2"><Pendente /></div>}
        </Surgir>
      ))}
    </dl>
  );
}

export function Historia() {
  useConteudo();
  return (
    <section id="historia" className="relative bg-coal py-16 sm:py-20">
      <div className={caixa}>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Surgir>
              <TituloSecao sobre="Nossa história" texto="Por trás de cada unidade existe uma trajetória de dedicação e vontade de oferecer o melhor cuidado odontológico. Conheça a história do Studio Oral Gold e os valores que nos inspiram.">
                Uma história construída <em className="gold-text italic">sorriso a sorriso.</em>
              </TituloSecao>
            </Surgir>
            <Surgir atraso={0.15}>
              <Link href="/historia/" className="btn btn-ghost mt-10">Conhecer nossa história <IconeSeta /></Link>
            </Surgir>
          </div>
          <Surgir atraso={0.1} className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[5/4] lg:aspect-[4/5]">
              <Foto src={site.fotos.historia} alt="Fachada de unidade Studio Oral Gold" rotulo="equipe ou fachada" />
            </div>
            <span className="absolute -right-5 -top-5 hidden h-28 w-28 rounded-full border border-gold/50 sm:block" />
          </Surgir>
        </div>
        <div className="mt-20"><Numeros /></div>
      </div>
    </section>
  );
}

/** "Goiânia, Brasília e Catalão": cidades das unidades, sem a sigla do estado. */
function listaCidades() {
  const nomes = Array.from(new Set(visiveis().map((u) => u.cidade.replace(/\s*-\s*[A-Z]{2}$/, "")).filter(Boolean)));
  return nomes.length > 1 ? `${nomes.slice(0, -1).join(", ")} e ${nomes[nomes.length - 1]}` : nomes[0] || "";
}

/** O que ainda falta informar nas unidades (some sozinho quando tudo for preenchido no painel). */
function faltasUnidades() {
  const lista = visiveis();
  const faltas: string[] = [];
  if (lista.some((u) => !u.horario)) faltas.push("horários das unidades");
  const semEndereco = lista.filter((u) => !u.endereco).map((u) => u.nome);
  if (semEndereco.length) faltas.push(`endereço de ${semEndereco.join(", ")}`);
  return faltas.join(" e ");
}

export function SecaoUnidades() {
  useConteudo();
  const faltas = faltasUnidades();
  const lugares = listaCidades();
  return (
    <section id="unidades" className="relative overflow-hidden bg-ink py-16 sm:py-20">
      <span className="aura -right-52 top-0 h-[32rem] w-[32rem] opacity-25" />
      <div className={`${caixa} relative`}>
        <Surgir>
          <TituloSecao num="05" sobre="Onde estamos" texto={`${lugares ? lugares + ". " : ""}Busque por cidade, bairro ou nome, trace a rota e agende a sua avaliação.`}>
            Encontre o seu <em className="gold-text italic">Studio Oral Gold.</em>
          </TituloSecao>
        </Surgir>
        <Surgir atraso={0.12} className="mt-12">
          {faltas && (
            <p className="mb-6"><Pendente o={faltas} /></p>
          )}
          <Unidades unidades={visiveis()} cidades={cidades()} />
        </Surgir>
        <p className="mt-10 max-w-2xl text-sm text-mist/80">
          Antes de ir à unidade, confirme horários e eventuais alterações de atendimento com a nossa equipe.
        </p>
      </div>
    </section>
  );
}

export function SecaoCasos() {
  useConteudo();
  const insta = linkInstagram();
  return (
    <section id="casos" className="relative overflow-hidden bg-coal py-16 sm:py-20">
      <div className={`${caixa} relative`}>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Surgir>
            <TituloSecao num="02" sobre="Direto do nosso Instagram">
              Sorrisos que <em className="gold-text italic">contam histórias.</em>
            </TituloSecao>
          </Surgir>
          <Surgir atraso={0.1}>
            {insta ? (
              <a href={insta} target="_blank" rel="noopener" className="link-gold"><IconeInstagram width={18} height={18} /> Ver mais no @{site.instagram}</a>
            ) : (
              <Pendente o="Instagram" />
            )}
          </Surgir>
        </div>
        <Surgir atraso={0.12} className="mt-10">
          {casos.some((c) => !c.instagramUrl && !c.video) && <p className="mb-6"><Pendente o="vídeos do Instagram, com autorização" /></p>}
          <Casos casos={[...casos]} />
        </Surgir>
        <p className="mt-8 max-w-2xl text-sm text-mist/80">
          Publicações divulgadas com autorização. Resultados variam de pessoa para pessoa e dependem de avaliação profissional.
        </p>
      </div>
    </section>
  );
}

/** Trabalhe conosco e SAC lado a lado; nas páginas internas, `so` mostra só um dos dois. */
export function Contato({ so }: { so?: "carreiras" | "sac" }) {
  useConteudo();
  const perfis = [
    { t: "Sou colaborador(a)", d: "Recepção, atendimento, administrativo e outras áreas", m: mensagens.colaborador },
    { t: "Sou dentista", d: "Quero atuar como profissional parceiro", m: mensagens.dentista },
  ];
  const assuntos = [
    { t: "Fazer um elogio", d: "Compartilhe sua experiência", a: "um elogio", I: IconeCoracao },
    { t: "Registrar reclamação", d: "Relate o que aconteceu", a: "uma reclamação", I: IconeBalao },
    { t: "Outros assuntos", d: "Fale com a nossa equipe", a: "outro assunto", I: IconeCarta },
  ];
  const linha = "card card-hover brilho-passa flex items-center gap-4 p-5";
  return (
    <section className="relative border-t border-gold/10 bg-coal py-16 sm:py-20">
      <div className={so ? "mx-auto max-w-3xl px-5 sm:px-8" : `${caixa} grid gap-14 lg:grid-cols-2 lg:gap-16`}>
        {so !== "sac" && <div id="carreiras">
          <Surgir>
            <p className="eyebrow">Faça parte do time</p>
            <h2 className="display mt-4 text-4xl sm:text-5xl">Trabalhe <em className="gold-text italic">com a gente.</em></h2>
          </Surgir>
          <div className="mt-8 grid gap-3">
            {perfis.map((p, i) => (
              <Surgir key={p.t} atraso={0.08 + i * 0.08}>
                <a href={linkWhatsApp(p.m)} target="_blank" rel="noopener" className={linha}>
                  <span className="w-10 shrink-0 font-display text-3xl text-gold/60">0{i + 1}</span>
                  <span>
                    <span className="display block text-2xl">{p.t}</span>
                    <span className="mt-1 block text-sm opacity-65">{p.d}</span>
                  </span>
                  <IconeSeta className="ml-auto shrink-0 text-gold" />
                </a>
              </Surgir>
            ))}
          </div>
          <Link href="/trabalhe-conosco/" className="link-gold mt-6">Saiba mais <IconeSeta /></Link>
        </div>}

        {so !== "carreiras" && <div id="sac">
          <Surgir>
            <p className="eyebrow">Queremos ouvir você</p>
            <h2 className="display mt-4 text-4xl sm:text-5xl">SAC · <em className="gold-text italic">elogios e reclamações</em></h2>
          </Surgir>
          <div className="mt-8 grid gap-3">
            {assuntos.map(({ t, d, a, I }, i) => (
              <Surgir key={t} atraso={0.08 + i * 0.08}>
                <a href={linkWhatsApp(mensagens.sac(a), site.whatsappSac || site.whatsappCentral)} target="_blank" rel="noopener" className={linha}>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold"><I width={20} height={20} /></span>
                  <span>
                    <span className="display block text-2xl">{t}</span>
                    <span className="mt-1 block text-sm opacity-65">{d}</span>
                  </span>
                  <IconeSeta className="ml-auto shrink-0 text-gold" />
                </a>
              </Surgir>
            ))}
          </div>
          <p className="mt-6 text-sm leading-loose opacity-70">
            O atendimento do SAC é feito pelo WhatsApp {site.whatsappSacExibicao || <Pendente o="número do SAC" />}. Evite enviar dados clínicos sensíveis na primeira mensagem.
          </p>
        </div>}
      </div>
    </section>
  );
}

export function ChamadaFinal() {
  useConteudo();
  return (
    <section className="grain relative overflow-hidden bg-ink py-20 sm:py-28">
      <span className="aura left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 opacity-45" />
      <span className="anel anel-gira left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2" />
      <span className="anel anel-pulsa left-1/2 top-1/2 h-[27rem] w-[27rem]" />
      <div className={`${caixa} relative text-center`}>
        <Surgir>
          <p className="eyebrow justify-center">Agende sua avaliação</p>
          <h2 className="display mx-auto mt-6 max-w-4xl text-5xl sm:text-7xl">
            O seu sorriso merece <em className="gold-text italic">o padrão ouro.</em>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-ivory/70">
            Fale com a nossa central e agende a sua avaliação na unidade mais próxima de você.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href={linkWhatsApp(mensagens.agendar)} target="_blank" rel="noopener" className="btn btn-gold">
              <IconeWhatsApp width={18} height={18} /> Conversar no WhatsApp
            </a>
            <Link href="/#unidades" className="btn btn-ghost">Ver unidades <IconeSeta /></Link>
          </div>
          <p className="mt-8 flex flex-wrap items-center justify-center gap-2 text-sm text-mist">
            Central: {site.whatsappCentralExibicao || <Pendente o="número da central" />}
          </p>
        </Surgir>
      </div>
    </section>
  );
}

/** Cabeçalho das páginas internas. */
export function CapaInterna({ sobre, children, texto }: { sobre: string; children: React.ReactNode; texto?: React.ReactNode }) {
  useConteudo();
  return (
    <section className="grain relative overflow-hidden bg-ink pb-20 pt-40 sm:pb-28 sm:pt-52">
      <span className="aura -right-40 -top-20 h-[32rem] w-[32rem] opacity-45" />
      <span className="anel anel-gira -right-40 top-1/2 hidden h-[36rem] w-[36rem] -translate-y-1/2 lg:block" />
      <div className={`${caixa} relative`}>
        <Surgir>
          <p className="eyebrow">{sobre}</p>
          <h1 className="display mt-6 max-w-4xl text-5xl sm:text-7xl">{children}</h1>
          {texto && <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ivory/70">{texto}</p>}
        </Surgir>
      </div>
    </section>
  );
}
