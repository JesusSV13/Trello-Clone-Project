function createTask() {
    const taskGenerator = document.querySelectorAll(".footer_Case");
    const defaultText = "&plus; Añade una tarjeta"

    const taskStructure = (task_Id, task_Info) => `
        <div class="task">
            <input type="checkbox" name="" id="${task_Id}">
            <label for="${task_Id}">${task_Info}</label>
        </div>
    `;

    function renderizarGeneradorTareas(taskGenerator) {
        
        let defaultContent = document.createElement('div');
        defaultContent.className = "new_Target";
        defaultContent.innerHTML = defaultText;

        taskGenerator.innerHTML = "";
        taskGenerator.appendChild(defaultContent);

        taskGenerator.dataset.open = "false";
        taskGenerator.addEventListener("click", (e) => form(e, taskGenerator));
    }

    function form(e, taskGenerator) {
        e.stopPropagation();
        
        if (taskGenerator.dataset.open === "true") return;
        taskGenerator.dataset.open = "true";

        taskGenerator.classList.add("no-hover");


        const input = document.createElement("input");
        input.className = "lexend_Font newTaskTitle";
        input.type = "text";
        input.id = "newTaskTitle";
        input.placeholder = "Escribe el título de la tarjeta";

        //Creación de los botones
        const buttonsWrap = document.createElement("div");
        buttonsWrap.className = "estructure_buttons";

        //Boton para añadir listas
        const btnAdd = document.createElement("button");
        btnAdd.className = "lexend_Font addTaskBtn";
        btnAdd.textContent = "Añadir lista";

        //Boton para cancelar la creación de una lista
        const btnQuit = document.createElement("button");
        btnQuit.className = "lexend_Font deleteTaskBtn";
        btnQuit.textContent = "X";

        buttonsWrap.appendChild(btnAdd);
        buttonsWrap.appendChild(btnQuit);

        taskGenerator.innerHTML = "";
        taskGenerator.appendChild(input);
        taskGenerator.appendChild(buttonsWrap);

        btnAdd.addEventListener("click", (ev) => {
            ev.stopPropagation();

            const title = input.value.trim();
            if (title === "") return;

            let idRandomTask = "task_" + Math.floor(Math.random() * 1000000);

            const listZone = taskGenerator.closest(".case_List").querySelector(".list");
            listZone.insertAdjacentHTML("beforeend", taskStructure(idRandomTask, title));

            renderizarGeneradorTareas(taskGenerator);
            taskGenerator.classList.remove("no-hover");
        });

        //Metodo para la cancelación de creación de listas
        btnQuit.addEventListener("click", (ev) => {
            taskGenerator.classList.remove("no-hover");
            ev.stopPropagation();
            renderizarGeneradorTareas(taskGenerator);
        });

    }

    taskGenerator.forEach((footer) => renderizarGeneradorTareas(footer));
}

document.addEventListener("click", (e) => {

    const task = e.target.closest(".task");
    if (task && !e.target.matches('input[type="checkbox"]')) {
        e.stopPropagation();
        modificationTask(task);
    }
});

createTask();