AOS.init();
let burgerMenu = document.querySelector(".fa-bars");
let menu = document.querySelector(".navbar");
burgerMenu.onclick = ()=>{
    menu.classList.toggle("show");
}