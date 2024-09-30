const dropdownBtn = document.querySelector(".dropdown-btn");
const submenu = document.querySelector(".sub-menu");

dropdownBtn.addEventListener("click", function() {
    submenu.classList.toggle("show"); 
});
