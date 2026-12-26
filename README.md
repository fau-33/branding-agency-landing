# M. — Agência de Branding e Design Digital

[![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vercel](https://img.shields.io/badge/Vercel-Deploy-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://branding-agency-landing.vercel.app)

Landing page moderna e responsiva desenvolvida para uma agência de branding e design digital, com alternância fluida entre **tema claro e escuro**, tipografia **Poppins** otimizada via `next/font/google` e arquitetura modular em React + TypeScript.

## Preview

<p align="center"><img src="docs/demo.gif" alt="Demonstração do projeto" width="800" /></p>

## Demo ao Vivo

Acesse a aplicação publicada em produção na Vercel:

**[https://branding-agency-landing.vercel.app](https://branding-agency-landing.vercel.app)**

---

## Galeria de Screenshots

### Desktop — Tema Claro (`1440×900`)
![Preview Desktop Tema Claro](docs/screenshots/desktop-light.png)

### Desktop — Tema Escuro (`1440×900`)
![Preview Desktop Tema Escuro](docs/screenshots/desktop-dark.png)

### Mobile — Tema Claro (`390×844`)
<p align="center">
  <img src="docs/screenshots/mobile-light.png" alt="Preview Mobile Tema Claro" width="320" />
</p>

---

## Funcionalidades

- **Tema Claro e Escuro (Dark Mode)**: alternância instantânea pelo botão Lua/Sol no cabeçalho, sincronizando estado React (`useState`), variáveis CSS em `globals.css` e transições suaves de cor em todas as seções.
- **Responsividade Completa**: layout adaptado para monitores ultrawide (`1920px`), notebooks (`1440px` / `1024px`), tablets (`768px`) e smartphones (`425px` / `390px`), sem quebra de tipografia ou overflow horizontal.
- **Arquitetura Modular**: interface dividida em componentes reutilizáveis e tipados em `src/components/`:
  - `Topo.tsx` — cabeçalho com marca `M.` e botão acessível de alternância de tema.
  - `SecaoBanner.tsx` — hero em tela cheia (`90vh`) com imagem otimizada via `next/image` (`fill` + `preload`) e hierarquia tipográfica em destaque.
  - `SecaoExperienciaTrabalho.tsx` & `Card.tsx` — seção de experiências com destaque visual em `#feb633` no título (`::before`) e microinteração de hover nos cards.
  - `Rodape.tsx` — rodapé institucional com descrição, ícones de redes sociais em círculos coloridos e barra de copyright.
- **Tipografia e Performance**: fonte Google **Poppins** (pesos `400`, `500`, `600` e `700`) auto-hospedada pelo Next.js sem layout shift, com páginas pré-renderizadas estaticamente.

---

## Tecnologias Utilizadas

- **[Next.js 16](https://nextjs.org/)** (App Router + Turbopack + `next/image` + `next/font/google`)
- **[React 19](https://react.dev/)**
- **[TypeScript 5](https://www.typescriptlang.org/)**
- **[Tailwind CSS 4](https://tailwindcss.com/)** (`@tailwindcss/turbopack` + variáveis CSS de tema)
- **[Lucide React](https://lucide.dev/)** (ícones Lua/Sol para alternância de tema)
- **[React Icons](https://react-icons.github.io/react-icons/)** (ícones de redes sociais no rodapé)
- **[Vercel](https://vercel.com/)** (hospedagem e deploy contínuo em produção)

---

## Como Rodar Localmente

### Pré-requisitos
- **Node.js** 20+ e **npm** instalados.

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/fau-33/branding-agency-landing.git

# 2. Acesse a pasta do projeto
cd branding-agency-landing

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador para visualizar o projeto.

### Scripts Disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor local de desenvolvimento com Turbopack |
| `npm run build` | Gera o build otimizado de produção |
| `npm run start` | Executa o build de produção localmente |
| `npm run lint` | Executa a verificação de código com ESLint |

---

## Estrutura do Projeto

```text
branding-agency-landing/
├── docs/
│   └── screenshots/
│       ├── desktop-light.png
│       ├── desktop-dark.png
│       └── mobile-light.png
├── public/
│   └── banner.jpg
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       ├── Card.tsx
│       ├── Rodape.tsx
│       ├── SecaoBanner.tsx
│       ├── SecaoExperienciaTrabalho.tsx
│       └── Topo.tsx
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Autor

Desenvolvido por [Flávio Félix](https://portfolio-flavio-phi.vercel.app/) • [GitHub](https://github.com/fau-33)
