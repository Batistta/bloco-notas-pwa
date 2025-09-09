// Seletores principais
const botaoNovaAnotacao = document.getElementById("nova-anotacao");
const listaAnotacoes = document.getElementById("lista-anotacoes");

// Carregar anotações do localStorage
let anotacoes = JSON.parse(localStorage.getItem("anotacoes")) || [];

// Função para salvar no localStorage
function salvarAnotacoes() {
  localStorage.setItem("anotacoes", JSON.stringify(anotacoes));
}

// Função para renderizar as anotações na tela
function renderizarAnotacoes() {
  listaAnotacoes.innerHTML = "";

  anotacoes.forEach((anotacao, index) => {
    const div = document.createElement("div");
    div.classList.add("anotacao");

    div.innerHTML = `
      <div class="header-anotacao">
        <span class="data-anotacao">${anotacao.data}</span>
        <span class="titulo-anotacao">${anotacao.titulo}</span>
      </div>
      <span class="texto-anotacao">${anotacao.texto}</span>
      <div class="acoes">
        <button class="editar" data-index="${index}">Editar</button>
        <button class="excluir" data-index="${index}">Excluir</button>
      </div>
    `;

    listaAnotacoes.appendChild(div);
  });

  // Eventos de exclusão
  document.querySelectorAll(".excluir").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const index = e.target.getAttribute("data-index");
      anotacoes.splice(index, 1);
      salvarAnotacoes();
      renderizarAnotacoes();
    });
  });

  // Eventos de edição
  document.querySelectorAll(".editar").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const index = e.target.getAttribute("data-index");
      const novaTitulo = prompt("Edite o título:", anotacoes[index].titulo);
      const novoTexto = prompt("Edite o conteúdo:", anotacoes[index].texto);

      if (novaTitulo && novoTexto) {
        anotacoes[index].titulo = novaTitulo;
        anotacoes[index].texto = novoTexto;
        salvarAnotacoes();
        renderizarAnotacoes();
      }
    });
  });
}

// Função para criar nova anotação
function novaAnotacao() {
  const titulo = prompt("Digite o título da anotação:");
  const texto = prompt("Digite o conteúdo da anotação:");
  
  if (titulo && texto) {
    const data = new Date().toLocaleDateString("pt-BR");
    anotacoes.push({ titulo, texto, data });
    salvarAnotacoes();
    renderizarAnotacoes();
  }
}

// Evento do botão
botaoNovaAnotacao.addEventListener("click", novaAnotacao);

// Renderizar na inicialização
renderizarAnotacoes();
