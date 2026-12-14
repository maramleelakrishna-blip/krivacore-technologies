
// ================= COMPANY CONFIGURATION =================

// Enter your official company email between the quotes.
const companyEmail = "";


// ================= MOBILE NAVIGATION =================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });

}


// ================= CONTACT EMAIL =================

const contactEmail = document.getElementById("contact-email");

if (contactEmail && companyEmail) {

    const emailLink = document.createElement("a");

    emailLink.href = "mailto:" + companyEmail;
    emailLink.textContent = companyEmail;

    contactEmail.replaceChildren(emailLink);

}


// ================= CONTACT FORM =================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!companyEmail) {

            formStatus.textContent =
                "Our official contact email will be announced soon.";

            return;

        }

        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const subject = document.getElementById("subject").value;

        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {

            formStatus.textContent =
                "Please complete all required fields.";

            return;

        }

        const emailSubject = "KriVaCore Enquiry - " + subject;

        const emailBody =
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Enquiry Type: " + subject + "\n\n" +
            "Message:\n" + message;

        const mailtoLink =
            "mailto:" + companyEmail +
            "?subject=" + encodeURIComponent(emailSubject) +
            "&body=" + encodeURIComponent(emailBody);

        formStatus.textContent =
            "Please send your enquiry from your email application.";

        window.location.href = mailtoLink;

    });

}


// ================= STARTUP MESSAGE =================

console.log("KriVaCore Technologies website initialized.");
console.log("Engineering Ideas into Reality.");
