

const projects = [
    {
        title: "Riot Draft Planner",
        tech: "Python, Machine Learning, Electron",
        description: "A League of Legends drafting tool that uses competitive match data to recommend champions and improve team compositions.",
        link: "",
        github: "https://github.com/kapakudl/riot-draft-planner"
    },
    {
        title: "LyricsSearch",
        tech: "HTML, CSS, JavaScript, API",
        description: "A website that allows users to search for songs and retrieve lyrics through an external API.",
        link: "https://kapakudl.github.io/lyricProject/",
        github: "https://github.com/kapakudl/lyricProject"
    },
    {
        title: "Bug Hunter",
        tech: "HTML, CSS, JavaScript",
        description: "An interactive browser game featuring timed rounds, combo scoring, and different insects.",
        link: "https://kapakudl.github.io/insectGame/",
        github: "https://github.com/kapakudl/insectGame"
    },
    {
        title: "Definitely Not Spotify™",
        tech: "HTML, CSS, JavaScript, Audio",
        description: "A custom music player featuring audio playback, track navigation, volume controls, and an expandable lyrics menu.",
        link: "https://kapakudl.github.io/musicPlayer/",
        github: "https://github.com/kapakudl/musicPlayer"
    }
];

const carousel = document.getElementById("carousel");
const cards = document.querySelectorAll(".project");

const title = document.getElementById("project-title");
const number = document.getElementById("project-number");
const tech = document.getElementById("project-tech");
const description = document.getElementById("project-description");
const projectLink = document.getElementById("project-link");
const githubLink = document.getElementById("github-link");

const counter = document.getElementById("counter");
const prev = document.getElementById("prev");
const next = document.getElementById("next");

let current = 0;
let dragging = false;
let startX = 0;
let dragX = 0;
let clickedCard = -1;
let pointerId = null;

function updateCarousel() {
    const spacing = carousel.offsetWidth * 0.48;

    cards.forEach((card, index) => {
        let position = index - current;

        if (position > projects.length / 2) {
            position -= projects.length;
        }

        if (position < -projects.length / 2) {
            position += projects.length;
        }

        position += dragX / spacing;

        const distance = Math.abs(position);
        const x = position * spacing;
        const rotation = position * -25;
        const depth = distance * -180;
        const scale = Math.max(0.7, 1 - distance * 0.1);

        card.style.transform = `
            translate(-50%, -50%)
            translateX(${x}px)
            translateZ(${depth}px)
            rotateY(${rotation}deg)
            scale(${scale})
        `;

        card.style.opacity = distance > 1.6
            ? 0
            : 1 - distance * 0.4;

        card.style.zIndex = 10 - Math.round(distance * 3);

        card.style.pointerEvents = distance > 1.6
            ? "none"
            : "auto";
    });
}

function updateDetails() {
    const project = projects[current];

    title.textContent = project.title;
    tech.textContent = project.tech;
    description.textContent = project.description;

    number.textContent = "Project 0" + (current + 1);
    counter.textContent = (current + 1) + " / " + projects.length;

    if (project.link) {
        projectLink.href = project.link;
    } else {
        projectLink.removeAttribute("href");
    }

    if (project.github) {
        githubLink.href = project.github;
    } else {
        githubLink.removeAttribute("href");
    }
}

function changeProject(direction) {
    current += direction;

    if (current >= projects.length) {
        current = 0;
    }

    if (current < 0) {
        current = projects.length - 1;
    }

    dragX = 0;

    updateCarousel();
    updateDetails();
}

prev.addEventListener("click", () => {
    changeProject(-1);
});

next.addEventListener("click", () => {
    changeProject(1);
});

/* Click and drag */

carousel.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) {
        return;
    }

    dragging = true;
    startX = event.clientX;
    dragX = 0;
    pointerId = event.pointerId;

    clickedCard = Array.from(cards).indexOf(
        event.target.closest(".project")
    );

    carousel.classList.add("dragging");
    carousel.setPointerCapture(event.pointerId);
});

carousel.addEventListener("pointermove", (event) => {
    if (!dragging || event.pointerId !== pointerId) {
        return;
    }

    dragX = event.clientX - startX;

    updateCarousel();
});

carousel.addEventListener("pointerup", (event) => {
    if (!dragging || event.pointerId !== pointerId) {
        return;
    }

    const distance = event.clientX - startX;

    dragging = false;
    dragX = 0;

    carousel.classList.remove("dragging");

    if (distance < -50) {
        changeProject(1);
    } else if (distance > 50) {
        changeProject(-1);
    } else if (Math.abs(distance) < 8 && clickedCard !== -1) {
        if (clickedCard === current && projects[current].link) {
            window.open(projects[current].link, "_blank", "noopener");
        } else {
            current = clickedCard;
        }
    }

    clickedCard = -1;
    pointerId = null;

    updateCarousel();
    updateDetails();
});

carousel.addEventListener("pointercancel", () => {
    dragging = false;
    dragX = 0;
    clickedCard = -1;
    pointerId = null;

    carousel.classList.remove("dragging");

    updateCarousel();
});

/* Keyboard controls */

carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
        event.preventDefault();
        changeProject(-1);
    }

    if (event.key === "ArrowRight") {
        event.preventDefault();
        changeProject(1);
    }
});

window.addEventListener("resize", updateCarousel);

updateCarousel();
updateDetails();
