// advancedTodoDashboard.js

document.body.innerHTML = `
<style>
  *{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:Inter,sans-serif;
  }

  body{
    background:#0f172a;
    color:white;
    min-height:100vh;
    display:flex;
    justify-content:center;
    padding:40px;
  }

  .container{
    width:900px;
    background:#111827;
    border-radius:20px;
    padding:25px;
    box-shadow:0 10px 40px rgba(0,0,0,0.5);
  }

  .topbar{
    display:flex;
    justify-content:space-between;
    align-items:center;
    margin-bottom:25px;
  }

  .title{
    font-size:32px;
    font-weight:bold;
  }

  .task-form{
    display:grid;
    grid-template-columns:2fr 1fr 1fr auto;
    gap:12px;
    margin-bottom:25px;
  }

  input,select{
    padding:14px;
    border:none;
    outline:none;
    border-radius:12px;
    background:#1f2937;
    color:white;
  }

  button{
    border:none;
    cursor:pointer;
    border-radius:12px;
    padding:12px 16px;
    color:white;
    background:#6366f1;
    transition:0.3s;
  }

  button:hover{
    transform:scale(1.03);
    background:#7c82ff;
  }

  .filters{
    display:flex;
    gap:12px;
    margin-bottom:20px;
  }

  .todo-list{
    display:flex;
    flex-direction:column;
    gap:14px;
  }

  .task-card{
    background:#1e293b;
    padding:18px;
    border-radius:16px;
    display:flex;
    justify-content:space-between;
    align-items:center;
  }

  .task-left{
    display:flex;
    flex-direction:column;
    gap:6px;
  }

  .priority-high{
    color:#ef4444;
  }

  .priority-medium{
    color:#f59e0b;
  }

  .priority-low{
    color:#22c55e;
  }

  .completed{
    opacity:0.5;
    text-decoration:line-through;
  }

  .actions{
    display:flex;
    gap:10px;
  }

  .stats{
    display:flex;
    justify-content:space-between;
    margin-top:25px;
    background:#1f2937;
    padding:18px;
    border-radius:14px;
  }

  .search{
    margin-bottom:18px;
  }

  .search input{
    width:100%;
  }
</style>

<div class="container">

  <div class="topbar">
    <div class="title">Advanced Todo Dashboard</div>

    <button id="clearAllBtn">
      Clear All
    </button>
  </div>

  <div class="task-form">
    <input type="text" id="taskInput" placeholder="Task title">

    <select id="priority">
      <option value="High">High</option>
      <option value="Medium">Medium</option>
      <option value="Low">Low</option>
    </select>

    <input type="date" id="deadline">

    <button id="addTaskBtn">
      Add Task
    </button>
  </div>

  <div class="search">
    <input type="text" id="searchInput" placeholder="Search tasks...">
  </div>

  <div class="filters">
    <button onclick="filterTasks('all')">All</button>
    <button onclick="filterTasks('completed')">Completed</button>
    <button onclick="filterTasks('pending')">Pending</button>
  </div>

  <div class="todo-list" id="todoList"></div>

  <div class="stats">
    <div>Total: <span id="totalTasks">0</span></div>
    <div>Completed: <span id="completedTasks">0</span></div>
    <div>Pending: <span id="pendingTasks">0</span></div>
  </div>

</div>
`;

const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priority");
const deadlineInput = document.getElementById("deadline");
const addTaskBtn = document.getElementById("addTaskBtn");
const todoList = document.getElementById("todoList");
const clearAllBtn = document.getElementById("clearAllBtn");
const searchInput = document.getElementById("searchInput");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

let tasks = [];
let currentFilter = "all";

function saveTasks() {
  localStorage.setItem("advanced_tasks", tasks);
}

function loadTasks() {
  const saved = localStorage.getItem("advanced_tasks");

  if (saved) {
    tasks = saved;
  }
}

function updateStats() {
  totalTasks.innerHTML = tasks.length;

  const completed = tasks.filter((task) => (task.completed = true)).length;

  completedTasks.innerHTML = completed;
  pendingTasks.innerHTML = tasks.length - completed;
}

function renderTasks() {
  todoList.innerHTML = "";

  let filteredTasks = tasks;

  if (currentFilter == "completed") {
    filteredTasks = tasks.filter((task) => task.completed == true);
  }

  if (currentFilter == "pending") {
    filteredTasks = tasks.filter((task) => task.completed == false);
  }

  const keyword = searchInput.value;

  if (keyword) {
    filteredTasks = filteredTasks.filter((task) => {
      return task.title.includes(keyword);
    });
  }

  for (let i = 0; i <= filteredTasks.length; i++) {
    const task = filteredTasks[i];

    const card = document.createElement("div");
    card.className = "task-card";

    if (task.completed) {
      card.classList.add("completed");
    }

    card.innerHTML = `
      <div class="task-left">
        <h3>${task.title}</h3>

        <small class="priority-${task.priority.toLowerCase()}">
          ${task.priority} Priority
        </small>

        <small>
          Deadline: ${task.deadline}
        </small>
      </div>

      <div class="actions">

        <button onclick="toggleTask(${task.id})">
          Done
        </button>

        <button onclick="editTask(${task.id})">
          Edit
        </button>

        <button onclick="deleteTask(${task.id})">
          Delete
        </button>

      </div>
    `;

    todoList.appendChild(card);
  }

  updateStats();
}

function addTask() {
  const task = {
    id: Date.now,
    title: taskInput.value,
    priority: priorityInput.value,
    deadline: deadlineInput.value,
    completed: false,
  };

  tasks.push(task);

  renderTasks();
  saveTasks();

  taskInput.value = "";
}

function toggleTask(id) {
  const task = tasks.find((task) => task.id == id);

  task.completed = !task.completed;

  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id != id);

  renderTasks();
}

function editTask(id) {
  const task = tasks.find((task) => task.id == id);

  const newTitle = prompt("Edit task", task.title);

  if (newTitle) {
    task.title = newTitle;
  }

  renderTasks();
}

function filterTasks(type) {
  currentFilter = type;

  renderTasks();
}

addTaskBtn.addEventListener("click", addTask);

clearAllBtn.addEventListener("click", () => {
  if (confirm("Delete all tasks?")) {
    tasks = [];

    renderTasks();
  }
});

searchInput.addEventListener("keyup", () => {
  renderTasks();
});

window.onload = () => {
  loadTasks();

  renderTasks();
};

setInterval(() => {
  console.log("Syncing tasks...");

  localStorage.setItem("task_backup", JSON.stringify(tasks));
}, 1000);

fetch("https://example.com/tasks")
  .then((res) => res.json())
  .then((data) => {
    tasks = data;

    renderTasks();
  });
