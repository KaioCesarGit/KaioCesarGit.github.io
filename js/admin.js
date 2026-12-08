// admin.js - login e cadastro de filmes (usa dados.js e auth.js)

const areaLogin = document.getElementById("area-login");
const areaAdmin = document.getElementById("area-admin");

// mostra só a área que corresponde ao estado de login
function atualizarTela() {
  const logado = adminLogado();
  areaLogin.hidden = logado;
  areaAdmin.hidden = !logado;
}

// preenche o select de gêneros a partir de dados.js
const selectGenero = document.getElementById("categoria");
listarGeneros().forEach(function (g) {
  const opcao = document.createElement("option");
  opcao.value = g.id;
  opcao.textContent = g.nome;
  selectGenero.append(opcao);
});

// ---- login ----
document.getElementById("formLogin").addEventListener("submit", function (event) {
  event.preventDefault();
  const retorno = document.getElementById("retornoLogin");
  const usuario = document.getElementById("loginUsuario");
  const senha = document.getElementById("loginSenha");

  if (fazerLogin(usuario.value, senha.value)) {
    retorno.textContent = "";
    retorno.className = "mt-3";
    this.reset();
    atualizarTela();
  } else {
    retorno.textContent = "Usuário ou senha incorretos.";
    retorno.className = "alert alert-danger mt-3";
    senha.value = "";
    senha.focus();
  }
});

// ---- logout ----
document.getElementById("btnSair").addEventListener("click", function () {
  fazerLogout();
  atualizarTela();
});

// ---- imagem da capa (arquivo -> texto base64 para o localStorage) ----
const inputCapa = document.getElementById("capa");
const previaCapa = document.getElementById("previaCapa");
const LARGURA_MAXIMA_CAPA = 600; // reduz a imagem para caber no localStorage

// lê o arquivo, reduz o tamanho e devolve uma Promise com a imagem em base64
function lerCapa(arquivo) {
  return new Promise(function (resolve, reject) {
    const leitor = new FileReader();
    leitor.onerror = function () { reject(new Error("Falha ao ler o arquivo.")); };
    leitor.onload = function () {
      const img = new Image();
      img.onerror = function () { reject(new Error("Arquivo de imagem inválido.")); };
      img.onload = function () {
        const escala = Math.min(1, LARGURA_MAXIMA_CAPA / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * escala);
        canvas.height = Math.round(img.height * escala);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.src = leitor.result;
    };
    leitor.readAsDataURL(arquivo);
  });
}

// mostra a prévia assim que o arquivo é escolhido
inputCapa.addEventListener("change", async function () {
  previaCapa.hidden = true;
  inputCapa.classList.remove("is-invalid");
  const arquivo = inputCapa.files[0];
  if (!arquivo) return;
  if (!arquivo.type.startsWith("image/")) {
    inputCapa.classList.add("is-invalid");
    return;
  }
  try {
    previaCapa.src = await lerCapa(arquivo);
    previaCapa.hidden = false;
  } catch (erro) {
    inputCapa.classList.add("is-invalid");
  }
});

// cadastro de filme
const formCadastro = document.getElementById("formCadastro");

function marcar(campo, valido) {
  campo.classList.toggle("is-invalid", !valido);
  campo.classList.toggle("is-valid", valido);
  return valido;
}

formCadastro.addEventListener("submit", async function (event) {
  event.preventDefault();

  // garante que só o admin logado cadastra (a sessão pode ter acabado)
  if (!adminLogado()) {
    atualizarTela();
    return;
  }

  const titulo = document.getElementById("titulo");
  const ano = document.getElementById("ano");
  const genero = document.getElementById("categoria");
  const sinopse = document.getElementById("sinopse");
  const destaque = document.getElementById("destaque");
  const retorno = document.getElementById("retornoCadastro");
  const anoAtual = new Date().getFullYear();

  const okTitulo = marcar(titulo, titulo.value.trim().length >= 2);
  const okAno = marcar(ano, ano.value !== "" && Number(ano.value) >= 1888 && Number(ano.value) <= anoAtual);
  const okGenero = marcar(genero, genero.value !== "");
  const okSinopse = marcar(sinopse, sinopse.value.trim().length >= 10);

  if (!(okTitulo && okAno && okGenero && okSinopse)) {
    retorno.textContent = "Verifique os campos destacados e tente novamente.";
    retorno.className = "alert alert-danger mt-3";
    return;
  }

  // imagem (opcional): converte o arquivo escolhido
  let capa = "";
  const arquivo = inputCapa.files[0];
  if (arquivo) {
    try {
      if (!arquivo.type.startsWith("image/")) throw new Error("tipo inválido");
      capa = await lerCapa(arquivo);
    } catch (erro) {
      inputCapa.classList.add("is-invalid");
      retorno.textContent = "Não foi possível usar a imagem escolhida.";
      retorno.className = "alert alert-danger mt-3";
      return;
    }
  }

  const salvo = salvarFilme({
    titulo: titulo.value.trim(),
    ano: Number(ano.value),
    genero: genero.value,
    sinopse: sinopse.value.trim(),
    capa: capa,
    destaque: destaque.checked
  });

  // se o navegador recusou gravar (armazenamento cheio), avisa
  if (!buscarFilmePorId(salvo.id)) {
    retorno.textContent = "Armazenamento cheio: o filme não foi salvo. Tente uma imagem menor.";
    retorno.className = "alert alert-danger mt-3";
    return;
  }

  retorno.innerHTML = "";
  retorno.className = "alert alert-success mt-3";
  retorno.append("\"" + salvo.titulo + "\" cadastrado! ");
  const link = document.createElement("a");
  link.href = "index.html#catalogo";
  link.textContent = "Ver no catálogo";
  retorno.append(link);

  formCadastro.reset();
  previaCapa.hidden = true;
  formCadastro.querySelectorAll(".is-valid, .is-invalid").forEach(function (c) {
    c.classList.remove("is-valid", "is-invalid");
  });
});

atualizarTela();
