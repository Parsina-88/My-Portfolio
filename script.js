// =====================================
// 1. DARK / LIGHT MODE
// =====================================

const themeToggle = document.getElementById("theme-toggle");

// Load saved theme
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

// Update theme button
function updateThemeButton() {

    if (!themeToggle) return;

    const isDarkMode =
        document.body.classList.contains("dark-mode");

    themeToggle.textContent = isDarkMode
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";

    themeToggle.setAttribute(
        "aria-pressed",
        isDarkMode
    );
}

updateThemeButton();

// Toggle theme
if (themeToggle) {

    themeToggle.addEventListener("click", function() {

        document.body.classList.toggle("dark-mode");

        const isDarkMode =
            document.body.classList.contains("dark-mode");

        localStorage.setItem(
            "portfolio-theme",
            isDarkMode ? "dark" : "light"
        );

        updateThemeButton();

    });

}


// =====================================
// 2. CURRENT YEAR IN FOOTER
// =====================================

const footer =
    document.querySelector(".footer");

if (footer) {

    const currentYear = new Date().getFullYear();

    footer.innerHTML =
        `<p>&copy; ${currentYear} Parsina Afri. All Rights Reserved.</p>`;

}


// =====================================
// 3. SMOOTH NAVIGATION
// =====================================

const navigationLinks =
    document.querySelectorAll('.navbar a[href^="#"]');

navigationLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        const targetId =
            link.getAttribute("href");

        const targetSection =
            document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


// =====================================
// 4. CONTACT FORM
// =====================================

// The contact form is connected to Formspree
// through the HTML form action and method.
// No JavaScript submit handler is needed.