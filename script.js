const typingTarget = document.getElementById("typing-text");
const phrases = [
    "Java applications",
    "responsive web interfaces",
    "clean full stack solutions",
    "interactive user experiences"
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
    if (!typingTarget) return;

    const currentPhrase = phrases[phraseIndex];
    typingTarget.textContent = currentPhrase.slice(0, charIndex);

    if (!isDeleting && charIndex < currentPhrase.length) {
        charIndex += 1;
        setTimeout(typeLoop, 76);
        return;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1300);
        return;
    }

    if (isDeleting && charIndex > 0) {
        charIndex -= 1;
        setTimeout(typeLoop, 38);
        return;
    }

    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typeLoop, 260);
}

typeLoop();

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

function closeMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove("open");
    document.body.classList.remove("nav-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
}

if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");
        document.body.classList.toggle("nav-open", isOpen);
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';
    });
}

navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
});

const sections = document.querySelectorAll("main section[id]");

const navObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
            navLinks.forEach((link) => link.classList.remove("active"));
            if (activeLink) activeLink.classList.add("active");
        });
    },
    {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
    }
);

sections.forEach((section) => navObserver.observe(section));

const revealItems = document.querySelectorAll(".reveal");
const skillCards = document.querySelectorAll(".skill-card");

const revealObserver = new IntersectionObserver(
    (entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add("is-visible");

            if (entry.target.classList.contains("skill-card")) {
                const progress = entry.target.querySelector(".progress-track span");
                const value = entry.target.getAttribute("data-skill") || "0";
                if (progress) progress.style.width = `${value}%`;
            }

            observer.unobserve(entry.target);
        });
    },
    {
        threshold: 0.16
    }
);

revealItems.forEach((item) => revealObserver.observe(item));
skillCards.forEach((card) => revealObserver.observe(card));

const scrollProgress = document.querySelector(".scroll-progress");
const backToTop = document.querySelector(".back-to-top");

function updateScrollState() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

    if (scrollProgress) {
        scrollProgress.style.width = `${progress}%`;
    }

    if (backToTop) {
        backToTop.classList.toggle("visible", scrollTop > 520);
    }
}

window.addEventListener("scroll", updateScrollState, { passive: true });
window.addEventListener("resize", updateScrollState);
updateScrollState();

if (backToTop) {
    backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.querySelectorAll(".skill-card, .project-card").forEach((card) => {
        card.addEventListener("pointermove", (event) => {
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

            card.style.setProperty("--tilt-x", `${(-y * 5).toFixed(2)}deg`);
            card.style.setProperty("--tilt-y", `${(x * 5).toFixed(2)}deg`);
        });

        card.addEventListener("pointerleave", () => {
            card.style.setProperty("--tilt-x", "0deg");
            card.style.setProperty("--tilt-y", "0deg");
        });
    });
}

const projectDetails = {
    emoji: {
        title: "Emoji Game",
        tech: "Java / Web",
        description:
            "A browser-based emoji memory and matching game focused on dynamic behavior, UI feedback, and clean interaction flow.",
        bullets: [
            "Built card flipping, match tracking, reset flow, and score updates with JavaScript.",
            "Designed responsive gameplay screens using HTML and CSS for desktop and mobile devices.",
            "Used randomized board logic and animation cues to make the game feel interactive and polished."
        ],
        link: "https://github.com/pranavkulkarni007/emojigame"
    },
    pizza: {
        title: "Pizza Billing App",
        tech: "Java",
        description:
            "A Java console application that calculates itemized pizza bills based on selected pizza type, size, toppings, extras, coupons, and GST.",
        bullets: [
            "Applied object-oriented programming concepts to separate billing choices and calculation logic.",
            "Created dynamic total calculation for size, toppings, extras, coupon handling, and final bill output.",
            "Focused on readable control flow and reliable console-based user interaction."
        ],
        link: "https://github.com/pranavkulkarni007/Pizzabilling-App-using-java-"
    },
    stress: {
        title: "Stress Detection System UI",
        tech: "UI Based",
        description:
            "A polished UI concept inspired by a final-year stress detection workflow, built to communicate results, status, and user actions clearly.",
        bullets: [
            "Designed dashboard-style sections for prediction state, user inputs, and insight cards.",
            "Focused on responsive spacing, visual hierarchy, and clear presentation for a technical product.",
            "Structured the interface so it can connect cleanly to future JavaScript or backend inference logic."
        ],
        link: "https://github.com/pranavkulkarni007"
    }
};

const modal = document.getElementById("project-modal");
const modalTitle = document.getElementById("modal-title");
const modalTech = document.getElementById("modal-tech");
const modalDescription = document.getElementById("modal-description");
const modalList = document.getElementById("modal-list");
const modalLink = document.getElementById("modal-link");
const modalCloseControls = document.querySelectorAll("[data-close-modal]");
let lastFocusedElement = null;

function openProjectModal(projectKey) {
    const project = projectDetails[projectKey];
    if (!project || !modal) return;

    lastFocusedElement = document.activeElement;

    modalTitle.textContent = project.title;
    modalTech.textContent = project.tech;
    modalDescription.textContent = project.description;
    modalLink.href = project.link;
    modalList.innerHTML = "";

    project.bullets.forEach((item) => {
        const listItem = document.createElement("li");
        listItem.textContent = item;
        modalList.appendChild(listItem);
    });

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    const closeButton = modal.querySelector(".modal-close");
    if (closeButton) closeButton.focus();
}

function closeProjectModal() {
    if (!modal) return;

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
    }
}

document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => {
        openProjectModal(card.dataset.project);
    });

    card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openProjectModal(card.dataset.project);
        }
    });
});

document.querySelectorAll(".details-trigger").forEach((button) => {
    button.addEventListener("click", (event) => {
        event.stopPropagation();
        openProjectModal(button.dataset.project);
    });
});

document.querySelectorAll(".project-card a").forEach((link) => {
    link.addEventListener("click", (event) => event.stopPropagation());
});

modalCloseControls.forEach((control) => {
    control.addEventListener("click", closeProjectModal);
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal?.classList.contains("active")) {
        closeProjectModal();
    }
});

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        alert("Thank you! Your message has been submitted successfully.");
        contactForm.reset();
    });
}

const yearElement = document.getElementById("year");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}