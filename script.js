
// 1. DYNAMIC GREETING
function updateGreeting() {
    const hour = new Date().getHours();
    let greeting;

    if (hour < 12) {
        greeting = "Good morning";
    } else if (hour < 18) {
        greeting = "Good afternoon";
    } else {
        greeting = "Good evening";
    }

    const greetingElement = document.getElementById("dynamicGreeting");

    if (greetingElement) {
        greetingElement.textContent =
            greeting + ", welcome to my portfolio!";
    }
}

updateGreeting();


// 2. PROJECT SEARCH
function searchProjects() {
    const searchInput = document.getElementById("projectSearch");
    const projects = document.querySelectorAll(".project-card");

    if (!searchInput) return;

    const searchText = searchInput.value.toLowerCase();

    projects.forEach(function(project) {
        const projectText = project.textContent.toLowerCase();

        if (projectText.includes(searchText)) {
            project.parentElement.style.display = "";
        } else {
            project.parentElement.style.display = "none";
        }
    });
}

// ANIMATED  TITLES
const titles = [
    "IT Management Student",
    "Cloud Computing Enthusiast",
    "Aspiring IT Professional",
    "Data Analytics Enthusiast"
];

let titleIndex = 0;

function changeTitle() {
    const titleElement = document.getElementById("typingText");

    if (!titleElement) return;

    titleElement.textContent = titles[titleIndex];

    titleIndex = (titleIndex + 1) % titles.length;
}

changeTitle();
setInterval(changeTitle, 3000);
