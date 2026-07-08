/* ==========================================
   AOS INITIALIZE
========================================== */

AOS.init({
    duration: 1000,
    once: true
});


/* ==========================================
   SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});


/* ==========================================
   HEADER SHADOW
========================================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.boxShadow = "0 0 30px rgba(0,247,255,.35)";

    } else {

        header.style.boxShadow = "none";

    }

});


/* ==========================================
   COUNTER
========================================== */

const counters = document.querySelectorAll(".counter");

const speed = 150;

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;

        const target = +counter.dataset.target;

        let count = 0;

        const update = () => {

            const increment = Math.ceil(target / speed);

            count += increment;

            if (count < target) {

                counter.innerText = count;

                requestAnimationFrame(update);

            } else {

                counter.innerText = target;

            }

        };

        update();

        observer.unobserve(counter);

    });

}, {

    threshold: 0.5

});

counters.forEach(counter => {

    observer.observe(counter);

});


/* ==========================================
   HERO TYPING EFFECT
========================================== */

const heroTitle = document.querySelector(".hero-left span");

const words = [

    "CYBORG",

    "AI",

    "ROBOTICS",

    "THE FUTURE"

];

let wordIndex = 0;

setInterval(() => {

    wordIndex++;

    if (wordIndex >= words.length) {

        wordIndex = 0;

    }

    heroTitle.textContent = words[wordIndex];

}, 2500);


/* ==========================================
   FLOATING PARTICLES
========================================== */

for (let i = 0; i < 35; i++) {

    const particle = document.createElement("div");

    particle.classList.add("particle");

    particle.style.left = Math.random() * 100 + "vw";

    particle.style.width = Math.random() * 5 + 3 + "px";

    particle.style.height = particle.style.width;

    particle.style.animationDuration = (6 + Math.random() * 8) + "s";

    particle.style.animationDelay = Math.random() * 5 + "s";

    document.body.appendChild(particle);

}


/* ==========================================
   BUTTON RIPPLE EFFECT
========================================== */

const buttons = document.querySelectorAll(".btn,.nav-btn");

buttons.forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-5px) scale(1.03)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0px) scale(1)";

    });

});


/* ==========================================
   IMAGE FLOAT
========================================== */

const heroImage = document.querySelector(".hero-right img");

window.addEventListener("mousemove", (e) => {

    if (!heroImage) return;

    const x = (window.innerWidth / 2 - e.clientX) / 60;

    const y = (window.innerHeight / 2 - e.clientY) / 60;

    heroImage.style.transform =
        `translate(${x}px, ${y}px)`;

});


/* ==========================================
   CONSOLE MESSAGE
========================================== */

console.log("%cCYBER-X LOADED",
"color:cyan;font-size:18px;font-weight:bold;");