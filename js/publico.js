// publico.js - desenha o catálogo e os destaques da página inicial a partir de dados.js

function criarCardFilme(filme, comSelo) {
  const col = document.createElement("div");
  col.className = "col";
  col.dataset.genero = filme.genero;

  const card = document.createElement("article");
  card.className = "card filme-card h-100";

  const capa = document.createElement("div");
  capa.className = "capa";
  capa.dataset.titulo = filme.titulo;

  if (comSelo) {
    const selo = document.createElement("span");
    selo.className = "selo-destaque";
    selo.textContent = "Destaque";
    capa.append(selo);
  }
  if (filme.capa) {
    const img = document.createElement("img");
    img.src = filme.capa;
    img.alt = "Capa do filme " + filme.titulo;
    img.loading = "lazy";
    img.addEventListener("error", function () { img.remove(); });
    capa.append(img);
  }

  const corpo = document.createElement("div");
  corpo.className = "card-body d-flex flex-column";

  const titulo = document.createElement("h3");
  titulo.className = "filme-titulo";
  titulo.textContent = filme.titulo;

  const ano = document.createElement("p");
  ano.className = "filme-ano";
  ano.textContent = "Ano: " + filme.ano;

  const rodape = document.createElement("div");
  rodape.className = "mt-auto";

  const badge = document.createElement("span");
  badge.className = "badge badge-genero rounded-pill mb-2";
  badge.textContent = nomeDoGenero(filme.genero);

  const link = document.createElement("a");
  link.className = "btn btn-outline-cine btn-sm w-100";
  link.href = "detalhes.html?id=" + filme.id;
  link.textContent = "Ver detalhes";

  rodape.append(badge, link);
  corpo.append(titulo, ano, rodape);
  card.append(capa, corpo);
  col.append(card);
  return col;
}

function desenharLista(idContainer, filmes, comSelo) {
  const container = document.getElementById(idContainer);
  if (!container) return;
  container.replaceChildren(...filmes.map(function (f) { return criarCardFilme(f, comSelo); }));
}

desenharLista("lista-destaques", listarDestaques(), true);
desenharLista("lista-catalogo", listarFilmes(), false);
