const splashScreen = document.querySelector(".splash-screen");
const main = document.querySelector(".main");
const toggle = document.querySelector(".toggle");
const sideBar = document.querySelector(".aside");
const input = document.querySelector(".input");
const addBtn = document.querySelector(".add-btn");
const todoContainer = document.querySelector(".todo-container");
const toastContainer = document.querySelector(".toast-container");
const confirmation = document.querySelector(".confirmation");
const confirmDelete = document.querySelector(".delete");
const confirmCancel = document.querySelector(".cancel");
const totalTasks = document.querySelector(".total-tasks");
const completeTasks = document.querySelector(".completed-tasks");
const remainingTasks = document.querySelector(".remaining-tasks");
const InitialProgress = document.querySelector(".initial-progress");
const percentTasks = document.querySelector(".percent");

const todos = JSON.parse(localStorage.getItem("Todos")) || [];

function saveTodo() {
  localStorage.setItem("Todos", JSON.stringify(todos));
}

// Splash screen
setTimeout(() => {
  splashScreen.style.display = "none";
  main.style.display = "flex";
}, 2000);

// Sidebar
toggle.addEventListener("click", () => {
  sideBar.classList.toggle("collapsed");
});

function showToast(message, borderClr) {
  const toast = document.createElement("p");
  toast.className = "toast";
  toast.style.borderLeftColor = borderClr;
  toast.textContent = message;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.display = "none";
  }, 4000);
}

function trackTasks() {
  totalTasks.textContent = todos.length;

  // Total Completed
  const completedCount = todos.filter((todo) => todo.completed === true).length;
  completeTasks.textContent = completedCount;

  // Total Remaining
  const remainigCount = todos.filter((todo) => todo.completed === false).length;
  remainingTasks.textContent = remainigCount;

  // Progress
  const percent = (completedCount / todos.length) * 100;
  isNaN(percent)
    ? (percentTasks.textContent = `0%`)
    : (percentTasks.textContent = `${Math.round(percent)}%`);
  InitialProgress.style.width = `${percent}%`;
}

function render() {
  todoContainer.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");

    // Text span
    const span = document.createElement("span");
    span.textContent = todo.text;
    span.style.textDecoration = todo.completed ? "line-through" : "none";
    span.style.color = todo.completed ? "grey" : "";

    // Edit/Update button
    const updateEdit = document.createElement("button");
    updateEdit.textContent = "Edit";
    let isEditing = false;

    updateEdit.addEventListener("click", () => {
      if (!isEditing) {
        span.setAttribute("contenteditable", "true");
        span.focus();
        updateEdit.textContent = "Update";
        isEditing = true;
      } else {
        span.removeAttribute("contenteditable");
        todo.text = span.textContent.trim();
        saveTodo();
        render();
        showToast("Changes saved successfully!", "#66bb6a");
      }
    });

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => {
      todo.completed = checkbox.checked;
      saveTodo();
      render();
      const msg = checkbox.checked
        ? "Task marked as complete!"
        : "Task marked as incomplete!";
      showToast(msg, "#66bb6a");
    });

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      confirmation.style.display = "block";

      confirmDelete.onclick = () => {
        todos.splice(index, 1);
        saveTodo();
        render();
        showToast("Task deleted successfully!", "#66bb6a");
        confirmation.style.display = "none";
      };

      confirmCancel.onclick = () => {
        confirmation.style.display = "none";
      };
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(updateEdit);
    li.appendChild(delBtn);
    todoContainer.appendChild(li);
  });
  trackTasks();
}

function addTodo() {
  const text = input.value.trim();
  if (!text) {
    showToast("Please enter a task", "#66bb6a");
  } else {
    todos.push({ text, completed: false });
    saveTodo();
    render();
    showToast("New task added Successfully", "#66bb6a");
    input.value = "";
  }
}

addBtn.addEventListener("click", addTodo);
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTodo();
  }
});
render();
