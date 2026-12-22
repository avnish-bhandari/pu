document.addEventListener("DOMContentLoaded", () => {
    // Hero Admissions Form
    const heroForm = document.getElementById("heroAdmissionsForm");
    const heroFeedback = document.getElementById("heroFormFeedback");

    if (heroForm && heroFeedback) {
        heroForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const nameInput = document.getElementById("applicantName");
            const emailInput = document.getElementById("applicantEmail");
            const phoneInput = document.getElementById("applicantPhone");
            const programSelect = document.getElementById("applicantProgram");

            heroFeedback.classList.remove("d-none", "text-danger", "text-primary");

            if (
                !nameInput.value.trim() ||
                !emailInput.checkValidity() ||
                !phoneInput.value.trim() ||
                !programSelect.value
            ) {
                heroFeedback.textContent = "Please complete all fields with valid details.";
                heroFeedback.classList.add("text-danger");
                return;
            }

            heroFeedback.textContent = `Thank you, ${nameInput.value.trim()}! Inquiry received for ${programSelect.value}.`;
            heroFeedback.classList.add("text-primary");
            heroForm.reset();
        });
    }

    // Falling Recruiter Balls on Scroll & Individual Hover Physics
    const partnersStage = document.getElementById("partnersStage");
    if (partnersStage) {
        const balls = partnersStage.querySelectorAll(".partner-ball");

        balls.forEach((ball) => {
            ball.addEventListener("animationend", () => {
                ball.classList.add("is-settled");
            });

            ball.addEventListener("mousemove", (event) => {
                if (!ball.classList.contains("is-settled") || window.innerWidth < 768) return;
                const rect = ball.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;
                const dx = cx - event.clientX;
                const dy = cy - event.clientY;
                const dist = Math.hypot(dx, dy) || 1;
                const push = 16;
                const moveX = (dx / dist) * push;
                const moveY = (dy / dist) * push - 6;
                ball.style.transform = `translate(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px) scale(1.08) rotate(0deg)`;
            });

            ball.addEventListener("mouseleave", () => {
                ball.style.transform = "";
            });
        });

        if ("IntersectionObserver" in window) {
            const observer = new IntersectionObserver(
                (entries, obs) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            partnersStage.classList.add("is-fallen");
                            obs.unobserve(entry.target);
                        }
                    });
                },
                { threshold: 0.25 }
            );
            observer.observe(partnersStage);
        } else {
            partnersStage.classList.add("is-fallen");
        }
    }

    // Hide navbar on scroll down, show on scroll up
    const navbarOverlay = document.querySelector(".navbar-overlay");
    if (navbarOverlay) {
        let lastScrollY = window.scrollY;

        window.addEventListener(
            "scroll",
            () => {
                const currentScrollY = window.scrollY;

                if (currentScrollY <= 80) {
                    navbarOverlay.classList.remove("is-hidden");
                } else if (currentScrollY > lastScrollY + 4) {
                    navbarOverlay.classList.add("is-hidden");
                } else if (currentScrollY < lastScrollY - 4) {
                    navbarOverlay.classList.remove("is-hidden");
                }

                lastScrollY = currentScrollY;
            },
            { passive: true }
        );
    }

    // Close mobile navbar collapse on link click
    const mainNavbar = document.getElementById("mainNavbar");
    if (mainNavbar && typeof bootstrap !== "undefined") {
        mainNavbar.querySelectorAll("a.nav-link, a.prestige-btn-solid").forEach((link) => {
            link.addEventListener("click", () => {
                if (mainNavbar.classList.contains("show")) {
                    bootstrap.Collapse.getOrCreateInstance(mainNavbar).hide();
                }
            });
        });
    }

    // Scroll to Top Button
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    if (scrollTopBtn) {
        const toggleScrollBtn = () => {
            scrollTopBtn.classList.toggle("is-visible", window.scrollY > 200);
        };

        window.addEventListener("scroll", toggleScrollBtn, { passive: true });
        toggleScrollBtn();

        scrollTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // Key Highlights Expanding Panels (Hover & Focus/Click)
    const highlightPanels = document.querySelectorAll(".highlight-panel");
    if (highlightPanels.length) {
        const activatePanel = (target) => {
            highlightPanels.forEach((panel) => {
                panel.classList.toggle("is-active", panel === target);
            });
        };

        highlightPanels.forEach((panel) => {
            panel.addEventListener("mouseenter", () => activatePanel(panel));
            panel.addEventListener("focus", () => activatePanel(panel));
            panel.addEventListener("click", () => activatePanel(panel));
        });
    }

    // Why Master's at PU Accordion
    const whyPuItems = document.querySelectorAll(".why-pu-item");
    if (whyPuItems.length) {
        whyPuItems.forEach((item) => {
            const trigger = item.querySelector(".why-pu-trigger");
            const icon = item.querySelector(".why-pu-toggle-icon i");
            if (!trigger || !icon) return;

            trigger.addEventListener("click", () => {
                const wasOpen = item.classList.contains("is-open");

                whyPuItems.forEach((other) => {
                    other.classList.remove("is-open");
                    const otherTrigger = other.querySelector(".why-pu-trigger");
                    const otherIcon = other.querySelector(".why-pu-toggle-icon i");
                    if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
                    if (otherIcon) {
                        otherIcon.classList.remove("bi-dash");
                        otherIcon.classList.add("bi-plus");
                    }
                });

                if (!wasOpen) {
                    item.classList.add("is-open");
                    trigger.setAttribute("aria-expanded", "true");
                    icon.classList.remove("bi-plus");
                    icon.classList.add("bi-dash");
                }
            });
        });
    }

    // Interactive Infographic Admission Process (9 Stages)
    const processStepsData = [
        {
            tag: "Step 01 of 09",
            title: "Eligibility Criteria",
            img: "https://d1zonb7pzomobl.cloudfront.net/wp-content/uploads/2025/11/universities-for-undergraduates-in-india-scaled-1.jpg",
            html: `
                <ul class="process-clean-list mb-0">
                    <li>Minimum Bachelor’s Degree from a recognized university.</li>
                    <li>Minimum 50% in Class 10, Class 12 and the undergraduate degree.</li>
                </ul>
            `
        },
        {
            tag: "Step 02 of 09",
            title: "Application Fee & Entrance Examination",
            img: "https://d1zonb7pzomobl.cloudfront.net/wp-content/uploads/2025/11/scholarships-for-undergraduate-students.jpg",
            html: `
                <p class="mb-2">Appearing for at least one of the following entrance examinations is mandatory:</p>
                <div class="d-flex flex-wrap gap-2 mb-3">
                    <span class="process-exam-tag">CAT</span>
                    <span class="process-exam-tag">XAT</span>
                    <span class="process-exam-tag">GMAT</span>
                    <span class="process-exam-tag">GATE</span>
                    <span class="process-exam-tag">GRE</span>
                    <span class="process-exam-tag">CMAT</span>
                </div>
                <ul class="process-clean-list mb-0">
                    <li>Students must select at least one of the above examinations to proceed with the application.</li>
                    <li>Students will be required to provide their Roll Number, Examination Year and upload a copy of their Admit Card for verification.</li>
                    <li>The application process cannot proceed without providing and verifying the mandatory examination details.</li>
                    <li>The application fee for all PG programs is <strong>₹500</strong>.</li>
                    <li>Students will also have the option to upload their scorecard in the document upload section.</li>
                </ul>
            `
        },
        {
            tag: "Step 03 of 09",
            title: "Application Submission",
            img: "https://pu-wp-site.s3.ap-south-1.amazonaws.com/wp-content/uploads/2022/12/09144556/susan-q-yin-2JIvboGLeho-unsplash-1024x683.jpg",
            html: `
                <ul class="process-clean-list mb-0">
                    <li>Complete the online application form available on the institute’s official website.</li>
                    <li>The registration fee must be paid for the application to be considered.</li>
                    <li>Students must submit a valid CAT/XAT/CMAT/MAT/NMAT/GMAT/GRE/ATMA entrance exam scorecard or appear for the PU Test (PUT).</li>
                </ul>
            `
        },
        {
            tag: "Step 04 of 09",
            title: "Required Documents",
            img: "https://d1zonb7pzomobl.cloudfront.net/wp-content/uploads/2025/11/universities-for-undergraduates-in-india-scaled-1.jpg",
            html: `
                <ul class="process-clean-list mb-0">
                    <li>10th and 12th-grade certificates</li>
                    <li>Undergraduate Educational certificates</li>
                    <li>Undergraduate Degree certificates</li>
                    <li>Transfer Certificate and character certificate</li>
                    <li>Photo ID proof (Aadhaar/Passport)</li>
                    <li>Passport-size photograph</li>
                </ul>
            `
        },
        {
            tag: "Step 05 of 09",
            title: "Screening & Shortlisting",
            img: "https://d1zonb7pzomobl.cloudfront.net/wp-content/uploads/2025/11/scholarships-for-undergraduate-students.jpg",
            html: `
                <p class="mb-2">Applications are reviewed based on:</p>
                <ul class="process-clean-list mb-0">
                    <li>Academic record and character certificate</li>
                    <li>Professional achievements</li>
                    <li>Statement of Purpose (SOP) or Career Goals Essay (if applicable)</li>
                </ul>
            `
        },
        {
            tag: "Step 06 of 09",
            title: "Personal Interaction / Interview",
            img: "https://pu-wp-site.s3.ap-south-1.amazonaws.com/wp-content/uploads/2022/12/09144556/susan-q-yin-2JIvboGLeho-unsplash-1024x683.jpg",
            html: `
                <p class="mb-0">Shortlisted candidates are invited for an On-Campus Group Discussion and Personal Interview.</p>
            `
        },
        {
            tag: "Step 07 of 09",
            title: "Selection & Offer Letter",
            img: "https://d1zonb7pzomobl.cloudfront.net/wp-content/uploads/2025/11/universities-for-undergraduates-in-india-scaled-1.jpg",
            html: `
                <p class="mb-2">Selected candidates receive a Provisional Admission Offer via email.</p>
                <p class="mb-2 fw-semibold">Admission is confirmed upon:</p>
                <ul class="process-clean-list mb-0">
                    <li>Acceptance of the offer</li>
                    <li>Submission of required documents</li>
                    <li>Payment of the first installment of Programs fees</li>
                </ul>
            `
        },
        {
            tag: "Step 08 of 09",
            title: "Program Fees Payment",
            img: "https://d1zonb7pzomobl.cloudfront.net/wp-content/uploads/2025/11/scholarships-for-undergraduate-students.jpg",
            html: `
                <p class="fw-semibold mb-2">Fee Structures:</p>
                <div class="table-responsive">
                    <table class="table table-bordered process-fee-table mb-2">
                        <thead>
                            <tr>
                                <th>Program / Facility</th>
                                <th>Fee (Per Annum)*</th>
                                <th>Details</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="fw-semibold">2-Year Master’s Program</td>
                                <td class="fw-semibold text-nowrap">INR 5.5 Lakhs</td>
                                <td>Tuition fee per academic year</td>
                            </tr>
                            <tr>
                                <td class="fw-semibold">On-Campus Hostel Accommodation (Mandatory)</td>
                                <td class="fw-semibold text-nowrap">INR 1.1 Lakh</td>
                                <td>Twin-sharing rooms with centralized air-conditioning, including 4 vegetarian meals / day.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p class="small text-muted mb-0">*Fees may be revised upward on a year-on-year basis.</p>
            `
        },
        {
            tag: "Step 09 of 09",
            title: "Orientation & Programs Commencement",
            img: "images/hero-campus.jpg",
            html: `
                <ul class="process-clean-list mb-0">
                    <li>Candidates attend a pre-Programs orientation session introducing faculty, curriculum, and expectations.</li>
                    <li>Classes commence as per the academic calendar.</li>
                </ul>
            `
        }
    ];

    const stepButtons = document.querySelectorAll(".process-step-btn");
    const lineFill = document.getElementById("processLineFill");
    const stageTag = document.getElementById("processStageTag");
    const detailTitle = document.getElementById("processDetailTitle");
    const detailContent = document.getElementById("processDetailContent");
    const detailImg = document.getElementById("processDetailImg");
    const detailScroll = document.getElementById("processDetailScroll");
    const prevBtn = document.getElementById("processPrevBtn");
    const nextBtn = document.getElementById("processNextBtn");

    if (stepButtons.length && stageTag && detailTitle && detailContent) {
        let currentStep = 0;

        const renderStep = (index) => {
            currentStep = index;
            const data = processStepsData[index];

            stepButtons.forEach((btn, idx) => {
                btn.classList.toggle("is-active", idx === index);
                btn.classList.toggle("is-completed", idx < index);
                btn.setAttribute("aria-pressed", idx === index ? "true" : "false");
            });

            if (lineFill) {
                const pct = `${(index / (processStepsData.length - 1)) * 100}%`;
                if (window.innerWidth < 992) {
                    lineFill.style.width = pct;
                    lineFill.style.height = "100%";
                } else {
                    lineFill.style.height = pct;
                    lineFill.style.width = "100%";
                }
            }

            if (window.innerWidth < 992 && stepButtons[index]) {
                stepButtons[index].scrollIntoView({
                    behavior: "smooth",
                    inline: "center",
                    block: "nearest"
                });
            }

            stageTag.textContent = data.tag;
            detailTitle.textContent = data.title;
            detailContent.innerHTML = data.html;

            if (detailImg) {
                detailImg.src = data.img;
                detailImg.alt = data.title;
            }

            if (detailScroll) {
                detailScroll.scrollTop = 0;
                detailScroll.classList.remove("is-animating");
                void detailScroll.offsetWidth;
                detailScroll.classList.add("is-animating");
            }

            if (prevBtn) prevBtn.disabled = index === 0;
            if (nextBtn) nextBtn.disabled = index === processStepsData.length - 1;
        };

        stepButtons.forEach((btn) => {
            btn.addEventListener("click", () => {
                const idx = Number(btn.dataset.step);
                if (!Number.isNaN(idx)) renderStep(idx);
            });
        });

        if (prevBtn) {
            prevBtn.addEventListener("click", () => {
                if (currentStep > 0) renderStep(currentStep - 1);
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener("click", () => {
                if (currentStep < processStepsData.length - 1) renderStep(currentStep + 1);
            });
        }
    }
});
