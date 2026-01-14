document.addEventListener("DOMContentLoaded", function () {

    const taskInput = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const taskList = document.getElementById("taskList");

    addBtn.addEventListener("click", function () {
        const text = taskInput.value.trim();

        if (text === "") {
            alert("Enter a task");
            return;
        }

        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";

        const span = document.createElement("span");
        span.textContent = text;

        span.addEventListener("click", function () {
            span.classList.toggle("completed");
        });

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.className = "btn btn-danger btn-sm";

        delBtn.addEventListener("click", function () {
            li.remove();
        });

        li.appendChild(span);
        li.appendChild(delBtn);
        taskList.appendChild(li);

        taskInput.value = "";
    });

});
