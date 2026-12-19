const frames = [...document.querySelectorAll('.shot')];
const frameLabels = ['Lavado exterior', 'Enjuague a presión', 'Limpieza interior'];
const media = document.querySelector('.hero');
const label = document.querySelector('#frame-label');
const preference = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let timer;
let pointerInside = false;
let inView = true;

function schedule() {
  clearTimeout(timer);
  if (document.querySelector(".hero:focus-within, .hero:hover") || pointerInside || preference.matches || !inView || document.hidden) return;
  timer = setTimeout(() => {
    frames[current].classList.remove('active');
    current = (current + 1) % frames.length;
    frames[current].classList.add('active');

    schedule();
  }, 5000);
}

media.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') {
    pointerInside = true;
    schedule();
  }
});
media.addEventListener('pointerleave', () => {
  pointerInside = false;
  schedule();
});
preference.addEventListener('change', schedule);
document.addEventListener('visibilitychange', schedule);

if ('IntersectionObserver' in window) {
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    schedule();
  }).observe(media);

  const reveal = new IntersectionObserver((entries, observer) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      if (!preference.matches) {
        target.animate(
          [{ opacity: .5, transform: 'translateY(15px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 650, easing: 'cubic-bezier(.2,.72,.3,1)' }
        );
      }
    }
  }, { threshold: .2 });
  document.querySelectorAll('h1, main h2, .process-grid > div, .combo-card, .booking form, .footer-main > *')
    .forEach(element => reveal.observe(element));
}
schedule();

const mobileMenu = document.querySelector('.mobile-menu');
if (mobileMenu) {
  mobileMenu.addEventListener('click', event => {
    if (event.target.closest('a')) mobileMenu.open = false;
  });
  mobileMenu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobileMenu.open) {
      mobileMenu.open = false;
      mobileMenu.querySelector('summary').focus();
    }
  });
}

for(const event of ["focusin","focusout","pointerleave"])document.querySelector(".hero").addEventListener(event,()=>setTimeout(schedule,20));
const navLinks=[...document.querySelectorAll('.nav-links a')];
function highlight(){const active=navLinks.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=innerHeight*.45).sort((a,b)=>document.querySelector(b.hash).offsetTop-document.querySelector(a.hash).offsetTop)[0];navLinks.forEach(a=>a.classList.toggle('selected',a===active))}
addEventListener('scroll',highlight);highlight();
