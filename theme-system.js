(function () {
    const UI_THEME_KEY = "portfolio-ui-theme";
    const THEME_FIRST_RUN_KEY = "portfolio-ui-theme-initialized";

    const themes = [
        {
            id: "minimalism",
            title: "Minimalism",
            description: "Clean lines, bright surfaces, and calm typography."
        },
        {
            id: "glassmorphism",
            title: "Glassmorphism",
            description: "Frosted transparency with subtle layered depth."
        },
        {
            id: "depth",
            title: "3D / Depth UI",
            description: "Perspective-based cards with dimensional shadows."
        },
        {
            id: "brutalism",
            title: "Neo-Brutalism",
            description: "Bold color blocks, thick borders, and offset shadows."
        },
        {
            id: "neumorphism",
            title: "Neumorphism",
            description: "Soft embossed surfaces and smooth ambient contrast."
        }
    ];

    const html = document.documentElement;

    function applyTheme(themeId) {
        const validTheme = themes.some((theme) => theme.id === themeId) ? themeId : "minimalism";
        html.setAttribute("data-ui-theme", validTheme);
        localStorage.setItem(UI_THEME_KEY, validTheme);

        document.querySelectorAll(".theme-option-card").forEach((card) => {
            card.classList.toggle("is-active", card.getAttribute("data-theme") === validTheme);
        });
    }

    function closeOverlay() {
        const overlay = document.getElementById("theme-selector-overlay");
        if (!overlay) {
            return;
        }

        overlay.classList.remove("is-visible");
        overlay.setAttribute("aria-hidden", "true");
    }

    function openOverlay() {
        const overlay = document.getElementById("theme-selector-overlay");
        if (!overlay) {
            return;
        }

        overlay.classList.add("is-visible");
        overlay.setAttribute("aria-hidden", "false");
    }

    function createPreviewMarkup() {
        return "<div class=\"theme-mini-preview\"><div class=\"left\"></div><div class=\"right\"><span class=\"line\"></span><span class=\"line\"></span><span class=\"line\"></span></div></div>";
    }

    function buildOverlay() {
        const overlay = document.createElement("div");
        overlay.id = "theme-selector-overlay";
        overlay.setAttribute("aria-hidden", "true");

        const cards = themes
            .map((theme) => {
                return '<button type="button" class="theme-option-card" data-theme="' +
                    theme.id +
                    '" aria-label="Apply ' +
                    theme.title +
                    ' theme"><h3>' +
                    theme.title +
                    "</h3><p>" +
                    theme.description +
                    "</p>" +
                    createPreviewMarkup() +
                    "</button>";
            })
            .join("");

        overlay.innerHTML =
            '<div class="theme-selector-panel" role="dialog" aria-modal="true" aria-labelledby="theme-selector-title">' +
            '<div class="flex items-start justify-between gap-3">' +
            '<div><h2 id="theme-selector-title" class="theme-selector-title">Choose Your Experience</h2>' +
            '<p class="theme-selector-subtitle">Select a UI style to explore my portfolio</p></div>' +
            '<button type="button" class="theme-change-btn" id="theme-selector-close" aria-label="Close theme selector">Close</button>' +
            "</div>" +
            '<div class="theme-selector-grid" role="listbox" aria-label="Portfolio visual themes">' +
            cards +
            "</div></div>";

        document.body.appendChild(overlay);

        overlay.addEventListener("click", function (event) {
            if (event.target === overlay) {
                closeOverlay();
            }
        });

        const closeButton = document.getElementById("theme-selector-close");
        if (closeButton) {
            closeButton.addEventListener("click", closeOverlay);
        }

        document.querySelectorAll(".theme-option-card").forEach((card) => {
            card.addEventListener("click", function () {
                const selectedTheme = card.getAttribute("data-theme");
                applyTheme(selectedTheme);
                localStorage.setItem(THEME_FIRST_RUN_KEY, "1");
                closeOverlay();
            });
        });
    }

    function wireChangeThemeTriggers() {
        document.querySelectorAll("[data-open-theme-selector]").forEach((button) => {
            button.addEventListener("click", function () {
                openOverlay();
            });
        });
    }

    function setupThemeSystem() {
        buildOverlay();
        wireChangeThemeTriggers();

        const savedTheme = localStorage.getItem(UI_THEME_KEY);
        if (savedTheme) {
            applyTheme(savedTheme);
        } else {
            html.setAttribute("data-ui-theme", "minimalism");
        }

        if (!savedTheme && !localStorage.getItem(THEME_FIRST_RUN_KEY)) {
            requestAnimationFrame(function () {
                openOverlay();
            });
        }

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeOverlay();
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", setupThemeSystem);
    } else {
        setupThemeSystem();
    }
})();
