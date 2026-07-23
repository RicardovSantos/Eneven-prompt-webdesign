/* ===================================================================
   DADOS — as 4 fases e os 10 prompts
   Estrutura pensada para você editar/adicionar prompts facilmente.
   Use {{ ... }} para marcar os placeholders (ficam destacados).
=================================================================== */
const FASES = [
  {
    tab:"1. Briefing",
    num:"01",
    titulo:"Briefing inteligente",
    subtitulo:"Antes de abrir o Elementor, entender o cliente e o mercado dele",
    intro:"A maior parte dos sites que dão errado, dão errado <strong>antes da primeira linha de código</strong>. É no briefing furado e na falta de leitura do mercado do cliente. Esses dois prompts resolvem essa parte e te posicionam como profissional que tem método.",
    prompts:[
      {
        n:"01",
        titulo:"Briefing reverso pro cliente",
        resolve:"Resolve: cliente que não sabe te explicar o que quer",
        prompt:"Atue como um web designer sênior. Eu vou criar um site para um cliente do segmento {{NICHO DO CLIENTE}}. Me gere 15 perguntas estratégicas de briefing que eu deveria fazer antes de começar o projeto, divididas em: público-alvo, objetivo do site, concorrência, conteúdo disponível e expectativas de prazo e orçamento.",
        dica:"Esse prompt já te entrega um formulário decente. Joga no Google Forms, no Notion ou manda como mensagem mesmo pro cliente. Você passa a impressão de quem tem método, não de quem está improvisando."
      },
      {
        n:"02",
        titulo:"Análise de concorrentes do nicho",
        resolve:"Resolve: site sair com a cara de qualquer concorrente",
        prompt:"Atue como um analista de UX e marketing digital. Liste 5 padrões comuns que sites de {{SEGMENTO}} usam em 2026: estrutura de páginas, seções mais comuns na home, tipo de copy, paleta de cores predominante e elementos de prova social. Aponte também 3 oportunidades de diferenciação.",
        dica:"Eu não peço só os padrões, peço também as oportunidades de diferenciação. É isso que faz o cliente olhar pro site e sentir que tem cara de profissional do segmento dele, com personalidade própria."
      }
    ]
  },
  {
    tab:"2. Estrutura",
    num:"02",
    titulo:"Estrutura do site",
    subtitulo:"O esqueleto pronto em menos de um minuto",
    intro:"Antes de desenhar a primeira seção, você precisa saber <strong>quais páginas existem, em que ordem aparecem e por quê</strong>. Esse prompt entrega o esqueleto e ainda justifica cada parte, ótimo pra apresentar pro cliente.",
    prompts:[
      {
        n:"03",
        titulo:"Arquitetura completa do site",
        resolve:"Resolve: travar pensando em quais páginas o site precisa",
        prompt:"Você é um arquiteto de informação especialista em sites institucionais. Para um cliente do segmento {{NICHO}} que tem como objetivo principal {{OBJETIVO: gerar leads / vender online / mostrar autoridade}}, me proponha a estrutura ideal do site: liste todas as páginas necessárias, as seções de cada página em ordem, e justifique brevemente o porquê de cada uma.",
        dica:"Esse prompt te dá o esqueleto completo do site em menos de um minuto. Uso muito quando o briefing fica confuso e preciso voltar pro cliente com uma proposta de estrutura."
      }
    ]
  },
  {
    tab:"3. Copy",
    num:"03",
    titulo:"Copy do site",
    subtitulo:"Hero, sobre, serviços e FAQ que convertem de verdade",
    intro:"Copy é onde a maioria dos sites desanda. Cliente manda textão sem foco, web designer iniciante copia textos genéricos da internet e o site fica sem personalidade. Esses quatro prompts resolvem as <strong>quatro seções que mais convertem</strong> em qualquer site.",
    prompts:[
      {
        n:"04",
        titulo:"Headline e subheadline do hero",
        resolve:"Resolve: primeira dobra genérica que faz a pessoa fechar a aba",
        prompt:"Atue como copywriter de páginas de alta conversão. Crie 5 opções de headline + subheadline para a primeira dobra do site de {{NEGÓCIO + NICHO}}, que atende {{PÚBLICO}}. A promessa principal é {{BENEFÍCIO}}. Cada opção deve ter no máximo 12 palavras na headline e 20 na subheadline, em português do Brasil, sem clichês e sem promessas exageradas.",
        dica:"O detalhe que faz diferença está na última frase: \"sem clichês e sem promessas exageradas\". Sem isso, a IA solta um \"Transforme o seu negócio agora!\" e o texto fica genérico. Com essa instrução, ela entrega coisa muito melhor."
      },
      {
        n:"05",
        titulo:"Texto da seção \"Sobre\"",
        resolve:"Resolve: textão em primeira pessoa que parece currículo",
        prompt:"Reescreva o texto a seguir para a seção 'Sobre' de um site profissional. O texto precisa: gerar conexão com o cliente, mostrar autoridade sem soar arrogante, usar linguagem natural em português do Brasil, ter no máximo 3 parágrafos curtos, e terminar conduzindo a pessoa a um próximo passo. Texto original: {{COLAR TEXTO BRUTO DO CLIENTE}}",
        dica:"Eu sempre peço pra terminar conduzindo a pessoa a um próximo passo porque a seção sobre não pode ser um beco sem saída. Tem que levar pro contato, pros serviços ou pro portfólio."
      },
      {
        n:"06",
        titulo:"Descrição persuasiva de serviços",
        resolve:"Resolve: lista de serviço descrita igual a todos os concorrentes",
        prompt:"Crie textos de descrição para os seguintes serviços de {{NEGÓCIO}}: {{LISTAR SERVIÇOS}}. Para cada serviço, entregue: um título curto (até 5 palavras), uma descrição de 2 frases focada no resultado que o cliente final recebe, e 3 bullet points com o que está incluso. Tom profissional, sem jargão técnico, em português do Brasil.",
        dica:"A chave aqui é a frase \"focada no resultado que o cliente final recebe\". O cliente do meu cliente não quer comprar o serviço, ele quer comprar o resultado. Esse prompt já força a IA a pensar nessa lógica."
      },
      {
        n:"07",
        titulo:"FAQ baseado em objeções reais",
        resolve:"Resolve: perguntas frequentes que ninguém realmente faria",
        prompt:"Liste as 8 perguntas mais comuns e as 5 objeções mais frequentes que um potencial cliente teria antes de contratar {{SERVIÇO/PRODUTO}}. Depois, escreva as respostas em tom profissional, curtas, em português do Brasil, evitando linguagem defensiva.",
        dica:"Eu peço perguntas e objeções porque a IA tende a responder só com pergunta amigável. Quando você puxa as objeções, aparece o \"é caro?\", \"demora muito?\", \"funciona pro meu caso?\", que é exatamente o que o cliente real está pensando."
      }
    ]
  },
  {
    tab:"4. Finalização",
    num:"04",
    titulo:"Finalização e bastidor",
    subtitulo:"Microcopy, SEO e revisão profissional do que você criou",
    intro:"A última fase é onde web designer iniciante e web designer profissional se separam. <strong>Microcopy customizada, SEO técnico básico e revisão crítica</strong> antes de entregar fazem o cliente perceber valor e te indicar pra outras pessoas.",
    prompts:[
      {
        n:"08",
        titulo:"Microcopy de formulário, botão e mensagem",
        resolve:"Resolve: botão \"Enviar\" e mensagem \"Obrigado pelo contato\"",
        prompt:"Crie microcopy em português do Brasil para o formulário de contato de um site de {{NICHO}}. Preciso de: 4 opções de texto para o botão de envio (sem usar 'Enviar' ou 'Submit'), placeholders criativos para os campos nome, email, telefone e mensagem, mensagem de sucesso após envio, mensagem de erro de validação. Tom amigável e profissional.",
        dica:"Microcopy é aquele detalhe que separa site de iniciante de site de profissional. Cliente sente que o site tem cuidado quando o botão tem texto pensado, e isso aumenta a percepção de valor do trabalho inteiro."
      },
      {
        n:"09",
        titulo:"SEO técnico de cada página",
        resolve:"Resolve: entregar site cego pro Google",
        prompt:"Para um site de {{NEGÓCIO + NICHO}}, gere o SEO técnico das seguintes páginas: {{LISTAR PÁGINAS}}. Para cada página entregue: title tag de até 60 caracteres, meta description de até 155 caracteres, 5 palavras-chave principais relacionadas ao negócio e à localização {{CIDADE/ESTADO}}, e sugestões de alt text para imagens institucionais. Tudo em português do Brasil.",
        dica:"Cola esse prompt, recebe tudo organizado por página, joga no Yoast ou no Rank Math, e o site já sobe pro Google com base sólida. Cliente acha que você é mago."
      },
      {
        n:"10",
        titulo:"Crítica honesta do que você criou",
        resolve:"Resolve: entregar site com erro óbvio que ninguém te apontou",
        prompt:"Atue como um diretor de criação experiente revisando o trabalho de um web designer júnior. Eu vou descrever (ou colar o link de) um site que estou criando. Aponte: 3 pontos fortes, 5 pontos fracos com sugestão concreta de melhoria para cada um, e 2 elementos que faltam e deveriam ser adicionados. Seja direto e honesto, sem amenizar a crítica.",
        dica:"A última frase \"sem amenizar a crítica\" muda completamente o resultado. Sem ela, a IA fica te elogiando e você não evolui. Com ela, você recebe uma revisão que se cobrasse de consultor pagaria caro."
      }
    ]
  }
];

/* ===================================================================
   PERSISTÊNCIA DOS PROMPTS ADICIONADOS (localStorage)
   Guarda os prompts que o usuário cria por fase, para não sumirem
   ao recarregar. Quando você integrar num sistema maior com banco
   de dados, basta trocar loadExtra/saveExtra por chamadas à API.
=================================================================== */
const STORE_KEY = 'eneven_prompts_extra_v1';

function loadExtra(){
  try{
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) : {};
  }catch(e){
    return {};
  }
}
function saveExtra(store){
  try{ localStorage.setItem(STORE_KEY, JSON.stringify(store)); }
  catch(e){ /* modo privado / storage cheio — segue sem persistir */ }
}
function addExtra(faseIndex, prompt){
  const store = loadExtra();
  if(!store[faseIndex]) store[faseIndex] = [];
  store[faseIndex].push(prompt);
  saveExtra(store);
}
function removeExtra(faseIndex, id){
  const store = loadExtra();
  if(store[faseIndex]){
    store[faseIndex] = store[faseIndex].filter(p => p.id !== id);
    saveExtra(store);
  }
}

/* ===================================================================
   RENDER
=================================================================== */
const iconCopy = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
const iconCheck = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
const chevron = '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>';

// escapa HTML (para conteúdo digitado pelo usuário)
function escHtml(s){
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
// escapa HTML e realça os placeholders {{ ... }}
function renderPromptText(txt){
  const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  return esc(txt).replace(/\{\{([^}]+)\}\}/g, (_,inner)=>`<span class="ph">[${inner.trim()}]</span>`);
}
// texto puro pra área de transferência (placeholders viram [ ... ])
function plainPrompt(txt){
  return txt.replace(/\{\{([^}]+)\}\}/g,(_,inner)=>`[${inner.trim()}]`);
}

// monta o HTML de um card de prompt (serve para os fixos e os criados pelo usuário)
function buildCardHTML(p, isCustom){
  const resolve = p.resolve ? `<div class="resolve">${escHtml(p.resolve)}</div>` : '';
  const dica = p.dica ? `<div class="dica"><div class="d-label">Dica da Mica</div><p>${escHtml(p.dica)}</p></div>` : '';
  const badge = isCustom ? '<span class="custom-badge">Seu prompt</span>' : '';
  const del = isCustom ? `<button class="prompt-delete" type="button" data-id="${p.id}">Remover</button>` : '';
  return `
    <div class="prompt-card${isCustom ? ' custom' : ''}"${isCustom ? ` data-id="${p.id}"` : ''}>
      <div class="pc-head">
        <div class="pc-num">${escHtml(p.n)}</div>
        <div class="pc-titles">
          <h4>${escHtml(p.titulo)}</h4>
          ${resolve}
        </div>
        ${badge}
      </div>
      <div class="pc-label">Prompt para copiar</div>
      <div class="pc-prompt">${renderPromptText(p.prompt)}</div>
      <button class="copy-btn" data-prompt="${encodeURIComponent(plainPrompt(p.prompt))}">
        ${iconCopy}<span>Copiar prompt</span>
      </button>
      ${dica}
      ${del}
    </div>
  `;
}

// bloco "Adicionar novo prompt" (botão + formulário) para cada fase
function buildAddHTML(){
  return `
    <div class="add-wrap">
      <button class="add-toggle" type="button">
        <span class="plus">+</span> Adicionar novo prompt
      </button>
      <form class="add-form" hidden>
        <div class="add-field">
          <label>Título do prompt *</label>
          <input type="text" name="titulo" required maxlength="90" placeholder="Ex.: Ideias de CTA para o rodapé">
        </div>
        <div class="add-field">
          <label>Resolve (opcional)</label>
          <input type="text" name="resolve" maxlength="120" placeholder="Ex.: rodapé sem chamada pra ação">
        </div>
        <div class="add-field">
          <label>Prompt *</label>
          <textarea name="prompt" required rows="4" placeholder="Escreva o prompt. Use {{CAMPO}} para marcar um placeholder."></textarea>
          <span class="add-hint">Dica: escreva <code>{{ASSIM}}</code> para criar um campo destacado que vira <code>[ASSIM]</code> ao copiar.</span>
        </div>
        <div class="add-field">
          <label>Dica da Mica (opcional)</label>
          <textarea name="dica" rows="2" placeholder="Orientação de uso do prompt."></textarea>
        </div>
        <div class="add-actions">
          <button type="submit" class="add-save">Salvar prompt</button>
          <button type="button" class="add-cancel">Cancelar</button>
        </div>
      </form>
    </div>
  `;
}

const tabsEl = document.getElementById('tabs');
const accEl  = document.getElementById('accordion');
const extraStore = loadExtra();

FASES.forEach((fase, i)=>{
  // Tab
  const tab = document.createElement('button');
  tab.className = 'tab' + (i===0?' active':'');
  tab.textContent = fase.tab;
  tab.dataset.index = i;
  tabsEl.appendChild(tab);

  // Phase
  const phase = document.createElement('article');
  phase.className = 'phase' + (i===0?' open':'');
  phase.id = 'fase-'+i;
  phase.dataset.index = i;

  const seedHTML  = fase.prompts.map(p => buildCardHTML(p, false)).join('');
  const extraList = extraStore[i] || [];
  const extraHTML = extraList.map(p => buildCardHTML(p, true)).join('');

  phase.innerHTML = `
    <button class="phase-head" aria-expanded="${i===0}">
      <div class="phase-num">${fase.num}</div>
      <div class="phase-titles">
        <h3>${fase.titulo}</h3>
        <p>${fase.subtitulo}</p>
      </div>
      ${chevron}
    </button>
    <div class="phase-body">
      <div class="phase-body-inner">
        <p class="phase-intro">${fase.intro}</p>
        ${seedHTML}
        ${extraHTML}
        ${buildAddHTML()}
      </div>
    </div>
  `;
  accEl.appendChild(phase);
});

/* ===================================================================
   INTERAÇÕES
=================================================================== */
const phases = [...document.querySelectorAll('.phase')];
const tabs   = [...document.querySelectorAll('.tab')];

function setBodyHeight(phase){
  const body = phase.querySelector('.phase-body');
  if(phase.classList.contains('open')){
    body.style.maxHeight = body.scrollHeight + 'px';
  }else{
    body.style.maxHeight = '0px';
  }
}

function openPhase(index, {scroll=false}={}){
  phases.forEach((ph,i)=>{
    const head = ph.querySelector('.phase-head');
    if(i===index){
      ph.classList.add('open');
      head.setAttribute('aria-expanded','true');
    }else{
      ph.classList.remove('open');
      head.setAttribute('aria-expanded','false');
    }
    setBodyHeight(ph);
  });
  tabs.forEach((t,i)=>t.classList.toggle('active', i===index));
  if(scroll){
    document.querySelector('.section-head').scrollIntoView({behavior:'smooth',block:'start'});
  }
}

// clique no cabeçalho da fase (accordion — toggle individual, mantendo tab sincronizada)
phases.forEach((ph,i)=>{
  ph.querySelector('.phase-head').addEventListener('click',()=>{
    const isOpen = ph.classList.contains('open');
    if(isOpen){
      ph.classList.remove('open');
      ph.querySelector('.phase-head').setAttribute('aria-expanded','false');
      setBodyHeight(ph);
    }else{
      openPhase(i);
    }
  });
});

// clique nas tabs
tabs.forEach((t,i)=>{
  t.addEventListener('click',()=>openPhase(i,{scroll:true}));
});

// recalcula a altura da fase que contém um elemento (após adicionar/remover card)
function refreshHeight(el){
  const phase = el.closest('.phase');
  if(phase && phase.classList.contains('open')) setBodyHeight(phase);
}

// Toast de cópia
const toast = document.getElementById('toast');
const toastLabel = toast.querySelector('span');
let toastTimer;
function showToast(msg){
  if(msg) toastLabel.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove('show'),2200);
}

async function copyText(text){
  try{
    await navigator.clipboard.writeText(text);
    return true;
  }catch(e){
    // fallback
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position='fixed'; ta.style.opacity='0';
    document.body.appendChild(ta); ta.select();
    let ok=false;
    try{ ok = document.execCommand('copy'); }catch(_){}
    document.body.removeChild(ta);
    return ok;
  }
}

// Cliques dentro do accordion: copiar, abrir/fechar formulário, remover prompt
accEl.addEventListener('click', async (e)=>{
  // Copiar prompt
  const copyBtn = e.target.closest('.copy-btn');
  if(copyBtn){
    const text = decodeURIComponent(copyBtn.dataset.prompt);
    const ok = await copyText(text);
    if(ok){
      const label = copyBtn.querySelector('span');
      const original = label.textContent;
      copyBtn.classList.add('copied');
      copyBtn.querySelector('svg').outerHTML = iconCheck;
      label.textContent = 'Copiado!';
      showToast('Prompt copiado!');
      setTimeout(()=>{
        copyBtn.classList.remove('copied');
        label.textContent = original;
        copyBtn.querySelector('svg').outerHTML = iconCopy;
      },1800);
    }
    return;
  }

  // Abrir formulário de novo prompt
  const addToggle = e.target.closest('.add-toggle');
  if(addToggle){
    const form = addToggle.parentElement.querySelector('.add-form');
    form.hidden = false;
    addToggle.style.display = 'none';
    refreshHeight(form);
    form.querySelector('input[name="titulo"]').focus();
    return;
  }

  // Cancelar formulário
  const cancelBtn = e.target.closest('.add-cancel');
  if(cancelBtn){
    const form = cancelBtn.closest('.add-form');
    const toggle = form.parentElement.querySelector('.add-toggle');
    form.reset();
    form.hidden = true;
    toggle.style.display = '';
    refreshHeight(form.parentElement);
    return;
  }

  // Remover prompt criado pelo usuário
  const delBtn = e.target.closest('.prompt-delete');
  if(delBtn){
    const card = delBtn.closest('.prompt-card');
    const phase = delBtn.closest('.phase');
    const faseIndex = Number(phase.dataset.index);
    const id = delBtn.dataset.id;
    if(confirm('Remover este prompt? Essa ação não pode ser desfeita.')){
      removeExtra(faseIndex, id);
      card.remove();
      refreshHeight(phase);
    }
    return;
  }
});

// Submissão do formulário "Adicionar novo prompt"
accEl.addEventListener('submit', (e)=>{
  const form = e.target.closest('.add-form');
  if(!form) return;
  e.preventDefault();

  const phase = form.closest('.phase');
  const faseIndex = Number(phase.dataset.index);
  const data = new FormData(form);

  const titulo = (data.get('titulo') || '').trim();
  const promptTxt = (data.get('prompt') || '').trim();
  if(!titulo || !promptTxt) return;

  // número do card = quantos prompts já existem na fase + 1 (só rótulo visual)
  const totalNaFase = phase.querySelectorAll('.prompt-card').length + 1;
  const novo = {
    id: 'p' + Date.now() + Math.random().toString(36).slice(2,7),
    n: String(totalNaFase).padStart(2,'0'),
    titulo,
    resolve: (data.get('resolve') || '').trim(),
    prompt: promptTxt,
    dica: (data.get('dica') || '').trim()
  };

  addExtra(faseIndex, novo);

  // insere o novo card logo antes do bloco de adicionar
  const wrap = phase.querySelector('.add-wrap');
  wrap.insertAdjacentHTML('beforebegin', buildCardHTML(novo, true));

  // reseta e fecha o formulário
  form.reset();
  form.hidden = true;
  wrap.querySelector('.add-toggle').style.display = '';
  refreshHeight(phase);
  showToast('Prompt adicionado!');
});

// recalcula altura da fase aberta ao redimensionar
let resizeTimer;
window.addEventListener('resize',()=>{
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(()=>{
    const open = document.querySelector('.phase.open');
    if(open) setBodyHeight(open);
  },120);
});

// inicializa altura da primeira fase
window.addEventListener('load',()=>{
  const open = document.querySelector('.phase.open');
  if(open) setBodyHeight(open);
});
