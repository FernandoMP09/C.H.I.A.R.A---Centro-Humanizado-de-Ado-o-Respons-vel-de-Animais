document.addEventListener("DOMContentLoaded", () => {

    const menuLateral = document.querySelector(".menu-lateral-instituicao");

    if (!menuLateral) return;

    // Criar botão do menu
    const botaoAbrirMenu = document.createElement("button");

    botaoAbrirMenu.className = "abrir-menu";
    botaoAbrirMenu.id = "abrir-menu";
    botaoAbrirMenu.setAttribute("aria-label", "Abrir menu");
    botaoAbrirMenu.innerHTML = '<i class="fa-solid fa-bars"></i>';

    // Criar fundo escuro
    const fundoMenu = document.createElement("div");

    fundoMenu.className = "fundo-menu";
    fundoMenu.id = "fundo-menu";

    document.body.prepend(fundoMenu);
    document.body.prepend(botaoAbrirMenu);

    // Abrir menu
    function abrirMenu() {
        menuLateral.classList.add("menu-aberto");
        fundoMenu.classList.add("menu-aberto");
    }

    // Fechar menu
    function fecharMenu() {
        menuLateral.classList.remove("menu-aberto");
        fundoMenu.classList.remove("menu-aberto");
    }

    botaoAbrirMenu.addEventListener("click", abrirMenu);
    fundoMenu.addEventListener("click", fecharMenu);

    menuLateral.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", fecharMenu);
    });

});