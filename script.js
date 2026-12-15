
// ================= MOBILE NAVIGATION =================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {

    function closeMenu() {

        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";

    }

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    // Close menu after selecting a navigation link
    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", closeMenu);

    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {

        if (!navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)) {

            closeMenu();

        }

    });

    // Close menu when pressing Escape
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" &&
            navLinks.classList.contains("open")) {

            closeMenu();
            menuToggle.focus();

        }

    });

}


// ================= WEBSITE INITIALIZATION =================

console.log("KriVaCore Technologies website initialized.");
