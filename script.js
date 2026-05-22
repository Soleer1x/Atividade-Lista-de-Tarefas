const listaTarefas = document.getElementById("listaTarefas");
const inputTarefa = document.getElementById("inputTarefa");
const btnAdicionar = document.getElementById("btnAdicionar");
const pesquisa = document.getElementById("pesquisa");

let tarefas = [];

// Adicionar tarefa
btnAdicionar.addEventListener("click", adicionarTarefa);

// Pesquisar tarefa
pesquisa.addEventListener("input", renderizarTarefas);

function adicionarTarefa() {
  const texto = inputTarefa.value.trim();

  if (texto === "") {
    alert("Digite uma tarefa!");
    return;
  }

  tarefas.push({
    texto: texto,
    realizada: false
  });

  inputTarefa.value = "";

  renderizarTarefas();
}

function renderizarTarefas() {

  listaTarefas.innerHTML = "";

  const termoPesquisa = pesquisa.value.toLowerCase();

  tarefas
    .filter(tarefa =>
      tarefa.texto.toLowerCase().includes(termoPesquisa)
    )
    .forEach((tarefa, index) => {

      const li = document.createElement("li");

      // Texto da tarefa
      const span = document.createElement("span");
      span.textContent = tarefa.texto;

      if (tarefa.realizada) {
        span.classList.add("realizada");
      }

      // Div dos botões
      const divAcoes = document.createElement("div");
      divAcoes.classList.add("acoes");

      // Botão concluir
      const btnConcluir = document.createElement("button");
      btnConcluir.textContent = "✔";

      btnConcluir.addEventListener("click", () => {
        tarefa.realizada = !tarefa.realizada;
        renderizarTarefas();
      });

      // Botão editar
      const btnEditar = document.createElement("button");
      btnEditar.textContent = "Editar";

      btnEditar.addEventListener("click", () => {

        const novoTexto = prompt(
          "Editar tarefa:",
          tarefa.texto
        );

        if (novoTexto !== null && novoTexto.trim() !== "") {
          tarefa.texto = novoTexto;
          renderizarTarefas();
        }
      });

      // Botão excluir
      const btnExcluir = document.createElement("button");
      btnExcluir.textContent = "Excluir";

      btnExcluir.addEventListener("click", () => {
        tarefas.splice(index, 1);
        renderizarTarefas();
      });

      // Adicionando botões
      divAcoes.appendChild(btnConcluir);
      divAcoes.appendChild(btnEditar);
      divAcoes.appendChild(btnExcluir);

      // Adicionando elementos na li
      li.appendChild(span);
      li.appendChild(divAcoes);

      // Adicionando na lista
      listaTarefas.appendChild(li);
    });
}