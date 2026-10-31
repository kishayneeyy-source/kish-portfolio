
/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';

});


// Close mobile menu after clicking a link

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';

    });

});


/* =========================================
   2. TYPING ANIMATION
========================================= */

const typingText = document.getElementById("typing-text");

const professions = [
    "IT Student",
    "Web Developer",
    "Python Developer",
    "Aspiring Software Developer"
];

let professionIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    const currentProfession = professions[professionIndex];

    if (!deleting) {

        typingText.textContent =
            currentProfession.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentProfession.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    } else {

        typingText.textContent =
            currentProfession.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            professionIndex =
                (professionIndex + 1) % professions.length;

        }

    }

    setTimeout(typeEffect, deleting ? 45 : 90);

}

typeEffect();


/* =========================================
   3. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});


revealElements.forEach(element => {

    observer.observe(element);

});


/* =========================================
   4. ACTIVE NAVIGATION LINK
========================================= */

const sections = document.querySelectorAll("section[id]");

const navigationLinks = document.querySelectorAll(".nav-link");

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navigationLinks.forEach(link => {

                link.classList.remove("active");

                if (
                    link.getAttribute("href") ===
                    "#" + entry.target.id
                ) {

                    link.classList.add("active");

                }

            });

        }

    });

}, {
    rootMargin: "-30% 0px -60% 0px"
});


sections.forEach(section => {

    sectionObserver.observe(section);

});


/* =========================================
   5. PROJECT FILTERING
========================================= */

const filterButtons = document.querySelectorAll(".filter-btn");

const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const selectedFilter = button.dataset.filter;

        projectCards.forEach(card => {

            const category = card.dataset.category;

            const shouldShow =
                selectedFilter === "all" ||
                selectedFilter === category;

            if (shouldShow) {

                card.classList.remove("hidden");

                card.animate(
                    [
                        {
                            opacity: 0,
                            transform: "translateY(15px)"
                        },
                        {
                            opacity: 1,
                            transform: "translateY(0)"
                        }
                    ],
                    {
                        duration: 350,
                        easing: "ease-out"
                    }
                );

            } else {

                card.classList.add("hidden");

            }

        });

    });

});


/* =========================================
   6. PROJECT DETAILS MODAL
========================================= */

const projectModal = document.getElementById("project-modal");

const modalClose = document.getElementById("modal-close");

const modalTitle = document.getElementById("modal-title");

const modalDescription = document.getElementById("modal-description");

const modalTech = document.getElementById("modal-tech");

const modalImage = document.getElementById("modal-image");

const modalGithub = document.getElementById("modal-github");

let lastFocusedElement = null;


function openProjectModal(card) {

    lastFocusedElement = document.activeElement;

    const title = card.dataset.title;

    const description = card.dataset.description;

    const technologies = card.dataset.tech.split(",");

    const image = card.dataset.image;

    const github = card.dataset.github;


    // Project information

    modalTitle.textContent = title;

    modalDescription.textContent = description;


    // Project image

    modalImage.src = image;

    modalImage.alt = title;

    modalImage.style.display = "block";

    modalImage.onerror = () => {

        modalImage.style.display = "none";

    };


    // Technology tags

    modalTech.innerHTML = "";

    technologies.forEach(technology => {

        const tag = document.createElement("span");

        tag.textContent = technology.trim();

        modalTech.appendChild(tag);

    });


    // GitHub button

    if (github && github.trim() !== "") {

        modalGithub.href = github;

        modalGithub.style.display = "inline-flex";

    } else {

        modalGithub.removeAttribute("href");

        modalGithub.style.display = "none";

    }


    // Show modal

    projectModal.classList.add("show");

    projectModal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    modalClose.focus();

}


// Open project modal

document.querySelectorAll(".project-details-btn").forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".project-card");

        openProjectModal(card);

    });

});


// Close modal

function closeProjectModal() {

    projectModal.classList.remove("show");

    projectModal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (lastFocusedElement) {

        lastFocusedElement.focus();

    }

}


// Close button

modalClose.addEventListener("click", closeProjectModal);


// Close when clicking outside modal

projectModal.addEventListener("click", event => {

    if (event.target === projectModal) {

        closeProjectModal();

    }

});


// Close using Escape key

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        projectModal.classList.contains("show")
    ) {

        closeProjectModal();

    }

});


/* =========================================
   7. AUTOMATIC COPYRIGHT YEAR
========================================= */

document.getElementById("year").textContent =
    new Date().getFullYear();
