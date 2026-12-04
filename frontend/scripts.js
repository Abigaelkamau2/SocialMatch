
// SocialMatch java
// Wait until the HTML page has loaded
document.addEventListener("DOMContentLoaded", function () {

    console.log("SocialMatch landing page loaded successfully!");

    // Select all navigation links
    const navLinks = document.querySelectorAll(".nav-links a");

    // Add smooth scrolling to navigation links
    navLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    });

});