'use strict';
const config = window.SITE_CONFIG || {};
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
function closeMenu(){ if(!toggle || !nav) return; toggle.setAttribute('aria-expanded','false'); toggle.setAttribute('aria-label','Abrir menu'); nav.classList.remove('open'); }
if(toggle && nav){
  toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true'; if(open) closeMenu(); else {toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Fechar menu');nav.classList.add('open');}});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape' && nav.classList.contains('open')){closeMenu();toggle.focus();}});
  window.matchMedia('(min-width: 801px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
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
