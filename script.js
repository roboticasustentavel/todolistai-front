const API_URL = "https://todolistai-back-production.up.railway.app/tasks";

// =========================
// CARREGAR TAREFAS
// =========================
async function loadTasks() {
  try {
    const response = await fetch(API_URL);

    // VERIFICA ERRO DA API
    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    const tasks = await response.json();

    // VERIFICA SE É ARRAY
    if (!Array.isArray(tasks)) {
      console.log("Resposta inválida:", tasks);

      alert("Erro ao carregar tarefas");

      return;
    }

    const tbody = document.getElementById("taskTableBody");

    tbody.innerHTML = "";

    tasks.forEach((task) => {
      const tr = document.createElement("tr");

      tr.innerHTML = `
                <td class="${task.completed ? "completed" : ""}">
                    ${task.title}
                </td>

                <td>
                    ${task.completed ? "Concluído" : "Pendente"}
                </td>

                <td class="actions">

                    <button
                        class="edit"
                        onclick="editTask('${task._id}', '${task.title}')"
                    >
                        Editar
                    </button>

                    <button
                        class="delete"
                        onclick="deleteTask('${task._id}')"
                    >
                        Deletar
                    </button>

                    <button
                        class="complete"
                        onclick="toggleComplete('${task._id}')"
                    >
                        ✔
                    </button>

                </td>
            `;

      tbody.appendChild(tr);
    });
  } catch (error) {
    console.error(error);

    alert("Erro ao conectar com o backend");
  }
}

// =========================
// ADICIONAR TAREFA
// =========================
async function addTask() {
  const input = document.getElementById("taskInput");

  const title = input.value.trim();

  // VALIDAÇÃO
  if (!title) {
    alert("Digite uma tarefa");

    return;
  }

  try {
    const response = await fetch(API_URL, {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        title,
      }),
    });

    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    input.value = "";

    loadTasks();
  } catch (error) {
    console.error(error);

    alert("Erro ao adicionar tarefa");
  }
}

// =========================
// EDITAR TAREFA
// =========================
async function editTask(id, currentTitle) {
  const newTitle = prompt("Editar tarefa:", currentTitle);

  if (!newTitle) return;

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        title: newTitle,
      }),
    });

    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    loadTasks();
  } catch (error) {
    console.error(error);

    alert("Erro ao editar tarefa");
  }
}

// =========================
// DELETAR TAREFA
// =========================
async function deleteTask(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    loadTasks();
  } catch (error) {
    console.error(error);

    alert("Erro ao deletar tarefa");
  }
}

// =========================
// CONCLUIR TAREFA
// =========================
async function toggleComplete(id) {
  try {
    const response = await fetch(`${API_URL}/${id}/complete`, {
      method: "PATCH",
    });

    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status}`);
    }

    loadTasks();
  } catch (error) {
    console.error(error);

    alert("Erro ao concluir tarefa");
  }
}

// =========================
// EVENTO BOTÃO
// =========================
window.onload = () => {
  document.getElementById("addButton").addEventListener("click", addTask);

  loadTasks();
};

// =========================
// INICIAR APP
// =========================
loadTasks();
