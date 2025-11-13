document.addEventListener("DOMContentLoaded", function () {
  const listaTarefas = document.getElementById("listaTarefas");
  const salvarTarefaBtn = document.getElementById("salvarTarefaBtn");
  const tarefaNome = document.getElementById("tarefaNome");
  const confirmarExcluirBtn = document.getElementById("confirmarExcluirBtn");

  let tarefaParaExcluir = null;

  salvarTarefaBtn.addEventListener("click", () => {
    const nome = tarefaNome.value.trim();

    
    if (!nome) {
      alert("Digite o nome da tarefa antes de salvar!");
      return;
    }

    
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.innerHTML = `
      <div class="d-flex justify-content-between align-items-start">
        <div>
        <input type="checkbox" class="form-check-input me-2">
          <strong>${nome}</strong> 
        </div>
        <button class="btn btn-danger btn-sm">Excluir</button>
      </div>
    `;

    
    li.querySelector("button").addEventListener("click", () => {
      tarefaParaExcluir = li;
      const modalExcluir = new bootstrap.Modal(document.getElementById("confirmarExclusaoModal"));
      modalExcluir.show();
    });

    
    listaTarefas.appendChild(li);
    tarefaNome.value = "";

    const modal = bootstrap.Modal.getInstance(document.getElementById("novaTarefaModal"));
    modal.hide();
  });

  
  confirmarExcluirBtn.addEventListener("click", () => {
    if (tarefaParaExcluir) {
      tarefaParaExcluir.remove();
      tarefaParaExcluir = null;
    }
    const modal = bootstrap.Modal.getInstance(document.getElementById("confirmarExclusaoModal"));
    modal.hide();
  });
});