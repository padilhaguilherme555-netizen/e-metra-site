(() => {
  'use strict';
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const header = $('#header'), hero = $('#inicio'), heroVisual = $('.hero-visual'), progress = $('.scroll-progress');
  const nav = $('#nav'), menu = $('#menuBtn');
  const mobileCta = $('.mobile-lead-cta');
  const contact = $('#contato'), footer = $('footer');
  let observer = null, raf = 0;
  const closeMenu = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Abrir menu'); };
  menu.addEventListener('click', () => {
    if (nav.classList.contains('open')) { closeMenu(); return; }
    nav.classList.add('open'); menu.setAttribute('aria-expanded','true'); menu.setAttribute('aria-label','Fechar menu');
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) {closeMenu();menu.focus();} });
  document.addEventListener('click', e => {if (!header.contains(e.target)) closeMenu();});
  matchMedia('(min-width: 901px)').addEventListener('change', closeMenu);
  function setupMotion() {
    observer?.disconnect(); observer = null;
    document.body.classList.toggle('motion-on', !motionPreference.matches && 'IntersectionObserver' in window);
    if (motionPreference.matches || !('IntersectionObserver' in window)) { $$('.in-view').forEach(el=>el.classList.remove('in-view')); return; }
    observer = new IntersectionObserver(entries => {
      for (const {target,isIntersecting} of entries) target.classList.toggle('in-view',isIntersecting);
    }, {rootMargin:'8px 0px 8px 0px', threshold:0});
    $$('[data-reveal]').forEach(el => observer.observe(el));
  }
  motionPreference.addEventListener('change',()=>{setupMotion();requestUpdate();});
  function update() {
    raf = 0;
    const y = window.scrollY, max = Math.max(document.documentElement.scrollHeight-window.innerHeight,1);
    header.classList.toggle('scrolled',y>20);
    progress.style.transform = 'scaleX('+Math.min(1,Math.max(0,y/max))+')';
    const p = motionPreference.matches || window.innerWidth<620 ? 0 : Math.min(1,Math.max(0,y/hero.offsetHeight));
    heroVisual.style.setProperty('--parallax', (-p*18)+'px');
    heroVisual.style.setProperty('--secondary', (p*15)+'px');
    const mobileHidden = y < Math.max(100, hero.offsetHeight-innerHeight*.55) || (contact.getBoundingClientRect().top<innerHeight*.85 && footer.getBoundingClientRect().bottom>0);
    mobileCta.classList.toggle('is-hidden',mobileHidden);
    mobileCta.tabIndex=mobileHidden?-1:0;
  }
  function requestUpdate(){if(!raf)raf=requestAnimationFrame(update);}
  window.addEventListener('scroll',requestUpdate,{passive:true});
  window.addEventListener('resize',requestUpdate,{passive:true});
  setupMotion();update();
  if ('IntersectionObserver' in window) {
    const links = $$('nav a[href^="#"]');
    const navObserver = new IntersectionObserver(entries=>{
      for (const entry of entries) if(entry.isIntersecting) links.forEach(a=>{
        const active=a.hash==='#'+entry.target.id;
        a.classList.toggle('active',active);
        if(active) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');
      });
    },{rootMargin:'-18% 0px -50% 0px',threshold:0});
    ['servicos','projetos','processo','sobre','contato'].forEach(id=>navObserver.observe(document.getElementById(id)));
  }
  function open(dialog) {
    if(typeof dialog.showModal !== 'function') return false;
    dialog.showModal();
    document.body.classList.add('dialog-open');
    return true;
  }
  for(const dialog of $$('dialog')) {
    dialog.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
    dialog.addEventListener('close',()=>{if(!$$('dialog[open]').length)document.body.classList.remove('dialog-open');});
  }
  const gallery=$('#projectDialog');
  $$('[data-project-image]').forEach(button=>button.addEventListener('click',()=>{
    const img=button.querySelector('img');
    $('#dialogTitle').textContent=button.dataset.project;
    $('#dialogImage').src=img.getAttribute('src');
    $('#dialogImage').alt=img.alt;
    if(!open(gallery))window.open(img.src,'_blank','noopener,noreferrer');
  }));
  const privacy=$('#privacyDialog');
  $('#privacyBtn').addEventListener('click',()=>open(privacy));
  $('#year').textContent=new Date().getFullYear();
})();
