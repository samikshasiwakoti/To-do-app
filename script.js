const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");

button.addEventListener("click", function () {

    const task = input.value;

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.classList.add("task-item");

    const span = document.createElement("span");
    span.textContent = task;
    span.classList.add("task-text");

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("action-btn");

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("action-btn");

    const btnContainer = document.createElement("div");
    btnContainer.classList.add("btn-container");

    btnContainer.appendChild(editBtn);
    btnContainer.appendChild(deleteBtn);

    editBtn.addEventListener("click", function () {
        const newtask = prompt("Edit task:", span.textContent);

        if (newtask !== null && newtask.trim() !== "") {
            span.textContent = newtask;
        }
    });

    deleteBtn.addEventListener("click", function () {
        list.removeChild(li);
    });

    li.appendChild(span);
    li.appendChild(btnContainer);

    list.appendChild(li);

    input.value = "";
});