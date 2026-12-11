'use strict';
const config = window.SITE_CONFIG || {};
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
function closeMenu(){ if(!toggle || !nav) return; toggle.setAttribute('aria-expanded','false'); toggle.setAttribute('aria-label','Abrir menu'); nav.classList.remove('open'); }
if(toggle && nav){
  toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true'; if(open) closeMenu(); else {toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Fechar menu');nav.classList.add('open');}});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){closeMenu();toggle.focus();}});
  window.matchMedia('(min-width: 1025px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
}
const messages={geral:'Olá, vim pelo site do Dr. Weslley Franco e gostaria de agendar uma avaliação.',emagrecimento:'Olá, vim pelo site e gostaria de agendar uma avaliação.',hormonal:'Olá, vim pelo site e gostaria de agendar uma avaliação.',infantil:'Olá, vim pelo site e gostaria de agendar uma avaliação para meu filho.',acompanhamento:'Olá, vim pelo site e gostaria de saber mais sobre o acompanhamento médico.'};
const phone=String(config.whatsapp||'').replace(/\D/g,'');
const configured=/^55\d{10,11}$/.test(phone);
const status=document.getElementById('contact-status');
if(configured && status)status.textContent='Converse com a equipe para consultar a disponibilidade.';
for(const link of document.querySelectorAll('[data-book]')){
  if(configured){link.href=`https://wa.me/${phone}?text=${encodeURIComponent(messages[link.dataset.book]||messages.geral)}`;link.target='_blank';link.rel='noopener noreferrer';}
  link.addEventListener('click',()=>{if(configured){/* Ponto de integração futuro. Não enviar dados de saúde/pilar a terceiros. */document.dispatchEvent(new CustomEvent('site:whatsapp_click'));}else if(status){status.textContent='O número oficial de WhatsApp ainda não foi confirmado.';}});
}
const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();

const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const gallery=document.querySelector('[data-gallery]');
if(gallery){
 const figures=[...gallery.querySelectorAll('figure')], dialog=document.querySelector('.photo-dialog'), image=dialog.querySelector('img'), caption=dialog.querySelector('p');let current=0,modalIndex=0, opener=null;
 function stepSize(){return figures[1].offsetLeft-figures[0].offsetLeft;}
 function update(){
  const max=Math.max(0,gallery.scrollWidth-gallery.clientWidth), left=gallery.scrollLeft, right=left+gallery.clientWidth, origin=figures[0].offsetLeft;
  const visible=figures.map((f,i)=>({i,start:f.offsetLeft-origin,end:f.offsetLeft-origin+f.offsetWidth})).filter(f=>Math.min(right,f.end)-Math.max(left,f.start)>2);
  current=visible[0]?.i??0;const last=(visible.at(-1)?.i??current)+1;
  document.querySelector('.gallery-count').textContent=`${String(current+1).padStart(2,'0')}${last>current+1?' a '+String(last).padStart(2,'0'):''} / ${String(figures.length).padStart(2,'0')}`;
  document.querySelector('.gallery-progress span').style.transform=`translateX(${max>0?Math.max(0,Math.min(300,300*left/max)):0}%)`;
  document.querySelector('[data-gallery-prev]').disabled=max<2;document.querySelector('[data-gallery-next]').disabled=max<2;
 }
 function move(d){
  const max=Math.max(0,gallery.scrollWidth-gallery.clientWidth), left=gallery.scrollLeft;
  if(max<2)return;
  const wrap=d>0?left>=max-2:left<=2;
  const target=wrap?(d>0?0:max):Math.max(0,Math.min(max,left+stepSize()*d));
  gallery.scrollTo({left:target,behavior:reduce?'instant':'smooth'});
 }
 function photo(i){modalIndex=(i+figures.length)%figures.length;const source=figures[modalIndex].querySelector('img');image.src=source.src;image.alt=source.alt;caption.textContent=figures[modalIndex].querySelector('figcaption').textContent;}
 figures.forEach((f,i)=>{f.setAttribute('role','button');f.tabIndex=0;f.setAttribute('aria-label',`Ampliar: ${f.querySelector('img').alt}`);function open(){opener=f;photo(i);dialog.showModal();document.body.style.overflow='hidden';}f.addEventListener('click',open);f.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open();}});});
 document.querySelector('[data-gallery-prev]').addEventListener('click',()=>move(-1));document.querySelector('[data-gallery-next]').addEventListener('click',()=>move(1));gallery.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update();dialog.querySelector('.photo-close').addEventListener('click',()=>dialog.close());dialog.querySelector('.photo-prev').addEventListener('click',()=>photo(modalIndex-1));dialog.querySelector('.photo-next').addEventListener('click',()=>photo(modalIndex+1));dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')photo(modalIndex-1);if(e.key==='ArrowRight')photo(modalIndex+1);});dialog.addEventListener('close',()=>{document.body.style.overflow='';opener?.focus();});
}
const faq=document.querySelectorAll('.faq-items details');faq.forEach(item=>item.addEventListener('toggle',()=>{if(item.open)faq.forEach(other=>{if(other!==item)other.open=false;});}));
if(!reduce&&'IntersectionObserver' in window){const reveal=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');reveal.unobserve(e.target);}});},{threshold:.08});document.querySelectorAll('.section-heading,.journey-copy,.journey-image,.about-copy,.about-media,.principle-grid,.gallery-stage,.faq-grid,.contact-grid').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('reveal-ready');reveal.observe(el);}});}
const progress=document.querySelector('.scroll-progress'), header=document.querySelector('.header'), sections=[...document.querySelectorAll('main section[id]')], navLinks=[...document.querySelectorAll('#nav a')];let pending=false;
function onScroll(){const max=document.documentElement.scrollHeight-innerHeight;if(progress)progress.style.width=`${max>0?Math.min(100,scrollY/max*100):0}%`;header?.classList.toggle('scrolled',scrollY>8);document.querySelector('.floating-book')?.classList.toggle('hero-visible',(document.querySelector('.hero')?.getBoundingClientRect().bottom||0)>innerHeight*.4);let id='inicio';for(const section of sections)if(section.getBoundingClientRect().top<150)id=section.id;navLinks.forEach(link=>{const active=link.getAttribute('href')===`#${id}`;link.classList.toggle('active',active);if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});pending=false;}
window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(onScroll);}},{passive:true});onScroll();


// V19: ciclo automático da jornada, apenas quando visível.
const journeyTimeline=document.querySelector('[data-journey]');
if(journeyTimeline && !reduce){
 const stageList=journeyTimeline.querySelector('.journey-stages');
 const stages=[...stageList.querySelectorAll('.journey-stage')];
 const pause=journeyTimeline.querySelector('.journey-pause');
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 const cycle=8000, advance=6000, hold=1200;
 let elapsed=0, previous=null, frame=0, visible=false, paused=false;
 journeyTimeline.classList.add('is-enhanced');
 pause.hidden=false;
 function paint(){
  const t=elapsed%cycle;
  const fraction=Math.min(1,t/advance);
  const opacity=t>advance+hold?1-(t-advance-hold)/(cycle-advance-hold):Math.min(1,t/200);
  journeyTimeline.style.setProperty('--journey-progress',fraction.toFixed(4));
  journeyTimeline.style.setProperty('--journey-line-opacity',opacity.toFixed(3));
  stages.forEach((stage,i)=>stage.classList.toggle('is-active',i===Math.min(stages.length-1,Math.floor(fraction*stages.length))));
 }
 function tick(now){
  if(previous!==null)elapsed=(elapsed+Math.min(100,now-previous))%cycle;
  previous=now;paint();frame=requestAnimationFrame(tick);
 }
 function sync(){
  const run=visible&&!paused&&!document.hidden&&!motion.matches;
  if(run&&!frame){previous=null;frame=requestAnimationFrame(tick);}
  if(!run&&frame){cancelAnimationFrame(frame);frame=0;previous=null;}
  if(motion.matches){journeyTimeline.classList.remove('is-enhanced');journeyTimeline.style.setProperty('--journey-progress',1);journeyTimeline.style.setProperty('--journey-line-opacity',1);pause.hidden=true;}
  else {journeyTimeline.classList.add('is-enhanced');pause.hidden=false;paint();}
 }
 pause.addEventListener('click',()=>{paused=!paused;pause.textContent=paused?'Retomar animação':'Pausar animação';sync();});
 if('IntersectionObserver' in window){new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:.08}).observe(stageList);}
 else {visible=true;sync();}
 document.addEventListener('visibilitychange',sync);motion.addEventListener('change',sync);paint();
}

// V20: parallax discreto no retrato, somente quando a seção está visível.
{
 const scene=document.querySelector('.doctor-cinematic');
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 if(scene){
  let frame=0, visible=false;
  const photo=scene.querySelector('.doctor-scene');
  const cta=scene.querySelector('[data-book]');
  const floating=document.querySelector('.floating-book');
  if(cta&&floating&&'IntersectionObserver' in window){new IntersectionObserver(entries=>floating.classList.toggle('doctor-cta-visible',entries[0].isIntersecting),{threshold:.05}).observe(cta);}
  function paint(){
   frame=0;
   if(motion.matches){photo.style.removeProperty('--doctor-shift');return;}
   const rect=scene.getBoundingClientRect();
   const progress=Math.max(-1,Math.min(1,(innerHeight/2-(rect.top+rect.height/2))/((innerHeight+rect.height)/2)));
   photo.style.setProperty('--doctor-shift',`${(progress*16).toFixed(2)}px`);
  }
  function schedule(){if(visible&&!frame)frame=requestAnimationFrame(paint);}
  if('IntersectionObserver' in window){new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;schedule();}).observe(scene);}
  else{visible=true;schedule();}
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);motion.addEventListener('change',()=>{if(motion.matches)photo.style.removeProperty('--doctor-shift');else schedule();});
 }
}

/* V29 | Feedback carousel, rendered only with actual approved content. */
(()=>{
 const root=document.querySelector('[data-proof]');if(!root)return;
 const entries=Array.isArray(config.reviews)?config.reviews.filter(r=>r&&typeof r.text==='string'&&r.text.trim()):[];
 const link=root.querySelector('[data-proof-link]');
 if(config.reviewsUrl){try{const url=new URL(config.reviewsUrl);if(url.protocol==='https:'){link.href=url.href;link.firstChild.textContent='Consultar avaliações públicas ';}}catch(e){}}
 if(!entries.length)return;
 root.querySelector('[data-proof-fallback]').hidden=true;root.querySelector('[data-proof-reviews]').hidden=false;
 const controls=root.querySelector('.proof-controls');controls.hidden=entries.length<2;let index=0;
 function show(){const review=entries[index];root.querySelector('[data-proof-quote]').textContent='“'+review.text+'”';root.querySelector('[data-proof-author]').textContent=review.author||'Relato anonimizado';root.querySelector('[data-proof-count]').textContent=`${index+1} / ${entries.length}`;}
 root.querySelector('[data-proof-prev]').addEventListener('click',()=>{index=(index+entries.length-1)%entries.length;show();});
 root.querySelector('[data-proof-next]').addEventListener('click',()=>{index=(index+1)%entries.length;show();});show();
})();


/* V30 | Circular patient photo navigation. */
(()=>{const root=document.querySelector('[data-patient-carousel]');if(!root)return;
 const track=root.querySelector('[data-patient-track]'),count=root.querySelector('[data-patient-count]');
 const total=track.children.length;function update(){count.textContent=String(track.firstElementChild.dataset.photoIndex).padStart(2,'0')+' / '+String(total).padStart(2,'0');}
 function move(dir){if(dir>0)track.append(track.firstElementChild);else track.prepend(track.lastElementChild);update();}
 root.querySelector('[data-patient-next]').addEventListener('click',()=>move(1));root.querySelector('[data-patient-prev]').addEventListener('click',()=>move(-1));update();
})();
