
// ========================================
// 1. DOM REFERENCES AND CONSTANTS
// ========================================

const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector("#theme-icon");

const THEME_STORAGE_KEY = "portfolio-theme";


// ========================================
// 2. THEME PREFERENCE
// ========================================

function getPreferredTheme() {
    try {
        const savedTheme = localStorage.getItem(
            THEME_STORAGE_KEY
        );

        if (savedTheme === "dark" || savedTheme === "light") {
            return savedTheme;
        }
    } catch (error) {
        console.warn("Unable to read theme preference:", error);
    }

    const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
    ).matches;

    return prefersDark ? "dark" : "light";
}


function saveTheme(theme) {
    try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
        console.warn("Unable to save theme preference:", error);
    }
}


// ========================================
// 3. THEME MANAGEMENT
// ========================================

function applyTheme(theme) {
    root.dataset.theme = theme;

    const isDark = theme === "dark";

    themeIcon.textContent = isDark ? "☀" : "☾";

    themeToggle.setAttribute(
        "aria-label",
        isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
    );
}


function toggleTheme() {
    const currentTheme = root.dataset.theme;

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";

    applyTheme(newTheme);
    saveTheme(newTheme);
}


// ========================================
// 4. INITIALIZATION
// ========================================

function initializeTheme() {
    if (!themeToggle || !themeIcon) {
        console.warn("Theme toggle elements not found.");
        return;
    }

    const preferredTheme = getPreferredTheme();

    applyTheme(preferredTheme);

    themeToggle.addEventListener("click", toggleTheme);

    themeToggle.hidden = false;
}


initializeTheme();


// ========================================
// 5. MOBILE NAVIGATION
// ========================================

function initializeNavigation() {

    const navbar = document.querySelector(".navbar");
    const menuToggle = document.querySelector("#menu-toggle");
    const menuIcon = document.querySelector("#menu-icon");
    const navLinks = document.querySelector("#nav-links");

    // Ensure all required elements exist.

    if (!navbar || !menuToggle || !menuIcon || !navLinks) {
        console.warn("Navigation elements not found.");
        return;
    }

    const mobileViewport = window.matchMedia(
        "(max-width: 900px)"
    );


    // Synchronize the navigation state.

    function setMenuState(isOpen) {

        navLinks.classList.toggle("is-open", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        menuIcon.textContent = isOpen ? "✕" : "☰";
    }


    // Toggle the menu when the button is clicked.

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.contains("is-open");

        setMenuState(!isOpen);
    });


    // Close the menu after selecting a navigation link.

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            if (mobileViewport.matches) {
                setMenuState(false);
            }
        });
    });


    // Close the menu when Escape is pressed.

    document.addEventListener("keydown", event => {

        if (
            event.key === "Escape" &&
            navLinks.classList.contains("is-open")
        ) {
            setMenuState(false);
            menuToggle.focus();
        }
    });


    // Close the menu when clicking outside the navbar.

    document.addEventListener("click", event => {

        if (
            navLinks.classList.contains("is-open") &&
            !navbar.contains(event.target)
        ) {
            setMenuState(false);
        }
    });


    // Reset the menu when crossing the desktop breakpoint.

    mobileViewport.addEventListener("change", () => {
        setMenuState(false);
    });


    // Enable enhanced navigation.

    setMenuState(false);

    navbar.classList.add("menu-ready");

    menuToggle.hidden = false;
}


initializeNavigation();


// ========================================
// 6. ACTIVE NAVIGATION HIGHLIGHTING
// ========================================

function initializeActiveNavigation() {

    const sections = document.querySelectorAll(
        "main > section[id]"
    );

    const links = document.querySelectorAll(
        ".nav-links a"
    );

    if (!sections.length || !links.length) {
        return;
    }

    if (!("IntersectionObserver" in window)) {
        return;
    }


    // Update the currently active navigation link.

    function setActiveLink(sectionId) {

        links.forEach(link => {

            const isActive =
                link.getAttribute("href") === `#${sectionId}`;

            link.classList.toggle("active", isActive);

            if (isActive) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }


    // Observe sections entering the reading region.

    const observer = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    setActiveLink(entry.target.id);
                }
            });
        },
        {
            root: null,
            rootMargin: "-20% 0px -65% 0px",
            threshold: 0
        }
    );


    sections.forEach(section => {
        observer.observe(section);
    });
}


initializeActiveNavigation();

// ========================================
// 7. BACK TO TOP BUTTON
// ========================================

function initializeBackToTop() {

    const button = document.querySelector("#back-to-top");
    const hero = document.querySelector("#home");

    if (!button) {
        return;
    }

    const SCROLL_THRESHOLD = 400;


    function updateButtonVisibility() {

        // Avoid hiding a button while it has keyboard focus.

        button.hidden =
            window.scrollY <= SCROLL_THRESHOLD &&
            document.activeElement !== button;
    }


    button.addEventListener("click", () => {

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (hero) {
            hero.setAttribute("tabindex", "-1");
            hero.focus({ preventScroll: true });
        }

        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "instant" : "smooth"
        });
    });


    window.addEventListener(
        "scroll",
        updateButtonVisibility,
        { passive: true }
    );

    button.addEventListener("blur", updateButtonVisibility);

    updateButtonVisibility();
}


initializeBackToTop();

