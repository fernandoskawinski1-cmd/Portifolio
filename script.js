// ========== Menu mobile ==========
const btn = document.getElementById('menu-btn');
const nav = document.getElementById('nav');

btn.addEventListener('click', () => {
    const aberto = nav.classList.toggle('aberto');
    btn.setAttribute('aria-expanded', aberto);
});

// Fecha o menu ao clicar em algum link
nav.querySelectorAll('a').forEach(link =>
    link.addEventListener('click', () => nav.classList.remove('aberto'))
);

// ========== Texto que se escreve e se apaga ==========
const typed = new Typed('.multiple-text', {
    strings: ['Desenvolvedor FrontEnd','Desenvolvedor BackEnd', 'Desenvolvedor UI/UX'],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});