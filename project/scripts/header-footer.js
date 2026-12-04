const currYear = document.querySelector(".currYear");
const menu = document.querySelector(".menu");
const hamburger = document.querySelector(".hamburger-menu")

currYear.textContent = new Date().getFullYear();

hamburger.addEventListener("click", function(){
    hamburger.classList.toggle("show");
    menu.classList.toggle("show");
});