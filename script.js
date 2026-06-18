/* Shared site script: scroll animations + accordion */
document.addEventListener('DOMContentLoaded', () => {
  // fade-up on scroll
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));
});

// Accordion (used on Full Stack page)
function toggleAcc(btn){
  const item = btn.closest('.acc-item');
  item.classList.toggle('open');
}
