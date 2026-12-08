// auth.js - login simples de administrador (somente no navegador).
// ATENÇÃO: isto é uma proteção didática. Quem abrir o código-fonte vê a senha.
// Para segurança real, a verificação precisa ser feita em um servidor.

const ADMIN_USUARIO = "admin";
const ADMIN_SENHA = "cinelog123";
const CHAVE_SESSAO = "cinelog_admin_logado";

function adminLogado() {
  try {
    return sessionStorage.getItem(CHAVE_SESSAO) === "sim";
  } catch (erro) {
    return false;
  }
}

function fazerLogin(usuario, senha) {
  if (usuario.trim() === ADMIN_USUARIO && senha === ADMIN_SENHA) {
    try { sessionStorage.setItem(CHAVE_SESSAO, "sim"); } catch (erro) { return false; }
    return true;
  }
  return false;
}

function fazerLogout() {
  try { sessionStorage.removeItem(CHAVE_SESSAO); } catch (erro) { /* nada a fazer */ }
}
