// MENU TOGGLE
const menuToggle = document.getElementById("menuToggle");
   const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");
});

// DARK MODE TOGGLE
const themeToggle = document.getElementById("themeToggle");

        themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    themeToggle.innerHTML =
        document.body.classList.contains("dark")
             ? '<i class="fas fa-sun"></i>'
        : '<i class="fas fa-moon"></i>';
});










//LOGIN PAGE SCRIPT


const tiger = document.querySelector(".tiger");
const heroes = document.querySelectorAll(".elephant, .giraffe");
const forms = document.querySelectorAll(".monkey, .panda");

function toggleView(){
    tiger.classList.toggle("signin");
    heroes.forEach(h=>h.classList.toggle("active"));
    forms.forEach(f=>f.classList.toggle("active"));
}







