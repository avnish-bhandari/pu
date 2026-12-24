document.addEventListener("DOMContentLoaded", () => {
    // 1. Mobile Navigation Toggle
    const navToggle = document.getElementById("navToggle");
    const mainNav = document.getElementById("mainNav");

    if (navToggle && mainNav) {
        navToggle.addEventListener("click", () => {
            const isOpen = mainNav.classList.toggle("is-open");
            navToggle.setAttribute("aria-expanded", String(isOpen));
        });

        mainNav.querySelectorAll(".nav-link").forEach((link) => {
            link.addEventListener("click", () => {
                mainNav.classList.remove("is-open");
                navToggle.setAttribute("aria-expanded", "false");
            });
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && mainNav.classList.contains("is-open")) {
                mainNav.classList.remove("is-open");
                navToggle.setAttribute("aria-expanded", "false");
                navToggle.focus();
            }
        });
    }

    // 2. Enquire Now Scroll & Focus
    document.querySelectorAll(".js-scroll-enquiry").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            const target = document.getElementById("enquiry-form-section");
            const firstInput = document.getElementById("fullName");
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: "smooth", block: "start" });
                if (firstInput) {
                    setTimeout(() => firstInput.focus({ preventScroll: true }), 450);
                }
            }
        });
    });

    // 3. FAQ Accordion
    const faqButtons = document.querySelectorAll(".faq-question");
    faqButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const isExpanded = button.getAttribute("aria-expanded") === "true";
            const answer = button.nextElementSibling;

            faqButtons.forEach((otherBtn) => {
                if (otherBtn !== button) {
                    otherBtn.setAttribute("aria-expanded", "false");
                    if (otherBtn.nextElementSibling) {
                        otherBtn.nextElementSibling.hidden = true;
                    }
                }
            });

            button.setAttribute("aria-expanded", String(!isExpanded));
            if (answer) {
                answer.hidden = isExpanded;
            }
        });
    });

    // 4. Dummy Enquiry Form Validation & Submission
    const form = document.getElementById("nidaEnquiryForm");
    const statusBox = document.getElementById("formStatusMessage");

    if (form) {
        const fields = {
            fullName: {
                el: document.getElementById("fullName"),
                err: document.getElementById("fullNameError"),
                validate: (val) => val.trim().length >= 2 ? "" : "Please enter your full name."
            },
            emailAddress: {
                el: document.getElementById("emailAddress"),
                err: document.getElementById("emailAddressError"),
                validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) ? "" : "Please enter a valid email address."
            },
            mobileNumber: {
                el: document.getElementById("mobileNumber"),
                err: document.getElementById("mobileNumberError"),
                validate: (val) => /^[0-9]{10}$/.test(val.trim()) ? "" : "Please enter a valid 10-digit mobile number."
            },
            classStream: {
                el: document.getElementById("classStream"),
                err: document.getElementById("classStreamError"),
                validate: (val) => val !== "" ? "" : "Please select your Class 12 stream."
            },
            stateSelect: {
                el: document.getElementById("stateSelect"),
                err: document.getElementById("stateSelectError"),
                validate: (val) => val !== "" ? "" : "Please select your state."
            },
            consentCheck: {
                el: document.getElementById("consentCheck"),
                err: document.getElementById("consentCheckError"),
                validate: (_, el) => el.checked ? "" : "Please provide consent to continue."
            }
        };

        const validateField = (key) => {
            const { el, err, validate } = fields[key];
            if (!el) return true;
            const message = validate(el.value, el);
            if (err) err.textContent = message;
            if (el.type !== "checkbox") {
                el.classList.toggle("is-invalid", message !== "");
            }
            return message === "";
        };

        Object.keys(fields).forEach((key) => {
            const { el } = fields[key];
            if (!el) return;
            const eventName = el.tagName === "SELECT" || el.type === "checkbox" ? "change" : "input";
            el.addEventListener(eventName, () => {
                if (statusBox) statusBox.hidden = true;
                validateField(key);
            });
        });

        form.addEventListener("submit", (e) => {
            e.preventDefault();
            if (statusBox) statusBox.hidden = true;

            let allValid = true;
            let firstInvalid = null;

            Object.keys(fields).forEach((key) => {
                const valid = validateField(key);
                if (!valid) {
                    allValid = false;
                    if (!firstInvalid) firstInvalid = fields[key].el;
                }
            });

            if (!allValid) {
                if (firstInvalid) firstInvalid.focus();
                return;
            }

            form.reset();
            Object.keys(fields).forEach((key) => {
                if (fields[key].err) fields[key].err.textContent = "";
                if (fields[key].el && fields[key].el.type !== "checkbox") {
                    fields[key].el.classList.remove("is-invalid");
                }
            });

            if (statusBox) {
                statusBox.textContent = "Demo form submitted. No information has been saved.";
                statusBox.hidden = false;
            }
        });
    }

    // 5. Floating Actions Reveal on Scroll & Back-to-Top
    const floatingActions = document.getElementById("floatingActions");
    const scrollTopBtn = document.getElementById("scrollTopBtn");

    if (floatingActions) {
        const toggleFloatingActions = () => {
            floatingActions.classList.toggle("is-visible", window.scrollY > 300);
        };
        window.addEventListener("scroll", toggleFloatingActions, { passive: true });
        toggleFloatingActions();
    }

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }
});
