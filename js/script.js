// Ano atual no rodapé
const anoAtual = document.getElementById("anoAtual");
anoAtual.textContent = new Date().getFullYear();

// Menu mobile — aria-expanded sincronizado com o estado real do menu
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");

navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", isOpen);
});

// Fecha o menu ao clicar em um link (importante no mobile)
nav.querySelectorAll(".nav__link").forEach((link) => {
    link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        navToggle.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
    });
});

// Revelação de seções ao rolar a página, exceto quando o usuário
// pede menos movimento no sistema operacional
const prefereMenosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const secoes = document.querySelectorAll(".section");

if (prefereMenosMovimento) {
    secoes.forEach((secao) => secao.classList.add("is-visible"));
} else {
    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.15 }
    );

    secoes.forEach((secao) => revealObserver.observe(secao));
}
