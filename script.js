

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const remainingTasks = document.getElementById("remainingTasks");
const errorMessage = document.getElementById("errorMessage");
const clearBtn = document.getElementById("clearBtn");
const filterButtons = document.querySelectorAll(".filter-btn");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";


function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


function displayTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    filteredTasks.forEach(function (task) {

        const taskElement = document.createElement("div");
        taskElement.className = "task";

        if (task.completed) {
            taskElement.classList.add("completed");
        }

        const content = document.createElement("div");
        content.className = "task-content";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function () {
            task.completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        const text = document.createElement("span");
        text.textContent = task.text;

        content.appendChild(checkbox);
        content.appendChild(text);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Supprimer";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function () {
            tasks = tasks.filter(item => item.id !== task.id);
            saveTasks();
            displayTasks();
        });

        taskElement.appendChild(content);
        taskElement.appendChild(deleteButton);

        taskList.appendChild(taskElement);
    });


    const count = tasks.filter(task => !task.completed).length;

    remainingTasks.textContent =
        count + (count <= 1 ? " tâche restante" : " tâches restantes");
}


function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        errorMessage.textContent = "Veuillez saisir une tâche !";
        return;
    }

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    taskInput.value = "";
    errorMessage.textContent = "";

    displayTasks();
}

addBtn.addEventListener("click", addTask);


taskInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});


filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        displayTasks();
    });
});


clearBtn.addEventListener("click", function () {

    tasks = tasks.filter(task => !task.completed);

    saveTasks();

    displayTasks();
});


displayTasks();
