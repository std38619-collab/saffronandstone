
// =====================================
// SAFFRON & STONE - JAVASCRIPT
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // 1. MOBILE NAVIGATION

    const menuToggle = document.getElementById("menuToggle");
    const primaryNav = document.getElementById("primaryNav");

    menuToggle.addEventListener("click", function () {

        const isOpen = primaryNav.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

    // Close navigation after clicking a link

    primaryNav.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            primaryNav.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });


    // 2. MENU CATEGORY FILTERING

    const filterButtons = document.querySelectorAll(".filter-button");

    const menuCards = document.querySelectorAll(".menu-card");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;

            // Update active button

            filterButtons.forEach(function (item) {

                const selected = item === button;

                item.classList.toggle("active", selected);

                item.setAttribute("aria-pressed", String(selected));

            });

            // Show or hide menu items

            menuCards.forEach(function (card) {

                if (
                    selectedCategory === "all" ||
                    card.dataset.category === selectedCategory
                ) {

                    card.hidden = false;

                } else {

                    card.hidden = true;

                }

            });

        });

    });


    // 3. RESERVATION DATE VALIDATION

    const dateInput = document.getElementById("date");

    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    // Prevent users from selecting a past date

    dateInput.min = localToday;


    // 4. CONTACT FORM VALIDATION

    const form = document.getElementById("reservationForm");

    const status = document.getElementById("formStatus");

    form.addEventListener("submit", function (event) {

        // Prevent default form submission

        event.preventDefault();

        const name = document.getElementById("fullName");

        const email = document.getElementById("email");

        const guests = document.getElementById("guests");

        const date = document.getElementById("date");

        // Clear previous error messages

        document.getElementById("nameError").textContent = "";

        document.getElementById("emailError").textContent = "";

        status.textContent = "";

        let isValid = true;


        // Validate name

        if (name.value.trim().length < 2) {

            document.getElementById("nameError").textContent =
                "Please enter a valid name.";

            isValid = false;

        }


        // Validate email

        if (
            !email.validity.valid ||
            email.value.trim() === ""
        ) {

            document.getElementById("emailError").textContent =
                "Please enter a valid email address.";

            isValid = false;

        }


        // Validate guest number and date

        if (!guests.value || !date.value) {

            status.textContent =
                "Please select the number of guests and a date.";

            isValid = false;

        }


        // Prevent past dates

        if (date.value && date.value < localToday) {

            status.textContent =
                "Please select today or a future date.";

            isValid = false;

        }


        // Stop if validation fails

        if (!isValid) {

            status.style.color = "#a13f35";

            return;

        }


        // Display success message

        const firstName = name.value.trim().split(/\s+/)[0];

        status.style.color = "";

        status.textContent =
            `Thank you, ${firstName}! Your demo reservation request is ready. No information has been sent.`;

        // Reset the form

        form.reset();

        dateInput.min = localToday;

    });

});
