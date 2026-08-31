const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");
const taskList = document.getElementById("taskList");

// Load saved tasks when the page opens
document.addEventListener("DOMContentLoaded", loadTasks);

// Add a new task
addTaskButton.addEventListener("click", function () {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  createTask(taskText, false);
  saveTasks();

  taskInput.value = "";
});

// Create and display a task
function createTask(taskText, completed) {
  const taskItem = document.createElement("li");

  // Create task text
  const taskTextElement = document.createElement("span");
  taskTextElement.textContent = taskText;

  if (completed) {
    taskTextElement.classList.add("completed");
  }

  // Mark task as completed
  taskTextElement.addEventListener("click", function () {
    taskTextElement.classList.toggle("completed");
    saveTasks();
  });

  // Edit button
  const editButton = document.createElement("button");
  editButton.textContent = "Edit";

  editButton.addEventListener("click", function () {
    const newTask = prompt(
      "Edit your task:",
      taskTextElement.textContent
    );

    if (newTask !== null && newTask.trim() !== "") {
      taskTextElement.textContent = newTask.trim();
      saveTasks();
    }
  });

  // Delete button
  const deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";

  deleteButton.addEventListener("click", function () {
    taskItem.remove();
    saveTasks();
  });

  taskItem.appendChild(taskTextElement);
  taskItem.appendChild(editButton);
  taskItem.appendChild(deleteButton);

  taskList.appendChild(taskItem);
}

// Save all tasks
function saveTasks() {
  const tasks = [];

  document.querySelectorAll("#taskList li").forEach(function (taskItem) {
    const taskTextElement = taskItem.querySelector("span");

    tasks.push({
      text: taskTextElement.textContent,
      completed: taskTextElement.classList.contains("completed")
    });
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from Local Storage
function loadTasks() {
  const savedTasks = localStorage.getItem("tasks");

  if (savedTasks) {
    const tasks = JSON.parse(savedTasks);

    tasks.forEach(function (task) {
      createTask(task.text, task.completed);
    });
  }
}
