# Strategic Manager Consulting — Website

Site institucional (MVP) da **Strategic Manager Consulting**, feito com [Astro](https://astro.build).
Gera um site 100% estático, pronto para publicar em qualquer hospedagem (Netlify, Vercel, Cloudflare Pages, Hostinger, etc.).

## Comandos

| Comando           | Ação                                             |
| ----------------- | ------------------------------------------------ |
| `npm install`     | Instala as dependências (Node 22.23+)            |
| `npm run dev`     | Servidor de desenvolvimento em `localhost:4321`  |
| `npm run build`   | Gera o site estático em `dist/`                  |
| `npm run preview` | Pré-visualiza o build localmente                 |

## Páginas

| Rota                             | Página                                   |
| -------------------------------- | ---------------------------------------- |
| `/`                              | Home                                     |
| `/sobre`                         | Sobre Nós                                |
| `/servicos`                      | Hub de Serviços & Normas                 |
| `/servicos/iso-9001` … `iso-45001` | Páginas das normas (geradas por dados) |
| `/servicos/outras-isos`          | ISO 22301 e IATF 16949                   |
| `/servicos/conformidade-legal`   | Diagnóstico de Conformidade Legal        |
| `/servicos/outros-servicos`      | Outros Serviços Especializados           |
| `/treinamentos`                  | Treinamentos Corporativos                |
| `/contato`                       | Contato + formulário                     |

## Onde editar o conteúdo

- **`src/data/site.ts`** — contatos (telefone, WhatsApp, e-mail), menu, links do rodapé, pilares,
  normas em destaque, outros serviços, temas de treinamento e **todo o conteúdo das páginas ISO**
  (`isoPages`). Para criar uma nova página de norma, basta adicionar um item em `isoPages`.
- `public/logo.svg` e `public/logo-clara.svg` — marca vetorial para fundos claros e escuros. O ícone da aba fica em `public/favicon.svg`.
- `src/components/Standards.astro` — lista interativa de normas na página inicial.
- `src/components/HomeHero.astro` — textos, imagens e links dos destaques da página inicial.
- `src/assets/` — imagens ilustrativas em WebP. O Astro gera versões para diferentes tamanhos de tela.
- `src/data/photos.ts` — associação entre imagens e normas. As demais páginas selecionam a imagem pela propriedade `photo` do componente `PageHero`.
- `src/pages/*.astro` — textos específicos de cada página.
- `src/styles/global.css` — cores, tipografia e estilos base (variáveis CSS no `:root`).
- `src/components/` — cabeçalho, rodapé, hero, bloco de CTA, etapas, etc.
- `astro.config.mjs` — domínio do site (`site`), usado no sitemap e nas URLs canônicas.

## Formulário de contato

Por padrão, ao enviar o formulário, o WhatsApp abre com a mensagem já preenchida para (41) 99528-3725.
Para receber os envios por e-mail/painel, crie um endpoint num serviço de formulários
(Formspree, Getform, Web3Forms…) e defina a variável de ambiente no build:

```
PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx
```

## SEO

Cada página tem `title`, `meta description`, URL canônica e Open Graph. São gerados
automaticamente `sitemap-index.xml` e `robots.txt`, além de dados estruturados (JSON-LD) da empresa.
