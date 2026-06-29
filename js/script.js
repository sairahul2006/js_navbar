const menuOpen = document.querySelector(".menu_open");
const menuClose = document.querySelector(".menu_close");
const links = document.querySelector(".links");

menuOpen.addEventListener("click", () => {
    links.classList.add("active");
});

menuClose.addEventListener("click", () => {
    links.classList.remove("active");
});