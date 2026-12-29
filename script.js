
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. HEADER SCROLL EFFECT
    // =====================================

    const header = document.getElementById("header");

    function handleHeader() {

        if (window.scrollY > 50) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener("scroll", handleHeader, {
        passive: true
    });

    handleHeader();


    // =====================================
    // 2. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");

    const navMenu = document.getElementById("navMenu");

    const navLinks = document.querySelectorAll(".nav-link");


    function closeMenu() {

        navMenu.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    }


    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            isOpen ? "true" : "false"
        );

    });


    // Close menu after clicking navigation link

    navLinks.forEach(link => {

        link.addEventListener("click", closeMenu);

    });


    // Close menu when clicking outside

    document.addEventListener("click", event => {

        if (
            !navMenu.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            closeMenu();

        }

    });


    // Close menu when pressing Escape

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMenu();

            menuToggle.focus();

        }

    });


    // =====================================
    // 3. SCROLL REVEAL ANIMATION
    // =====================================

    const revealElements = document.querySelectorAll(

        ".experience-card, " +
        ".manifesto-card, " +
        ".about-content, " +
        ".about-image, " +
        ".section-heading, " +
        ".vote-box, " +
        ".commitment-content, " +
        ".commitment-quote"

    );


    // Check browser support

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("reveal");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12
            }

        );


        revealElements.forEach(element => {

            observer.observe(element);

        });

    } else {

        revealElements.forEach(element => {

            element.classList.add("reveal");

        });

    }


    // =====================================
    // 4. BACK TO TOP
    // =====================================

    const backToTop = document.getElementById("backToTop");


    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }, {
        passive: true
    });


    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });


    // =====================================
    // 5. ACTIVE NAVIGATION
    // =====================================

    const sections = document.querySelectorAll(
        "main section[id]"
    );


    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const currentId = entry.target.id;


                        navLinks.forEach(link => {

                            link.classList.remove("active");


                            if (
                                link.getAttribute("href") ===
                                "#" + currentId
                            ) {

                                link.classList.add("active");

                            }

                        });

                    }

                });

            },

            {
                rootMargin: "-25% 0px -65% 0px"
            }

        );


        sections.forEach(section => {

            sectionObserver.observe(section);

        });

    }


    // =====================================
    // 6. AUTOMATIC FOOTER YEAR
    // =====================================

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    // =====================================
    // 7. IMAGE ERROR CHECK
    // =====================================

    document.querySelectorAll("img").forEach(img => {

        img.addEventListener("error", () => {

            console.warn(
                "Gambar tidak dapat dimuat:",
                img.getAttribute("src")
            );

        });

    });


    // =====================================
    // 8. SMOOTH NAVIGATION
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

                history.replaceState(null, "", targetId);

            }

        });

    });


    console.log(
        "ADLIN MUKHRIZ | JPP 2027 WEBSITE READY"
    );

});
