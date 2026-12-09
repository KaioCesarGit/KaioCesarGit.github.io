// monta os cards e preenche as secoes de destaque e catalogo
function nomeGenero(id) {
    const genero = GENEROS.find(g => g.id === id);
    return genero ? genero.nome : "Outro";
}

function criarCardFilme(filme, novo) {
    const col = document.createElement("div");
    col.className = "col";
    col.dataset.genero = filme.genero;
    col.dataset.titulo = filme.titulo.toLocaleLowerCase();

    const card = document.createElement("article");
    card.className = "card filme-card h-100" + (novo ? " filme-novo" : "");

    const capa = document.createElement("div");
    capa.className = "capa";
    capa.dataset.titulo = filme.titulo;
    if (filme.capa) {
        const imagem = document.createElement("img");
        imagem.src = filme.capa;
        imagem.alt = "Capa do filme " + filme.titulo;
        imagem.loading = "lazy";
        // se o link da imagem quebrar remove a tag img e deixa so o titulo no fundo
        imagem.onerror = () => imagem.remove();
        capa.append(imagem);
    }
    if (filme.destaque) {
        const selo = document.createElement("span");
        selo.className = "selo-destaque";
        selo.textContent = "Destaque";
        capa.append(selo);
    }

    const corpo = document.createElement("div");
    corpo.className = "card-body d-flex flex-column";
    const titulo = document.createElement("h3");
    titulo.className = "filme-titulo";
    titulo.textContent = filme.titulo;
    const ano = document.createElement("p");
    ano.className = "filme-ano";
    ano.textContent = "Ano: " + filme.ano;
    const badge = document.createElement("span");
    badge.className = "badge badge-genero rounded-pill mb-2";
    badge.textContent = nomeGenero(filme.genero);

    const botoes = document.createElement("div");
    botoes.className = "mt-auto d-grid gap-2";
    const detalhes = document.createElement("a");
    detalhes.className = "btn btn-outline-cine btn-sm";
    detalhes.href = "detalhes.html?id=" + encodeURIComponent(filme.id);
    detalhes.textContent = "Ver detalhes";
    botoes.append(detalhes);

    // botoes de editar e apagar so aparecem quando o admin ta ativo
    if (ehAdmin()) {
        const editar = document.createElement("a");
        editar.className = "btn btn-cine btn-sm";
        editar.href = "editar.html?id=" + encodeURIComponent(filme.id);
        editar.textContent = "Editar filme";
        botoes.append(editar);

        const excluir = document.createElement("button");
        excluir.type = "button";
        excluir.className = "btn btn-outline-danger btn-sm";
        excluir.textContent = "Excluir";
        excluir.addEventListener("click", () => {
            if (!ehAdmin()) return;
            if (!confirm('Deseja realmente excluir "' + filme.titulo + '"?')) return;
            const restantes = obterFilmes().filter(f => String(f.id) !== String(filme.id));
            if (salvarFilmes(restantes)) renderizarCatalogo();
        });
        botoes.append(excluir);
    }

    corpo.append(titulo, ano, badge, botoes);
    card.append(capa, corpo);
    col.append(card);
    return col;
}

// atualiza a tela toda vez que filtra ou exclui algum item
function renderizarCatalogo(filmesExibidos) {
    const todos = obterFilmes();
    const destaques = document.getElementById("lista-destaques");
    const catalogo = document.getElementById("lista-catalogo");
    if (!destaques || !catalogo) return;

    destaques.replaceChildren();
    catalogo.replaceChildren();
    todos.filter(f => f.destaque).forEach(f => destaques.append(criarCardFilme(f)));
    (filmesExibidos || todos).forEach(f => catalogo.append(criarCardFilme(f)));
    const mensagem = document.getElementById("mensagemCatalogo");
    if (mensagem) mensagem.hidden = (filmesExibidos || todos).length !== 0;
}

document.addEventListener("DOMContentLoaded", () => renderizarCatalogo());
