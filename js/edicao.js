// logica da tela de edicao e troca de capa do filme
document.addEventListener("DOMContentLoaded", () => {
    if (!ehAdmin()) { exigirAdmin(); return; }
    const id = new URLSearchParams(window.location.search).get("id");
    const filme = buscarFilme(id);
    const formulario = document.getElementById("formEdicao");
    const retorno = document.getElementById("retornoEdicao");
    if (!filme) {
        formulario.innerHTML = '<p class="text-warning">Filme não encontrado. <a href="index.html">Voltar ao catálogo</a>.</p>';
        return;
    }

    const titulo = document.getElementById("tituloEdicao");
    const ano = document.getElementById("anoEdicao");
    const genero = document.getElementById("generoEdicao");
    const sinopse = document.getElementById("sinopseEdicao");
    const destaque = document.getElementById("destaqueEdicao");
    const arquivo = document.getElementById("arquivoCapa");
    const url = document.getElementById("urlCapa");
    const preview = document.getElementById("previewCapa");
    const semCapa = document.getElementById("semCapa");
    let imagemAtual = filme.capa || "";

    // preenche os inputs com o que ja tava salvo
    titulo.value = filme.titulo;
    ano.value = filme.ano;
    genero.value = filme.genero;
    sinopse.value = filme.sinopse;
    destaque.checked = Boolean(filme.destaque);

    function mostrarPreview(src) {
        imagemAtual = src || "";
        preview.src = imagemAtual;
        preview.hidden = !imagemAtual;
        semCapa.hidden = Boolean(imagemAtual);
    }
    preview.onerror = () => {
        preview.hidden = true;
        semCapa.hidden = false;
        semCapa.textContent = "Não foi possível carregar esta imagem.";
    };
    mostrarPreview(imagemAtual);

    // converte o arquivo escolhido do pc pra base64 pra guardar no localstorage
    arquivo.addEventListener("change", () => {
        const file = arquivo.files[0];
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            alert("Selecione um arquivo de imagem.");
            arquivo.value = "";
            return;
        }
        const leitor = new FileReader();
        leitor.onload = () => {
            mostrarPreview(leitor.result);
            url.value = "";
        };
        leitor.readAsDataURL(file);
    });

    // se colar uma url limpa o campo de arquivo local
    url.addEventListener("input", () => {
        if (url.value.trim()) {
            arquivo.value = "";
            mostrarPreview(url.value.trim());
        }
    });

    document.getElementById("removerCapa").addEventListener("click", () => {
        arquivo.value = "";
        url.value = "";
        mostrarPreview("");
    });

    formulario.addEventListener("submit", event => {
        event.preventDefault();
        const anoAtual = new Date().getFullYear();
        if (titulo.value.trim().length < 2 || Number(ano.value) < 1888 ||
            Number(ano.value) > anoAtual || !genero.value || sinopse.value.trim().length < 10) {
            retorno.textContent = "Verifique os dados: título, ano, gênero e sinopse são obrigatórios.";
            retorno.className = "alert alert-danger";
            return;
        }
        if (url.value.trim() && !/^https?:\/\//i.test(url.value.trim())) {
            retorno.textContent = "Informe uma URL válida começando com http:// ou https://.";
            retorno.className = "alert alert-danger";
            return;
        }
        const capaFinal = url.value.trim() || imagemAtual;
        const filmes = obterFilmes();
        const indice = filmes.findIndex(f => String(f.id) === String(id));
        filmes[indice] = {
            ...filmes[indice],
            titulo: titulo.value.trim(),
            ano: Number(ano.value),
            genero: genero.value,
            sinopse: sinopse.value.trim(),
            capa: capaFinal,
            destaque: destaque.checked
        };
        if (salvarFilmes(filmes)) {
            retorno.textContent = "Alterações salvas com sucesso!";
            retorno.className = "alert alert-success";
        }
    });
});
