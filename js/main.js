
// ========================================
// 1. DOM REFERENCES
// ========================================

const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector("#theme-icon");


// ========================================
// 2. THEME MANAGEMENT
// ========================================

function applyTheme(theme) {
    root.dataset.theme = theme;

    if (theme === "dark") {
        themeIcon.textContent = "☀";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );
    } else {
        themeIcon.textContent = "☾";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );
    }
}


function toggleTheme() {
    const currentTheme = root.dataset.theme;

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);
}


// ========================================
// 3. INITIALIZATION
// ========================================

if (themeToggle && themeIcon) {
    applyTheme("dark");

    themeToggle.addEventListener("click", toggleTheme);

    themeToggle.hidden = false;
}
