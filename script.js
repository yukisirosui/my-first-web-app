const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
let tasks = [];
addButton.addEventListener("click", function () {
  const text = taskInput.value;

  if (text === "") {
    alert("入力してください");
    return;
  }

  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = text;

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "削除";

  deleteButton.addEventListener("click", function () {
    li.remove();
  });


  li.appendChild(span);
  li.appendChild(deleteButton);

  tasks.push(text);
  saveTasks();
  renderTasks();

  taskInput.value = "";

});

taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addButton.click();
  }
});
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach(function (task) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "削除";

    deleteButton.addEventListener("click", function () {
      tasks = tasks.filter(function (t) {
        return t !== task;
      });
      saveTasks();
      renderTasks();
    });

    li.appendChild(span);
    li.appendChild(deleteButton);

    taskList.appendChild(li);
  });
}

const savedTasks = localStorage.getItem("tasks");

if (savedTasks) {
  tasks = JSON.parse(savedTasks);
  renderTasks();
}