# Eneven — Organizador de Prompts para Landing Pages

Página em **HTML/CSS/JS** (arquivo único) para organizar e copiar, com um clique, os **10 prompts indispensáveis** para produção de Landing Pages — do briefing à finalização. Interface com a identidade visual da **Eneven Tech** (roxo `#6117C4` → azul `#21A8E4`).

---

## ✨ O que tem

- **Hero em mapa mental** — visão geral das 4 fases e da timeline dos 10 prompts.
- **Navegação por fases** — abas (Briefing · Estrutura · Copy · Finalização) sincronizadas com um accordion.
- **10 prompts prontos** — cada um com:
  - texto em fonte monoespaçada com os **placeholders destacados** (ex.: `[NICHO DO CLIENTE]`);
  - botão **"Copiar prompt"** (copia para a área de transferência e confirma com um toast);
  - box **"Dica da Mica"** com orientação de uso.
- **Aviso ChatGPT × Claude** — quando usar cada um.
- **100% offline** — sem dependências ou build. As fontes carregam do Google Fonts (com fallback do sistema).

---

## 🎨 Identidade Eneven Tech

| Token | Valor | Uso |
|---|---|---|
| Roxo marca | `#6117C4` | Ações, destaque, elementos ativos |
| Azul marca | `#21A8E4` | Fim do gradiente, acentos |
| Gradiente | `linear-gradient(135°, #6117C4 → #21A8E4)` | Botões, hero, itens ativos |
| Texto | `#1A1D23` | Texto principal |
| Fundo | `#FAFAFF` | Página |
| Fontes | **Sora** (títulos) · **Inter** (corpo) | Tipografia |

---

## 🚀 Como usar

1. Baixe ou clone o repositório.
2. Abra o **`index.html`** no navegador (dois cliques).
3. Clique em uma fase, escolha o prompt e toque em **"Copiar prompt"**.
4. Cole no ChatGPT ou no Claude e troque os campos entre colchetes `[ ]` pelos dados do seu cliente.

Nenhuma instalação necessária.

---

## 🧩 As 4 fases

| Fase | Foco | Prompts |
|---|---|---|
| **01 · Briefing inteligente** | Entender o cliente e o mercado | 01 Briefing reverso · 02 Análise de concorrentes |
| **02 · Estrutura do site** | Esqueleto e arquitetura | 03 Arquitetura completa |
| **03 · Copy do site** | Textos que convertem | 04 Hero · 05 Sobre · 06 Serviços · 07 FAQ |
| **04 · Finalização e bastidor** | Microcopy, SEO e revisão | 08 Microcopy · 09 SEO · 10 Crítica honesta |

---

## 🛠️ Como editar os prompts

Os prompts ficam num array de dados (`FASES`) dentro do próprio `index.html`, no bloco `<script>`. Para adicionar ou alterar um prompt, edite esse array — o restante da página é renderizado automaticamente.

- Use `{{TEXTO}}` no prompt para marcar um **placeholder**; ele aparece destacado na tela e, ao copiar, vira `[TEXTO]`.

```js
{
  n:"11",
  titulo:"Título do prompt",
  resolve:"Resolve: o problema que ele resolve",
  prompt:"Seu prompt aqui, com {{PLACEHOLDER}} onde precisar.",
  dica:"Sua dica de uso."
}
```

---

## 📁 Estrutura do projeto

```
.
├── index.html               # A página completa (HTML + CSS + JS)
├── REFERENCIA DO PROJETO/    # Imagens de referência do design
└── README.md
```

---

*Feito com a identidade Eneven Tech.*
