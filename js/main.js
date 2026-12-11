// ========================================
// NAGWARE WEBSITE INTERACTIONS
// ========================================

// Back-to-top visibility
const backToTop = document.getElementById("backToTop");
if (backToTop) {
    window.addEventListener("scroll", () => {
        backToTop.classList.toggle("show", window.scrollY > 450);
    }, { passive: true });
}

// Current year
const currentYear = document.getElementById("currentYear");
if (currentYear) currentYear.textContent = new Date().getFullYear();

// Contact form: prepares an email in the visitor's email application.
// A hosted form endpoint is needed for direct website submission.
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

if (contactForm) {
    contactForm.addEventListener("submit", event => {
        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        const formData = new FormData(contactForm);
        const name = formData.get("name").trim();
        const email = formData.get("email").trim();
        const subject = formData.get("subject").trim();
        const message = formData.get("message").trim();

        const emailSubject = encodeURIComponent(`Website enquiry: ${subject}`);
        const emailBody = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`
        );

        if (formNote) {
            formNote.textContent = "Your email app should open with the enquiry prepared. Please review it and press Send.";
        }

        window.location.href = `mailto:Nagware.transportgs@gmail.com?subject=${emailSubject}&body=${emailBody}`;
    });
}
