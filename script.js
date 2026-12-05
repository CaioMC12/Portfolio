// IDIOMA ATUAL (começa em inglês; muda na função trocarIdioma)
let idiomaAtual = "en";

// BOTÃO DE COPIAR E-MAIL
const botao = document.querySelector("#copy-email");

botao.addEventListener("click", () => {
    navigator.clipboard.writeText("c.gilletmachado@gmail.com");
    botao.textContent = traducoes[idiomaAtual]["copied"];

    setTimeout(() => {
        botao.textContent = traducoes[idiomaAtual]["copy"];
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
const elementoDigitado = document.querySelector("#typing");
let timerDigitacao;

function digitar(texto) {
    clearTimeout(timerDigitacao);
    elementoDigitado.textContent = "";
    let indice = 0;

    function proximaLetra() {
        if (indice < texto.length) {
            elementoDigitado.textContent += texto[indice];
            indice++;
            timerDigitacao = setTimeout(proximaLetra, 70);
        }
    }

    proximaLetra();
}

// MENU DE IDIOMAS (AS TRÊS BARRINHAS)
const menuIdioma = document.querySelector(".lang-menu");
const botaoMenu = document.querySelector("#lang-toggle");

function fecharMenuIdioma() {
    menuIdioma.classList.remove("open");
    botaoMenu.setAttribute("aria-expanded", "false");
}

botaoMenu.addEventListener("click", () => {
    const aberto = menuIdioma.classList.toggle("open");
    botaoMenu.setAttribute("aria-expanded", aberto);
});

document.addEventListener("click", (evento) => {
    if (!menuIdioma.contains(evento.target)) {
        fecharMenuIdioma();
    }
});

document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
        fecharMenuIdioma();
    }
});

// TROCA DE IDIOMA
const botoesIdioma = document.querySelectorAll(".lang-options button");
const idiomasHtml = { en: "en", pt: "pt-BR", es: "es" };

function trocarIdioma(idioma) {
    idiomaAtual = idioma;
    const textos = traducoes[idioma];

    document.querySelectorAll("[data-i18n]").forEach((elemento) => {
        const chave = elemento.dataset.i18n;
        if (textos[chave]) {
            elemento.innerHTML = textos[chave];
        }
    });

    document.documentElement.lang = idiomasHtml[idioma];
    document.title = textos["pageTitle"];
    document.querySelector("#resume-link").href = textos["resumeFile"];

    botoesIdioma.forEach((b) => {
        b.classList.toggle("active", b.dataset.lang === idioma);
    });

    digitar(textos["typing"]);

    try {
        localStorage.setItem("idioma", idioma);
    } catch (erro) {
        // Alguns navegadores bloqueiam o localStorage; o site continua funcionando.
    }
}

botoesIdioma.forEach((b) => {
    b.addEventListener("click", () => {
        trocarIdioma(b.dataset.lang);
        fecharMenuIdioma();
    });
});

// IDIOMA INICIAL: o último escolhido, ou o idioma do navegador do visitante
function idiomaInicial() {
    try {
        const salvo = localStorage.getItem("idioma");
        if (salvo && traducoes[salvo]) {
            return salvo;
        }
    } catch (erro) {
        // Sem acesso ao localStorage: segue para o idioma do navegador.
    }

    const doNavegador = (navigator.language || "en").toLowerCase();
    if (doNavegador.startsWith("pt")) return "pt";
    if (doNavegador.startsWith("es")) return "es";
    return "en";
}

trocarIdioma(idiomaInicial());
