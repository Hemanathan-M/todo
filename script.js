const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <div style="display:flex; align-items:center;">
                <input type="checkbox" class="checkbox" onchange="toggleTask(${index})" ${task.completed ? "checked" : ""}>
                <span class="task-text ${task.completed ? "completed" : ""}">${task.text}</span>
            </div>
            <span class="delete-btn" onclick="deleteTask(${index})">✖</span>
        `;

        taskList.appendChild(li);
    });
}

addBtn.addEventListener("click", () => {
    if (input.value.trim() === "") return;

    tasks.push({
        text: input.value.trim(),
        completed: false
    });

    input.value = "";

    saveTasks();
});

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

// Load tasks on startup
displayTasks();
