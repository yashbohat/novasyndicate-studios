/**
 * NovaSyndicate Studios — Core UI Interactivity
 * Active navigation, header elevation, mobile drawer, scroll reveals,
 * card spotlight, clipboard actions, and project brief composer.
 */

(function () {
    "use strict";

    document.documentElement.classList.add("js-enhanced");

    const MOBILE_BREAKPOINT = 860;
    const STUDIO_EMAIL = "novasyndicate.studio@gmail.com";
    const STUDIO_WHATSAPP = "919322342957";

    /* ---------------- Toast Feedback ---------------- */
    let toastEl = null;
    let toastTimer = null;

    function showToast(message) {
        if (!toastEl) {
            toastEl = document.createElement("div");
            toastEl.className = "toast";
            toastEl.setAttribute("role", "status");
            toastEl.setAttribute("aria-live", "polite");
            document.body.appendChild(toastEl);
        }

        toastEl.textContent = message;
        toastEl.classList.add("visible");

        if (toastTimer) {
            clearTimeout(toastTimer);
        }

        toastTimer = setTimeout(() => {
            if (toastEl) {
                toastEl.classList.remove("visible");
            }
        }, 2800);
    }

    /* ---------------- Clipboard Helper ---------------- */
    async function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            return;
        }

        const fallback = document.createElement("textarea");
        fallback.value = text;
        fallback.setAttribute("readonly", "");
        fallback.style.position = "fixed";
        fallback.style.opacity = "0";
        document.body.appendChild(fallback);
        fallback.select();
        document.execCommand("copy");
        document.body.removeChild(fallback);
    }

    /* ---------------- Active Nav State ---------------- */
    function initActiveNav() {
        const navLinks = document.querySelectorAll("#nav a[href]");
        if (!navLinks.length) return;

        const segments = window.location.pathname.split("/").filter(Boolean);
        const lastSegment = segments.pop() || "index.html";
        const currentPage = lastSegment.includes(".")
            ? lastSegment.toLowerCase()
            : `${lastSegment.toLowerCase()}.html`;

        navLinks.forEach((link) => {
            const href = (link.getAttribute("href") || "").trim();
            if (!href || href.startsWith("#")) return;

            const linkPage = href.split("#")[0].toLowerCase() || "index.html";
            if (!link.classList.contains("nav-cta") && linkPage === currentPage) {
                link.classList.add("active");
                link.setAttribute("aria-current", "page");
            }
        });
    }

    /* ---------------- Header Scroll State ---------------- */
    function initHeaderScroll() {
        const header = document.getElementById("header");
        if (!header) return;

        const updateHeader = () => {
            header.classList.toggle("scrolled", window.scrollY > 24);
        };

        updateHeader();
        window.addEventListener("scroll", updateHeader, { passive: true });
    }

    /* ---------------- Mobile Drawer Toggle & Auto-Close ---------------- */
    function initMobileDrawer() {
        const hamburger = document.getElementById("hamburger");
        const nav = document.getElementById("nav");
        if (!hamburger || !nav) return;

        const setMenuOpen = (isOpen) => {
            nav.classList.toggle("active", isOpen);
            hamburger.classList.toggle("is-open", isOpen);
            hamburger.setAttribute("aria-expanded", String(isOpen));
        };

        hamburger.addEventListener("click", (event) => {
            event.stopPropagation();
            const isOpen = !nav.classList.contains("active");
            setMenuOpen(isOpen);
        });

        nav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => setMenuOpen(false));
        });

        document.addEventListener("click", (event) => {
            if (!nav.classList.contains("active")) return;
            if (!nav.contains(event.target) && !hamburger.contains(event.target)) {
                setMenuOpen(false);
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && nav.classList.contains("active")) {
                setMenuOpen(false);
                hamburger.focus();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > MOBILE_BREAKPOINT && nav.classList.contains("active")) {
                setMenuOpen(false);
            }
        });
    }

    /* ---------------- Smooth Anchor Scrolling ---------------- */
    function initSmoothScroll() {
        const header = document.getElementById("header");

        document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener("click", (event) => {
                const targetId = anchor.getAttribute("href");
                if (!targetId || targetId === "#") return;

                const target = document.querySelector(targetId);
                if (!target) return;

                event.preventDefault();
                const offset = header ? header.offsetHeight + 16 : 88;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;

                window.scrollTo({
                    top: Math.max(0, top),
                    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
                });
            });
        });
    }

    /* ---------------- Reveal Animations ---------------- */
    function initRevealAnimations() {
        const targets = document.querySelectorAll(".fade, .service-card");
        if (!targets.length) return;

        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced || !("IntersectionObserver" in window)) {
            targets.forEach((el) => el.classList.add("show"));
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                let batchDelay = 0;
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    entry.target.style.transitionDelay = `${Math.min(batchDelay, 220)}ms`;
                    entry.target.classList.add("show");
                    obs.unobserve(entry.target);
                    batchDelay += 55;
                });
            },
            { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
        );

        targets.forEach((el) => observer.observe(el));
    }

    /* ---------------- Card Spotlight Depth ---------------- */
    function initCardSpotlight() {
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

        document.querySelectorAll(".card").forEach((card) => {
            card.addEventListener("pointermove", (event) => {
                const rect = card.getBoundingClientRect();
                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;
                card.style.setProperty("--mouse-x", `${x}px`);
                card.style.setProperty("--mouse-y", `${y}px`);
            });
        });
    }

    /* ---------------- Copy Buttons ---------------- */
    function initCopyButtons() {
        document.querySelectorAll("[data-copy]").forEach((button) => {
            button.addEventListener("click", async () => {
                const value = button.getAttribute("data-copy");
                if (!value) return;

                const originalText = button.textContent;
                try {
                    await copyText(value);
                    button.textContent = "Copied!";
                    showToast(`Copied to clipboard: ${value}`);
                    setTimeout(() => {
                        button.textContent = originalText;
                    }, 1800);
                } catch (_err) {
                    showToast("Copy unavailable — please copy manually.");
                }
            });
        });
    }

    /* ---------------- Contact Page Brief Composer ---------------- */
    function initBriefComposer() {
        const form = document.getElementById("briefForm");
        if (!form) return;

        const nameInput = document.getElementById("briefName");
        const typeSelect = document.getElementById("briefType");
        const timelineSelect = document.getElementById("briefTimeline");
        const refInput = document.getElementById("briefReference");
        const notesInput = document.getElementById("briefNotes");
        const contextBanner = document.getElementById("briefContext");
        const feedbackEl = document.getElementById("briefFeedback");

        const sendEmailBtn = document.getElementById("sendEmailBrief");
        const sendWhatsappBtn = document.getElementById("sendWhatsappBrief");
        const copyBriefBtn = document.getElementById("copyBriefBtn");

        const params = new URLSearchParams(window.location.search);
        const requestedService = params.get("service");
        const requestedProject = params.get("project");

        if (requestedService && typeSelect) {
            const match = Array.from(typeSelect.options).find(
                (opt) => opt.value.toLowerCase() === requestedService.toLowerCase()
            );
            if (match) {
                typeSelect.value = match.value;
            }
            if (contextBanner) {
                contextBanner.textContent = `Pre-selected service scope: ${requestedService}`;
                contextBanner.classList.add("visible");
            }
        }

        if (requestedProject) {
            if (refInput && !refInput.value) {
                refInput.value = `Similar to ${requestedProject}`;
            }
            if (typeSelect) {
                const projectTypeMap = {
                    mentorind: "Full-Stack Web App",
                    ventoryx: "Full-Stack Web App",
                    "sai supermart": "Local Business Website"
                };
                const mapped = projectTypeMap[requestedProject.trim().toLowerCase()];
                if (mapped) {
                    typeSelect.value = mapped;
                }
            }
            if (contextBanner) {
                contextBanner.textContent = `Project inquiry reference: ${requestedProject}`;
                contextBanner.classList.add("visible");
            }
        }

        function setFeedback(message, isError = false) {
            if (!feedbackEl) return;
            feedbackEl.textContent = message;
            feedbackEl.classList.toggle("error", isError);
        }

        function buildBriefPayload() {
            const name = (nameInput?.value || "").trim();
            const type = typeSelect?.value || "Website Project";
            const timeline = timelineSelect?.value || "Flexible";
            const reference = (refInput?.value || "").trim();
            const notes = (notesInput?.value || "").trim();

            if (!name) {
                setFeedback("Please enter your name or brand before sending.", true);
                nameInput?.focus();
                return null;
            }

            if (!notes) {
                setFeedback("Please add a brief description of your project goals.", true);
                notesInput?.focus();
                return null;
            }

            const lines = [
                `Project Inquiry — NovaSyndicate Studios`,
                `Client / Brand: ${name}`,
                `Project Type: ${type}`,
                `Target Timeline: ${timeline}`
            ];

            if (reference) {
                lines.push(`Reference / URL: ${reference}`);
            }

            lines.push("", "Project Goals & Scope:", notes);

            return {
                subject: `[Project Inquiry] ${type} — ${name}`,
                body: lines.join("\n")
            };
        }

        sendEmailBtn?.addEventListener("click", () => {
            const payload = buildBriefPayload();
            if (!payload) return;

            const mailtoUrl = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.body)}`;
            setFeedback("Opening your email client with your prepared brief...");
            showToast("Opening email draft for NovaSyndicate Studios");
            window.location.href = mailtoUrl;
        });

        sendWhatsappBtn?.addEventListener("click", () => {
            const payload = buildBriefPayload();
            if (!payload) return;

            const waUrl = `https://wa.me/${STUDIO_WHATSAPP}?text=${encodeURIComponent(payload.body)}`;
            setFeedback("Launching WhatsApp with your project brief...");
            showToast("Opening WhatsApp consultation");
            window.open(waUrl, "_blank", "noopener");
        });

        copyBriefBtn?.addEventListener("click", async () => {
            const payload = buildBriefPayload();
            if (!payload) return;

            try {
                await copyText(payload.body);
                setFeedback("Project brief copied to your clipboard.");
                showToast("Project brief copied!");
            } catch (_err) {
                setFeedback("Clipboard access blocked — please copy manually.", true);
            }
        });
    }

    /* ---------------- Initialize All Modules ---------------- */
    initActiveNav();
    initHeaderScroll();
    initMobileDrawer();
    initSmoothScroll();
    initRevealAnimations();
    initCardSpotlight();
    initCopyButtons();
    initBriefComposer();
})();
