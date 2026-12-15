// MOBILE MENU

const menu = document.getElementById("menu");

const navbar = document.getElementById("navbar");

menu.addEventListener("click", function() {

    navbar.classList.toggle("active");

});


// CLOSE MENU AFTER CLICK

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

    });

});


// TYPING ANIMATION

const words = [
    "DevOps Engineer",
    "Cloud Enthusiast",
    "Linux Learner",
    "Automation Enthusiast"
];

let wordIndex = 0;

let charIndex = 0;

let deleting = false;

const typing = document.getElementById("typing");


function typeEffect() {

    const currentWord = words[wordIndex];

    if (deleting) {

        charIndex--;

    } else {

        charIndex++;

    }

    typing.textContent =
        currentWord.substring(0, charIndex);


    if (!deleting && charIndex === currentWord.length) {

        deleting = true;

        setTimeout(typeEffect, 1200);

        return;

    }

    if (deleting && charIndex === 0) {

        deleting = false;

        wordIndex = (wordIndex + 1) % words.length;

    }

    setTimeout(typeEffect, deleting ? 50 : 100);

}

typeEffect();


// CONTACT FORM

document.getElementById("contactForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const message = document.getElementById("message").value;

    const subject = encodeURIComponent(
        "Portfolio Contact - " + name
    );

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage: " + message
    );

    // Replace with your actual email address

    window.location.href =
        "mailto:yourmail@example.com?subject=" +
        subject + "&body=" + body;

});
```
