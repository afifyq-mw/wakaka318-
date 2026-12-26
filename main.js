// ==================================
// 1. MENU CATEGORY FILTER
// ==================================

const filterButtons = document.querySelectorAll(".filter-btn");

const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        const selectedCategory = this.dataset.filter;

        // Update active button
        filterButtons.forEach(btn => {

            btn.classList.remove("active");

            btn.setAttribute("aria-pressed", "false");

        });

        this.classList.add("active");

        this.setAttribute("aria-pressed", "true");


        // Show or hide products
        productCards.forEach(card => {

            const productCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === productCategory
            ) {

                card.hidden = false;

            } else {

                card.hidden = true;

            }

        });

    });

});


// ==================================
// 2. MOBILE HAMBURGER MENU
// ==================================

const hamburger = document.getElementById("hamburger");

const navLinks = document.getElementById("nav-links");


hamburger.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("show");

    hamburger.setAttribute("aria-expanded", isOpen);

    hamburger.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    hamburger.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking navigation links

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

        hamburger.setAttribute("aria-expanded", "false");

        hamburger.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

        hamburger.textContent = "☰";

    });

});
