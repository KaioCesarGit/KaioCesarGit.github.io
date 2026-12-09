// validacao e envio do formulario de cadastro de filmes
document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formFilme");
    if (!formulario || !ehAdmin()) return;

    formulario.addEventListener("submit", event => {
        event.preventDefault();
        const titulo = document.getElementById("titulo");
        const ano = document.getElementById("ano");
        const genero = document.getElementById("generoFilme");
        const sinopse = document.getElementById("sinopse");
        const capa = document.getElementById("capaFilme");
        const retorno = document.getElementById("retornoFormulario");
        const anoAtual = new Date().getFullYear();

        // 1888 e o ano do primeiro filme registrado na historia
        const campos = [
            [titulo, titulo.value.trim().length >= 2],
            [ano, ano.value !== "" && Number(ano.value) >= 1888 && Number(ano.value) <= anoAtual],
            [genero, genero.value !== ""],
            [sinopse, sinopse.value.trim().length >= 10]
        ];
        let valido = true;
        campos.forEach(([campo, ok]) => {
            campo.classList.toggle("is-invalid", !ok);
            campo.classList.toggle("is-valid", ok);
            if (!ok) valido = false;
        });

        // a capa e opcional mas se preencher tem que ser link valido
        if (capa.value.trim() && !/^https?:\/\//i.test(capa.value.trim())) {
            capa.classList.add("is-invalid");
            valido = false;
        } else {
            capa.classList.remove("is-invalid");
        }

        if (!valido) {
            retorno.textContent = "Não foi possível adicionar. Verifique os campos destacados.";
            retorno.className = "alert alert-danger mt-3";
            return;
        }

        const filme = {
            id: proximoId(),
            titulo: titulo.value.trim(),
            ano: Number(ano.value),
            genero: genero.value,
            sinopse: sinopse.value.trim(),
            capa: capa.value.trim(),
            destaque: false
        };
        const filmes = obterFilmes();
        filmes.push(filme);
        if (!salvarFilmes(filmes)) return;

        // manda direto pra tela de edicao caso queira subir imagem do pc
        retorno.textContent = "Filme adicionado! Abrindo a edição...";
        retorno.className = "alert alert-success mt-3";
        window.location.href = "editar.html?id=" + filme.id;
    });
});
