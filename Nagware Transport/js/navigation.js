// ========================================
// NAGWARE MOBILE NAVIGATION
// ========================================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMobileMenu() {
    if (!menuToggle || !navLinks) return;
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
    document.body.classList.remove("menu-open");
}

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
        navLinks.classList.toggle("active", isOpen);
        document.body.classList.toggle("menu-open", isOpen);
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMobileMenu);
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 820) closeMobileMenu();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeMobileMenu();
    });
}

// ========================================
// ACTIVE NAVIGATION
// ========================================
if (navLinks && "IntersectionObserver" in window) {
    const observedSections = document.querySelectorAll("#home, #about, #solutions, #services, #gallery, #leadership, #contact");
    const observer = new IntersectionObserver(entries => {
        const visible = entries
            .filter(entry => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (!visible.length) return;
        const activeId = visible[0].target.id;

        navLinks.querySelectorAll("a").forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
        });
    }, {
        rootMargin: "-28% 0px -62% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75]
    });

    observedSections.forEach(section => observer.observe(section));
}
