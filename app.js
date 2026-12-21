const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const intro = document.querySelector('.intro');
const counter = document.querySelector('.intro-counter');
let introFrame, introTimeout;
function closeIntro() { cancelAnimationFrame(introFrame); clearTimeout(introTimeout); intro.classList.add('hidden'); intro.inert = true; document.body.classList.remove('loading'); }
function playIntro() {
  if (reduced.matches) { closeIntro(); return; }
  intro.inert = false; intro.classList.remove('hidden'); document.body.classList.add('loading');
  const start = performance.now();
  const tick = now => { const progress = Math.min(100, Math.floor((now - start) / 23)); counter.textContent = `${String(progress).padStart(2, '0')}%`; if (progress < 100) introFrame = requestAnimationFrame(tick); else introTimeout=setTimeout(closeIntro, 300); };
  introFrame = requestAnimationFrame(tick);
}
document.querySelector('.skip-intro').addEventListener('click', closeIntro);
document.querySelector('#replay').addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'instant' }); playIntro(); });
try { if(sessionStorage.getItem('portfolio-intro-seen')) closeIntro(); else {sessionStorage.setItem('portfolio-intro-seen','1');playIntro();} } catch {playIntro();}
const toggle = document.querySelector('.menu-toggle'); const nav = document.querySelector('nav');
function closeMenu() { toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label','Abrir menu'); nav.classList.remove('open'); }
toggle.addEventListener('click', () => { const open = toggle.getAttribute('aria-expanded') !== 'true'; toggle.setAttribute('aria-expanded', String(open)); toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu'); nav.classList.toggle('open', open); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('click', e => { if (!nav.contains(e.target) && !toggle.contains(e.target)) closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') {closeMenu();closeIntro();} });
const cursor = document.querySelector('.cursor');
function updateCursorArrow(){
  const direction=cursor.dataset.direction;
  const overProject=cursor.dataset.project==='true';
  cursor.classList.toggle('project-cursor',Boolean(direction)||overProject);
  cursor.textContent=direction==='left'?'←':direction==='right'?'→':overProject?'↗':'';
}
if (matchMedia('(pointer:fine)').matches && !reduced.matches) {
  window.addEventListener('pointermove', e => { cursor.style.opacity = '1'; cursor.style.transform = `translate3d(${e.clientX - 25}px, ${e.clientY - 25}px, 0)`; cursor.dataset.project=String(Boolean(e.target.closest('.project'))); updateCursorArrow(); }, {passive:true});
  document.documentElement.addEventListener('pointerleave', () => cursor.style.opacity = '0');
}
const projects = [
  {
    "name": "Universo Recicla",
    "image": "universo-recicla",
    "extension": "jpg",
    "client": "Vivo",
    "year": null,
    "category": "IDENTIDADE VISUAL",
    "area": "Educação corporativa · Comercial B2C",
    "scope": "Conceito, sistema visual, layouts, ícones e desdobramentos",
    "sections": [
      [
        "O desafio",
        "Transformar um treinamento de reciclagem para a equipe Comercial B2C em uma experiência visual que desperte interesse e organize conteúdos já estudados."
      ],
      [
        "A direção criativa",
        "A exploração espacial funciona como metáfora para revisitar conhecimento: cada planeta representa uma seção, enquanto naves, astronautas e foguetes mantêm o fio narrativo. O roxo conecta a identidade à Vivo; rosa, azul e laranja sinalizam mudanças de conteúdo."
      ],
      [
        "O sistema visual",
        "A linguagem se desdobra em aberturas, gráficos, conteúdos, vídeos, jogos e ícones. A consistência dos elementos permite que formatos diferentes sejam reconhecidos como parte da mesma jornada."
      ]
    ]
  },
  {
    "name": "Jogando Juntos",
    "image": "jogando-juntos",
    "extension": "jpg",
    "client": "Vivo",
    "year": null,
    "category": "DESIGN DE BRINDES",
    "area": "Eventos · Comunicação interna",
    "scope": "Direção visual de camisa e kit de brindes",
    "sections": [
      [
        "O desafio",
        "Traduzir o conceito de equipe em brindes que funcionassem como parte de uma experiência coletiva, e não apenas como objetos isolados."
      ],
      [
        "A direção criativa",
        "Os códigos visuais do futebol — número 10, estrelas, bola na rede e textura de gramado — dão identidade ao conjunto. O roxo preserva o reconhecimento da Vivo, enquanto verde e laranja criam energia e contraste."
      ],
      [
        "Os desdobramentos",
        "Camisa, meião, garrafa e chinelos sustentam a mesma linguagem visual em aplicações e materiais diferentes. O resultado apresentado é um kit coeso, com narrativa e personalidade próprias."
      ]
    ]
  },
  {
    "name": "Comunicação imobiliária",
    "image": "hacasa-int",
    "extension": "jpg",
    "client": "Hacasa e Rôgga",
    "clientLabel": "CLIENTES",
    "year": null,
    "category": "IMPRESSO E MÍDIA EXTERIOR",
    "area": "Marketing imobiliário",
    "scope": "Painel, folder e outdoor",
    "sections": [
      [
        "O desafio",
        "A comunicação imobiliária precisa funcionar tanto na leitura rápida da rua quanto na análise detalhada de um empreendimento. Cada suporte exige uma hierarquia diferente."
      ],
      [
        "A direção criativa",
        "Para a Hacasa, o verde profundo, as folhas e as linhas da arquitetura equilibram natureza e sofisticação. O folder organiza imagens, características e informações de contato em painéis de leitura progressiva."
      ],
      [
        "Design para o contexto",
        "No outdoor do Belvedere Beachouse, da Rôgga, a arquitetura é o ponto focal. Nome, localização e tipologia recebem hierarquia própria para facilitar a leitura à distância. As peças demonstram adaptação de linguagem a formatos e ambientes distintos."
      ]
    ]
  },
  {
    "name": "Aprendendo Matemática",
    "image": "seerj",
    "extension": "png",
    "client": "SEERJ",
    "year": null,
    "category": "DESIGN EDUCACIONAL · LANDING PAGES",
    "area": "Educação básica · 6º e 7º ano",
    "scope": "Duas landing pages, diagramas e composição visual",
    "sections": [
      [
        "O desafio",
        "Aproximar conceitos abstratos de matemática de situações reconhecíveis para estudantes do 6º e 7º ano."
      ],
      [
        "A direção criativa",
        "Futebol, pizza, automobilismo e moldes de roupa contextualizam conteúdos de sólidos geométricos, frações e perímetro. Ilustrações e diagramas conectam o conceito à aplicação prática."
      ],
      [
        "A experiência de leitura",
        "Uma hierarquia consistente de títulos, boxes de apoio e exemplos visuais orienta a navegação. A composição das duas páginas cria continuidade entre assuntos, sem exigir que o estudante interprete tudo de uma vez."
      ]
    ]
  },
  {
    "name": "Campanhas de mídia paga",
    "image": "centro-ads-case",
    "extension": "webp",
    "client": "Centro Europeu",
    "year": null,
    "category": "DIREÇÃO DE ARTE · ADS",
    "area": "Marketing educacional · Performance",
    "scope": "Criativos estáticos de campanha em formatos quadrado e vertical",
    "sections": [
      [
        "O desafio",
        "Comunicar a proposta de diferentes cursos do Centro Europeu com peças que precisam disputar atenção no feed, despertar interesse e conduzir à próxima ação."
      ],
      [
        "A direção criativa",
        "Para consultoria de imagem e hotelaria, a composição trabalha retratos, tipografia editorial e contraste para construir desejo e autoridade. Nas peças de vídeos com IA, a linguagem ganha intensidade por meio de iluminação, imagens tecnológicas e títulos condensados."
      ],
      [
        "Design para conversão",
        "Cada criativo organiza título, proposta e chamada para ação de acordo com o espaço disponível. A campanha demonstra versatilidade visual dentro da mesma marca e adaptação a diferentes públicos e formatos."
      ]
    ],
    "links": [
      [
        "Ver projeto original no Behance",
        "https://www.behance.net/gallery/242660809/Campanha-Trafego-Pago-Centro-Europeu"
      ]
    ]
  },
  {
    "name": "Plano de carreira",
    "image": "centro-ebook-case",
    "extension": "webp",
    "client": "Centro Europeu",
    "year": null,
    "category": "DESIGN EDITORIAL · E-BOOK",
    "area": "Material informativo · Consultoria de imagem",
    "scope": "Projeto visual, capa e diagramação editorial",
    "sections": [
      [
        "O desafio",
        "Transformar conteúdo sobre plano de carreira em um material consultável que organize a informação e transmita profissionalismo."
      ],
      [
        "A direção criativa",
        "O contraste entre tipografia serifada, imagens monocromáticas, tons rosados e áreas escuras cria uma identidade ligada ao universo de consultoria de imagem. O sumário e os blocos de conteúdo estabelecem uma ordem clara de leitura."
      ],
      [
        "O material",
        "A capa e as páginas internas são apresentadas em mockups para demonstrar o equilíbrio entre estética editorial, legibilidade e consistência visual."
      ]
    ],
    "links": [
      [
        "Ver projeto original no Behance",
        "https://www.behance.net/gallery/242658999/E-bookInformativo-Centro-Europeu"
      ]
    ]
  },
  {
    "name": "Poder da Fibra",
    "image": "carol-cover",
    "extension": "webp",
    "client": "Carol Velten Nails",
    "year": null,
    "category": "LANDING PAGE · UI",
    "area": "Marketing digital · Formação profissional",
    "scope": "Layouts de landing page em desktop e mobile",
    "sections": [
      [
        "O desafio",
        "Organizar uma página de lançamento para apresentar uma formação profissional voltada ao mercado de unhas, explicar a oferta e conduzir o visitante à inscrição."
      ],
      [
        "A direção criativa",
        "A identidade combina fundo escuro, detalhes dourados, fotografias e títulos de alto contraste, com CTAs verdes que se destacam no percurso de leitura."
      ],
      [
        "A experiência digital",
        "As versões desktop e mobile adaptam a hierarquia, os blocos de informação, as imagens e os CTAs para cada formato. Os layouts mostram a articulação entre direção de arte, conteúdo comercial e experiência responsiva."
      ]
    ],
    "links": [
      [
        "Visualizar layout desktop completo",
        "assets/carol-desktop-full.webp"
      ],
      [
        "Visualizar layout mobile completo",
        "assets/carol-mobile-full.webp"
      ],
      [
        "Ver projeto original no Behance",
        "https://www.behance.net/gallery/175353159/Landing-Page-Carol-Velten-Nails"
      ]
    ]
  }
];
const dialog = document.querySelector('#project-dialog'); let opener;
// Native scrolling keeps touch, trackpad and keyboard navigation in sync.
const projectTrack=document.querySelector('#project-track');
const previousProject=document.querySelector('.carousel-prev');
const nextProject=document.querySelector('.carousel-next');
const projectPosition=document.querySelector('#project-position');
const projectCards=[...projectTrack.querySelectorAll('.project')];
const projectOffset=card=>card.offsetLeft-8;
function updateProjectNavigation(){
  const end=Math.max(0,projectTrack.scrollWidth-projectTrack.clientWidth);
  previousProject.disabled=projectTrack.scrollLeft<=2;
  nextProject.disabled=projectTrack.scrollLeft>=end-2;
  const visible=projectCards.map((card,index)=>({index,start:projectOffset(card),end:projectOffset(card)+card.offsetWidth})).filter(card=>card.end>projectTrack.scrollLeft+10 && card.start<projectTrack.scrollLeft+projectTrack.clientWidth-10);
  if(visible.length){
    const first=visible[0].index+1,last=visible[visible.length-1].index+1;
    const label=`${first===last?first:`${first}–${last}`} / ${projectCards.length}`;
    if(projectPosition.textContent!==label)projectPosition.textContent=label;
  }
}
function moveProject(direction){
  stopEdgeScroll();
  const position=projectTrack.scrollLeft;
  const offsets=projectCards.map(projectOffset);
  const target=direction>0 ? offsets.find(offset=>offset>position+2) : offsets.reverse().find(offset=>offset<position-2);
  projectTrack.scrollTo({left:target ?? (direction>0?projectTrack.scrollWidth:0),behavior:reduced.matches?'instant':'smooth'});
}
previousProject.addEventListener('click',()=>moveProject(-1));
nextProject.addEventListener('click',()=>moveProject(1));
let carouselScrollTimer;
projectTrack.addEventListener('scroll',()=>{clearTimeout(carouselScrollTimer);carouselScrollTimer=setTimeout(updateProjectNavigation,100);},{passive:true});
projectTrack.addEventListener('keydown',event=>{
  stopEdgeScroll();
  if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
    event.preventDefault();moveProject(event.key==='ArrowRight'?1:-1);
  }else if(event.key==='Home'||event.key==='End'){
    event.preventDefault();projectTrack.scrollTo({left:event.key==='Home'?0:projectTrack.scrollWidth,behavior:reduced.matches?'instant':'smooth'});
  }
});
new ResizeObserver(updateProjectNavigation).observe(projectTrack);
updateProjectNavigation();
// Hovering near an edge smoothly advances the desktop gallery.
const hoverPointer=matchMedia('(hover:hover) and (pointer:fine)');
let edgeFrame=0,edgeTarget=0,edgeVelocity=0,edgeTime=0;
function stopEdgeScroll(preserveDirection=false){
  cancelAnimationFrame(edgeFrame);
  edgeFrame=0;edgeTarget=0;edgeVelocity=0;edgeTime=0;
  if(preserveDirection!==true) delete cursor.dataset.direction;
  updateCursorArrow();
  projectTrack.classList.remove('edge-scrolling');
  updateProjectNavigation();
}
function stepEdgeScroll(time){
  if(document.hidden||dialog.open||reduced.matches){stopEdgeScroll();return;}
  const elapsed=edgeTime?Math.min(time-edgeTime,40):16;
  edgeTime=time;
  edgeVelocity+=(edgeTarget-edgeVelocity)*(1-Math.exp(-elapsed/110));
  const limit=Math.max(0,projectTrack.scrollWidth-projectTrack.clientWidth);
  const next=Math.max(0,Math.min(limit,projectTrack.scrollLeft+edgeVelocity*elapsed/1000));
  projectTrack.scrollLeft=next;
  updateProjectNavigation();
  if((edgeTarget<0&&next<=0)||(edgeTarget>0&&next>=limit)){stopEdgeScroll(true);return;}
  edgeFrame=requestAnimationFrame(stepEdgeScroll);
}
projectTrack.addEventListener('pointermove',event=>{
  if(event.pointerType!=='mouse'||event.buttons||!hoverPointer.matches||reduced.matches||dialog.open){stopEdgeScroll();return;}
  const bounds=projectTrack.getBoundingClientRect();
  const zone=Math.min(120,bounds.width*.16);
  const x=event.clientX-bounds.left;
  const strength=x<zone ? -Math.max(0,1-x/zone) : x>bounds.width-zone ? Math.max(0,1-(bounds.width-x)/zone) : 0;
  const limit=Math.max(0,projectTrack.scrollWidth-projectTrack.clientWidth);
  if(!strength||limit<=0){stopEdgeScroll();return;}
  cursor.dataset.direction=strength<0?'left':'right';
  updateCursorArrow();
  if((strength<0&&projectTrack.scrollLeft<=0)||(strength>0&&projectTrack.scrollLeft>=limit-1)){stopEdgeScroll(true);return;}
  edgeTarget=Math.sign(strength)*360*Math.min(1,strength*strength);
  if(!edgeFrame){projectTrack.classList.add('edge-scrolling');edgeFrame=requestAnimationFrame(stepEdgeScroll);}
},{passive:true});
['pointerleave','pointerdown','pointercancel','wheel'].forEach(event=>projectTrack.addEventListener(event,stopEdgeScroll,{passive:true}));
window.addEventListener('blur',stopEdgeScroll);
window.addEventListener('resize',stopEdgeScroll);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopEdgeScroll();});
reduced.addEventListener('change',stopEdgeScroll);
hoverPointer.addEventListener('change',stopEdgeScroll);
new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stopEdgeScroll();}).observe(projectTrack);

document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
 stopEdgeScroll();
 const p = projects[Number(button.dataset.project)]; opener = button;
 document.querySelector('#dialog-title').textContent = p.name;
 const card=document.querySelector(`.project[data-project="${button.dataset.project}"]`);
 document.querySelector('#dialog-company').textContent=p.client || p.name;
 document.querySelector('#dialog-company').previousElementSibling.textContent=p.clientLabel || 'CLIENTE';
 const year=document.querySelector('#dialog-year');
 year.textContent=p.year===null ? '' : card.querySelector('.project-top small')?.textContent || '';
 year.parentElement.hidden=!year.textContent;
 document.querySelector('.project-detail-meta').classList.toggle('without-year',!year.textContent);
 document.querySelector('#dialog-category').textContent=p.category || card.querySelector('.project-category').firstChild.textContent.trim();
 const image = document.querySelector('#dialog-image'); image.src = new URL(`assets/${p.image}.${p.extension || 'webp'}`, document.baseURI).href; image.alt = p.name;
 const subtitle=document.querySelector('#dialog-subtitle'); subtitle.textContent=p.subtitle || ''; subtitle.hidden=!p.subtitle;
 for(const field of ['area','scope']){
   const element=document.querySelector(`#dialog-${field}`);element.textContent=p[field] || '';element.parentElement.hidden=!p[field];
 }
 document.querySelector('.project-detail-scope').hidden=!p.area && !p.scope;
 document.querySelector('#dialog-overview-title').textContent='ESTUDO DE CASO';
 const sections=p.sections.map(([title,text])=>{
   const section=document.createElement('section'); section.className='case-section';
   const heading=document.createElement('h4'); heading.textContent=title;
   const paragraph=document.createElement('p'); paragraph.textContent=text;
   section.append(heading,paragraph); return section;
 });
 document.querySelector('#dialog-description').replaceChildren(...sections);
 const extra=document.querySelector('#dialog-extra'); extra.replaceChildren(); extra.hidden=!p.links?.length;
 for(const [label,href] of p.links || []) {
   const link=document.createElement('a'); link.href=new URL(href,document.baseURI).href;
   link.textContent=label+' ↗'; link.target='_blank';link.rel='noopener noreferrer';extra.append(link);
 }
 dialog.showModal(); document.body.style.overflow = 'hidden';
 dialog.scrollTop=0; document.querySelector('.project-detail-body').scrollTop=0;
}));
document.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close(); } });
dialog.addEventListener('close', () => {document.body.style.overflow = '';opener?.focus();});
const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting) nav.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.hash === `#${entry.target.id}`)); }), {rootMargin:'-20% 0px -50% 0px'});
document.querySelectorAll('#work,#playground,#about,#contact').forEach(section => { if(!section.hidden) observer.observe(section); });
document.querySelector('#year').textContent = new Date().getFullYear();
function updateClock(){document.querySelector('#clock').textContent = `${new Intl.DateTimeFormat('pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:'America/Sao_Paulo'}).format(new Date())} BRT / GMT−3`;}
updateClock();setInterval(updateClock,60000);

// The reference switches to a compact vertical navigation after the hero.
const heroObserver = new IntersectionObserver(([entry]) => {
  document.body.classList.toggle('past-hero', !entry.isIntersecting);
}, {threshold:0.15});
heroObserver.observe(document.querySelector('.hero'));

const workHeading = document.querySelector('.work .section-heading h2');
workHeading.innerHTML = '<span>SELECTED</span><span class="pink" aria-hidden="true">✺</span><em>WORK</em>';
const bentoVariants = [
  ['.bento .tall', new URL('assets/universo-recicla.jpg', document.baseURI).href]
];
bentoVariants.forEach(([selector,src]) => {
 const tile = document.querySelector(selector); const alternate = document.createElement('img');
 alternate.src=src; alternate.alt=''; alternate.className='bento-alternate'; alternate.loading='lazy';
 tile.append(alternate);
});

// Portrait messages are also available by keyboard and touch.
const photo = document.querySelector('.about-photo');
const greeting = document.createElement('button');
greeting.className='portrait-greeting'; greeting.type='button';
greeting.setAttribute('aria-expanded','false'); greeting.setAttribute('aria-controls','portrait-messages');
greeting.textContent='Olá! 👋';
const messages=document.createElement('div'); messages.id='portrait-messages'; messages.className='portrait-messages'; messages.hidden=true;
messages.setAttribute('role','log'); messages.setAttribute('aria-live','polite');
messages.setAttribute('aria-label','Mensagens de Martha');
const greetingTexts=['Meu nome é Martha.','Design, curiosidade e boas ideias.','Que bom ter você por aqui.'];
const typing=document.createElement('span'); typing.className='portrait-typing';
typing.setAttribute('aria-hidden','true');
typing.innerHTML='<i></i><i></i><i></i>';
let greetingTimer;
let greetingOpen=false;
photo.append(greeting,messages);
new ResizeObserver(()=>{
  if(greetingOpen) photo.style.setProperty('--messages-height',`${messages.offsetHeight}px`);
}).observe(messages);
function revealGreeting(open){
  if(open===greetingOpen) return;
  greetingOpen=open;
  clearTimeout(greetingTimer);
  photo.classList.toggle('greeting-open',open);
  greeting.setAttribute('aria-expanded',String(open));
  messages.hidden=!open;
  messages.replaceChildren();
  if(!open) return;
  let next=0;
  function typeNext(){
    messages.append(typing);
    greetingTimer=setTimeout(()=>{
      if(!greetingOpen) return;
      typing.remove();
      const line=document.createElement('span');
      line.textContent=greetingTexts[next++];
      messages.append(line);
      if(next<greetingTexts.length) typeNext();
    },1500);
  }
  typeNext();
}
greeting.addEventListener('click',()=>revealGreeting(greeting.getAttribute('aria-expanded')!=='true'));
photo.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')revealGreeting(true);});
photo.addEventListener('pointerleave',event=>{if(event.pointerType==='mouse'&&!photo.contains(document.activeElement))revealGreeting(false);});
photo.addEventListener('focusout',event=>{if(!photo.contains(event.relatedTarget))revealGreeting(false);});
