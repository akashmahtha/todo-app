document.addEventListener("DOMContentLoaded", function () {

    let inputField = document.getElementById("inputField");
    let addBtn = document.getElementById("addBtn");
    let taskList = document.getElementById("taskList");

    let allTasks = [];


    function liCreation(taskObj, index) {

        // let li = document.createElement("li");
        li.textContent = taskObj.task;

   
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        li.appendChild(deleteBtn);

        deleteBtn.addEventListener("click", function () {
            allTasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(allTasks));
            renderTasks();
        });

        
        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        li.appendChild(editBtn);

        editBtn.addEventListener("click", function () {

            let updatedTask = prompt("Edit your task:", taskObj.task);

            if (updatedTask !== null && updatedTask.trim() !== "") {
                allTasks[index].task = updatedTask;
                localStorage.setItem("tasks", JSON.stringify(allTasks));
                renderTasks();
            }
        });

        taskList.appendChild(li);
    }

   
    function renderTasks() {
        taskList.innerHTML = "";

        allTasks.forEach(function (taskObj, index) {
            liCreation(taskObj, index);
        });
    }


    let storedTasks = localStorage.getItem("tasks");

    if (storedTasks) {
        allTasks = JSON.parse(storedTasks);
    }

    renderTasks();

  
    addBtn.addEventListener("click", function () {

        let task = inputField.value;

        if (task.trim() === "") {
            alert("Please enter a valid task.");
            return;
        }

        let objectTask = {
            task: task,
            isCompleted: false
        };

        allTasks.push(objectTask);

        localStorage.setItem("tasks", JSON.stringify(allTasks));

        inputField.value = "";

        renderTasks();
    });

});