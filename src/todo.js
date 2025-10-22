// Get elements
const addBtn = document.getElementById("addTodo");
const todoTableBody = document.getElementById("todoTableBody");
const todoCount = document.getElementById("todoCount");

// Array to store todos
let todos = [];

addBtn.addEventListener("click", addTodo);

function addTodo() {
  const title = document.getElementById("todoTitle").value.trim();
  const date = document.getElementById("todoDate").value;
  const priority = document.getElementById("todoPriority").value;
  const desc = document.querySelector("textarea").value.trim();

  if (!title) {
    alert("Please enter a title for your todo.");
    return;
  }

  const todo = {
    id: Date.now(),
    title,
    date,
    priority,
    desc,
  };

  todos.push(todo);
  renderTodos();
  clearInputs();
}

function renderTodos() {
  todoTableBody.innerHTML = "";

  todos.forEach((todo, index) => {
    const row = document.createElement("tr");
    row.classList.add("border-b");

    // Priority color based on value
    let priorityColor = "";
    if (todo.priority === "High") priorityColor = "text-red-600 font-semibold";
    else if (todo.priority === "Medium") priorityColor = "text-yellow-500 font-semibold";
    else priorityColor = "text-green-600 font-semibold";

    row.innerHTML = `
      <td class="p-2">${index + 1}</td>
      <td class="p-2">${todo.title}</td>
      <td class="p-2">${todo.date || "-"}</td>
      <td class="p-2 ${priorityColor}">${todo.priority}</td>
      <td class="p-2">${todo.desc || "-"}</td>
      <td class="p-2">
        <button class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-md mr-2 editBtn" data-id="${todo.id}">Edit</button>
        <button class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md deleteBtn" data-id="${todo.id}">Delete</button>
      </td>
    `;

    todoTableBody.appendChild(row);
  });

  todoCount.textContent = `${todos.length} item${todos.length !== 1 ? "s" : ""}`;

  document.querySelectorAll(".deleteBtn").forEach((btn) =>
    btn.addEventListener("click", deleteTodo)
  );
  document.querySelectorAll(".editBtn").forEach((btn) =>
    btn.addEventListener("click", editTodo)
  );
}

function deleteTodo(e) {
  const id = Number(e.target.dataset.id);
  todos = todos.filter((todo) => todo.id !== id);
  renderTodos();
}

function editTodo(e) {
  const id = Number(e.target.dataset.id);
  const todo = todos.find((t) => t.id === id);

  document.getElementById("todoTitle").value = todo.title;
  document.getElementById("todoDate").value = todo.date;
  document.getElementById("todoPriority").value = todo.priority;
  document.querySelector("textarea").value = todo.desc;

  addBtn.textContent = "Update Todo";
  addBtn.classList.replace("bg-indigo-600", "bg-green-600");
  addBtn.classList.replace("hover:bg-indigo-700", "hover:bg-green-700");

  addBtn.removeEventListener("click", addTodo);
  addBtn.addEventListener("click", function updateHandler() {
    todo.title = document.getElementById("todoTitle").value.trim();
    todo.date = document.getElementById("todoDate").value;
    todo.priority = document.getElementById("todoPriority").value;
    todo.desc = document.querySelector("textarea").value.trim();

    renderTodos();
    clearInputs();

    addBtn.textContent = "Add Todo";
    addBtn.classList.replace("bg-green-600", "bg-indigo-600");
    addBtn.classList.replace("hover:bg-green-700", "hover:bg-indigo-700");

    addBtn.removeEventListener("click", updateHandler);
    addBtn.addEventListener("click", addTodo);
  });
}

function clearInputs() {
  document.getElementById("todoTitle").value = "";
  document.getElementById("todoDate").value = "";
  document.getElementById("todoPriority").value = "Low";
  document.querySelector("textarea").value = "";
}
