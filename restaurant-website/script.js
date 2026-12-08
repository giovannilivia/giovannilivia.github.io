document.addEventListener("DOMContentLoaded", () => {
    /* =========================================
       SIDEBAR DRAWER TOGGLE
       ========================================= */
    const menuToggle = document.getElementById("menuToggle");
    const navDrawer = document.getElementById("navDrawer");

    if (menuToggle && navDrawer) {
        const navLinks = navDrawer.querySelectorAll("a");

        menuToggle.addEventListener("click", () => {
            menuToggle.classList.toggle("open");
            navDrawer.classList.toggle("active");
        });

        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                menuToggle.classList.remove("open");
                navDrawer.classList.remove("active");
            });
        });
    }

    /* =========================================
       ACTIVE NAV LINK HIGHLIGHTING
       ========================================= */
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-drawer a").forEach((link) => {
        const href = link.getAttribute("href");
        if (href === currentPage) {
            link.classList.add("active-link");
        }
    });

    /* =========================================
       MENU PAGE CUISINE FILTER & EXACT ITEM SCROLL
       ========================================= */
    const filterButtons = document.querySelectorAll(".cuisine-btn");
    const menuItems = document.querySelectorAll(".menu-item");
    const subpageLayout = document.querySelector(".subpage-layout");
    const stickyBar = document.querySelector(".cuisine-filter-bar");

    function applyCuisineFilter(filterValue) {
        const filter = (filterValue || "all").toLowerCase().trim();

        filterButtons.forEach((btn) => {
            const btnFilter = (btn.dataset.filter || "").toLowerCase().trim();
            btn.classList.toggle("active", btnFilter === filter);
        });

        if (subpageLayout) {
            subpageLayout.classList.remove("filter-japan", "filter-vietnam", "filter-thailand");
            if (filter !== "all") {
                subpageLayout.classList.add(`filter-${filter}`);
            }
        }

        menuItems.forEach((item) => {
            const itemCulture = (item.dataset.culture || item.dataset.cuisine || "").toLowerCase().trim();
            item.classList.remove("dimmed", "highlight-japan", "highlight-vietnam", "highlight-thailand");

            if (filter === "all") {
                return;
            }

            if (itemCulture === filter) {
                item.classList.add(`highlight-${filter}`);
            } else {
                item.classList.add("dimmed");
            }
        });
    }

    function scrollToDish(hashOrId) {
        if (!hashOrId) return;
        const targetId = hashOrId.startsWith("#") ? hashOrId.slice(1) : hashOrId;
        if (!targetId) return;

        const targetEl = document.getElementById(targetId);
        if (!targetEl) return;

        const performScroll = () => {
            const headerOffset = (stickyBar ? stickyBar.offsetHeight : 0) + 28;
            const rect = targetEl.getBoundingClientRect();
            const targetY = rect.top + window.scrollY - headerOffset;

            window.scrollTo({
                top: Math.max(0, targetY),
                behavior: "smooth"
            });
        };

        requestAnimationFrame(() => {
            setTimeout(performScroll, 180);
        });
    }

    if (filterButtons.length > 0) {
        filterButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                applyCuisineFilter(btn.dataset.filter);
            });
        });

        const urlParams = new URLSearchParams(window.location.search);
        const initialFilter = urlParams.get("filter") || "all";
        applyCuisineFilter(initialFilter);
    }

    document.querySelectorAll('a[href*="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (e) => {
            const rawHref = anchor.getAttribute("href");
            if (!rawHref) return;

            const [pathPart, hashPart] = rawHref.split("#");
            const linkPage = (pathPart || "").split("?")[0].split("/").pop() || currentPage;

            if (linkPage === currentPage && hashPart) {
                const queryString = (pathPart || "").split("?")[1] || "";
                if (queryString) {
                    const linkParams = new URLSearchParams(queryString);
                    const linkFilter = linkParams.get("filter");
                    if (linkFilter && filterButtons.length > 0) {
                        applyCuisineFilter(linkFilter);
                    }
                }
                e.preventDefault();
                window.history.pushState(null, "", rawHref);
                scrollToDish(hashPart);
            }
        });
    });

    window.addEventListener("hashchange", () => {
        scrollToDish(window.location.hash);
    });

    if (window.location.hash) {
        if (document.readyState === "complete") {
            scrollToDish(window.location.hash);
        } else {
            window.addEventListener("load", () => scrollToDish(window.location.hash), { once: true });
            setTimeout(() => scrollToDish(window.location.hash), 220);
        }
    }

    /* =========================================
       RESERVATION & CONTACT FORM FEEDBACK
       ========================================= */
    const ezoForms = document.querySelectorAll(".ezo-form");
    ezoForms.forEach((form) => {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            const feedback = form.querySelector(".form-feedback");
            if (feedback) {
                feedback.textContent = "Received — we'll get back to you shortly.";
            }
            form.reset();
        });
    });
});