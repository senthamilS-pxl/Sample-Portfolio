
/* =========================================
   SENTHAMIL — PORTFOLIO INTERACTIONS
========================================= */

document.documentElement.classList.add("js-ready");


/* =========================================
   1. PROJECT CASE STUDY CONTENT
========================================= */

const projects = {

    trackeazee: {
        title: "TrackEazee",
        category: "PRODUCT DESIGN / UX RESEARCH",

        summary:
            "A mobility-focused digital concept designed to help people make more informed travel decisions around railway level crossings.",

        details: [
            {
                heading: "The Challenge",
                text:
                    "Railway level-crossing delays can interrupt everyday commutes and create uncertainty for students, commuters and emergency vehicle drivers. The challenge was to explore how digital information could make these journeys more predictable."
            },
            {
                heading: "Research",
                text:
                    "The research included 84 survey responses and 4 interviews. The exploration considered different commuter situations, travel uncertainty and the need for accessible crossing information."
            },
            {
                heading: "The Solution",
                text:
                    "TrackEazee explores a mobile experience with live crossing status, gate opening and closing information, route tracking and emergency notifications."
            },
            {
                heading: "Design Focus",
                text:
                    "Information hierarchy, map-based interaction, visual status indicators, route discovery and reducing uncertainty during travel."
            }
        ],

        note:
            "Case-study tip: Add your actual user research analysis, personas, journey maps, information architecture, wireframes, final screens and usability-testing evidence here."
    },


    resusculpt: {
        title: "ResuSculpt",
        category: "PRODUCT DESIGN / AI CONCEPT",

        summary:
            "A resume-building product concept that explores how guided editing and intelligent suggestions can make resume creation more approachable.",

        details: [
            {
                heading: "The Challenge",
                text:
                    "Creating a strong resume can be confusing, especially when people are unsure how to present their skills, structure their experience and tailor content for different opportunities."
            },
            {
                heading: "The Opportunity",
                text:
                    "Explore a guided experience that brings resume creation, content improvement and feedback into one understandable workflow."
            },
            {
                heading: "The Solution",
                text:
                    "ResuSculpt explores resume import, editable templates, AI-assisted writing suggestions, resume scoring and a streamlined resume-building flow."
            },
            {
                heading: "Design Focus",
                text:
                    "Content hierarchy, readable typography, user guidance, feedback visibility and reducing friction in a document-heavy workflow."
            }
        ],

        note:
            "Case-study tip: Include your actual resume-building user flow, ATS-related design considerations, component system and prototype interactions."
    },


    handover: {
        title: "The Graceful Handover",
        category: "MA THESIS / HCI / UX RESEARCH",

        summary:
            "An Android interaction concept exploring how adults in Tamil Nadu can maintain personal privacy when sharing their smartphones with family members.",

        details: [
            {
                heading: "The Problem Space",
                text:
                    "Personal smartphones often become shared household devices. A simple act of handing over a phone can create questions around personal content, access and privacy."
            },
            {
                heading: "Research Direction",
                text:
                    "The project explores phone-sharing behaviour, family expectations, privacy boundaries and the circumstances in which people hand their devices to others."
            },
            {
                heading: "The Concept",
                text:
                    "A proposed Android OS-level handover experience that allows the owner to choose an appropriate access mode before another person uses the device."
            },
            {
                heading: "Design Focus",
                text:
                    "Consent, accessibility, interaction clarity, trust, context-aware access and familiar Android interaction patterns."
            }
        ],

        note:
            "This is a thesis concept represented through an interactive Figma prototype. Clearly distinguish proposed functionality from features already available in Android."
    },


    audits: {
        title: "UX Audit Lab",
        category: "UX AUDIT / DESIGN EXPLORATIONS",

        summary:
            "A collection of interface evaluations and redesign explorations focused on improving the usability and clarity of everyday digital products.",

        details: [
            {
                heading: "Exploration",
                text:
                    "This space brings together selected interface audit and redesign work, including TNSTC, BSNL Selfcare and Mani Maligai."
            },
            {
                heading: "Evaluation",
                text:
                    "Explore interface consistency, navigation, information hierarchy, usability heuristics and opportunities to reduce user friction."
            },
            {
                heading: "Design Approach",
                text:
                    "Understand the existing experience, identify opportunities for improvement, prioritise issues and explore alternative interface solutions."
            },
            {
                heading: "Learning",
                text:
                    "These explorations help develop an understanding of how small interaction and interface decisions influence the overall experience."
            }
        ],

        note:
            "Case-study tip: Add screenshots of the original interface, annotated findings, issue severity, recommendations and your redesigned screens."
    }

};


/* =========================================
   2. PROJECT FILTER
========================================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const selectedFilter = button.dataset.filter;

        // Update active filter
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Filter projects
        projectCards.forEach(card => {

            const categories = card.dataset.category.split(" ");

            const shouldShow =
                selectedFilter === "all" ||
                categories.includes(selectedFilter);

            card.classList.toggle("is-hidden", !shouldShow);

        });

    });

});


/* =========================================
   3. PROJECT CASE STUDY DIALOG
========================================= */

const projectDialog = document.getElementById("projectDialog");
const dialogContent = document.getElementById("dialogContent");
const dialogClose = document.getElementById("dialogClose");
const dialogFooterClose = document.getElementById("dialogFooterClose");

const projectButtons = document.querySelectorAll(".project-open");


function openProject(projectId) {

    const project = projects[projectId];

    if (!project) {
        return;
    }

    const detailsHTML = project.details.map(item => {

        return `
            <div class="dialog-detail">

                <h3>${item.heading}</h3>

                <p>${item.text}</p>

            </div>
        `;

    }).join("");


    dialogContent.innerHTML = `

        <div class="dialog-category">
            ${project.category}
        </div>

        <h2>${project.title}</h2>

        <p class="dialog-summary">
            ${project.summary}
        </p>

        <div class="dialog-details">

            ${detailsHTML}

        </div>

        <div class="dialog-note">

            <strong>PORTFOLIO NOTE</strong><br><br>

            ${project.note}

        </div>

    `;


    projectDialog.showModal();

    document.body.style.overflow = "hidden";

}


projectButtons.forEach(button => {

    button.addEventListener("click", () => {

        const projectId = button.dataset.project;

        openProject(projectId);

    });

});


function closeProject() {

    if (projectDialog.open) {
        projectDialog.close();
    }

}


dialogClose.addEventListener("click", closeProject);

dialogFooterClose.addEventListener("click", closeProject);


projectDialog.addEventListener("click", event => {

    if (event.target === projectDialog) {
        closeProject();
    }

});


projectDialog.addEventListener("close", () => {

    document.body.style.overflow = "";

});


/* =========================================
   4. DARK / LIGHT THEME
========================================= */

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {

    document.documentElement.dataset.theme = "light";
    themeToggle.textContent = "☾";

}


themeToggle.addEventListener("click", () => {

    const currentTheme = document.documentElement.dataset.theme;

    const newTheme =
        currentTheme === "light" ? "dark" : "light";

    if (newTheme === "light") {

        document.documentElement.dataset.theme = "light";
        themeToggle.textContent = "☾";

    } else {

        document.documentElement.removeAttribute("data-theme");
        themeToggle.textContent = "☼";

    }

    localStorage.setItem("portfolio-theme", newTheme);

});


/* =========================================
   5. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-links a");


function closeMobileMenu() {

    navLinks.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");

}


menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));

});


navItems.forEach(link => {

    link.addEventListener("click", closeMobileMenu);

});


/* =========================================
   6. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -30px 0px"
        }
    );


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


/* =========================================
   7. CURSOR GLOW EFFECT
========================================= */

const cursorGlow = document.getElementById("cursorGlow");

if (window.matchMedia("(pointer: fine)").matches) {

    document.addEventListener("mousemove", event => {

        cursorGlow.style.left = `${event.clientX}px`;
        cursorGlow.style.top = `${event.clientY}px`;

    });

}


/* =========================================
   8. COPY EMAIL TO CLIPBOARD
========================================= */

const copyEmailButton = document.getElementById("copyEmail");
const toast = document.getElementById("toast");

let toastTimeout;


function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {

        toast.classList.remove("show");

    }, 2200);

}


async function copyEmail() {

    const email = copyEmailButton.dataset.email;

    try {

        await navigator.clipboard.writeText(email);

        showToast("Email copied successfully!");

    } catch (error) {

        // Fallback for browsers without Clipboard API access
        const temporaryInput = document.createElement("textarea");

        temporaryInput.value = email;
        temporaryInput.style.position = "fixed";
        temporaryInput.style.opacity = "0";

        document.body.appendChild(temporaryInput);

        temporaryInput.select();

        const copied = document.execCommand("copy");

        temporaryInput.remove();

        showToast(
            copied ? "Email copied successfully!" : "Please copy the email manually."
        );

    }

}


copyEmailButton.addEventListener("click", copyEmail);


/* =========================================
   9. DYNAMIC COPYRIGHT YEAR
========================================= */

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


/* =========================================
   10. CLOSE MENU ON WINDOW RESIZE
========================================= */

window.addEventListener("resize", () => {

    if (window.innerWidth > 650) {

        closeMobileMenu();

    }

});


/* =========================================
   11. INITIALISE
========================================= */

console.log(
    "Senthamil Portfolio — Successfully Loaded ✳"
);
