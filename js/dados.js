// dados.js - Camada de dados do catálogo de filmes, os filmes ficam salvos no localStorage do navegador.
// na primeira visita, sao carregados os filmes iniciais.
 
const CHAVE_FILMES = "catalogo_filmes";
 
// categorias
const GENEROS = [
  { id: "acao",     nome: "Ação" },
  { id: "comedia",  nome: "Comédia" },
  { id: "terror",   nome: "Terror" },
  { id: "romance",  nome: "Romance" },
  { id: "aventura", nome: "Aventura" },
  { id: "ficcao",   nome: "Ficção Científica" }
];
 
/* filmes iniciais.*/
const FILMES_INICIAIS = [
  { id: 1,  titulo: "Mad Max: Estrada da Fúria", ano: 2015, genero: "acao",
    sinopse: "Em um deserto pós-apocalíptico, uma guerreira foge de um tirano levando um grupo de mulheres, e um andarilho solitário acaba se juntando à fuga.",
    capa: "img/capa1.jpg", destaque: true },
  { id: 2,  titulo: "Se Beber, Não Case", ano: 2009, genero: "comedia",
    sinopse: "Depois de uma despedida de solteiro em Las Vegas, três amigos acordam sem lembrar de nada e sem o noivo. Eles precisam reconstituir a noite para encontrá-lo.",
    capa: "img/capa2.jpg", destaque: false },
  { id: 3,  titulo: "O Exorcista", ano: 1973, genero: "terror",
    sinopse: "Uma mãe pede ajuda a dois padres ao perceber que a filha adolescente está sendo dominada por uma força sobrenatural.",
    capa: "img/capa3.jpg", destaque: false },
  { id: 4,  titulo: "Titanic", ano: 1997, genero: "romance",
    sinopse: "A bordo do famoso transatlântico, uma jovem de classe alta e um artista pobre se apaixonam, pouco antes da tragédia da viagem inaugural.",
    capa: "img/capa4.jpg", destaque: true },
  { id: 5,  titulo: "Os Caçadores da Arca Perdida", ano: 1981, genero: "aventura",
    sinopse: "O arqueólogo Indiana Jones corre contra os nazistas para encontrar a lendária Arca da Aliança antes que eles a usem como arma.",
    capa: "img/capa5.jpg", destaque: false },
  { id: 6,  titulo: "Interestelar", ano: 2014, genero: "ficcao",
    sinopse: "Com a Terra à beira do colapso, um grupo de astronautas atravessa um buraco de minhoca em busca de um novo lar para a humanidade.",
    capa: "img/capa6.jpg", destaque: true },
  { id: 7,  titulo: "Matrix", ano: 1999, genero: "ficcao",
    sinopse: "Um programador descobre que a realidade em que vive é uma simulação e se une a rebeldes para lutar contra as máquinas que controlam o mundo.",
    capa: "img/capa7.jpg", destaque: false },
  { id: 8,  titulo: "Um Lugar Silencioso", ano: 2018, genero: "terror",
    sinopse: "Uma família vive em silêncio absoluto para não atrair criaturas que caçam pelo som.",
    capa: "img/capa8.jpg", destaque: false }
];
 
// funções
 
function lerStorage() {
  try {
    const texto = localStorage.getItem(CHAVE_FILMES);
    if (texto === null) return null;
    return JSON.parse(texto);
  } catch (erro) {
    console.error("Erro ao ler os filmes:", erro);
    return null;
  }
}
 
function gravarStorage(filmes) {
  try {
    localStorage.setItem(CHAVE_FILMES, JSON.stringify(filmes));
    return true;
  } catch (erro) {
    console.error("Erro ao salvar os filmes:", erro);
    return false;
  }
}
 
// Retorna todos os filmes
function listarFilmes() {
  let filmes = lerStorage();
  if (filmes === null) {
    filmes = FILMES_INICIAIS;
    gravarStorage(filmes);
  }
  return filmes;
}
 
// retorna um filme pelo id
function buscarFilmePorId(id) {
  return listarFilmes().find(f => f.id === Number(id)) || null;
}
 
// retorna generos
function listarGeneros() {
  return GENEROS;
}
 
// retorna o nome de um genero a partir do id
function nomeDoGenero(idGenero) {
  const g = GENEROS.find(g => g.id === idGenero);
  return g ? g.nome : idGenero;
}
 
// retorna destaque
function listarDestaques() {
  return listarFilmes().filter(f => f.destaque);
}
 
// Pesquisa por nome e/ou gênero
function pesquisarFilmes(texto = "", genero = "") {
  const busca = texto.trim().toLowerCase();
  return listarFilmes().filter(f => {
    const bateNome = f.titulo.toLowerCase().includes(busca);
    const bateGenero = genero === "" || f.genero === genero;
    return bateNome && bateGenero;
  });
}
 
// funções do admin
 
// cadastra ou edita um filme.
function salvarFilme(filme) {
  const filmes = listarFilmes();
 
  if (filme.id) {
    const pos = filmes.findIndex(f => f.id === Number(filme.id));
    if (pos !== -1) {
      filmes[pos] = { ...filme, id: Number(filme.id), ano: Number(filme.ano) };
      gravarStorage(filmes);
      return filmes[pos];
    }
  }
 
  const proximoId = filmes.length > 0 ? Math.max(...filmes.map(f => f.id)) + 1 : 1;
  const novo = { ...filme, id: proximoId, ano: Number(filme.ano) };
  filmes.push(novo);
  gravarStorage(filmes);
  return novo;
}
 
// remove um filme pelo id
function removerFilme(id) {
  const filmes = listarFilmes();
  const restantes = filmes.filter(f => f.id !== Number(id));
  if (restantes.length === filmes.length) return false;
  gravarStorage(restantes);
  return true;
}
 
// apaga tudo e volta aos filmes iniciais
function restaurarFilmesIniciais() {
  gravarStorage(FILMES_INICIAIS);
}