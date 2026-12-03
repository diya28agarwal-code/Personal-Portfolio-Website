// ==================================
// 1. MOBILE NAVIGATION MENU
// ==================================

let menuToggle = document.getElementById("menuToggle");

let navLinks = document.getElementById("navLinks");


// Open and close menu

menuToggle.addEventListener("click", function () {

    let isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    if (isOpen) {

        menuToggle.innerHTML =
            '<i class="fa-solid fa-xmark"></i>';

    } else {

        menuToggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    }

});


// Close menu after clicking a link

let links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    });

});


// Close menu when switching to desktop screen

window.addEventListener("resize", function () {

    if (window.innerWidth > 768) {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    }

});


// ==================================
// 2. CONTACT FORM
// ==================================

let contactForm = document.getElementById("contactForm");

let formMessage = document.getElementById("formMessage");


contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Check form validation

    if (!contactForm.checkValidity()) {

        contactForm.reportValidity();

        return;

    }

    let name = document.getElementById("name").value.trim();


    // Display success message

    formMessage.innerText =
        "Thank you, " + name + "! Your message has been received.";

    formMessage.style.color = "green";


    // Clear form fields

    contactForm.reset();

});


// ==================================
// 3. CURRENT YEAR
// ==================================

let currentYear = document.getElementById("currentYear");

currentYear.innerText = new Date().getFullYear();