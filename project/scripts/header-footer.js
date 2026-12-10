const currYear = document.querySelector(".currYear");
const menu = document.querySelector(".menu");
const hamburger = document.querySelector(".hamburger-menu")

currYear.textContent = new Date().getFullYear();

hamburger.addEventListener("click", function(){
    hamburger.classList.toggle("show");
    menu.classList.toggle("show");
});
let ol = document.createElement("ol");
let list = ["Claude", "ChatGpt", "Google", "And other sources"];
list.forEach(l=>{
    let li = document.createElement("li");
    li.textContent = l;
    ol.append(li);
})
let strong = document.createElement("strong");
strong.textContent = "Sites used to generate items in this program are:";
let div = document.createElement("div");
div.append(strong, ol);
document.querySelector("footer").prepend(div);