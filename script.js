/**
 * NovaSyndicate Studios — Studio Interactive Engine
 * Dual Theme (Dark/Light), Ghost-to-Text Typography, Live IST Clock,
 * Filterable Skills, Case Study Modal, FAQ Accordion, Navigation & Brief Composer.
 */

(function () {
    "use strict";

    document.documentElement.classList.add("js-enhanced");

    const MOBILE_BREAKPOINT = 860;
    const STUDIO_EMAIL = "novasyndicate.studio@gmail.com";
    const STUDIO_WHATSAPP = "919322342957";
    const THEME_STORAGE_KEY = "ns_theme";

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

    /* ---------------- Dark / Light Theme Switcher ---------------- */
    function initThemeToggle() {
        const toggleBtn = document.getElementById("themeToggle");
        const labelEl = document.getElementById("themeLabel");
        if (!toggleBtn) return;

        const syncThemeUI = (theme) => {
            const isLight = theme === "light";
            document.documentElement.setAttribute("data-theme", theme);
            toggleBtn.setAttribute("aria-pressed", String(isLight));
            toggleBtn.setAttribute("aria-label", isLight ? "Switch to Dark Mode" : "Switch to Light Mode");
            if (labelEl) {
                labelEl.textContent = isLight ? "Dark" : "Light";
            }
        };

        const currentTheme = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
        syncThemeUI(currentTheme);

        toggleBtn.addEventListener("click", () => {
            const active = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
            const nextTheme = active === "light" ? "dark" : "light";
            syncThemeUI(nextTheme);
            try {
                localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
            } catch (_err) {
                /* ignore storage restriction */
            }
            showToast(nextTheme === "light" ? "Switched to Light Mode" : "Switched to Dark Mode");
        });
    }

    /* ---------------- Live Studio Clock (IST) ---------------- */
    function initStudioClock() {
        const clockNodes = document.querySelectorAll("#studioClock, [data-studio-clock]");
        if (!clockNodes.length) return;

        const updateClock = () => {
            try {
                const formatted = new Intl.DateTimeFormat("en-IN", {
                    timeZone: "Asia/Kolkata",
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: false
                }).format(new Date());

                clockNodes.forEach((node) => {
                    node.textContent = formatted;
                });
            } catch (_err) {
                clockNodes.forEach((node) => {
                    node.textContent = "IST";
                });
            }
        };

        updateClock();
        setInterval(updateClock, 30000);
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
        const header = document.getElementById("header");
        const hamburger = document.getElementById("hamburger");
        const nav = document.getElementById("nav");
        if (!hamburger || !nav) return;

        const setMenuOpen = (isOpen) => {
            nav.classList.toggle("active", isOpen);
            hamburger.classList.toggle("is-open", isOpen);
            hamburger.setAttribute("aria-expanded", String(isOpen));
            if (header) {
                header.classList.toggle("menu-open", isOpen);
            }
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

    /* ---------------- Ghost-to-Text Scroll Typography ---------------- */
    function initGhostTypography() {
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const statements = document.querySelectorAll("[data-ghost-reveal]");
        const fillWords = document.querySelectorAll("[data-ghost-fill]");

        // Tokenize manifesto statements into word-by-word ghost spans
        const tokenizedBlocks = [];
        statements.forEach((block) => {
            const tokens = [];
            const nodes = Array.from(block.childNodes);
            const fragment = document.createDocumentFragment();

            nodes.forEach((node) => {
                const isHighlight = node.nodeType === Node.ELEMENT_NODE && node.classList.contains("highlight");
                const rawText = node.textContent || "";
                const parts = rawText.split(/(\s+)/);

                parts.forEach((part) => {
                    if (!part) return;
                    if (/^\s+$/.test(part)) {
                        fragment.appendChild(document.createTextNode(" "));
                    } else {
                        const span = document.createElement("span");
                        span.className = isHighlight ? "ghost-token highlight" : "ghost-token";
                        span.textContent = part;
                        if (prefersReduced) {
                            span.classList.add("lit");
                        }
                        fragment.appendChild(span);
                        tokens.push(span);
                    }
                });
            });

            block.innerHTML = "";
            block.appendChild(fragment);
            tokenizedBlocks.push({ block, tokens });
        });

        if (!prefersReduced && tokenizedBlocks.length) {
            let ticking = false;

            const updateManifestoTokens = () => {
                ticking = false;
                const vh = window.innerHeight || 800;
                const startY = vh * 0.85;
                const endY = vh * 0.30;

                tokenizedBlocks.forEach(({ block, tokens }) => {
                    const rect = block.getBoundingClientRect();
                    const rawProgress = (startY - rect.top) / Math.max(1, (startY - endY) + rect.height * 0.35);
                    const progress = Math.max(0, Math.min(1, rawProgress));
                    const activeCount = Math.round(progress * tokens.length);

                    tokens.forEach((token, idx) => {
                        token.classList.toggle("lit", idx < activeCount);
                    });
                });
            };

            const onScroll = () => {
                if (!ticking) {
                    ticking = true;
                    window.requestAnimationFrame(updateManifestoTokens);
                }
            };

            updateManifestoTokens();
            window.addEventListener("scroll", onScroll, { passive: true });
            window.addEventListener("resize", onScroll, { passive: true });
        }

        // Ghost stroke-to-fill headline accents on reveal
        if (fillWords.length) {
            if (prefersReduced || !("IntersectionObserver" in window)) {
                fillWords.forEach((word) => word.classList.add("is-filled"));
            } else {
                const fillObserver = new IntersectionObserver(
                    (entries, obs) => {
                        entries.forEach((entry) => {
                            if (!entry.isIntersecting) return;
                            setTimeout(() => entry.target.classList.add("is-filled"), 220);
                            obs.unobserve(entry.target);
                        });
                    },
                    { threshold: 0.6 }
                );
                fillWords.forEach((word) => fillObserver.observe(word));
            }
        }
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
                    entry.target.style.transitionDelay = `${Math.min(batchDelay, 200)}ms`;
                    entry.target.classList.add("show");
                    obs.unobserve(entry.target);
                    batchDelay += 45;
                });
            },
            { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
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

    /* ---------------- Filterable Skill Cards ---------------- */
    function initSkillFilter() {
        const tabs = document.querySelectorAll(".filter-tab[data-filter]");
        const cards = document.querySelectorAll("#skillsGrid .skill-card[data-category]");
        if (!tabs.length || !cards.length) return;

        tabs.forEach((tab) => {
            tab.addEventListener("click", () => {
                const filter = tab.getAttribute("data-filter") || "all";

                tabs.forEach((t) => {
                    const isActive = t === tab;
                    t.classList.toggle("active", isActive);
                    t.setAttribute("aria-selected", String(isActive));
                });

                cards.forEach((card) => {
                    const category = card.getAttribute("data-category");
                    const matches = filter === "all" || category === filter;
                    card.classList.toggle("is-hidden", !matches);
                    if (matches) {
                        card.classList.add("show");
                    }
                });
            });
        });
    }

    /* ---------------- Case Study Breakdown Modal ---------------- */
    function initCaseModal() {
        const modal = document.getElementById("caseModal");
        if (!modal) return;

        const CASE_DATA = {
            mentorind: {
                category: "Full-Stack Platform · EdTech",
                title: "MentorIND",
                challenge: "Students and early-career professionals needed a structured way to discover relevant mentors across specialized tracks and submit session requests without getting lost in messy spreadsheets or generic forms.",
                solution: "Designed and engineered a focused mentorship portal featuring domain-structured discovery, clear mentor value propositions, responsive mobile navigation, and reliable booking/inquiry flows deployed cleanly to production.",
                tags: ["UI/UX Architecture", "Full-Stack Web App", "Booking Workflows", "Responsive Design", "Cloud Deployment"],
                ctaHref: "contact.html?project=MentorIND"
            },
            ventoryx: {
                category: "Operations Web App · Inventory SaaS",
                title: "Ventoryx",
                challenge: "Growing retail and warehouse teams often lose time tracking SKU levels, low-stock reorder queues, and dispatch logs across fragmented manual sheets.",
                solution: "Architected an inventory operations interface prioritizing instant visual scanning, structured stock-level tables, status badges, and fast CRUD workflows engineered for daily operational speed.",
                tags: ["System Architecture", "Dashboard UI", "SKU Workflows", "Performance Tuning", "Data Modeling"],
                ctaHref: "contact.html?project=Ventoryx"
            },
            saisupermart: {
                category: "Retail Storefront · Local Commerce",
                title: "Sai Supermart",
                challenge: "Local supermarkets need customers on mobile devices to quickly check daily essential categories, trust store legitimacy, and place orders without downloading a heavy native app.",
                solution: "Built a clean, fast-loading local retail storefront structured around core grocery categories, clear neighborhood branding, local search metadata, and instant WhatsApp order handoff.",
                tags: ["Mobile-First Storefront", "Category UX", "WhatsApp Ordering", "Local SEO", "Edge Hosting"],
                ctaHref: "contact.html?project=Sai%20Supermart"
            }
        };

        const catEl = document.getElementById("modalCategory");
        const titleEl = document.getElementById("modalTitle");
        const challengeEl = document.getElementById("modalChallenge");
        const solutionEl = document.getElementById("modalSolution");
        const tagsEl = document.getElementById("modalTags");
        const ctaEl = document.getElementById("modalCta");
        const closeBtn = document.getElementById("modalClose");
        const closeFooterBtn = document.getElementById("modalCloseBtn");

        let lastTrigger = null;

        const closeModal = () => {
            modal.classList.remove("open");
            modal.setAttribute("aria-hidden", "true");
            document.body.style.overflow = "";
            if (lastTrigger) {
                lastTrigger.focus();
                lastTrigger = null;
            }
        };

        const openModal = (key, triggerEl) => {
            const data = CASE_DATA[key];
            if (!data) return;

            lastTrigger = triggerEl || null;
            if (catEl) catEl.textContent = `[ ${data.category} ]`;
            if (titleEl) titleEl.textContent = data.title;
            if (challengeEl) challengeEl.textContent = data.challenge;
            if (solutionEl) solutionEl.textContent = data.solution;
            if (ctaEl) ctaEl.setAttribute("href", data.ctaHref);

            if (tagsEl) {
                tagsEl.innerHTML = "";
                data.tags.forEach((tag) => {
                    const li = document.createElement("li");
                    li.textContent = tag;
                    tagsEl.appendChild(li);
                });
            }

            modal.classList.add("open");
            modal.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";
            closeBtn?.focus();
        };

        document.querySelectorAll("[data-case]").forEach((btn) => {
            btn.addEventListener("click", () => {
                openModal(btn.getAttribute("data-case"), btn);
            });
        });

        closeBtn?.addEventListener("click", closeModal);
        closeFooterBtn?.addEventListener("click", closeModal);

        modal.addEventListener("click", (event) => {
            if (event.target === modal) {
                closeModal();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && modal.classList.contains("open")) {
                closeModal();
            }
        });
    }

    /* ---------------- FAQ Accordion ---------------- */
    function initFaqAccordion() {
        const items = document.querySelectorAll(".faq-item");
        if (!items.length) return;

        items.forEach((item) => {
            const trigger = item.querySelector(".faq-trigger");
            if (!trigger) return;

            trigger.addEventListener("click", () => {
                const willOpen = !item.classList.contains("open");

                items.forEach((other) => {
                    other.classList.remove("open");
                    other.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
                });

                item.classList.toggle("open", willOpen);
                trigger.setAttribute("aria-expanded", String(willOpen));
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
                setFeedback("Please enter your name or company before sending.", true);
                nameInput?.focus();
                return null;
            }

            if (!notes) {
                setFeedback("Please add a brief description of your project goals.", true);
                notesInput?.focus();
                return null;
            }

            const lines = [
                "Project Inquiry — NovaSyndicate Studios",
                `Client / Company: ${name}`,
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

    /* ---------------- Initialize Studio Engine ---------------- */
    initThemeToggle();
    initStudioClock();
    initActiveNav();
    initHeaderScroll();
    initMobileDrawer();
    initSmoothScroll();
    initGhostTypography();
    initRevealAnimations();
    initCardSpotlight();
    initSkillFilter();
    initCaseModal();
    initFaqAccordion();
    initCopyButtons();
    initBriefComposer();
})();
