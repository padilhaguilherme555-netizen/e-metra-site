(()=>{'use strict';
// Anonymous interaction hooks for future CRM or supported analytics integrations.
// No personal information is read, saved, or transmitted by this module.
const emit=(name,section,project)=>window.dispatchEvent(new CustomEvent('emetra:interaction',{detail:{name,section,project:project||null}}));
document.addEventListener('click',e=>{
 const target=e.target instanceof Element?e.target:null;
 const link=target?.closest('a[href]');if(!link)return;
 const href=link.getAttribute('href')||'';
 const section=link.closest('section')?.id||(link.classList.contains('mobile-lead-cta')?'mobile-cta':'navigation');
 if(href.startsWith('https://wa.me/')||href.startsWith('https://api.whatsapp.com/'))emit('whatsapp_click',section);
 else if(href==='#contato')emit('contact_cta',section);
});
document.querySelectorAll('details.project-disclosure').forEach(card=>{
 card.addEventListener('toggle',()=>{if(card.open)emit('project_open','projetos',card.querySelector('.project-summary-text strong')?.textContent?.trim()||null)});
});
const form=document.getElementById('formulario');
if(form){form.addEventListener('focusin',()=>emit('form_start','contato'),{once:true});form.addEventListener('submit',()=>emit('form_submit','contato'));}
})();