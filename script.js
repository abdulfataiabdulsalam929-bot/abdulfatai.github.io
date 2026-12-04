
/* =========================================
   AfT — UNIFIED INTERACTIVE SYSTEM
   Works with index.html and afttechwear.html
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    /* 1. AUTOMATIC COPYRIGHT YEAR */

    const currentYear = document.getElementById("current-year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* 2. SCROLL REVEAL ANIMATIONS */

    const revealSelectors = [
        ".hero-content",
        ".hero-orbit",
        ".section-heading",
        ".about-grid",
        ".journey-card",
        ".timeline-item",
        ".learning-group",
        ".skill-card",
        ".ecosystem-card",
        ".project-card",
        ".vision-pillars > div",
        ".faith-section",
        ".contact",
        ".project-overview",
        ".project-content",
        ".lookbook-item",
        ".design-philosophy",
        ".manifesto",
        ".brand-story",
        ".project-cta"
    ];

    const revealElements = document.querySelectorAll(
        revealSelectors.join(",")
    );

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
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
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


    /* 3. ACTIVE NAVIGATION */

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

                    if (!entry.isIntersecting) return;

                    navLinks.forEach((link) => {
                        link.classList.remove("active");
                    });

                    const activeLink = document.querySelector(
                        `.navbar nav a[href="#${entry.target.id}"]`
                    );

                    if (activeLink) {
                        activeLink.classList.add("active");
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


    /* 4. SMOOTH INTERNAL NAVIGATION */

    document.querySelectorAll('a[href^="#"]').forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
                block: "start"
            });

            if (targetId.length > 1) {
                history.replaceState(null, "", targetId);
            }

        });

    });


    /* 5. BACK TO TOP */

    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        const updateBackToTop = () => {
            backToTop.classList.toggle(
                "show",
                window.scrollY > 400
            );
        };

        window.addEventListener(
            "scroll",
            updateBackToTop,
            { passive: true }
        );

        updateBackToTop();

    }


    /* 6. INTERACTIVE LOOKBOOK IMAGE VIEWER */

    const lookbookImages = document.querySelectorAll(
        ".lookbook-item img"
    );

    if (lookbookImages.length > 0) {

        const viewer = document.createElement("div");

        viewer.id = "aft-image-viewer";

        viewer.innerHTML = `
            <button type="button" aria-label="Close image viewer"
                class="aft-viewer-close">&times;</button>
            <img src="" alt="Expanded AfTTechWear design">
            <p class="aft-viewer-caption"></p>
        `;

        Object.assign(viewer.style, {
            position: "fixed",
            inset: "0",
            zIndex: "99999",
            display: "none",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            gap: "16px",
            padding: "24px",
            background: "rgba(0,0,0,0.94)"
        });

        const viewerImage = viewer.querySelector("img");
        const viewerCaption = viewer.querySelector("p");
        const closeButton = viewer.querySelector("button");

        Object.assign(viewerImage.style, {
            maxWidth: "100%",
            maxHeight: "78vh",
            objectFit: "contain",
            borderRadius: "8px"
        });

        Object.assign(closeButton.style, {
            position: "absolute",
            top: "18px",
            right: "22px",
            border: "0",
            background: "transparent",
            color: "#ffffff",
            fontSize: "38px",
            cursor: "pointer"
        });

        Object.assign(viewerCaption.style, {
            color: "#C8A45E",
            textAlign: "center",
            fontSize: "14px"
        });

        document.body.appendChild(viewer);

        const closeViewer = () => {
            viewer.style.display = "none";
            document.body.style.overflow = "";
        };

        lookbookImages.forEach((img) => {

            img.style.cursor = "zoom-in";

            img.addEventListener("click", () => {

                viewerImage.src = img.currentSrc || img.src;
                viewerImage.alt = img.alt || "AfTTechWear design";

                const caption = img
                    .closest(".lookbook-item")
                    ?.querySelector(".lookbook-info");

                viewerCaption.textContent = caption
                    ? caption.textContent.trim()
                    : img.alt;

                viewer.style.display = "flex";
                document.body.style.overflow = "hidden";

            });

        });

        closeButton.addEventListener("click", closeViewer);

        viewer.addEventListener("click", (event) => {
            if (event.target === viewer) {
                closeViewer();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (
                event.key === "Escape" &&
                viewer.style.display === "flex"
            ) {
                closeViewer();
            }
        });

    }


    /* 7. INTERACTIVE CARD FEEDBACK */

    const interactiveCards = document.querySelectorAll(
        ".ecosystem-card, .project-card, .skill-card"
    );

    interactiveCards.forEach((card) => {

        card.addEventListener("pointerdown", () => {
            card.classList.add("is-pressed");
        });

        ["pointerup", "pointerleave", "pointercancel"].forEach(
            (eventName) => {
                card.addEventListener(eventName, () => {
                    card.classList.remove("is-pressed");
                });
            }
        );

    });


    /* 8. HERO ORBIT ACCESSIBILITY */

    const heroOrbit = document.querySelector(".hero-orbit");

    if (heroOrbit && !reducedMotion) {
        heroOrbit.classList.add("orbit-active");
    }


    /* 9. PAGE READY */

    document.documentElement.classList.add("aft-ready");

});

    /* 8B. GOLDEN SCROLL PROGRESS BAR */

    const progressBar = document.createElement("div");

    progressBar.id = "aft-scroll-progress";

    document.body.appendChild(progressBar);

    const updateScrollProgress = () => {

        const scrollableHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

        progressBar.style.width =
            Math.min(100, Math.max(0, progress)) + "%";

    };

    window.addEventListener(
        "scroll",
        updateScrollProgress,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        updateScrollProgress
    );

    updateScrol
                          lProgress();
/* =========================================
   END OF AfT UNIFIED INTERACTIVE SYSTEM
========================================= */
       
