# Site Studio Oral Gold

Site institucional do Studio Oral Gold. Next.js (App Router) com exportação estática: o resultado de `npm run build` fica na pasta `out/` e pode ser publicado em qualquer hospedagem de arquivos estáticos (ex.: Cloudflare Pages).

## Rodar

```bash
npm install
npm run dev     # desenvolvimento, em http://localhost:3000
npm run build   # gera a pasta out/
```

## Onde editar o conteúdo

| O quê | Arquivo |
| --- | --- |
| WhatsApp, Instagram, domínio, CNPJ, Tag Manager, fotos principais, textos de marca, números e história | `src/content/site.ts` |
| Unidades (nome, cidade, endereço, mapa, foto, horário) | `src/content/unidades.ts` |
| Casos e depoimentos (capa e link do Instagram) | `src/content/casos.ts` |

Fotos vão na pasta `public/` (de preferência em WebP) e são referenciadas pelo caminho, por exemplo `/unidades/setor-bueno.webp`.

Tudo o que estiver vazio aparece no site com a marca **"A preencher"**. Para listar o que falta, procure por `A preencher` no site ou por campos vazios (`""`, `null`) nos arquivos acima.

## Estrutura

- `src/app/` — páginas: início, `/historia`, `/clinicas/[slug]`, `/trabalhe-conosco`, `/fale-conosco`, `/privacidade`, `/cookies`.
- `src/components/Secoes.tsx` — seções da página inicial.
- `src/components/` — topo, rodapé, buscador de unidades, casos, animações.
- `src/app/globals.css` — cores, fontes, botões e efeitos.
