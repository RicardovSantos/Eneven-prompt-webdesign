# Relatório de Processo — Eneven Prompt Webdesign

> **Repositório avaliado:** `ricardovsantos/eneven-prompt-webdesign`
> **Arquivos principais:** `index.html` · `styles.css` · `app.js`
> **Data da avaliação:** 23/07/2026 · **Última atualização:** 23/07/2026

---

## 1. O que ele é?

É um **organizador visual de prompts para web designers**, entregue como uma
**página web estática** separada em três arquivos:

- **`index.html`** — a estrutura (marcação) da página;
- **`styles.css`** — todo o visual, com a identidade da **Eneven Tech**
  (roxo `#6117C4` → azul `#21A8E4`, fontes **Sora** e **Inter**);
- **`app.js`** — os dados dos prompts (array `FASES`), a renderização da página
  e todas as interações, incluindo o recurso de **adicionar novos prompts**.

> **Mudou desde a 1ª versão:** antes tudo vivia dentro de um único
> `index.html`. Agora o projeto está **separado em HTML, CSS e JS**, o que
> facilita manutenção e a futura integração num sistema maior — sem alterar o
> comportamento da página.

Continua sendo uma **página estática**: abre com dois cliques no navegador, sem
build e sem servidor. As fontes vêm do Google Fonts (com fallback do sistema
caso não carreguem). Os prompts que o usuário cria são guardados no próprio
navegador (`localStorage`).

**Composição do repositório:**

| Item | Função |
|---|---|
| `index.html` | Estrutura da página (marcação) |
| `styles.css` | Estilos / identidade visual Eneven Tech |
| `app.js` | Dados dos prompts + renderização + interações + adicionar/remover prompt |
| `REFERENCIA DO PROJETO/` | 13 imagens de referência do design |
| `README.md` | Documentação de uso e edição |
| `prompts-designer.md` | Este relatório de processo |

---

## 2. Pra que ele é?

Serve para **centralizar, apresentar, copiar com um clique e agora também
ampliar** os prompts que um web designer usa no dia a dia para produzir uma
**Landing Page** — do briefing à entrega final.

O objetivo prático é **acelerar o fluxo de trabalho** de quem cria sites:
em vez de guardar prompts soltos em blocos de notas, o profissional abre a
página, escolhe a fase do projeto em que está, copia o prompt pronto, cola no
**ChatGPT** ou no **Claude** e troca só os campos entre colchetes `[ ]` pelos
dados do cliente. E, quando descobre um prompt novo que funciona, **adiciona
ele à fase certa** direto na interface, sem mexer no código.

É, ao mesmo tempo:

- uma **ferramenta de produtividade** (copiar prompt rápido);
- uma **biblioteca viva** (cada web designer amplia com os próprios prompts);
- um **método de trabalho** (os prompts seguem a ordem real de um projeto);
- uma **peça de identidade da marca Eneven Tech** (design e voz próprios, com a
  coluna "Dica da Mica").

---

## 3. O que ele tem?

### Blocos da página (na ordem em que aparecem)

1. **Hero em mapa mental** — topo escuro com gradiente da marca, título e um
   mapa mental das 4 fases ao redor de um núcleo central.
2. **Timeline horizontal** — os 10 passos em sequência (Briefing → … → Revisão).
3. **Navegação por abas (tabs)** — 4 botões sincronizados com o accordion.
4. **Accordion de fases** — cada fase abre e mostra seus prompts.
5. **Cards de prompt** — cada prompt tem número, título, linha "Resolve:", o
   texto em fonte monoespaçada com **placeholders destacados**, botão
   **"Copiar prompt"** e box **"Dica da Mica"**.
6. **➕ Botão "Adicionar novo prompt"** — ao final de **cada uma das 4 fases**
   (novidade desta versão — ver seção 4).
7. **Aviso ChatGPT × Claude**, **rodapé** e **toast** de confirmação.

### As 4 fases e os 10 prompts (base)

| Fase | Foco | Prompts |
|---|---|---|
| **01 · Briefing inteligente** | Entender o cliente e o mercado | 01 Briefing reverso · 02 Análise de concorrentes |
| **02 · Estrutura do site** | Esqueleto e arquitetura | 03 Arquitetura completa |
| **03 · Copy do site** | Textos que convertem | 04 Hero · 05 Sobre · 06 Serviços · 07 FAQ |
| **04 · Finalização e bastidor** | Microcopy, SEO e revisão | 08 Microcopy · 09 SEO · 10 Crítica honesta |

Além desses 10 fixos, cada fase pode receber **quantos prompts o usuário quiser
adicionar** — eles aparecem com o selo **"Seu prompt"** e um botão **"Remover"**.

### Detalhes técnicos

- **Dados separados da renderização:** os prompts-base moram no array `FASES`
  (em `app.js`); o restante da página é gerado por JS.
- **Sistema de placeholders:** escreve-se `{{TEXTO}}`; na tela vira destaque e,
  ao copiar, vira `[TEXTO]` (`renderPromptText` / `plainPrompt`).
- **Persistência local:** prompts criados pelo usuário são salvos em
  `localStorage` (chave `eneven_prompts_extra_v1`) via `loadExtra` / `saveExtra`
  / `addExtra` / `removeExtra`.
- **Segurança básica:** o conteúdo digitado pelo usuário passa por `escHtml`
  antes de ir pra tela, evitando injeção de HTML.
- **Cópia resiliente:** `navigator.clipboard` com fallback para
  `execCommand('copy')`.
- **Design tokens** centralizados em `:root` (`styles.css`).
- **Responsivo** (breakpoints 820px e 560px) e com `aria-expanded` nas fases.

---

## 4. Que processo ele faz? (o fluxo)

O repositório modela **o processo de produção de uma Landing Page**, traduzido
em prompts na ordem em que o trabalho realmente acontece.

### Fluxo de uso — copiar um prompt

```
Abrir index.html
      │
      ▼
Escolher a FASE do projeto (aba ou accordion)
      │
      ▼
Ler "Resolve:" + a "Dica da Mica" do prompt
      │
      ▼
Clicar em "Copiar prompt"  ──►  placeholders {{...}} viram [ ... ]
      │
      ▼
Colar no ChatGPT ou Claude  ──►  trocar os campos [ ] pelos dados do cliente
```

### Fluxo novo — adicionar um prompt à fase

```
Na fase desejada, clicar em "＋ Adicionar novo prompt"
      │
      ▼
Preencher: Título* · Resolve · Prompt* (com {{CAMPOS}}) · Dica
      │
      ▼
"Salvar prompt"
      │
      ├──►  o card aparece na fase, com selo "Seu prompt"
      └──►  é gravado no localStorage (sobrevive ao recarregar)
                 │
                 ▼
       Pode ser copiado como qualquer outro, ou removido pelo botão "Remover"
```

### O método embutido (as 4 fases como processo)

1. **Briefing inteligente** — extrair o briefing (01) e ler o mercado (02).
2. **Estrutura do site** — definir arquitetura, páginas e ordem (03).
3. **Copy do site** — hero (04), sobre (05), serviços (06) e FAQ (07).
4. **Finalização e bastidor** — microcopy (08), SEO (09) e crítica honesta (10).

### O processo técnico interno (`app.js`)

Ao carregar a página, o JavaScript:

1. Lê o array `FASES` **e** os prompts extras salvos no `localStorage`;
2. Cria dinamicamente as **abas** e os **cards** (fixos + extras);
3. Converte os placeholders `{{...}}` em destaque visual;
4. Liga os eventos de **abrir/fechar fases**, **trocar de aba**,
   **copiar prompt**, **adicionar** e **remover** prompt (com toast e recálculo
   de altura do accordion a cada mudança).

---

## 5. Avaliação — pontos fortes e próximos passos

### Pontos fortes

- **Separação limpa** de HTML, CSS e JS — mais fácil de manter e evoluir.
- **Conteúdo desacoplado da apresentação** (`FASES` + render por JS).
- **Biblioteca extensível** — o usuário amplia os prompts sem tocar no código.
- **Zero atrito de uso** — estático, sem build, abre e usa.
- **UX cuidada** — cópia com fallback, toast, responsividade, escape de HTML.
- **Verificado em navegador** — render dos 10 prompts, cópia, adicionar,
  persistência após reload e remoção foram testados e passaram.

### Próximos passos (rumo à integração maior)

- **Persistência hoje é local (`localStorage`)**: os prompts adicionados ficam
  **só naquele navegador**. Para compartilhar entre dispositivos/usuários, o
  caminho é o **banco de dados** que o sistema maior já tem (PostgreSQL do
  `vps-eneven-tech`): uma tabela `prompts` + rotas `GET/POST/PUT/DELETE
  /api/prompts`, trocando `loadExtra/saveExtra` por chamadas à API.
- **Edição de prompt** (além de adicionar/remover) e **reordenação** por fase.
- **Limite opcional** de prompts por fase, se desejado (ex.: até 15).
- **Acessibilidade**: avançar com `aria-controls`, foco visível e navegação por
  teclado nas abas.

---

*Relatório gerado a partir da leitura de `index.html`, `styles.css`, `app.js` e
`README.md`, e de testes automatizados no navegador.*
