function modificationTask(task) {

    const check = task.querySelector('input[type="checkbox"]');
    const label = task.querySelector('label');

    const idTask = label.getAttribute("for");
    const idCheckTask = check.id;

    let structure = `
                    <div class="task_Edit_screen lexend_Font">
                    <div class="fuctional_task_Edit_Table">
                        
                        <div class="header_Edit_Task_Table lexend_Font">
                            <input id="menuEditTask" type="button" value="X">
                        </div>

                        <div class="central_Structure">
                            <div class="principal_Function">
                                <input type="checkbox" name="" id="${idCheckTask}" ${check.checked ? "checked" : ""}>
                                <input type="text" name="" id="${idTask}" value="${label.textContent}">
                            </div>
                        </div>

                    </div>
                </div>`;



    const tableStructure = document.querySelector(".table_Structure");
    tableStructure.insertAdjacentHTML("beforeend", structure);


    const editScreen = document.querySelector(".task_Edit_screen");
    const closeBtn = editScreen.querySelector("#menuEditTask");

    closeBtn.addEventListener("click", () => {
        editScreen.remove();
    });

    const inputText = editScreen.querySelector(`input[type="text"]`);
    const inputCheck = editScreen.querySelector(`input[type="checkbox"]`);

    inputText.addEventListener("input", () => {
        label.textContent = inputText.value;
    });

    inputCheck.addEventListener("change", () => {
        check.checked = inputCheck.checked;
    });


}