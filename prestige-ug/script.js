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

    // Reusable seamless infinite horizontal card carousel initializer
    const initCarousel = ({ trackId, prevId, nextId, cardSelector, autoInterval = 3000 }) => {
        const track = document.getElementById(trackId);
        const prevBtn = document.getElementById(prevId);
        const nextBtn = document.getElementById(nextId);

        if (!track || !prevBtn || !nextBtn) return;

        const originalCards = Array.from(track.querySelectorAll(cardSelector));
        const originalCount = originalCards.length;
        if (originalCount === 0) return;

        const cloneCount = originalCount;

        // Prepend clones of the end and append clones of the start for seamless wrapping
        const headFragment = document.createDocumentFragment();
        const tailFragment = document.createDocumentFragment();

        originalCards.forEach((card) => {
            const tailClone = card.cloneNode(true);
            tailClone.setAttribute("aria-hidden", "true");
            tailFragment.appendChild(tailClone);

            const headClone = card.cloneNode(true);
            headClone.setAttribute("aria-hidden", "true");
            headFragment.appendChild(headClone);
        });

        track.insertBefore(headFragment, track.firstChild);
        track.appendChild(tailFragment);

        let index = cloneCount;
        let isTransitioning = false;
        let autoTimer = null;

        const getStepSize = () => {
            const firstCard = track.querySelector(cardSelector);
            if (!firstCard) return 0;
            const cardWidth = firstCard.getBoundingClientRect().width;
            const gap = parseFloat(getComputedStyle(track).gap) || 16;
            return cardWidth + gap;
        };

        const applyTransform = (animate = true) => {
            const step = getStepSize();
            if (!animate) {
                track.style.transition = "none";
            }
            track.style.transform = `translateX(-${index * step}px)`;
            if (!animate) {
                track.offsetHeight; // force reflow before restoring transition
                track.style.transition = "";
            }
        };

        const normalizeIndex = () => {
            if (index >= cloneCount + originalCount) {
                index -= originalCount;
                applyTransform(false);
            } else if (index < cloneCount) {
                index += originalCount;
                applyTransform(false);
            }
            isTransitioning = false;
        };

        const moveBy = (delta) => {
            if (isTransitioning) {
                normalizeIndex();
            }
            isTransitioning = true;
            index += delta;
            applyTransform(true);
        };

        track.addEventListener("transitionend", (e) => {
            if (e.target === track && e.propertyName === "transform") {
                normalizeIndex();
            }
        });

        prevBtn.addEventListener("click", () => {
            moveBy(-1);
            restartAutoScroll();
        });

        nextBtn.addEventListener("click", () => {
            moveBy(1);
            restartAutoScroll();
        });

        const stopAutoScroll = () => {
            if (autoTimer) {
                clearInterval(autoTimer);
                autoTimer = null;
            }
        };

        const startAutoScroll = () => {
            stopAutoScroll();
            if (autoInterval > 0) {
                autoTimer = setInterval(() => {
                    if (!document.hidden) {
                        moveBy(1);
                    }
                }, autoInterval);
            }
        };

        const restartAutoScroll = () => {
            startAutoScroll();
        };

        const wrapper = track.parentElement?.parentElement || track.parentElement;
        if (wrapper) {
            wrapper.addEventListener("mouseenter", stopAutoScroll);
            wrapper.addEventListener("mouseleave", startAutoScroll);
            wrapper.addEventListener("focusin", stopAutoScroll);
            wrapper.addEventListener("focusout", startAutoScroll);
        }

        window.addEventListener("resize", () => applyTransform(false));

        // Position at first real card on load
        applyTransform(false);
        startAutoScroll();
    };

    initCarousel({
        trackId: "facultyTrack",
        prevId: "facultyPrev",
        nextId: "facultyNext",
        cardSelector: ".faculty-card",
        autoInterval: 3000
    });

    initCarousel({
        trackId: "lifeTrack",
        prevId: "lifePrev",
        nextId: "lifeNext",
        cardSelector: ".life-card",
        autoInterval: 3200
    });

    initCarousel({
        trackId: "campusTrack",
        prevId: "campusPrev",
        nextId: "campusNext",
        cardSelector: ".state-campus-card",
        autoInterval: 3500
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
