
'use strict';
const nav=document.getElementById('primaryNav');
const toggle=document.getElementById('menuToggle');
toggle.addEventListener('click',()=>{
  const open=nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  nav.classList.remove('is-open');
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-label','Open navigation');
}));
const motion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const reveals=document.querySelectorAll('.reveal');
if(!motion && 'IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('in-view');io.unobserve(entry.target)}
  }),{threshold:.07,rootMargin:'0px 0px 30px 0px'});
  reveals.forEach(el=>io.observe(el));
}else reveals.forEach(el=>el.classList.add('in-view'));
const progress=document.getElementById('readProgress');
const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=`${max>0?Math.round(scrollY/max*100):0}%`};
window.addEventListener('scroll',update,{passive:true});update();
// User-controlled filters and lightbox
const filters=document.querySelectorAll('.filter');
const imgs=document.querySelectorAll('.gallery-item');
filters.forEach(btn=>btn.addEventListener('click',()=>{
  const cat=btn.dataset.filter;
  filters.forEach(x=>{x.classList.toggle('is-active',x===btn);x.setAttribute('aria-pressed',String(x===btn))});
  imgs.forEach(el=>el.hidden=!(cat==='all'||el.dataset.cat===cat));
}));
const lightbox=document.getElementById('lightbox');
const lbImg=document.getElementById('lightboxImage');
const lbCaption=document.getElementById('lightboxCaption');
imgs.forEach(btn=>btn.addEventListener('click',()=>{
  lbImg.src=btn.dataset.full;
  lbImg.alt=btn.querySelector('img').alt;
  lbCaption.textContent=btn.dataset.caption;
  if(typeof lightbox.showModal==='function')lightbox.showModal();
}));
document.getElementById('lightboxClose').addEventListener('click',()=>lightbox.close());
lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close()});
document.getElementById('year').textContent=new Date().getFullYear();


// Interactive product life cycle for Lit & Loved.
const lifecycleStages = {
  development: {
    title: 'Development',
    description: 'The idea and product range are being shaped. The focus is on understanding the need, defining the offer and preparing a coherent first experience.',
    focus: 'Clarify the target customer, test product concepts and align the brand promise with what the team can deliver.'
  },
  introduction: {
    title: 'Introduction',
    description: 'The product enters the market and people begin discovering it. Awareness, clarity and first-time trial matter most.',
    focus: 'Explain the value clearly, make discovery easy and learn from early questions and reactions.'
  },
  growth: {
    title: 'Growth',
    description: 'Demand and awareness are expanding. The focus is to understand which products resonate, strengthen the customer experience and support repeat interest.',
    focus: 'Use customer feedback to refine the assortment, prioritise improvements and build consistent brand touchpoints.'
  },
  maturity: {
    title: 'Maturity',
    description: 'The offer is more established and alternatives may be familiar to customers. Differentiation and consistency become especially important.',
    focus: 'Protect product quality, reinforce the brand difference and improve efficiency across the customer journey.'
  },
  decline: {
    title: 'Decline',
    description: 'Interest may reduce as preferences change or alternatives grow. Teams need to decide whether to refresh, reposition or simplify the offer.',
    focus: 'Use performance and customer evidence to decide what to refresh, retain or retire.'
  }
};
const lifeButtons = document.querySelectorAll('.life-stage-button');
const lifePoints = document.querySelectorAll('.lifecycle-point');
const lifeTitle = document.getElementById('lifecycleStageTitle');
const lifeDescription = document.getElementById('lifecycleStageDescription');
const lifeFocus = document.getElementById('lifecycleStageFocus');
function selectLifecycleStage(stage) {
  const item = lifecycleStages[stage];
  if (!item || !lifeTitle || !lifeDescription || !lifeFocus) return;
  lifeTitle.textContent = item.title;
  lifeDescription.textContent = item.description;
  lifeFocus.textContent = item.focus;
  lifeButtons.forEach(button => {
    const selected = button.dataset.stage === stage;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  lifePoints.forEach(point => point.classList.toggle('is-selected', point.dataset.stage === stage));
}
lifeButtons.forEach(button => button.addEventListener('click', () => selectLifecycleStage(button.dataset.stage)));
lifePoints.forEach(point => {
  point.addEventListener('click', () => selectLifecycleStage(point.dataset.stage));
  point.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      selectLifecycleStage(point.dataset.stage);
    }
  });
});
selectLifecycleStage('growth');
