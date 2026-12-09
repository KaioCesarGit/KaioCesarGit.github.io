// cuida da busca por nome e do filtro por categoria no catalogo
document.addEventListener("DOMContentLoaded", () => {
    const busca = document.getElementById("buscaFilme");
    const genero = document.getElementById("genero");
    const limpar = document.getElementById("limparFiltros");

    // cruza o texto digitado com o genero selecionado
    function aplicarFiltros() {
        const texto = busca.value.trim().toLocaleLowerCase();
        const categoria = genero.value;
        const encontrados = obterFilmes().filter(filme =>
            filme.titulo.toLocaleLowerCase().includes(texto) &&
            (!categoria || filme.genero === categoria)
        );
        renderizarCatalogo(encontrados);
    }

    busca.addEventListener("input", aplicarFiltros);
    genero.addEventListener("change", aplicarFiltros);
    limpar.addEventListener("click", () => {
        busca.value = "";
        genero.value = "";
        aplicarFiltros();
    });
});
