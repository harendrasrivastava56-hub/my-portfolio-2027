
// Portfolio loaded message
console.log("Siddhi's Portfolio Loaded Successfully!");

// Navigation link click
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log("Navigation:", link.textContent);

    });

});

// Welcome message
window.addEventListener("load", function() {

    console.log("Welcome to Siddhi's Portfolio!");

});
