const nomeAdotante = sessionStorage.getItem("nomeAdotante");

const primeiroNome = nomeAdotante.split(" ")[0];

document.getElementById("nome-adotante").textContent = primeiroNome;
// MENU LATERAL DESLIZANTE

const botaoAbrirMenu = document.getElementById("abrir-menu");
const menuLateral = document.querySelector(".menu-lateral-instituicao");
const fundoMenu = document.getElementById("fundo-menu");

function abrirMenu() {
    menuLateral.classList.add("menu-aberto");
    fundoMenu.classList.add("menu-aberto");
}

function fecharMenu() {
    menuLateral.classList.remove("menu-aberto");
    fundoMenu.classList.remove("menu-aberto");
}

botaoAbrirMenu.addEventListener("click", abrirMenu);

fundoMenu.addEventListener("click", fecharMenu);

menuLateral.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", fecharMenu);
});