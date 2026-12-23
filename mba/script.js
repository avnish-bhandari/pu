document.addEventListener("DOMContentLoaded", () => {
    // Tab switching between Register and Login
    const tabs = document.querySelectorAll(".auth-tab");
    const forms = {
        register: document.getElementById("registerForm"),
        login: document.getElementById("loginForm")
    };

    tabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const target = tab.dataset.tab;

            tabs.forEach((t) => {
                const isActive = t.dataset.tab === target;
                t.classList.toggle("active", isActive);
                t.setAttribute("aria-selected", String(isActive));
            });

            Object.entries(forms).forEach(([key, form]) => {
                form.classList.toggle("active", key === target);
            });
        });
    });

    // Dependent State -> City dropdown
    const citiesByState = {
        MP: ["Indore", "Bhopal", "Gwalior", "Jabalpur", "Ujjain"],
        MH: ["Mumbai", "Pune", "Nagpur", "Nashik"],
        DL: ["New Delhi", "Dwarka", "Rohini"],
        RJ: ["Jaipur", "Udaipur", "Jodhpur", "Kota"],
        UP: ["Lucknow", "Noida", "Kanpur", "Varanasi"],
        GJ: ["Ahmedabad", "Surat", "Vadodara", "Rajkot"]
    };

    const stateSelect = document.getElementById("stateSelect");
    const citySelect = document.getElementById("citySelect");

    stateSelect.addEventListener("change", () => {
        const selectedState = stateSelect.value;
        citySelect.innerHTML = '<option value="">Select City</option>';

        if (selectedState && citiesByState[selectedState]) {
            citiesByState[selectedState].forEach((city) => {
                const option = document.createElement("option");
                option.value = city.toLowerCase().replace(/\s+/g, "-");
                option.textContent = city;
                citySelect.appendChild(option);
            });
        }
    });

    // Update select color when a value is chosen
    document.querySelectorAll(".auth-form select").forEach((select) => {
        select.addEventListener("change", () => {
            select.classList.toggle("has-value", select.value !== "");
        });
    });

    // Form submission feedback
    const registerForm = document.getElementById("registerForm");
    const registerFeedback = document.getElementById("registerFeedback");

    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = registerForm.elements.name.value.trim();
        const email = registerForm.elements.email.value.trim();
        const phone = registerForm.elements.phone.value.trim();
        const program = registerForm.elements.program.value;

        if (!name || !email || !phone || !program) {
            registerFeedback.textContent = "Please fill in all required (*) fields.";
            registerFeedback.classList.add("error");
            return;
        }

        registerFeedback.classList.remove("error");
        registerFeedback.textContent = "Thank you! Your registration has been submitted.";
        registerForm.reset();
        document.querySelectorAll(".auth-form select").forEach((s) => s.classList.remove("has-value"));
    });

    const loginForm = document.getElementById("loginForm");
    const loginFeedback = document.getElementById("loginFeedback");

    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = loginForm.elements.loginEmail.value.trim();
        const password = loginForm.elements.loginPassword.value.trim();

        if (!email || !password) {
            loginFeedback.textContent = "Please enter your email and password.";
            loginFeedback.classList.add("error");
            return;
        }

        loginFeedback.classList.remove("error");
        loginFeedback.textContent = "Logging in...";
    });

    // Reusable horizontal card carousel initializer
    const initCarousel = ({ trackId, prevId, nextId, cardSelector, getVisibleCount }) => {
        const track = document.getElementById(trackId);
        const prevBtn = document.getElementById(prevId);
        const nextBtn = document.getElementById(nextId);

        if (!track || !prevBtn || !nextBtn) return;

        let index = 0;

        const update = () => {
            const cards = track.querySelectorAll(cardSelector);
            if (!cards.length) return;

            const maxIndex = Math.max(0, cards.length - getVisibleCount());
            index = Math.min(Math.max(index, 0), maxIndex);

            const cardWidth = cards[0].getBoundingClientRect().width;
            const gap = parseFloat(getComputedStyle(track).gap) || 16;
            track.style.transform = `translateX(-${index * (cardWidth + gap)}px)`;
        };

        prevBtn.addEventListener("click", () => {
            const cards = track.querySelectorAll(cardSelector);
            const maxIndex = Math.max(0, cards.length - getVisibleCount());
            index = index > 0 ? index - 1 : maxIndex;
            update();
        });

        nextBtn.addEventListener("click", () => {
            const cards = track.querySelectorAll(cardSelector);
            const maxIndex = Math.max(0, cards.length - getVisibleCount());
            index = index < maxIndex ? index + 1 : 0;
            update();
        });

        window.addEventListener("resize", update);
    };

    initCarousel({
        trackId: "facultyTrack",
        prevId: "facultyPrev",
        nextId: "facultyNext",
        cardSelector: ".faculty-card",
        getVisibleCount: () => (window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 3 : 6)
    });

    initCarousel({
        trackId: "lifeTrack",
        prevId: "lifePrev",
        nextId: "lifeNext",
        cardSelector: ".life-card",
        getVisibleCount: () => (window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 4)
    });

    initCarousel({
        trackId: "campusTrack",
        prevId: "campusPrev",
        nextId: "campusNext",
        cardSelector: ".state-campus-card",
        getVisibleCount: () => (window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3)
    });

    // Profile building accordion
    document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
        trigger.addEventListener("click", () => {
            const item = trigger.closest(".accordion-item");
            const isOpen = item.classList.toggle("open");
            trigger.setAttribute("aria-expanded", String(isOpen));
        });
    });

    // Show sticky right actions on scroll & scroll-to-top button
    const stickyActions = document.getElementById("stickyActions");
    const scrollTopBtn = document.getElementById("scrollTopBtn");

    if (stickyActions) {
        const toggleStickyActions = () => {
            stickyActions.classList.toggle("visible", window.scrollY > 300);
        };

        window.addEventListener("scroll", toggleStickyActions, { passive: true });
        toggleStickyActions();
    }

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
});
