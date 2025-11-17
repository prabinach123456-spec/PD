// Load tasks from localStorage when page loads
window.onload = loadTasks;

function loadTasks() {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.forEach(task => {
        createTaskElement(task.text, task.completed);
    });
}

function addTask() {
    const taskInput = document.getElementById("taskInput");

    if (taskInput.value.trim() === "") {
        alert("Enter a task!");
        return;
    }

    createTaskElement(taskInput.value, false);
    saveTask(taskInput.value, false);

    taskInput.value = "";
}

function createTaskElement(text, completed) {
    const taskList = document.getElementById("taskList");

    let li = document.createElement("li");
    if (completed) li.classList.add("completed");

    li.innerHTML = `
        <span class="task-text">${text}</span>
        <div class="actions">
            <button class="cut-btn" onclick="cutTask(this)">Cut</button>
            <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
        </div>
    `;

    taskList.appendChild(li);
}

function cutTask(btn) {
    const li = btn.parentElement.parentElement;
    li.classList.toggle("completed");

    updateLocalStorage();
}

function deleteTask(btn) {
    const li = btn.parentElement.parentElement;
    li.remove();

    updateLocalStorage();
}

function saveTask(text, completed) {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.push({ text, completed });
    localStorage.setItem("tasks", JSON.stringify(savedTasks));
}

function updateLocalStorage() {
    const liElements = document.querySelectorAll("#taskList li");
    let updatedTasks = [];

    liElements.forEach(li => {
        updatedTasks.push({
            text: li.querySelector(".task-text").innerText,
            completed: li.classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
}
