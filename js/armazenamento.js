// funcoes pra ler e salvar os filmes no localstorage
const CHAVE_CATALOGO = "cinelog_catalogo";

function obterFilmes() {
    try {
        const salvos = localStorage.getItem(CHAVE_CATALOGO);
        if (salvos) return JSON.parse(salvos);

        // puxa os filmes antigos caso exista algo salvo da versao passada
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
        // geralmente estoura aqui se o usuario subir uma foto muito pesada em base64
        alert("Não foi possível salvar. A imagem pode ser muito grande. Tente uma imagem menor.");
        return false;
    }
}

function buscarFilme(id) {
    return obterFilmes().find(filme => String(filme.id) === String(id));
}

// pega o maior id atual e soma 1 pra nao repetir
function proximoId() {
    const filmes = obterFilmes();
    return filmes.length ? Math.max(...filmes.map(f => Number(f.id) || 0)) + 1 : 1;
}
