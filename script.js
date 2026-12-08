
// Attendre le chargement complet de la page
document.addEventListener("DOMContentLoaded", function () {

    // Animation d'apparition des sections
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    sections.forEach(function (section) {
        section.classList.add("hidden");
        observer.observe(section);
    });


    // Menu de navigation
    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {

            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            this.classList.add("active");
        });
    });


    // Effet sur le bouton
    const button = document.querySelector(".btn");

    if (button) {
        button.addEventListener("click", function () {
            console.log("Bienvenue dans mon portfolio !");
        });
    }


    // Animation des cartes
    const cards = document.querySelectorAll(
        ".skill-box, .project-card, .parcours-card, .certificate-card"
    );

    cards.forEach(function (card) {
        card.addEventListener("mouseenter", function () {
            card.style.transform = "translateY(-8px)";
        });

        card.addEventListener("mouseleave", function () {
            card.style.transform = "translateY(0)";
        });
    });

});
