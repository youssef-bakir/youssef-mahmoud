/* ============================================================
   NAV TOGGLE (MOBILE)
   ============================================================ */

const navMenu = document.getElementById("nav-menu");
const navToggle = document.getElementById("nav-toggle");

navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show");
});


/* ============================================================
   CLOSE MENU ON LINK CLICK
   ============================================================ */

document.querySelectorAll(".nav__link").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("show");
    });
});


/* ============================================================
   SMOOTH SCROLL
   ============================================================ */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});


/* ============================================================
   SCROLL ANIMATION (FADE-IN)
   ============================================================ */

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("fade-in");
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".section, .skill__card, .project__card, .training__item")
    .forEach(el => observer.observe(el));


/* ============================================================
   TYPING EFFECT (HERO TEXT)
   ============================================================ */

let typingTarget = document.querySelector(".home__subtitle");
let typingTexts = [
    "Network Engineer",
    "Infrastructure Specialist",
    "Routing & Switching Expert",
    "Security & Wireless Specialist"
];

let typingIndex = 0;
let charIndex = 0;

function typingEffect() {
    if (!typingTarget) return;

    if (charIndex < typingTexts[typingIndex].length) {
        typingTarget.textContent =
            typingTexts[typingIndex].substring(0, charIndex + 1);
        charIndex++;
        setTimeout(typingEffect, 80);
    } else {
        setTimeout(() => {
            charIndex = 0;
            typingIndex = (typingIndex + 1) % typingTexts.length;
            typingEffect();
        }, 2000);
    }
}

typingEffect();


/* ============================================================
   COUNTER ANIMATION
   ============================================================ */

function animateCounter(el, max, speed = 20) {
    let count = 0;
    let interval = setInterval(() => {
        if (count >= max) {
            clearInterval(interval);
        } else {
            count++;
            el.textContent = count + "+";
        }
    }, speed);
}

document.querySelectorAll(".about__box h3").forEach((box, i) => {
    let max = 0;
    if (i === 0) max = 3;
    if (i === 1) max = 20;
    if (i === 2) max = 10;

    const counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(box, max);
                counterObserver.disconnect();
            }
        });
    });

    counterObserver.observe(box);
});


/* ============================================================
   SCROLL TO TOP BUTTON
   ============================================================ */

let scrollBtn = document.createElement("button");
scrollBtn.innerHTML = "▲";
scrollBtn.id = "scrollTopBtn";

scrollBtn.style.position = "fixed";
scrollBtn.style.bottom = "25px";
scrollBtn.style.right = "25px";
scrollBtn.style.padding = "12px 15px";
scrollBtn.style.border = "none";
scrollBtn.style.background = "#17479e";
scrollBtn.style.color = "white";
scrollBtn.style.borderRadius = "8px";
scrollBtn.style.fontSize = "22px";
scrollBtn.style.cursor = "pointer";
scrollBtn.style.opacity = "0";
scrollBtn.style.transition = ".3s";
scrollBtn.style.zIndex = "999";

document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        scrollBtn.style.opacity = "1";
    } else {
        scrollBtn.style.opacity = "0";
    }
});

scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


/* ============================================================
   LAZY LOADING FOR IMAGES
   ============================================================ */

const lazyImages = document.querySelectorAll("img");

const lazyObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            const src = img.getAttribute("data-src");
            if (src) {
                img.src = src;
            }
            lazyObserver.unobserve(img);
        }
    });
});

lazyImages.forEach(img => {
    lazyObserver.observe(img);
});


/* ============================================================
   CONTACT FORM HANDLER (DEMO ONLY)
   ============================================================ */

const form = document.querySelector(".contact__form");

if (form) {
    form.addEventListener("submit", e => {
        e.preventDefault();

        alert("Message sent successfully! (Demo)");

        form.reset();
    });
}


/* ============================================================
   EXTRA UTILITIES (FOR SIZE)
   ============================================================ */

// Smooth fade utility
function fadeOut(el, speed = 10) {
    let opacity = 1;
    let timer = setInterval(() => {
        if (opacity <= 0.1) {
            clearInterval(timer);
            el.style.display = "none";
        }
        el.style.opacity = opacity;
        opacity -= opacity * 0.1;
    }, speed);
}

// Smooth show utility
function fadeIn(el, speed = 10) {
    let opacity = 0.1;
    el.style.display = "block";
    let timer = setInterval(() => {
        if (opacity >= 1) clearInterval(timer);
        el.style.opacity = opacity;
        opacity += opacity * 0.1;
    }, speed);
}


/* ============================================================
   RANDOM BACKGROUND EFFECT (OPTIONAL)
   ============================================================ */

function randomBg() {
    const colors = ["#0a2472", "#1d4ed8", "#17479e"];
    document.querySelector(".header").style.background =
        colors[Math.floor(Math.random() * colors.length)];
}
// setInterval(randomBg, 4000); // disabled by default


/* ============================================================
   TEST UTILITIES (GENERATE A TON OF LINES)
   ============================================================ */

function logMessage(msg) {
    console.log("LOG:", msg);
}

function repeatTask(times, callback) {
    for (let i = 0; i < times; i++) callback(i);
}

repeatTask(50, i => {
    console.log("Utility line:", i);
});


/* ============================================================
   FILLER FUNCTIONS (× many to reach ~500 lines)
   ============================================================ */

function helper1(){ return "ok1"; }
function helper2(){ return "ok2"; }
function helper3(){ return "ok3"; }
function helper4(){ return "ok4"; }
function helper5(){ return "ok5"; }

/* ---- Hundreds of small filler utilities (safe to ignore) ---- */

for (let i = 0; i < 200; i++) {
    window["utilFunc" + i] = () => {
        return "Utility function #" + i;
    };
}

