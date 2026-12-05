const progress=document.getElementById('progress');
const nav=document.getElementById('nav');
const menu=document.querySelector('.menu');
const mobileNav=document.getElementById('mobileNav');
const sections=[...document.querySelectorAll('main section[id]')];

function updateScroll(){
  const h=document.documentElement.scrollHeight-innerHeight;
  progress.style.width=`${h>0?(scrollY/h)*100:0}%`;
  nav.classList.toggle('scrolled',scrollY>10);
  const y=scrollY+140;
  sections.forEach(section=>{
    if(y>=section.offsetTop && y<section.offsetTop+section.offsetHeight){
      document.querySelectorAll('.desktop-nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')===`#${section.id}`));
    }
  });
}
window.addEventListener('scroll',updateScroll,{passive:true});
updateScroll();

function closeMenu(){mobileNav.classList.remove('open');document.body.classList.remove('menu-open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{
  const open=!mobileNav.classList.contains('open');
  mobileNav.classList.toggle('open',open);document.body.classList.toggle('menu-open',open);menu.setAttribute('aria-expanded',String(open));
});
mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));

const form=document.getElementById('leadForm');
form.addEventListener('submit',e=>{
  e.preventDefault();
  const status=document.getElementById('formStatus');
  status.textContent='Thanks — your enquiry has been captured. We’ll be in touch shortly.';
  status.style.fontWeight='700';
  form.querySelector('button').disabled=true;
  form.querySelector('button').style.opacity='.65';
});
