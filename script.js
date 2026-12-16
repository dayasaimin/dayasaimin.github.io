/* =========================================
   HIDAYAH | PROFESSIONAL PORTFOLIO
   Website JavaScript
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // 1. MOBILE NAVIGATION

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    function closeMenu() {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });

        // Close menu after selecting a navigation link

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", closeMenu);

        });

        // Close menu when clicking outside

        document.addEventListener("click", function (event) {

            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });

        // Close menu using Escape key

        document.addEventListener("keydown", function (event) {

            if (
                event.key === "Escape" &&
                navLinks.classList.contains("active")
            ) {
                closeMenu();
                menuToggle.focus();
            }

        });

        // Reset mobile menu on desktop

        window.addEventListener("resize", function () {

            if (window.innerWidth > 1000) {
                closeMenu();
            }

        });

    }


    // 2. BACK TO TOP BUTTON

    const backToTop = document.getElementById("back-to-top");

    if (backToTop) {

        function updateBackToTop() {

            backToTop.classList.toggle(
                "show",
                window.scrollY > 300
            );

        }

        window.addEventListener(
            "scroll",
            updateBackToTop,
            { passive: true }
        );

        updateBackToTop();

        backToTop.addEventListener("click", function () {

            const reduceMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            window.scrollTo({
                top: 0,
                behavior: reduceMotion ? "instant" : "smooth"
            });

        });

    }


    // 3. AUTOMATIC COPYRIGHT YEAR

    const year = document.getElementById("year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

});

/* END OF JAVASCRIPT */
