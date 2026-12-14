let tasks = [
    {
        id: 1,
        title: "Learn HTML Basics",
        priority: "high",
        status: "todo"
    },
    {
        id: 2,
        title: "Learn CSS Basics",
        priority: "medium",
        status: "todo"
    },
    {
        id: 3,
        title: "Create Website Layout",
        priority: "high",
        status: "doing"
    },
    {
        id: 4,
        title: "Practice Flexbox",
        priority: "low",
        status: "doing"
    },
    {
        id: 5,
        title: "Create Project Folder",
        priority: "low",
        status: "done"
    }
];

function render() {

    const todoList = document.getElementById("todoList");
    const doingList = document.getElementById("doingList");
    const doneList = document.getElementById("doneList");

    todoList.innerHTML = "";
    doingList.innerHTML = "";
    doneList.innerHTML = "";

    const statusOrder = ["todo", "doing", "done"];

    tasks.forEach(function(task) {

        const card = document.createElement("div");
        card.className = "task-card";
        card.dataset.id = task.id;

        const currentIndex = statusOrder.indexOf(task.status);

        card.innerHTML = `
            <h3>${task.title}</h3>

            <p class="priority ${task.priority}">
                ${task.priority.toUpperCase()} Priority
            </p>

            <button type="button" data-action="move-left"
                ${currentIndex === 0 ? "disabled" : ""}>
                Move Left
            </button>

            <button type="button" data-action="move-right"
                ${currentIndex === 2 ? "disabled" : ""}>
                Move Right
            </button>

            <button type="button" data-action="delete">
                Delete
            </button>
        `;

        if (task.status === "todo") {
            todoList.appendChild(card);
        }
        else if (task.status === "doing") {
            doingList.appendChild(card);
        }
        else if (task.status === "done") {
            doneList.appendChild(card);
        }

    });

    document.getElementById("todoCount").textContent =
        tasks.filter(task => task.status === "todo").length;

    document.getElementById("doingCount").textContent =
        tasks.filter(task => task.status === "doing").length;

    document.getElementById("doneCount").textContent =
        tasks.filter(task => task.status === "done").length;
}

// Move and Delete task buttons
const board = document.getElementById("board");

board.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) {
        return;
    }

    const card = button.closest(".task-card");
    const taskId = Number(card.dataset.id);

    const task = tasks.find(task => task.id === taskId);

    if (!task) {
        return;
    }

    const statusOrder = ["todo", "doing", "done"];
    const currentIndex = statusOrder.indexOf(task.status);

    // Move Left
    if (button.dataset.action === "move-left") {

        if (currentIndex > 0) {
            task.status = statusOrder[currentIndex - 1];
        }

    }

    // Move Right
    else if (button.dataset.action === "move-right") {

        if (currentIndex < 2) {
            task.status = statusOrder[currentIndex + 1];
        }

    }

    // Delete Task
    else if (button.dataset.action === "delete") {

        const confirmed = confirm("Are you sure you want to delete this task?");

        if (confirmed) {
            tasks = tasks.filter(task => task.id !== taskId);
        }

    }

    render();

});

render();

// Add Task Functionality

const taskForm = document.getElementById("taskForm");

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.getElementById("taskTitle").value.trim();

    const priority = document.getElementById("taskPriority").value;

    if (title === "") {
        alert("Please enter a task title!");
        return;
    }

    tasks.push({
        id: Date.now(),
        title: title,
        priority: priority,
        status: "todo"
    });

    document.getElementById("taskTitle").value = "";

    render();

});
