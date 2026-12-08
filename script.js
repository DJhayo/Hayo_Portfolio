
document.addEventListener("DOMContentLoaded", function () {

    // AUTOMATIC YEAR
    document.getElementById("year").textContent =
        new Date().getFullYear();

    // DARK / LIGHT MODE
    const themeToggle = document.getElementById("themeToggle");
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
    }

    function updateThemeIcon() {
        const isLight = document.body.classList.contains("light-theme");

        themeToggle.innerHTML = isLight
            ? '<i class="bi bi-sun"></i>'
            : '<i class="bi bi-moon-stars"></i>';
    }

    updateThemeIcon();

    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("light-theme");

        const isLight =
            document.body.classList.contains("light-theme");

        localStorage.setItem(
            "portfolio-theme",
            isLight ? "light" : "dark"
        );

        updateThemeIcon();
    });

    // NAVBAR SCROLL EFFECT
    const navbar = document.getElementById("mainNavbar");

    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // ACTIVE NAVIGATION
    const sections = document.querySelectorAll("section[id]");
    const navItems = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", function () {
        let current = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });

        navItems.forEach(link => {
            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }
        });
    });

    // CLOSE MOBILE NAVBAR AFTER CLICK
    navItems.forEach(link => {
        link.addEventListener("click", function () {
            const menu = document.getElementById("navbarContent");

            const bsCollapse =
                bootstrap.Collapse.getOrCreateInstance(menu);

            bsCollapse.hide();
        });
    });

    // PROJECT FILTER
    const filterButtons =
        document.querySelectorAll(".filter-btn");

    const projectItems =
        document.querySelectorAll(".project-item");

    filterButtons.forEach(button => {
        button.addEventListener("click", function () {

            filterButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            this.classList.add("active");

            const filter = this.dataset.filter;

            projectItems.forEach(project => {

                const category = project.dataset.category;

                if (filter === "all" || filter === category) {
                    project.classList.remove("hide");
                } else {
                    project.classList.add("hide");
                }

            });
        });
    });

    // CONTACT FORM - EMAIL COMPOSE
    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name =
            document.getElementById("name").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const subject =
            document.getElementById("subject").value.trim();

        const message =
            document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) {
            alert("Please complete all fields.");
            return;
        }

        const recipient = "djhayo045@email.com";

        const body =
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

        const mailLink =
            `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        window.location.href = mailLink;
    });

});
