# CINELOG - Catálogo de Filmes

## Equipe
- César Guimaraes Araujo
- Kaio César Nunes

## Funcionalidades
1. Pesquisar filmes pelo nome.
2. Filtrar filmes por gênero (ação, comédia, terror, romance, aventura e ficção científica).
3. Exibir capa, título e ano de lançamento de cada filme.
4. Consultar a sinopse e os detalhes de um filme selecionado.
5. Exibir uma seção de filmes em destaque na página inicial.
6. Cadastrar novos filmes no catálogo (somente no modo administrador).
7. Editar as informações dos filmes cadastrados (somente no modo administrador).
8. Adicionar, substituir ou remover a imagem da capa.
9. Marcar filmes como destaque.
10. Excluir filmes do catálogo (somente no modo administrador).

## Como executar
Abra o arquivo `index.html` em um navegador. É necessário ter conexão com a internet para carregar o Bootstrap pelo CDN.

- **Adicionar um filme (admin):** entre no modo administrador, com a senha "cinelog123", depois use a seção "Adicionar um Filme", preencha título, ano, gênero e sinopse (a URL da capa é opcional) e clique em "Adicionar filme". Depois do cadastro você é levado à página de edição.
- **Editar um filme (admin):** com o modo ativo, clique em "Editar filme" e altere título, ano, gênero, sinopse, destaque ou imagem (do computador ou por URL) e clique em "Salvar alterações".
- **Excluir um filme (admin):** entre no modo administrador pelo link "Admin" do menu (senha padrão: `cinelog123`, definida em `js/admin.js`). Com o modo ativo, aparecem os botões "Editar filme" e "Excluir" em cada card, e a seção de cadastro fica visível. Confirme a exclusão, que é permanente. Use "Sair do modo admin" no menu para desativar. A senha fica visível no código, então é só uma proteção de demonstração.

Os filmes cadastrados e as alterações ficam salvos no `localStorage` do navegador utilizado. O projeto é uma demonstração front-end: os dados não são enviados para um servidor e não são compartilhados entre navegadores ou computadores. Filmes sugeridos na versão de 24/11 (chave `cinelog_sugestoes`) são aproveitados automaticamente.

## Organização dos arquivos
- `index.html`: página inicial (destaques, catálogo, busca, filtro e cadastro).
- `detalhes.html`: detalhes do filme.
- `editar.html`: edição do filme e da capa.
- `admin.html`: entrada no modo administrador.
- `css/estilos.css`: estilos próprios.
- `img/`: capas dos filmes iniciais.

### JavaScript (`js/`)
- `dados.js`: lista inicial de filmes e gêneros.
- `armazenamento.js`: leitura, gravação e busca no localStorage.
- `catalogo.js`: criação e exibição dos cards.
- `filtros.js`: pesquisa por nome e filtro por gênero.
- `formulario.js`: validação e cadastro de filmes.
- `edicao.js`: edição dos dados e das imagens.
- `detalhes.js`: exibição dos detalhes do filme.
- `admin.js`: modo administrador (senha e controle de acesso à exclusão).

## Histórico de versões
- **24/11:** página estática com cards escritos no HTML, formulário de sugestão com validação e filmes salvos em `cinelog_sugestoes`.
- **01/12:** catálogo gerado por JavaScript, busca, edição, troca de capa, destaque e exclusão. Esta versão incorpora tudo da anterior.
