function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if(taskText === "") {
        alert("Veuillez entrer une tâche !");
        return;
    }

    let li = document.createElement("li");
    li.textContent = taskText;

    li.onclick = function() {
        li.classList.toggle("completed");
    }

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";

    deleteBtn.onclick = function(event) {
        event.stopPropagation();
        li.remove();
    }

    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}
