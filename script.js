// MOBILE NAVIGATION
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("show");
});

document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("show");
    });
});

// ABOUT MORE / LESS
const aboutMoreBtn = document.getElementById("aboutMoreBtn");
const extraAbout = document.getElementById("extraAbout");

aboutMoreBtn.addEventListener("click", () => {
    extraAbout.classList.toggle("show");

    aboutMoreBtn.textContent =
        extraAbout.classList.contains("show")
        ? "Read Less −"
        : "Read More +";
});

// INTERACTIVE SKILLS
const skills = {
    programming: [
        ["🐍", "Python"],
        ["C", "C Programming"],
        ["⚙️", "C++"],
        ["☕", "Java"]
    ],
    web: [
        ["🌐", "HTML5"],
        ["🎨", "CSS3"],
        ["⚡", "JavaScript"]
    ],
    frameworks: [
        ["🎯", "Django"],
        ["🔥", "Flask"],
        ["🅰️", "Angular"]
    ],
    database: [
        ["🗄️", "SQLite"],
        ["🐬", "MySQL"]
    ],
    tools: [
        ["💻", "VS Code"],
        ["🔧", "Git"],
        ["🐙", "GitHub"],
        ["📮", "Postman"],
        ["👁️", "OpenCV"],
        ["🤖", "MediaPipe"],
        ["✨", "Prompt Engineering"],
        ["☁️", "AWS"]
    ]
};

const skillsDisplay = document.getElementById("skillsDisplay");
const skillTabs = document.querySelectorAll(".skill-tab");

function showSkills(category) {
    skillsDisplay.innerHTML = "";

    skills[category].forEach(skill => {
        const card = document.createElement("div");
        card.className = "skill-card";

        const icon = document.createElement("span");
        icon.textContent = skill[0];

        const title = document.createElement("h3");
        title.textContent = skill[1];

        card.append(icon, title);
        skillsDisplay.appendChild(card);
    });
}

showSkills("programming");

skillTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        skillTabs.forEach(item => item.classList.remove("active"));
        tab.classList.add("active");
        showSkills(tab.dataset.category);
    });
});

// PROJECT DETAILS
const projects = {
    citizen: {
        title: "Citizen Document System",
        description: "A centralized web-based document management portal designed to help users manage government documents and request corrections when information does not match.",
        features: [
            "User registration and login",
            "User profile management",
            "Government document upload and retrieval",
            "Document update request workflow",
            "Comparison of document details to identify mismatches",
            "Notification workflow",
            "Admin panel for management"
        ],
        technologies: [
            "Python", "Django", "HTML", "CSS",
            "JavaScript", "SQLite", "ReportLab",
            "Pillow", "PyMuPDF", "PyTesseract"
        ],
        status: "Project completed"
    },

    hastatalks: {
        title: "HastaTalks – Sign Language Translator",
        description: "An ongoing computer vision project that aims to recognize hand gestures and convert them into English text. It uses real-time hand tracking and landmark detection.",
        features: [
            "Real-time hand tracking",
            "Hand landmark detection",
            "Gesture recognition workflow",
            "Conversion of recognized gestures into English text",
            "Exploring dataset-based recognition for a wider range of signs"
        ],
        technologies: [
            "Python", "OpenCV", "MediaPipe",
            "Computer Vision", "Machine Learning"
        ],
        status: "Currently in development"
    }
};

const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalFeatures = document.getElementById("modalFeatures");
const modalTech = document.getElementById("modalTech");
const modalStatus = document.getElementById("modalStatus");

document.querySelectorAll(".details-btn").forEach(button => {
    button.addEventListener("click", () => {
        const project = projects[button.dataset.project];

        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;
        modalStatus.textContent = project.status;

        modalFeatures.innerHTML = "";

        project.features.forEach(feature => {
            const li = document.createElement("li");
            li.textContent = feature;
            modalFeatures.appendChild(li);
        });

        modalTech.innerHTML = "";

        project.technologies.forEach(technology => {
            const span = document.createElement("span");
            span.textContent = technology;
            modalTech.appendChild(span);
        });

        modal.classList.add("show");
    });
});

// CLOSE MODAL
document.getElementById("modalClose").addEventListener("click", () => {
    modal.classList.remove("show");
});

modal.addEventListener("click", event => {
    if (event.target === modal) {
        modal.classList.remove("show");
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        modal.classList.remove("show");
    }
});

// CURRENT YEAR
document.getElementById("year").textContent = new Date().getFullYear();