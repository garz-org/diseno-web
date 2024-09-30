// START SUBMENU HANDLING

const dropdownBtn = document.querySelector(".dropdown-btn");
const submenu = document.querySelector(".sub-menu");


dropdownBtn.addEventListener("click", function () {
    submenu.classList.toggle("show");
    dropdownBtn.classList.toggle("rotate");

    if (sidebar.classList.contains("close")) {
        sidebar.classList.toggle("close");
        dropdownBtn.classList.toggle("rotate");
    }

});

// END SUBMENU HANDLING

const toggleBtn = document.querySelector("#toggle-btn");
const sidebar = document.querySelector("#sidebar");

toggleBtn.addEventListener("click", function () {
    sidebar.classList.toggle("close")
    toggleBtn.classList.toggle("rotate");

    if (submenu.classList.contains("show")) {
        submenu.classList.toggle("show");
    }
});