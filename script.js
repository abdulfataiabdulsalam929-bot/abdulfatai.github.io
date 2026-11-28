/* =========================================
   AFT PORTFOLIO — INTERACTIVE SYSTEM
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* 1. AUTOMATIC COPYRIGHT YEAR */

    const currentYear = document.getElementById("current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* 2. SCROLL REVEAL ANIMATIONS */

    const revealElements = document.querySelectorAll(
        ".section-heading, .journey-card, .learning-group, " +
        ".project-card, .faith-section, .contact, " +
        ".ecosystem-card, .vision-pillars > div, .about-highlight"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !reducedMotion) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {
                        entry.target.classList.add("show");
                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach((element) => {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach((element) => {
            element.classList.add("show");
        });

    }


    /* 3. ACTIVE NAVIGATION HIGHLIGHT */

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const navLinks = document.querySelectorAll(
        ".navbar nav a"
    );

    if ("IntersectionObserver" in window) {

        const navObserver = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        navLinks.forEach((link) => {
                            link.classList.remove("active");
                        });

                        const activeLink = document.querySelector(
                            `.navbar nav a[href="#${entry.target.id}"]`
                        );

                        if (activeLink) {
                            activeLink.classList.add("active");
                        }

                    }

                });

            },
            {
                threshold: 0.35
            }
        );

        sections.forEach((section) => {
            navObserver.observe(section);
        });

    }


    /* 4. BACK TO TOP BUTTON */

    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        const updateBackToTop = () => {

            if (window.scrollY > 400) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }

        };

        window.addEventListener(
            "scroll",
            updateBackToTop,
            { passive: true }
        );

        updateBackToTop();

    }


    /* 5. NAVIGATION LINK BEHAVIOUR */

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.forEach((item) => {
                item.classList.remove("active");
            });

            link.classList.add("active");

        });

    });

});

/* END OF AFT PORTFOLIO JAVASCRIPT */
