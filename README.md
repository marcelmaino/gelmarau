# GEL Marau — Nova Identidade Visual

Proposta de redesign do site **Grêmio Esportivo Liberdade** (Marau/RS), construída em HTML, Tailwind CSS, GSAP + ScrollTrigger e Lenis.dev para scroll suave.

> Projeto para apresentação de uma nova identidade visual ao clube. Modelo estático, sem dependências de build — basta abrir o `index.html` em qualquer navegador moderno.

---

## Conceito de Design — "Aquatic Heritage"

A direção visual mistura a tradição quase centenária do clube (fundado em 1929) com a fluidez e o frescor da estrutura aquática que é a marca do GEL.

- Tradição editorial — tipografia em serifa expressiva (Fraunces) com itálicos esculpidos
- Modernidade clean — sans humanista (Plus Jakarta Sans), espaçamento generoso, cards arredondados grandes
- Detalhes de clube — números romanos para edições de comendas, dourado para destaques premium, ondas SVG decorativas
- Aquática — paleta turquesa que dialoga com piscinas, hidroginástica e sauna

### Paleta

| Token        | Cor       | Uso                                            |
|--------------|-----------|------------------------------------------------|
| `--gel-deep` | `#0b2545` | Azul profundo · formalidade, navbar dark       |
| `--gel-aqua` | `#0fb5ba` | Turquesa · cor de marca, links, CTAs           |
| `--gel-gold` | `#c8a75a` | Dourado · comendas, premium, destaques         |
| `--gel-cream`| `#f7f3ea` | Off-white quente · texto sobre dark            |
| `--gel-paper`| `#fbf8f1` | Background principal claro                     |
| `--gel-ink`  | `#061425` | Texto principal                                |

### Tipografia

- Display: **Fraunces** (variável, ótica configurável, com itálicos personalizados)
- Body: **Plus Jakarta Sans** (300–700)

---

## Estrutura

```
gel-marau-novo/
├── index.html               · Inicial
├── institucional.html       · Quem Somos / História
├── diretoria.html           · Diretoria 2023/2026
├── infraestrutura.html      · Toda a estrutura do clube
├── horarios.html            · Horários por área
├── eventos.html             · Calendário e histórico
├── comenda-do-gel.html      · XXXVII Comenda do GEL 2026
├── comenda-jovem.html       · XXXIII Comenda Jovem 2025
├── 20-anos-gel.html         · Linha do tempo da fusão
├── eleicoes-2026.html       · Eleições GEL 2026
├── estatuto.html            · Estatuto Social
├── contato.html             · Fale conosco
├── localizacao.html         · Mapa e endereço
└── assets/
    ├── css/style.css        · Design system + animações
    ├── js/main.js           · GSAP + Lenis + ScrollTrigger
    └── js/partials.js       · Navbar e Footer reutilizáveis
```

---

## Tecnologias usadas

| Lib                | Onde                                    |
|--------------------|-----------------------------------------|
| Tailwind CSS (CDN) | `<script src="https://cdn.tailwindcss.com">` |
| GSAP 3.12          | Animações de hero, scroll, stagger, counters |
| ScrollTrigger      | Reveals on scroll, parallax, pin sections |
| Lenis 1.1          | Scroll suave em todo o site             |
| Google Fonts       | Fraunces, Plus Jakarta Sans             |

---

## Como abrir

1. Faça download da pasta `gel-marau-novo/`.
2. Abra `index.html` em qualquer navegador moderno (Chrome, Edge, Firefox, Safari).
3. Pronto — sem necessidade de servidor local, sem build.

> Caso queira rodar como servidor local (recomendado para evitar restrições de CORS):
>
> ```bash
> npx serve .
> # ou
> python -m http.server 8000
> ```

---

## Sistema de animação

Atributos `data-anim` espalhados pelo HTML disparam animações com GSAP + ScrollTrigger automaticamente:

| Atributo                  | Comportamento                                  |
|---------------------------|------------------------------------------------|
| `data-anim="fade-up"`     | Sobe e aparece on scroll                       |
| `data-anim="fade-in"`     | Apenas opacidade                               |
| `data-anim="reveal"`      | Mask reveal de texto linha-a-linha             |
| `data-anim="scale-img"`   | Imagem entra com escala                        |
| `data-stagger`            | Anima `[data-stagger-item]` filhos em cascata  |
| `data-words`              | Reveal palavra-a-palavra estilo SplitText      |
| `data-parallax="0.2"`     | Parallax simples                               |
| `data-counter="1000"`     | Contador animado                               |
| `data-magnetic`           | Cursor magnético (botões importantes)          |

---

## Componentes do design system

- `.btn .btn-primary | .btn-aqua | .btn-outline | .btn-ghost-light` — botões pílula
- `.gel-card` — card padrão com hover
- `.roman-tag` — eyebrow editorial com linhas
- `.heading-mega | .heading-display` — escalas tipográficas
- `.italic-display` — itálico esculpido para destaques
- `.gel-schedule` — tabela de horários
- `.gel-input | .gel-input-light` — inputs minimal
- `.media-zoom` — wrapper de imagem com hover-zoom
- `.marquee + .marquee-track` — fita de texto contínua
- `.mega-menu + .mega-menu-link` — menu fullscreen mobile

---

## Páginas e conteúdo

Todo o conteúdo foi extraído do site atual em [gelmarau.com.br](https://www.gelmarau.com.br/), atualizado e reorganizado para o novo layout. Casais comendadores, dados da diretoria, horários e demais informações estão fiéis ao site original.

---

## Próximos passos sugeridos

- Substituir imagens placeholder do Unsplash pelas fotos oficiais do clube.
- Integrar com CMS (Strapi, Sanity, WordPress) para gestão dos eventos e notícias.
- Adicionar fotos da galeria de imagens da página institucional.
- PDF do estatuto disponível para download direto.
- Configurar domínio e hospedagem (Vercel, Netlify, ou hospedagem tradicional).
- Otimização final de imagens (WebP/AVIF) e audit de performance.

---

© 2026 Grêmio Esportivo Liberdade · Marau/RS
