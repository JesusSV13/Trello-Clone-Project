function createCaseList() {

    let generadorLista = document.getElementById("case_Generator");
    const tableManage = document.querySelector(".tables_Manager");

    let text = "&plus; Añade otra lista";

    const structureList = (title, idRandomTask) => `
                <div class="case_List" id="${title}">
                    <div class="head_Bar_Case">
                        <p class="title_Case_List">${title}</p>

                        <div class="options_List">
                            <div class="options">➡⬅</div>
                            <div class="options">...</div>
                        </div>
                    </div>


                    <div class="list" id="list_Zone">
                    </div>

                    <div class="footer_Case">
                        <div class="new_Target"> &plus; Añade una targeta </div>
                    </div>
                </div>
    `;

    function renderizarGeneradorListasBoton() {
        generadorLista.innerHTML = text;
        generadorLista.style.backgroundColor = "";
        generadorLista.style.padding = "";
        delete generadorLista.dataset.open;
    }


    function form(e) {

        if (generadorLista.dataset.open === "true") return;
        generadorLista.dataset.open = "true";

        generadorLista.innerHTML = "";
        generadorLista.style.backgroundColor = "#101204";
        generadorLista.style.padding = "6px";


        const input = document.createElement("input");
        input.className = "lexend_Font";
        input.type = "text";
        input.id = "newListTitle";
        input.placeholder = "Escribe el título de la lista";

        //Creación de los botones
        const buttonsWrap = document.createElement("div");
        buttonsWrap.className = "estructure_buttons";

        //Boton para añadir listas
        const btnAdd = document.createElement("button");
        btnAdd.className = "lexend_Font";
        btnAdd.id = "addListBtn";
        btnAdd.textContent = "Añadir lista";

        //Boton para cancelar la creación de una lista
        const btnQuit = document.createElement("button");
        btnQuit.className = "lexend_Font";
        btnQuit.id = "deleteFuctionBtn";
        btnQuit.textContent = "X";

        buttonsWrap.appendChild(btnAdd);
        buttonsWrap.appendChild(btnQuit);
        generadorLista.appendChild(input);
        generadorLista.appendChild(buttonsWrap);

        //Metodo para la creación de lista
        btnAdd.addEventListener("click", (ev) => {
            ev.stopPropagation();

            const title = input.value.trim();
            if (title === "") return;

            let idRandomTask = "task_" + Math.floor(Math.random() * 1000000);

            const lista = document.createElement("div");
            lista.innerHTML = structureList(title, idRandomTask);
            tableManage.insertBefore(lista.firstElementChild, generadorLista);

            if (typeof createTask === "function") {
                createTask();
            }

            renderizarGeneradorListasBoton();
        });

        //Metodo para la cancelación de creación de listas
        btnQuit.addEventListener("click", (ev) => {
            ev.stopPropagation();
            renderizarGeneradorListasBoton();
        });


        generadorLista.addEventListener("click", (ev) => ev.stopPropagation(), { capture: true, once: true });

    }

    renderizarGeneradorListasBoton();

    generadorLista.addEventListener("click", form);
}


// --- Drag & Drop entre listas ---
function enableDragAndDropLists() {
    const tableManage = document.querySelector(".tables_Manager");

    //Hace que cada lista sea arrastrable
    function setDraggable() {
        const lists = document.querySelectorAll(".case_List");

        lists.forEach(list => {
            list.setAttribute("draggable", "true");

            list.addEventListener("dragstart", (e) => {
                e.dataTransfer.effectAllowed = "move";
                e.dataTransfer.setData("text/plain", list.id);
                list.classList.add("dragging");
            });

            list.addEventListener("dragend", () => {
                list.classList.remove("dragging");
            });
        });
    }

    //Detecta dónde soltar la lista
    function getDragAfterElement(container, x) {
        const draggableElements = [...container.querySelectorAll(".case_List:not(.dragging)")];
        return draggableElements.reduce(
            (closest, child) => {
                const box = child.getBoundingClientRect();
                const offset = x - box.left - box.width / 2;

                if (offset < 0 && offset > closest.offset) {
                    return { offset: offset, element: child };
                } else {
                    return closest;
                }
            },
            { offset: Number.NEGATIVE_INFINITY }
        ).element;
    }

    tableManage.addEventListener("dragover", (e) => {
        e.preventDefault();
        const dragging = document.querySelector(".dragging");
        const afterElement = getDragAfterElement(tableManage, e.clientX);

        //Evita insertar antes del generador
        const generator = document.querySelector("#case_Generator");

        if (afterElement == null || afterElement === generator) {
            tableManage.insertBefore(dragging, generator);
        } else {
            tableManage.insertBefore(dragging, afterElement);
        }
    });

    //Aplicar la funcionalidad a listas nuevas
    setDraggable();

    //Observa si se agregan listas dinámicamente
    const observer = new MutationObserver(setDraggable);
    observer.observe(tableManage, { childList: true });
}



createCaseList();
enableDragAndDropLists();