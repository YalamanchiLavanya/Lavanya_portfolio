
document.addEventListener("DOMContentLoaded", function () {

    // Mobile navigation menu
    const menuButton = document.querySelector(".menu-toggle");
    const navbar = document.querySelector(".navbar");

    if (menuButton && navbar) {
        menuButton.addEventListener("click", function () {
            const isOpen = navbar.classList.toggle("open");

            menuButton.setAttribute("aria-expanded", isOpen);
            menuButton.textContent = isOpen ? "✕" : "☰";
        });

        // Close menu after selecting a page
        navbar.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navbar.classList.remove("open");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.textContent = "☰";
            });
        });
    }

    // Automatically display the current year
    document.querySelectorAll(".current-year").forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });

});
