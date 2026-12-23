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

    // Reusable infinite horizontal card carousel initializer
    const initCarousel = ({ trackId, prevId, nextId, cardSelector }) => {
        const track = document.getElementById(trackId);
        const prevBtn = document.getElementById(prevId);
        const nextBtn = document.getElementById(nextId);

        if (!track || !prevBtn || !nextBtn) return;

        const originalCards = Array.from(track.querySelectorAll(cardSelector));
        const originalCount = originalCards.length;
        if (!originalCount) return;

        const cloneCount = originalCount;
        const prependFragment = document.createDocumentFragment();
        const appendFragment = document.createDocumentFragment();

        originalCards.forEach((card) => {
            const beforeClone = card.cloneNode(true);
            beforeClone.classList.add("carousel-clone");
            beforeClone.setAttribute("aria-hidden", "true");
            prependFragment.appendChild(beforeClone);

            const afterClone = card.cloneNode(true);
            afterClone.classList.add("carousel-clone");
            afterClone.setAttribute("aria-hidden", "true");
            appendFragment.appendChild(afterClone);
        });

        track.prepend(prependFragment);
        track.append(appendFragment);

        let index = cloneCount;

        const setPosition = (withTransition) => {
            const firstCard = track.querySelector(cardSelector);
            if (!firstCard) return;

            const cardWidth = firstCard.getBoundingClientRect().width;
            const gap = parseFloat(getComputedStyle(track).gap) || 16;

            track.style.transition = withTransition ? "" : "none";
            track.style.transform = `translateX(-${index * (cardWidth + gap)}px)`;

            if (!withTransition) {
                track.offsetWidth; // Force reflow so subsequent transitions animate cleanly
            }
        };

        const normalizeIndex = () => {
            if (index >= cloneCount + originalCount) {
                index -= originalCount;
                setPosition(false);
            } else if (index < cloneCount) {
                index += originalCount;
                setPosition(false);
            }
        };

        setPosition(false);

        prevBtn.addEventListener("click", () => {
            if (index < cloneCount) {
                index += originalCount;
                setPosition(false);
            }
            index -= 1;
            setPosition(true);
        });

        nextBtn.addEventListener("click", () => {
            if (index >= cloneCount + originalCount) {
                index -= originalCount;
                setPosition(false);
            }
            index += 1;
            setPosition(true);
        });

        track.addEventListener("transitionend", (e) => {
            if (e.target === track && e.propertyName === "transform") {
                normalizeIndex();
            }
        });

        window.addEventListener("resize", () => setPosition(false));
    };

    initCarousel({
        trackId: "facultyTrack",
        prevId: "facultyPrev",
        nextId: "facultyNext",
        cardSelector: ".faculty-card"
    });

    initCarousel({
        trackId: "lifeTrack",
        prevId: "lifePrev",
        nextId: "lifeNext",
        cardSelector: ".life-card"
    });

    initCarousel({
        trackId: "campusTrack",
        prevId: "campusPrev",
        nextId: "campusNext",
        cardSelector: ".state-campus-card"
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
