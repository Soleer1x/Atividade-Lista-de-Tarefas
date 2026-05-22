const listaTarefas = document.getElementById("listaTarefas");
const inputTarefa = document.getElementById("inputTarefa");
const btnAdicionar = document.getElementById("btnAdicionar");

let tarefas = [];

btnAdicionar.addEventListener("click", adicionarTarefa);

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

  tarefas.forEach((tarefa, index) => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = tarefa.texto;

    if (tarefa.realizada) {
      span.classList.add("realizada");
    }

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
      const novoTexto = prompt("Editar tarefa:", tarefa.texto);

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

    divAcoes.appendChild(btnConcluir);
    divAcoes.appendChild(btnEditar);
    divAcoes.appendChild(btnExcluir);

    li.appendChild(span);
    li.appendChild(divAcoes);

    listaTarefas.appendChild(li);
  });
}