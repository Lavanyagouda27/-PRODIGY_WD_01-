/* ==========================================
      NAVBAR SCROLL EFFECT
========================================== */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});


/* ==========================================
      SCROLL PROGRESS BAR
========================================== */

const progress = document.getElementById("progressBar");

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progressHeight =
        (window.pageYOffset / totalHeight) * 100;

    progress.style.width = progressHeight + "%";

});


/* ==========================================
      TYPING EFFECT
========================================== */

const words = [
    "Developer",
    "Designer",
    "Freelancer",
    "Programmer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function type() {

    const current = words[wordIndex];

    if (!deleting) {

        typing.textContent =
            current.substring(0, charIndex++);

        if (charIndex > current.length) {

            deleting = true;

            setTimeout(type, 1200);

            return;
        }

    } else {

        typing.textContent =
            current.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            wordIndex =
                (wordIndex + 1) % words.length;

        }

    }

    setTimeout(type, deleting ? 70 : 120);

}

type();


/* ==========================================
      CUSTOM CURSOR
========================================== */

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

});


/* ==========================================
      SCROLL REVEAL
========================================== */

const reveals = document.querySelectorAll(".reveal");

function revealSections() {

    reveals.forEach(section => {

        const top = section.getBoundingClientRect().top;

        if (top < window.innerHeight - 120) {

            section.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealSections);

revealSections();


/* ==========================================
      THEME TOGGLE
========================================== */

const themeBtn = document.getElementById("themeBtn");

let dark = true;

themeBtn.addEventListener("click", () => {

    if (dark) {

        document.documentElement.style.setProperty("--dark", "#f5f5f5");
        document.documentElement.style.setProperty("--light", "#111");

        document.body.style.background = "#f5f5f5";
        document.body.style.color = "#111";

        themeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {

        document.documentElement.style.setProperty("--dark", "#0B1020");
        document.documentElement.style.setProperty("--light", "#fff");

        document.body.style.background = "#0B1020";
        document.body.style.color = "#fff";

        themeBtn.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

    }

    dark = !dark;

});


/* ==========================================
      RIPPLE BUTTON
========================================== */

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const size = Math.max(
            this.clientWidth,
            this.clientHeight
        );

        circle.style.width = size + "px";
        circle.style.height = size + "px";

        circle.style.left =
            e.offsetX - size / 2 + "px";

        circle.style.top =
            e.offsetY - size / 2 + "px";

        circle.classList.add("ripple");

        this.appendChild(circle);

        setTimeout(() => {

            circle.remove();

        }, 600);

    });

});


/* ==========================================
      SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(
            this.getAttribute("href")
        ).scrollIntoView({

            behavior: "smooth"

        });

    });

});


/* ==========================================
      FLOATING PARTICLES
========================================== */

for (let i = 0; i < 35; i++) {

    const particle = document.createElement("div");

    particle.className = "particle";

    particle.style.left =
        Math.random() * 100 + "vw";

    particle.style.top =
        Math.random() * 100 + "vh";

    particle.style.animationDuration =
        (5 + Math.random() * 8) + "s";

    particle.style.opacity =
        Math.random();

    document.body.appendChild(particle);

}


/* ==========================================
      HERO CARD TILT
========================================== */

const card = document.querySelector(".glass-card");

document.addEventListener("mousemove", (e) => {

    const x = window.innerWidth / 2;
    const y = window.innerHeight / 2;

    const rotateY = (e.clientX - x) / 35;
    const rotateX = (y - e.clientY) / 35;

    card.style.transform =
        `rotateY(${rotateY}deg)
         rotateX(${rotateX}deg)`;

});


card.addEventListener("mouseleave", () => {

    card.style.transform =
        "rotateY(0deg) rotateX(0deg)";

});


/* ==========================================
      MOBILE MENU
========================================== */

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("show");

});


/* ==========================================
      ACTIVE NAV LINK
========================================== */

const sections = document.querySelectorAll("section");
const links = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    links.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });

});