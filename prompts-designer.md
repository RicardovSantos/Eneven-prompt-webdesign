# Relatório de Processo — Eneven Prompt Webdesign

> **Repositório avaliado:** `ricardovsantos/eneven-prompt-webdesign`
> **Arquivo principal:** `index.html` (página única, HTML + CSS + JS)
> **Data da avaliação:** 23/07/2026

---

## 1. O que ele é?

É um **organizador visual de prompts para web designers**, entregue como uma
**página web de arquivo único** (`index.html`). Tudo — estrutura, estilo e
comportamento — vive dentro desse mesmo arquivo:

- **HTML** para a estrutura da página;
- **CSS** (dentro de `<style>`) com a identidade visual da **Eneven Tech**
  (roxo `#6117C4` → azul `#21A8E4`, fontes **Sora** e **Inter**);
- **JavaScript** (dentro de `<script>`) que monta a página a partir de um
  array de dados chamado `FASES`.

Não é um sistema, um app com backend ou algo que precise de instalação. É uma
**página estática e 100% offline**: abre com dois cliques no navegador, sem
build, sem dependências (só as fontes vêm do Google Fonts, com fallback do
sistema caso não carreguem).

**Composição do repositório:**

| Item | Função |
|---|---|
| `index.html` | A página completa (HTML + CSS + JS) — o produto |
| `REFERENCIA DO PROJETO/` | 13 imagens de referência do design |
| `README.md` | Documentação de uso e edição |
| `prompts-designer.md` | Este relatório de processo |

---

## 2. Pra que ele é?

Serve para **centralizar, apresentar e copiar com um clique** os **10 prompts
indispensáveis** que um web designer usa no dia a dia para produzir uma
**Landing Page** — do briefing à entrega final.

O objetivo prático é **acelerar o fluxo de trabalho** de quem cria sites:
em vez de o profissional guardar prompts soltos em blocos de notas, arquivos
ou na memória, ele abre a página, escolhe a fase do projeto em que está, copia
o prompt pronto, cola no **ChatGPT** ou no **Claude** e troca só os campos
entre colchetes `[ ]` pelos dados do cliente.

É, ao mesmo tempo:

- uma **ferramenta de produtividade** (copiar prompt rápido);
- um **método de trabalho** (os prompts seguem a ordem real de um projeto);
- uma **peça de identidade da marca Eneven Tech** (design e voz próprios, com
  a coluna "Dica da Mica" dando o toque pessoal).

---

## 3. O que ele tem?

### Blocos da página (na ordem em que aparecem)

1. **Hero em mapa mental** — topo escuro com gradiente da marca, título
   ("10 prompts indispensáveis para web designer") e um **mapa mental** que
   mostra as 4 fases ao redor de um núcleo central ("10 prompts essenciais").
2. **Timeline horizontal** — os 10 passos em sequência (Briefing → Concorrentes
   → Estrutura → Hero → Sobre → Serviços → FAQ → Microcopy → SEO → Revisão),
   com rolagem lateral no mobile.
3. **Navegação por abas (tabs)** — 4 botões (Briefing · Estrutura · Copy ·
   Finalização) sincronizados com o accordion abaixo.
4. **Accordion de fases** — cada fase abre e mostra seus prompts. Só uma fase
   aberta por vez ao clicar numa aba; clique no cabeçalho faz toggle individual.
5. **Cards de prompt** — cada um dos 10 prompts tem:
   - número e título;
   - linha **"Resolve:"** (o problema que ataca);
   - o **texto do prompt** em fonte monoespaçada, com os **placeholders
     destacados** (ex.: `[NICHO DO CLIENTE]`);
   - botão **"Copiar prompt"**;
   - box **"Dica da Mica"** com a orientação de uso.
6. **Aviso ChatGPT × Claude** — quando usar cada IA.
7. **Rodapé** e **toast** de confirmação ("Prompt copiado!").

### As 4 fases e os 10 prompts

| Fase | Foco | Prompts |
|---|---|---|
| **01 · Briefing inteligente** | Entender o cliente e o mercado | 01 Briefing reverso · 02 Análise de concorrentes |
| **02 · Estrutura do site** | Esqueleto e arquitetura | 03 Arquitetura completa |
| **03 · Copy do site** | Textos que convertem | 04 Hero · 05 Sobre · 06 Serviços · 07 FAQ |
| **04 · Finalização e bastidor** | Microcopy, SEO e revisão | 08 Microcopy · 09 SEO · 10 Crítica honesta |

### Detalhes técnicos

- **Dados separados da renderização:** todos os prompts moram num único array
  `FASES` no `<script>`. O restante da página é gerado automaticamente por JS
  — para editar/adicionar um prompt, só se mexe nesse array.
- **Sistema de placeholders:** no dado, escreve-se `{{TEXTO}}`; na tela vira um
  destaque visual e, ao copiar, vira `[TEXTO]` (funções `renderPromptText` e
  `plainPrompt`).
- **Cópia resiliente:** usa `navigator.clipboard` e, se falhar, cai num
  fallback com `execCommand('copy')`.
- **Design tokens** centralizados em `:root` (cores, gradientes, raios,
  sombras, tipografia), com aliases antigos preservados para não quebrar nada.
- **Responsivo:** breakpoints em 820px e 560px reorganizam mapa mental, cards e
  abas para telas menores.
- **Acessibilidade básica:** `aria-expanded` nos cabeçalhos das fases.

---

## 4. Que processo ele faz? (o fluxo)

O repositório modela **o processo de produção de uma Landing Page**, traduzido
em 10 prompts na ordem em que o trabalho realmente acontece. Do ponto de vista
de quem usa, o fluxo é:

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
      │                          e o texto vai pra área de transferência
      ▼
Colar no ChatGPT ou Claude
      │
      ▼
Trocar os campos [ ] pelos dados do cliente
      │
      ▼
Usar a resposta na etapa correspondente do site
```

### O método embutido (as 4 fases como processo)

1. **Briefing inteligente** — antes de desenhar qualquer coisa: extrair o
   briefing do cliente (prompt 01) e ler o mercado/concorrência (prompt 02).
2. **Estrutura do site** — definir arquitetura, páginas e ordem das seções,
   com justificativa para apresentar ao cliente (prompt 03).
3. **Copy do site** — escrever as quatro seções que mais convertem: hero (04),
   sobre (05), serviços (06) e FAQ por objeções reais (07).
4. **Finalização e bastidor** — microcopy (08), SEO técnico por página (09) e
   uma crítica honesta do resultado antes de entregar (10).

### O processo técnico interno da página

Quando o `index.html` carrega, o JavaScript:

1. Percorre o array `FASES`;
2. Cria dinamicamente as **abas** e os **cards de fase/prompt**;
3. Converte os placeholders `{{...}}` em destaque visual;
4. Liga os eventos de **abrir/fechar fases**, **trocar de aba** e
   **copiar prompt** (com toast e recálculo de altura ao redimensionar).

---

## 5. Avaliação — pontos fortes e observações

### Pontos fortes

- **Arquitetura de dados limpa:** conteúdo (`FASES`) separado da apresentação;
  editar prompts é trivial e não exige mexer no HTML/CSS.
- **Zero atrito de uso:** offline, sem build, sem dependências — abre e usa.
- **Coerência de marca:** tokens de design centralizados e voz própria
  ("Dica da Mica") dão personalidade e consistência.
- **UX cuidada:** cópia com fallback, toast de confirmação, responsividade e
  `aria-expanded`.
- **Método real:** os prompts refletem um processo de produção de site de ponta
  a ponta, não uma lista solta.

### Observações / oportunidades de melhoria

- **Tudo em um arquivo só:** ótimo para portabilidade, mas conforme crescer,
  separar `data.js` / `styles.css` facilitaria a manutenção.
- **Dependência de fonte externa:** as fontes vêm do Google Fonts; offline
  puro cai no fallback do sistema (aceitável, mas vale registrar).
- **Sem testes/lint/CI:** sendo estático é natural, mas um checklist mínimo de
  verificação antes de publicar ajudaria a evoluir com segurança.
- **Acessibilidade:** já tem `aria-expanded`; dá para avançar com `aria-controls`,
  foco visível e navegação por teclado nas abas.
- **Escala de conteúdo:** o array comporta bem 10 prompts; com dezenas, valeria
  busca/filtro e talvez categorias.

---

*Relatório gerado a partir da leitura de `index.html` e `README.md` do
repositório Eneven Prompt Webdesign.*
