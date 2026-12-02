
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

const starContainer = document.getElementById("star-container");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (starContainer && !prefersReducedMotion) {
    const starCount = window.innerWidth < 768 ? 22 : 40;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement("span");
        star.classList.add("star");

        const size = (Math.random() * 3 + 1.5).toFixed(1);
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.top = `${(Math.random() * 100).toFixed(2)}%`;
        star.style.left = `${(Math.random() * 100).toFixed(2)}%`;
        star.style.setProperty("--twinkle-duration", `${(Math.random() * 3 + 2.5).toFixed(1)}s`);
        star.style.setProperty("--twinkle-delay", `${(Math.random() * 4).toFixed(1)}s`);

        starContainer.appendChild(star);
    }
}

const targets = document.querySelectorAll(".section, .project-card, .skill-card");
targets.forEach((el) => el.classList.add("reveal-on-scroll"));

if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
} else {
    targets.forEach((el) => el.classList.add("is-visible"));
}

const preloader = document.getElementById("preloader");

function hidePreloader() {
    if (!preloader || preloader.classList.contains("is-hidden")) return;
    preloader.classList.add("is-hidden");
    setTimeout(() => {
        preloader.remove();
    }, 550);
}

window.addEventListener("load", () => {
    setTimeout(hidePreloader, 500);
});

setTimeout(hidePreloader, 2500);
