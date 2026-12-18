
// =========================================
// 1. MENU DE NAVIGATION MOBILE
// =========================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// =========================================
// 2. FERMER LE MENU APRÈS UN CLIC
// =========================================

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// =========================================
// 3. FERMER LE MENU SI L'ÉCRAN S'AGRANDIT
// =========================================

window.addEventListener("resize", () => {

    if (window.innerWidth > 720) {

        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");

    }

});


// =========================================
// 4. AFFICHER L'ANNÉE ACTUELLE
// =========================================

const currentYear = document.getElementById("current-year");

currentYear.textContent = new Date().getFullYear();
