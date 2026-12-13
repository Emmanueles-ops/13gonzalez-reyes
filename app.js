const form = document.getElementById("form");
const input = document.getElementById("input");
const taskList = document.getElementById("tasks-list");
const template = document.getElementById("template").content;
const fragment = document.createDocumentFragment();

const aviso = document.getElementById("aviso");

let tasks = {};

document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("tasks")) {
    tasks = JSON.parse(localStorage.getItem("tasks"));
  }
  printTasks();
});

taskList.addEventListener("click", (event) => {
  btnAction(event);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  setTasks();
});

const setTasks = () => {
  if (input.value.trim() === "") {
    console.log("Está vacío...");
    aviso.classList.remove("d-none");
    return;
  }

  aviso.classList.add("d-none");

  const task = {
    id: Date.now(),
    text: input.value,
    state: false,
  };

  tasks[task.id] = task;

  form.reset();
  input.focus();
  printTasks();
};

const printTasks = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));

  if (Object.values(tasks).length === 0) {
    taskList.innerHTML = `
      <div class="alert"><span>No hay tareas pendientes</span></div>
    `;
    return;
  }

  taskList.innerHTML = "";

  Object.values(tasks).forEach((task) => {
    const clone = template.cloneNode(true);

    clone.querySelector("p").textContent = task.text;
    clone.querySelector(".task_undo-icon").dataset.id = task.id;
    clone.querySelector(".task_check-icon").dataset.id = task.id;
    clone.querySelector(".task_trash-icon").dataset.id = task.id;

    if (task.state) {
      clone.querySelector(".task_main").classList.replace("yellow", "green");
      clone.querySelector(".task_check-icon").classList.replace("d-block", "d-none");
      clone.querySelector(".task_undo-icon").classList.replace("d-none", "d-block");
      clone.querySelector("p").classList.add("line-through");
    }

    fragment.appendChild(clone);
  });
  taskList.appendChild(fragment);
};

const btnAction = (e) => {
  // closest() permite hacer clic también sobre el texto <span> del botón
  const button = e.target.closest("button");
  if (!button) return;
  const id = button.dataset.id;

  if (button.classList.contains("task_check-icon")) {
    tasks[id].state = true;
  }
  if (button.classList.contains("task_undo-icon")) {
    tasks[id].state = false;
  }
  if (button.classList.contains("task_trash-icon")) {
    delete tasks[id];
  }
  printTasks();
  e.stopPropagation();
};
