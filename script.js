
// Portfolio JavaScript

// Smooth navigation
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function() {
        console.log('Navigation:', this.textContent);
    });
});

// Contact button interaction
const contactButtons = document.querySelectorAll(
    '.nav-btn, .contact .primary-btn'
);

contactButtons.forEach(button => {
    button.addEventListener('click', function() {
        console.log('Contact button clicked!');
    });
});

// Footer year update
const yearElement = document.querySelector('#year');

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

console.log('Aditya Portfolio Loaded Successfully!');

// Mobile Navigation
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".navbar nav");

if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("active");
    });
}

// Close menu after clicking a link
document.querySelectorAll(".navbar nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav?.classList.remove("active");
    });
});