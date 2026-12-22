
/* ==========================================
   MURALI SAI SURE - PORTFOLIO JAVASCRIPT
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");

    function closeMenu() {
        menuToggle.classList.remove("active");
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

    // CLOSE MOBILE MENU WHEN A LINK IS CLICKED
    navItems.forEach(link => {
        link.addEventListener("click", () => {
            closeMenu();
        });
    });

    // CLOSE MENU WHEN CLICKING OUTSIDE
    document.addEventListener("click", (event) => {

        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }

    });

    // TYPING ANIMATION
    const typingText = document.getElementById("typingText");

    const roles = [
        "Java Developer",
        "Full Stack Developer",
        "Software Developer",
        "Problem Solver"
    ];

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentRole = roles[roleIndex];

        if (deleting) {
            characterIndex--;
        } else {
            characterIndex++;
        }

        typingText.textContent =
            currentRole.substring(0, characterIndex);

        let speed = deleting ? 45 : 90;

        if (!deleting && characterIndex === currentRole.length) {

            deleting = true;
            speed = 1500;

        } else if (deleting && characterIndex === 0) {

            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 400;

        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();

    // SCROLL REVEAL ANIMATION
    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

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

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // ACTIVE NAVIGATION ON SCROLL
    const sections = document.querySelectorAll("main section[id]");

    function updateActiveNavigation() {

        let currentSection = "home";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 150;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionBottom
            ) {
                currentSection = section.id;
            }

        });

        navItems.forEach(link => {

            link.classList.remove("active");

            if (link.getAttribute("href") === `#${currentSection}`) {
                link.classList.add("active");
            }

        });

    }

    window.addEventListener("scroll", updateActiveNavigation, {
        passive: true
    });

    updateActiveNavigation();

    // CURRENT YEAR IN FOOTER
    const currentYear = document.getElementById("currentYear");

    currentYear.textContent = new Date().getFullYear();

    // CONTACT FORM
    // Opens the visitor's email application with a pre-filled message.
    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();

        const name = document.getElementById("visitorName").value.trim();

        const email = document.getElementById("visitorEmail").value.trim();

        const message = document.getElementById("visitorMessage").value.trim();

        if (!name || !email || !message) {
            alert("Please fill in all the fields.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        const recipient = "muralisaisure9@gmail.com";

        const subject = `Portfolio Contact - ${name}`;

        const body =
            `Hello Murali,\n\n` +
            `Name: ${name}\n` +
            `Email: ${email}\n\n` +
            `Message:\n${message}\n\n` +
            `Sent through your portfolio website.`;

        const mailtoLink =
            `mailto:${recipient}` +
            `?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(body)}`;

        window.location.href = mailtoLink;

    });

});
