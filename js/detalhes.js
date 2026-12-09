// pega o id da url e monta a pagina com a sinopse completa
document.addEventListener("DOMContentLoaded", () => {
    const id = new URLSearchParams(window.location.search).get("id");
    const filme = buscarFilme(id);
    const area = document.getElementById("detalhesFilme");
    if (!filme) {
        area.innerHTML = '<p class="text-warning">Filme não encontrado. <a href="index.html">Voltar ao catálogo</a>.</p>';
        return;
    }

    const linha = document.createElement("div");
    linha.className = "row g-4 align-items-start";
    const colunaImagem = document.createElement("div");
    colunaImagem.className = "col-12 col-md-4";
    const capa = document.createElement("div");
    capa.className = "capa detalhes-capa";
    capa.dataset.titulo = filme.titulo;
    if (filme.capa) {
        const img = document.createElement("img");
        img.src = filme.capa;
        img.alt = "Capa do filme " + filme.titulo;
        img.onerror = () => img.remove();
        capa.append(img);
    }
    colunaImagem.append(capa);

    const colunaTexto = document.createElement("div");
    colunaTexto.className = "col-12 col-md-8";
    const titulo = document.createElement("h1");
    titulo.className = "h2 fw-bold";
    titulo.textContent = filme.titulo;
    const ano = document.createElement("p");
    ano.className = "filme-ano";
    ano.textContent = "Ano de lançamento: " + filme.ano;
    const genero = document.createElement("span");
    genero.className = "badge badge-genero rounded-pill";
    genero.textContent = (GENEROS.find(g => g.id === filme.genero) || {nome:"Outro"}).nome;
    const rotulo = document.createElement("h2");
    rotulo.className = "h5 mt-4";
    rotulo.textContent = "Sinopse";
    const sinopse = document.createElement("p");
    sinopse.textContent = filme.sinopse;

    // atalho pra editar direto da tela de detalhes se estiver como admin
    const editar = document.createElement("a");
    editar.href = "editar.html?id=" + encodeURIComponent(filme.id);
    editar.className = "btn btn-cine mt-3";
    editar.textContent = "Editar filme";

    colunaTexto.append(titulo, ano, genero, rotulo, sinopse);
    if (ehAdmin()) colunaTexto.append(editar);
    linha.append(colunaImagem, colunaTexto);
    area.append(linha);
});
