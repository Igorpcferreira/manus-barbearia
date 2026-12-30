# Manu's Barbearia

Site da **Manu's Barbearia** (Goiânia-GO), no ar em www.manusbarbearia.com.br.

## O que está no ar: a V3

Desde 29/12/2026. HTML, CSS e JavaScript nativo, escritos à mão, sem framework.

| Onde | O que é |
| --- | --- |
| `public/index.html` | A home |
| `public/catalogo/` | O catálogo de cortes: curtir, escolher, agendar (`noindex`) |
| `public/sistema/` | A folha viva do design system: cada peça com o código (`noindex`) |
| `public/base/dados.js` | **Preços, tempos, links do Booksy, planos, horários e notas** |
| `public/base/sistema.css` e `sistema.js` | Cores, letras, peças e comportamento comum às páginas |
| `public/img/`, `public/fonts/` | Imagens `.webp` (`-p` e `-m` são as versões menores, para celular) e fontes |

**Mudou preço, horário ou link:** edite `public/base/dados.js`. Só três coisas repetem o texto no `public/index.html`: o preço
dos planos nas dúvidas e na lista para quem está sem JavaScript, os horários do contato e os dados para o Google (JSON-LD).

- Ícones: Boxicons (licença MIT), em `public/base/icones.svg`. Rolagem: Lenis (licença MIT), em `public/base/vendor/`
- O mapa do Google só carrega depois que a pessoa aceita os cookies ou toca em "Mostrar o mapa"

A V2 está no histórico do Git: `git show 2b7469e:public/index.html`.

`/novo` e `/novo/` redirecionam para a home (`vercel.json`), porque o link de teste chegou a ser
mandado.

## A V1, fora do ar

O site anterior, em Astro, continua em `src/`, mas não é publicado: a página dele foi renomeada para
`src/pages/_index-v1.astro`, e o Astro não transforma em rota arquivo que começa com `_`.

Para voltar à V1: renomeie de volta para `src/pages/index.astro` e apague `public/index.html`.

`legacy/prototype.html` é o protótipo que deu origem à V1. Não é publicado.

## Como o deploy funciona

A Vercel está configurada como projeto Astro (`astro build`, saída em `dist`). Como não há rota em
`src/pages`, o build só copia `public/` para `dist/`, e é isso que vai ao ar.

**Push na `main` publica.**

Para conferir o build localmente (Node 24, fixado no `.nvmrc`):

```bash
npm ci
npm run build      # gera dist/
npm run preview    # serve o dist/
```

O `.npmrc` aponta para o registry público do npm, para o projeto não depender do registry
configurado no npm global da máquina.
