const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function() {
    navbar.classList.toggle("open");

    if (navbar.classList.contains("open")) {
        menuBtn.innerHTML = "✕";
    } else {
        menuBtn.innerHTML = "☰";
    }
});

// Close menu after clicking a navigation link
const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navbar.classList.remove("open");
        menuBtn.innerHTML = "☰";
    });
});

// Automatic current year
const year = document.getElementById("year");

year.textContent = new Date().getFullYear();