// controle simples de acesso admin usando sessionstorage
// obs a senha fica exposta aqui no front entao serve so pra demonstracao
const SENHA_ADMIN = "cinelog123";
const CHAVE_ADMIN = "cinelog_admin";

function ehAdmin() {
    try {
        return sessionStorage.getItem(CHAVE_ADMIN) === "1";
    } catch (erro) {
        return false;
    }
}

function entrarAdmin(senha) {
    if (senha !== SENHA_ADMIN) return false;
    try {
        sessionStorage.setItem(CHAVE_ADMIN, "1");
    } catch (erro) { /* se o navegador bloquear o storage segue sem salvar */ }
    return true;
}

function sairAdmin() {
    try {
        sessionStorage.removeItem(CHAVE_ADMIN);
    } catch (erro) { /* ignora erro caso nao tenha storage */ }
}

// esconde ou mostra blocos exclusivos do admin
function aplicarModoAdmin() {
    document.querySelectorAll("[data-somente-admin]").forEach(el => {
        el.hidden = !ehAdmin();
    });
}

// joga de volta pro login se tentar abrir pagina restrita direto pela url
function exigirAdmin() {
    if (!ehAdmin()) window.location.replace("admin.html");
}

// troca o texto do link no menu dependendo se ta logado ou nao
document.addEventListener("DOMContentLoaded", () => {
    aplicarModoAdmin();
    const link = document.getElementById("linkAdmin");
    if (!link) return;
    if (ehAdmin()) {
        link.textContent = "Sair do modo admin";
        link.href = "#";
        link.addEventListener("click", event => {
            event.preventDefault();
            sairAdmin();
            window.location.reload();
        });
    } else {
        link.textContent = "Admin";
        link.href = "admin.html";
    }
});
