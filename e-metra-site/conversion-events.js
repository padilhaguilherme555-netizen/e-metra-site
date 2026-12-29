(() => {
  'use strict';
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const key='emetra-optional-analytics';
  const readConsent=()=>{try{return localStorage.getItem(key)==='yes';}catch{return false;}};
  let consent=readConsent();
  // Only anonymous event labels. Never pass contact information to analytics.
  const emit=(name,section,extra={})=>{
    const detail={name,section,...extra};
    window.dispatchEvent(new CustomEvent('emetra:interaction',{detail}));
    if(consent) {
      const dataLayer=window.dataLayer=window.dataLayer||[];
      dataLayer.push({event:'emetra_'+name,section,...extra});
    }
  };
  const updateConsent=value=>{
    consent=value;
    try{localStorage.setItem(key,value?'yes':'no');}catch{}
    $('#privacyStatus').textContent=value?'Medição opcional autorizada.':'Medição opcional desativada.';
  };
  $('#allowAnalytics').addEventListener('click',()=>updateConsent(true));
  $('#denyAnalytics').addEventListener('click',()=>updateConsent(false));
  $('#privacyBtn').addEventListener('click',()=>{$('#privacyStatus').textContent=consent?'Medição opcional autorizada.':'Medição opcional desativada.';});
  document.addEventListener('click',e=>{
    const target=e.target instanceof Element?e.target:null; if(!target) return;
    const link=target.closest('a[href]'), project=target.closest('[data-project-image]');
    if(project)emit('project_open','projetos',{project:project.dataset.project});
    if(!link)return;
    const href=link.getAttribute('href')||'', section=link.closest('section')?.id||'navigation';
    if(href.startsWith('https://wa.me/')||href.startsWith('https://api.whatsapp.com/'))emit('whatsapp_click',section);
    else if(href==='#contato')emit('contact_cta',section);
  });
  $('#portfolioDetails').addEventListener('toggle',e=>{if(e.target.open)emit('portfolio_open','projetos');});
  const form=$('#formulario'), fields=$$('[data-step]'), labels=$$('[data-step-label]'), next=$('#nextStep'), prev=$('#prevStep'), status=$('#formStatus');
  let step=0;
  const phone=form.elements.telefone;

  phone.addEventListener('input',()=>phone.setCustomValidity(''));
  function renderStep(focus=false) {
    fields.forEach((f,i)=>{f.hidden=i!==step;f.disabled=i!==step;});
    labels.forEach((l,i)=>{l.classList.toggle('completed',i<step);if(i===step)l.setAttribute('aria-current','step');else l.removeAttribute('aria-current');});
    prev.hidden=step===0;
    next.textContent=step===fields.length-1?'Preparar mensagem no WhatsApp ↗':'Continuar →';
    status.textContent='Etapa '+(step+1)+' de '+fields.length+'. Você confirma o envio no WhatsApp.';
    if(focus)fields[step].querySelector('input,select,textarea')?.focus({preventScroll:true});
  }
  form.addEventListener('focusin',()=>emit('form_start','contato'),{once:true});
  prev.addEventListener('click',()=>{if(step>0){step--;renderStep(true);}});
  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(step===0) {
      const count=phone.value.replace(/\D/g,'').length;
      if(count<10||count>15){phone.setCustomValidity('Informe um telefone válido, incluindo o DDD.');phone.reportValidity();return;}
    }
    if(!form.reportValidity())return;
    if(step<fields.length-1){step++;emit('form_step','contato',{step:step+1});renderStep(true);return;}
    // Previous steps are disabled for native validation. Read their values explicitly.
    const names=[['Nome','nome'],['Empresa','empresa'],['Cargo','cargo'],['WhatsApp','telefone'],['Segmento','segmento'],['Solução','tipo'],['Ideia em poucas palavras','resumo'],['Investimento','investimento'],['Prazo','prazo']];
    const info=names.map(([label,n])=>[label,form.elements[n].value.trim()]).filter(([,v])=>v);
    const query=new URLSearchParams(location.search);
    const source=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].map(k=>[k,query.get(k)]).filter(([,v])=>v).map(([k,v])=>k+': '+v.slice(0,120).replace(/[\r\n]/g,' '));
    const message='Olá! Gostaria de solicitar uma proposta à E-Metra.\n\n'+info.map(([k,v])=>k+': '+v).join('\n')+(source.length?'\n\nOrigem da visita:\n'+source.join('\n'):'');
    const link='https://wa.me/5542988656728?text='+encodeURIComponent(message);
    emit('lead_whatsapp_handoff','contato');
    // Opening WhatsApp does not establish that a message was actually sent.
    window.open(link,'_blank','noopener,noreferrer');
    status.textContent='Mensagem preparada. Confirme o envio no WhatsApp. Se a janela não abriu, ';
    const fallback=document.createElement('a');fallback.href=link;fallback.target='_blank';fallback.rel='noopener noreferrer';fallback.textContent='abra a mensagem aqui';status.append(fallback,'.');
  });
  const briefForm=$('#productBriefForm'), briefInput=$('#produtoResumo');
  briefForm.addEventListener('submit',e=>{
    e.preventDefault();
    if(!briefForm.reportValidity())return;
    form.elements.tipo.value='Criação de produto digital / MVP';
    form.elements.resumo.value=briefInput.value.trim();
    step=0;renderStep();
    emit('contact_cta','produtos');
    location.hash='contato';
  });
  $('#productBriefSubmit').disabled=false;
  next.disabled=false;
  renderStep();
})();
