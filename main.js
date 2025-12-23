document.addEventListener("DOMContentLoaded", () => {
    const items = document.querySelectorAll(".faq-card");

    items.forEach(item => {
        const head = item.querySelector(".faq-card__head");
        const body = item.querySelector(".faq-card__body");

        head.addEventListener("click", () => {
            const isActive = item.classList.contains("active");

            items.forEach(i => {
                i.classList.remove("active");
                i.querySelector(".faq-card__body").style.maxHeight = null;
            });

            if (!isActive) {
                item.classList.add("active");
                body.style.maxHeight = body.scrollHeight + "px";
            }
        });
    });
});


// ---------------------------
document.addEventListener("DOMContentLoaded", () => {
    const banner = document.getElementById("cookie");
    const accept = document.getElementById("cookieAccept");
    const decline = document.getElementById("cookieDecline");

    if (localStorage.getItem("cookieChoice")) {
        banner.classList.add("hidden");
        return;
    }

    accept.addEventListener("click", () => {
        localStorage.setItem("cookieChoice", "accepted");
        banner.classList.add("hidden");
    });

    decline.addEventListener("click", () => {
        localStorage.setItem("cookieChoice", "declined");
        banner.classList.add("hidden");
    });
});


// ----------------------------
document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".header__toggle");
    const drawer = document.querySelector(".drawer");
    const body = document.body;
    const links = drawer.querySelectorAll("a");

    const openMenu = () => {
        drawer.classList.add("active");
        toggle.classList.add("active");
        body.classList.add("menu-lock");
    };

    const closeMenu = () => {
        drawer.classList.remove("active");
        toggle.classList.remove("active");
        body.classList.remove("menu-lock");
    };

    toggle.addEventListener("click", (e) => {
        e.stopPropagation();
        drawer.classList.contains("active") ? closeMenu() : openMenu();
    });

    drawer.addEventListener("click", (e) => {
        if (e.target === drawer) {
            closeMenu();
        }
    });

    links.forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer.classList.contains("active")) {
            closeMenu();
        }
    });
});


// -----------------------
    const cards = document.querySelectorAll('.flow-card');

    const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.3 });

    cards.forEach(card => {
    card.style.opacity = 0;
    card.style.transform = 'translateY(30px)';
    observer.observe(card);
});

