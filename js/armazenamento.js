// Centraliza a leitura e a gravação dos filmes no navegador.
const CHAVE_CATALOGO = "cinelog_catalogo";

function obterFilmes() {
    try {
        const salvos = localStorage.getItem(CHAVE_CATALOGO);
        if (salvos) return JSON.parse(salvos);

        // Aproveita sugestões cadastradas na versão anterior do projeto.
        const antigos = JSON.parse(localStorage.getItem("cinelog_sugestoes")) || [];
        const iniciais = FILMES_INICIAIS.map(f => ({ ...f }));
        const ids = iniciais.map(f => f.id);
        const combinados = iniciais.concat(antigos.filter(f => !ids.includes(f.id)));
        localStorage.setItem(CHAVE_CATALOGO, JSON.stringify(combinados));
        return combinados;
    } catch (erro) {
        return FILMES_INICIAIS.map(f => ({ ...f }));
    }
}

function salvarFilmes(filmes) {
    try {
        localStorage.setItem(CHAVE_CATALOGO, JSON.stringify(filmes));
        return true;
    } catch (erro) {
        alert("Não foi possível salvar. A imagem pode ser muito grande. Tente uma imagem menor.");
        return false;
    }
}

function buscarFilme(id) {
    return obterFilmes().find(filme => String(filme.id) === String(id));
}

function proximoId() {
    const filmes = obterFilmes();
    return filmes.length ? Math.max(...filmes.map(f => Number(f.id) || 0)) + 1 : 1;
}
