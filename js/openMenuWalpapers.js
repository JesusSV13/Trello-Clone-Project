//Open and close main menu
function openMenu() {
    const toolListButton = document.querySelector(".tools_List");
    const toolListOptions = document.querySelector(".tools_List_Options")

    const bootonQuitMenu = document.querySelector(".quit_Menu_Button")

    let title = document.getElementById('title_List_Options');
    let wallpaperButons = document.querySelectorAll('.option_Wallpaper');

    //Open and close main menu
    toolListButton.addEventListener("click", () => {
        toolListOptions.style.opacity = "1";
        toolListOptions.style.display = "flex";
    });

    bootonQuitMenu.addEventListener("click", () => {
        toolListOptions.style.opacity = "0";
        toolListOptions.style.display = "none";

        title.innerHTML = "Menú"

        wallpaperButons.forEach(btn => {
            btn.style.display = "none";
        });

        optionWallpaper.style.display = "flex";

        const tarjetas = optionsBlock.querySelectorAll('.structure_Tarjets_Walpaper');
        tarjetas.forEach(tarjeta => tarjeta.remove());

        optionsBlock.style.flexDirection = "column";
    });


    //Open wallpaper menu
    const optionsBlock = document.querySelector('.options');
    const optionWallpaper = document.getElementById('background_Type');

    optionWallpaper.addEventListener("click", () => {
        title.innerHTML = "Cambiar fondo";
        optionWallpaper.style.display = "none";

        wallpaperButons.forEach(btn => {
            btn.style.display = "flex";
        });
        optionsBlock.style.flexDirection = "row";
    });
}

function menuWalpaper() {
    const imgWalpaperOption = document.getElementById('wallpaperImage');
    const colorWalpaperOption = document.getElementById('wallpaperColor');
    const optionsWalpaper = document.querySelectorAll('.option_Wallpaper');

    const optionsBlock = document.querySelector('.options');
    let title = document.getElementById('title_List_Options');
    const principalTable = document.querySelector('.table_Structure');
    const logWalpaperMenu = document.getElementById('log_Walpapers');

    const colors = [
            { name: "◻", bg: "linear-gradient(to bottom right, #e6f0ff, #dbe9ff)" },
            { name: "❄️", bg: "linear-gradient(to bottom right, #007cf0, #00dfd8)" },
            { name: "🌊", bg: "linear-gradient(to bottom right, #0033cc, #0099ff)" },
            { name: "🔮", bg: "linear-gradient(to bottom right, #54428a, #9c5083)" },
            { name: "🌈", bg: "linear-gradient(to bottom right, #d16ba5, #86a8e7)" },
            { name: "🍑", bg: "linear-gradient(to bottom right, #ff6a00, #ee0979)" },
            { name: "🌸", bg: "linear-gradient(to bottom right, #ff9a9e, #fad0c4)" },
            { name: "🌎", bg: "linear-gradient(to bottom right, #43cea2, #185a9d)" },
            { name: "👽", bg: "linear-gradient(to bottom right, #2c3e50, #4ca1af)" },
            { name: "🌋", bg: "linear-gradient(to bottom right, #93291e, #ed213a)" }
        ];



    const generateStructureTarjets = (items) => {
        let structureTarjetsWalpaper = document.createElement("div");
        structureTarjetsWalpaper.classList.add("structure_Tarjets_Walpaper");

        let grid = document.createElement("div");
        grid.classList.add("principal_Tarjes");

        items.forEach(item => {
            const card = document.createElement("div");
            card.classList.add("optionW");

            card.style.background = item.bg;
            card.textContent = item.name;

            card.addEventListener("click", () => {
                principalTable.style.background = item.bg;
                logWalpaperMenu.style.background = item.bg;
            });
            
            grid.appendChild(card);
        });

        structureTarjetsWalpaper.appendChild(grid);
        return structureTarjetsWalpaper;
    };


    optionsWalpaper.forEach(btn => {

        btn.addEventListener("click", () => {
            optionsWalpaper.forEach(optionButton => optionButton.style.display = "none");

            const tarjetas = generateStructureTarjets();
            optionsBlock.appendChild(tarjetas);
        });
    });
    

    imgWalpaperOption.addEventListener("click", () => {
        title.innerHTML = "Fotos";
    });

    colorWalpaperOption.addEventListener("click", () => {

        title.innerHTML = "Colores";
        const tarjetas = generateStructureTarjets(colors);
        optionsBlock.appendChild(tarjetas);
    });
}

document.addEventListener("DOMContentLoaded", () => {
    openMenu();
    menuWalpaper();
});