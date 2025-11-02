interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

const addBtn = document.getElementById("add-btn")!;
const inputEl = document.getElementById("todo-input") as HTMLInputElement;
const todoList = document.getElementById("todo-list")!;

let todos: Todo[] = JSON.parse(localStorage.getItem("todos") || "[]");

const saveToLocalStorage = () => {
  localStorage.setItem("todos", JSON.stringify(todos));
};

const renderTodos = () => {
  todoList.innerHTML = "";
  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.textContent = todo.text;
    li.className = todo.completed ? "completed" : "";
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✓";
    completeBtn.addEventListener("click", () => {
      todo.completed = !todo.completed;
      saveToLocalStorage();
      renderTodos();
    });
    li.appendChild(completeBtn);
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.addEventListener("click", () => {
      todos = todos.filter((t) => t.id !== todo.id);
      saveToLocalStorage();
      renderTodos();
    });
    li.appendChild(deleteBtn);
    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    editBtn.addEventListener("click", () => {
      const newText = prompt("Edit todo:", todo.text);
      if (newText) {
        todo.text = newText;
        saveToLocalStorage();
        renderTodos();
      }
    });
    li.appendChild(editBtn);
    todoList.appendChild(li);
  });
};

addBtn.addEventListener("click", () => {
  const text = inputEl.value.trim();
  const TextExists = todos.some((todo) => todo.text === text);
  console.log('text', TextExists)
  if (!text || TextExists) {
    alert("Todo already exists");
    inputEl.value = "";
    return;
  };

  const newTodo: Todo = {
    id: Date.now(),
    text,
    completed: false,
  };

  todos.push(newTodo);
  saveToLocalStorage();
  renderTodos();

  inputEl.value = "";
  document.getElementById("todo-input")!.focus();
});

renderTodos();
