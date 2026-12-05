// BOTÃO DE COPIAR E-MAIL
const botao = document.querySelector("#copy-email");

botao.addEventListener("click", () => {
    navigator.clipboard.writeText("c.gilletmachado@gmail.com");
    botao.textContent = "Copied!";

    setTimeout(() => {
        botao.textContent = "Copy email";
    }, 2000);
});

// SEÇÕES APARECENDO AO ROLAR
const secoes = document.querySelectorAll("section");

const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            entrada.target.classList.add("visible");
            observador.unobserve(entrada.target);
        }
    });
}, { threshold: 0.15 });

secoes.forEach((secao) => {
    observador.observe(secao);
});

// MENU: DESTACAR A SEÇÃO ATUAL
const links = document.querySelectorAll("nav a");

const observadorMenu = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
            links.forEach((link) => link.classList.remove("active"));

            const linkAtivo = document.querySelector(`nav a[href="#${entrada.target.id}"]`);
            if (linkAtivo) {
                linkAtivo.classList.add("active");
            }
        }
    });
}, { rootMargin: "-50% 0px -50% 0px" });

secoes.forEach((secao) => {
    observadorMenu.observe(secao);
});

// EFEITO DE DIGITAÇÃO
const textoDigitado = "Computer Engineer | Game Developer";
const elementoDigitado = document.querySelector("#typing");
let indice = 0;

function digitar() {
    if (indice < textoDigitado.length) {
        elementoDigitado.textContent += textoDigitado[indice];
        indice++;
        setTimeout(digitar, 70);
    }
}

digitar();
