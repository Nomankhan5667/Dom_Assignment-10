const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const list = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

addBtn.addEventListener("click", addTask);

clearBtn.addEventListener("click", () => {
    tasks = [];
    saveTasks();
    renderTasks();
});

function addTask(){

    const text = input.value.trim();

    if(text === "") return;

    const task = {
        id: Date.now(),
        text: text,
        completed:false
    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    input.value="";
}

function renderTasks(){

    list.innerHTML="";

    tasks.forEach(task => {

        const li = document.createElement("li");

        if(task.completed){
            li.classList.add("completed");
        }

        const span = document.createElement("span");
        span.textContent = task.text;

        span.addEventListener("click", () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        });

        const btnBox = document.createElement("div");
        btnBox.className = "task-buttons";

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", () => {
            const newText = prompt("Edit Task", task.text);
            if(newText){
                task.text = newText;
                saveTasks();
                renderTasks();
            }
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks();
        });

        btnBox.appendChild(editBtn);
        btnBox.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(btnBox);

        list.appendChild(li);

    });
}

function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}