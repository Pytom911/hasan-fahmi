const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
menuToggle?.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#themeToggle')?.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});
document.querySelector('#year').textContent = new Date().getFullYear();
const sectionLinks = document.querySelectorAll('.nav a');
const sections = document.querySelectorAll('main section[id], main article[id]');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      sectionLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, {rootMargin: '-25% 0px -60% 0px'});
sections.forEach(section => observer.observe(section));
