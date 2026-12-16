/**
 * NovaSyndicate Studios — Studio Interactive Engine
 * Dual Theme, Ghost-to-Text Typography, Live IST Clock, Scroll Progress,
 * Before/After Redesign Slider, INR/USD Scope Estimator, Case Modal,
 * Filterable Skills, FAQ Accordion, Contact Brief Composer, and Cold Snow 404.
 */

(function () {
    "use strict";

    document.documentElement.classList.add("js-enhanced");

    const MOBILE_BREAKPOINT = 960;
    const STUDIO_EMAIL = "novasyndicate.studio@gmail.com";
    const STUDIO_WHATSAPP = "919322342957";
    const THEME_STORAGE_KEY = "ns_theme";

    /* ---------------- 4-Act Cinematic Studio Intro ---------------- */
    function initStudioIntro() {
        const intro = document.getElementById("studioIntro");
        if (!intro) return;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            intro.classList.add("is-leaving");
            return;
        }

        document.body.classList.add("intro-active");

        const skipBtn = document.getElementById("skipIntro");
        const actLogo = document.getElementById("introActLogo");
        const actHello = document.getElementById("introActHello");
        const actFeatures = document.getElementById("introActFeatures");
        const featureWord = document.getElementById("introFeatureWord");
        const phaseLabel = document.getElementById("introPhaseLabel");

        const timers = [];
        let revealed = false;

        const clearAllTimers = () => {
            while (timers.length) {
                clearTimeout(timers.pop());
            }
        };

        const boomRevealPortfolio = () => {
            if (revealed) return;
            revealed = true;
            clearAllTimers();
            if (phaseLabel) phaseLabel.textContent = "[ 04 / LAUNCHING ]";
            intro.classList.add("is-boom");
            setTimeout(() => {
                intro.classList.add("is-leaving");
                document.body.classList.remove("intro-active");
            }, 190);
        };

        const instantSkip = () => {
            if (revealed) return;
            revealed = true;
            clearAllTimers();
            intro.classList.add("is-leaving");
            document.body.classList.remove("intro-active");
        };

        skipBtn?.addEventListener("click", instantSkip);
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && !revealed) {
                instantSkip();
            }
        });

        // Act 2: Slow English Cursive "Hello." (starts at 1350ms)
        timers.push(
            setTimeout(() => {
                if (revealed) return;
                actLogo?.classList.remove("is-active");
                actLogo?.classList.add("is-exit");
                actHello?.classList.add("is-active");
                if (phaseLabel) phaseLabel.textContent = "[ 02 / HELLO ]";
            }, 1350)
        );

        // Act 3: Accelerating Kinetic Feature Showcase (starts at 2750ms)
        const featureBeats = [
            { text: "Company Websites", cls: "", delay: 0 },
            { text: "Full-Stack Platforms", cls: "accent-teal", delay: 340 },
            { text: "UI / UX Systems", cls: "accent-serif", delay: 610 },
            { text: "Local Storefronts", cls: "", delay: 820 },
            { text: "Cloud & SEO", cls: "accent-teal", delay: 985 },
            { text: "NOVASYNDICATE.", cls: "accent-gold", delay: 1120 }
        ];

        timers.push(
            setTimeout(() => {
                if (revealed) return;
                actHello?.classList.remove("is-active");
                actHello?.classList.add("is-exit");
                actFeatures?.classList.add("is-active");
                if (phaseLabel) phaseLabel.textContent = "[ 03 / WHAT WE BUILD ]";

                featureBeats.forEach((beat) => {
                    timers.push(
                        setTimeout(() => {
                            if (revealed || !featureWord) return;
                            featureWord.className = `intro-feature-word ${beat.cls}`.trim();
                            featureWord.textContent = beat.text;
                            void featureWord.offsetWidth;
                            featureWord.classList.add("is-pop");
                        }, beat.delay)
                    );
                });
            }, 2750)
        );

        // Act 4: BOOM Portfolio Reveal (starts at 4150ms)
        timers.push(setTimeout(boomRevealPortfolio, 4150));
    }

    /* ---------------- 3-Dot Bouncing Preloader ---------------- */
    function initPageLoader() {
        const loader = document.getElementById("pageLoader");
        if (!loader) return;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            loader.classList.add("is-done");
            return;
        }

        const startTime = Date.now();
        const MIN_VISIBLE_MS = 380;
        let dismissed = false;

        const dismiss = () => {
            if (dismissed) return;
            dismissed = true;
            const elapsed = Date.now() - startTime;
            const remaining = Math.max(0, MIN_VISIBLE_MS - elapsed);
            setTimeout(() => {
                loader.classList.add("is-done");
            }, remaining);
        };

        if (document.readyState === "complete") {
            dismiss();
        } else {
            window.addEventListener("load", dismiss, { once: true });
            setTimeout(dismiss, 1400);
        }
    }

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

        let switchTimer = null;
        toggleBtn.addEventListener("click", () => {
            const active = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
            const nextTheme = active === "light" ? "dark" : "light";
            document.documentElement.classList.add("theme-switching");
            if (switchTimer) clearTimeout(switchTimer);
            switchTimer = setTimeout(() => {
                document.documentElement.classList.remove("theme-switching");
            }, 440);
            syncThemeUI(nextTheme);
            try {
                localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
            } catch (_err) {
                /* ignore storage restriction */
            }
            showToast(nextTheme === "light" ? "Day Mode active" : "Night Mode active");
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
        const isCaseSubpage = segments.includes("work");
        const lastSegment = segments.pop() || "index.html";
        const currentPage = lastSegment.includes(".")
            ? lastSegment.toLowerCase()
            : `${lastSegment.toLowerCase()}.html`;

        if (isCaseSubpage || document.body.classList.contains("snow-page")) {
            return;
        }

        navLinks.forEach((link) => {
            const href = (link.getAttribute("href") || "").trim();
            if (!href || href.startsWith("#")) return;

            const linkPage = (href.split("#")[0].split("/").pop() || "index.html").toLowerCase();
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

    /* ---------------- Scroll Progress Bar & Back to Top ---------------- */
    function initScrollProgressAndTop() {
        if (document.body.classList.contains("snow-page")) return;

        const bar = document.createElement("div");
        bar.className = "scroll-progress";
        bar.setAttribute("aria-hidden", "true");
        document.body.appendChild(bar);

        const topBtn = document.createElement("button");
        topBtn.type = "button";
        topBtn.className = "back-to-top";
        topBtn.setAttribute("aria-label", "Back to top");
        topBtn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 15l-6-6-6 6"/></svg>';
        document.body.appendChild(topBtn);

        let ticking = false;
        const update = () => {
            ticking = false;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
            bar.style.transform = `scaleX(${ratio})`;
            topBtn.classList.toggle("visible", window.scrollY > 420);
        };

        window.addEventListener(
            "scroll",
            () => {
                if (!ticking) {
                    ticking = true;
                    window.requestAnimationFrame(update);
                }
            },
            { passive: true }
        );
        update();

        topBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
            });
        });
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

    /* ---------------- Reveal Animations (Fast, Zero Late-Load) ---------------- */
    function initRevealAnimations() {
        const targets = Array.from(document.querySelectorAll(".fade, .service-card"));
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
                    entry.target.style.transitionDelay = `${Math.min(batchDelay, 90)}ms`;
                    entry.target.classList.add("show");
                    obs.unobserve(entry.target);
                    batchDelay += 30;
                });
            },
            { threshold: 0.01, rootMargin: "220px 0px 220px 0px" }
        );

        targets.forEach((el) => observer.observe(el));

        const sweep = () => {
            const limit = window.innerHeight + 180;
            targets.forEach((el) => {
                if (!el.classList.contains("show") && el.getBoundingClientRect().top < limit) {
                    el.style.transitionDelay = "0ms";
                    el.classList.add("show");
                    observer.unobserve(el);
                }
            });
        };
        sweep();
        window.addEventListener("scroll", sweep, { passive: true });
    }

    /* ---------------- Work Showcase Posters, Filter & Lightbox ---------------- */
    function initWorkShowcase() {
        const grid = document.getElementById("workGrid");
        const tabs = document.querySelectorAll(".filter-tab[data-work-filter]");
        const cards = grid ? Array.from(grid.querySelectorAll(".case-card")) : [];
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (cards.length) {
            if (prefersReduced || !("IntersectionObserver" in window)) {
                cards.forEach((card) => card.classList.add("is-revealed"));
            } else {
                const observer = new IntersectionObserver(
                    (entries, obs) => {
                        let batchDelay = 0;
                        entries.forEach((entry) => {
                            if (!entry.isIntersecting) return;
                            entry.target.style.transitionDelay = `${Math.min(batchDelay, 105)}ms`;
                            entry.target.classList.add("is-revealed");
                            obs.unobserve(entry.target);
                            batchDelay += 35;
                        });
                    },
                    { threshold: 0.01, rootMargin: "260px 0px 260px 0px" }
                );
                cards.forEach((card) => observer.observe(card));

                const sweepWork = () => {
                    const limit = window.innerHeight + 240;
                    cards.forEach((card) => {
                        if (!card.classList.contains("is-revealed") && !card.classList.contains("is-hidden")) {
                            if (card.getBoundingClientRect().top < limit) {
                                card.style.transitionDelay = "0ms";
                                card.classList.add("is-revealed");
                                observer.unobserve(card);
                            }
                        }
                    });
                };
                sweepWork();
                window.addEventListener("scroll", sweepWork, { passive: true });
            }
        }

        if (tabs.length && cards.length) {
            tabs.forEach((tab) => {
                tab.addEventListener("click", () => {
                    const filter = tab.getAttribute("data-work-filter") || "all";
                    tabs.forEach((t) => {
                        const active = t === tab;
                        t.classList.toggle("active", active);
                        t.setAttribute("aria-selected", String(active));
                    });

                    let delay = 0;
                    cards.forEach((card) => {
                        const cats = (card.getAttribute("data-work-cat") || "").split(/\s+/);
                        const matches = filter === "all" || cats.includes(filter);
                        card.classList.toggle("is-hidden", !matches);
                        if (matches) {
                            card.style.transitionDelay = `${Math.min(delay, 90)}ms`;
                            card.classList.add("is-revealed");
                            delay += 30;
                        }
                    });
                });
            });
        }

        // Poster Lightbox Preview Modal
        const posterModal = document.getElementById("posterModal");
        const posterImg = document.getElementById("posterModalImg");
        const posterTitle = document.getElementById("posterModalTitle");
        const posterLink = document.getElementById("posterModalLink");
        const closeTop = document.getElementById("posterModalClose");
        const closeBottom = document.getElementById("posterModalCloseBtn");

        if (posterModal && posterImg) {
            let lastTrigger = null;
            const closePosterModal = () => {
                posterModal.classList.remove("open");
                posterModal.setAttribute("aria-hidden", "true");
                document.body.style.overflow = "";
                lastTrigger?.focus();
                lastTrigger = null;
            };

            document.querySelectorAll("[data-poster-src]").forEach((btn) => {
                btn.addEventListener("click", () => {
                    lastTrigger = btn;
                    const src = btn.getAttribute("data-poster-src") || "";
                    const title = btn.getAttribute("data-poster-title") || "Project Preview";
                    const url = btn.getAttribute("data-poster-url") || "";
                    posterImg.setAttribute("src", src);
                    posterImg.setAttribute("alt", title);
                    if (posterTitle) posterTitle.textContent = title;
                    if (posterLink) {
                        if (url) {
                            posterLink.style.display = "inline-flex";
                            posterLink.setAttribute("href", url);
                            posterLink.textContent = url.includes("github.com") ? "Open GitHub Repo \u2197" : "Visit Live Platform \u2197";
                        } else {
                            posterLink.style.display = "none";
                        }
                    }
                    posterModal.classList.add("open");
                    posterModal.setAttribute("aria-hidden", "false");
                    document.body.style.overflow = "hidden";
                    closeTop?.focus();
                });
            });

            closeTop?.addEventListener("click", closePosterModal);
            closeBottom?.addEventListener("click", closePosterModal);
            posterModal.addEventListener("click", (event) => {
                if (event.target === posterModal) closePosterModal();
            });
            document.addEventListener("keydown", (event) => {
                if (event.key === "Escape" && posterModal.classList.contains("open")) {
                    closePosterModal();
                }
            });
        }
    }

    /* ---------------- Fast Staggered Multi-Card Skills Scroll Reveal ---------------- */
    function initSkillsReveal() {
        const cards = Array.from(document.querySelectorAll("#skillsGrid .skill-card"));
        if (!cards.length) return;

        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const revealSkillCard = (card, delayMs) => {
            card.style.transitionDelay = `${delayMs}ms`;
            card.querySelectorAll(".skill-pills li").forEach((pill, pillIdx) => {
                pill.style.transitionDelay = `${Math.min(delayMs + pillIdx * 24, 140)}ms`;
            });
            card.classList.add("is-revealed", "show");
        };

        if (prefersReduced || !("IntersectionObserver" in window)) {
            cards.forEach((card) => revealSkillCard(card, 0));
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                let batchDelay = 0;
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    revealSkillCard(entry.target, Math.min(batchDelay, 95));
                    obs.unobserve(entry.target);
                    batchDelay += 32;
                });
            },
            { threshold: 0.01, rootMargin: "260px 0px 260px 0px" }
        );

        cards.forEach((card) => observer.observe(card));

        const sweepSkills = () => {
            const limit = window.innerHeight + 240;
            cards.forEach((card) => {
                if (!card.classList.contains("is-revealed") && !card.classList.contains("is-hidden")) {
                    if (card.getBoundingClientRect().top < limit) {
                        revealSkillCard(card, 0);
                        observer.unobserve(card);
                    }
                }
            });
        };
        sweepSkills();
        window.addEventListener("scroll", sweepSkills, { passive: true });
    }

    /* ---------------- Fast Staggered Technical Arsenal Scroll Reveal ---------------- */
    function initArsenalReveal() {
        const cards = Array.from(document.querySelectorAll(".arsenal-card"));
        if (!cards.length) return;

        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced || !("IntersectionObserver" in window)) {
            cards.forEach((card) => card.classList.add("is-revealed"));
            return;
        }

        const revealCard = (card, cardDelay) => {
            card.style.transitionDelay = `${cardDelay}ms`;
            card.querySelectorAll(".arsenal-chip").forEach((chip, idx) => {
                chip.style.transitionDelay = `${Math.min(cardDelay + 35 + idx * 20, 175)}ms`;
            });
            card.classList.add("is-revealed");
        };

        const observer = new IntersectionObserver(
            (entries, obs) => {
                let batchDelay = 0;
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    revealCard(entry.target, Math.min(batchDelay, 95));
                    obs.unobserve(entry.target);
                    batchDelay += 32;
                });
            },
            { threshold: 0.01, rootMargin: "260px 0px 260px 0px" }
        );

        cards.forEach((card) => observer.observe(card));

        const sweepArsenal = () => {
            const limit = window.innerHeight + 240;
            cards.forEach((card) => {
                if (!card.classList.contains("is-revealed") && card.getBoundingClientRect().top < limit) {
                    revealCard(card, 0);
                    observer.unobserve(card);
                }
            });
        };
        sweepArsenal();
        window.addEventListener("scroll", sweepArsenal, { passive: true });
    }

    /* ---------------- Navbar & Header Spotlight ---------------- */
    function initNavbarSpotlight() {
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const header = document.getElementById("header");
        const nav = document.getElementById("nav");

        if (header) {
            header.addEventListener("pointermove", (event) => {
                const rect = header.getBoundingClientRect();
                header.style.setProperty("--nav-mouse-x", `${event.clientX - rect.left}px`);
                header.style.setProperty("--nav-mouse-y", `${event.clientY - rect.top}px`);
                header.style.setProperty("--nav-spot-opacity", "1");
            });

            header.addEventListener("pointerleave", () => {
                header.style.setProperty("--nav-spot-opacity", "0");
            });
        }

        if (nav) {
            nav.addEventListener("pointermove", (event) => {
                if (window.innerWidth <= MOBILE_BREAKPOINT) return;
                const rect = nav.getBoundingClientRect();
                nav.style.setProperty("--nav-links-x", `${event.clientX - rect.left}px`);
                nav.style.setProperty("--nav-links-y", `${event.clientY - rect.top}px`);
                nav.style.setProperty("--nav-links-opacity", "1");
            });

            nav.addEventListener("pointerleave", () => {
                nav.style.setProperty("--nav-links-opacity", "0");
            });

            nav.querySelectorAll("a:not(.nav-cta)").forEach((link) => {
                link.addEventListener("pointermove", (event) => {
                    const rect = link.getBoundingClientRect();
                    link.style.setProperty("--link-x", `${event.clientX - rect.left}px`);
                    link.style.setProperty("--link-y", `${event.clientY - rect.top}px`);
                });
            });
        }
    }

    /* ---------------- Section & Card Hover Spotlights ---------------- */
    function initCardSpotlight() {
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        document.querySelectorAll(".card, .case-card, .skill-card, .arsenal-card, .compare-card, .scope-card, .hero-founder-tile, .service-card, .contact-card:not(.static)").forEach((card) => {
            card.addEventListener("pointermove", (event) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
                card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
            });
        });

        const hero = document.querySelector(".hero");
        if (hero) {
            hero.addEventListener("pointermove", (event) => {
                const rect = hero.getBoundingClientRect();
                hero.style.setProperty("--hero-x", `${event.clientX - rect.left}px`);
                hero.style.setProperty("--hero-y", `${event.clientY - rect.top}px`);
                hero.style.setProperty("--hero-spot-opacity", "1");
            });
            hero.addEventListener("pointerleave", () => {
                hero.style.setProperty("--hero-spot-opacity", "0");
            });
        }

        document.querySelectorAll(".cta-panel").forEach((panel) => {
            panel.addEventListener("pointermove", (event) => {
                const rect = panel.getBoundingClientRect();
                panel.style.setProperty("--cta-x", `${event.clientX - rect.left}px`);
                panel.style.setProperty("--cta-y", `${event.clientY - rect.top}px`);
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
                        card.style.transitionDelay = "0ms";
                        card.classList.add("is-revealed", "show");
                    }
                });
            });
        });
    }

    /* ---------------- Before / After Redesign Slider ---------------- */
    function initBeforeAfterSlider() {
        const stage = document.getElementById("baStage");
        const handle = document.getElementById("baHandle");
        if (!stage || !handle) return;

        let currentPos = 52;
        let dragging = false;

        const setPosition = (pct) => {
            currentPos = Math.max(5, Math.min(95, Math.round(pct)));
            stage.style.setProperty("--ba-pos", `${currentPos}%`);
            handle.setAttribute("aria-valuenow", String(currentPos));
        };

        const updateFromClientX = (clientX) => {
            const rect = stage.getBoundingClientRect();
            if (!rect.width) return;
            const pct = ((clientX - rect.left) / rect.width) * 100;
            setPosition(pct);
        };

        handle.addEventListener("pointerdown", (event) => {
            dragging = true;
            handle.setPointerCapture?.(event.pointerId);
            event.preventDefault();
        });

        stage.addEventListener("pointerdown", (event) => {
            if (event.target === handle) return;
            dragging = true;
            updateFromClientX(event.clientX);
        });

        window.addEventListener("pointermove", (event) => {
            if (!dragging) return;
            updateFromClientX(event.clientX);
        });

        window.addEventListener("pointerup", () => {
            dragging = false;
        });

        handle.addEventListener("keydown", (event) => {
            if (event.key === "ArrowLeft") {
                event.preventDefault();
                setPosition(currentPos - 5);
            } else if (event.key === "ArrowRight") {
                event.preventDefault();
                setPosition(currentPos + 5);
            } else if (event.key === "Home") {
                event.preventDefault();
                setPosition(5);
            } else if (event.key === "End") {
                event.preventDefault();
                setPosition(95);
            }
        });

        document.querySelectorAll("[data-ba-preset]").forEach((btn) => {
            btn.addEventListener("click", () => {
                setPosition(Number(btn.getAttribute("data-ba-preset")) || 50);
            });
        });
    }

    /* ---------------- INR / USD Project Scope Estimator ---------------- */
    function initScopeEstimator() {
        const shell = document.getElementById("scopeEstimator");
        if (!shell) return;

        let currency = "INR";
        const currencyBtns = document.querySelectorAll(".currency-btn[data-currency]");
        const trackBtns = shell.querySelectorAll(".track-option[data-track]");
        const addonBtns = shell.querySelectorAll(".addon-chip[data-addon]");

        const priceEl = document.getElementById("estimatePrice");
        const timelineEl = document.getElementById("estimateTimeline");
        const includedEl = document.getElementById("estimateIncluded");
        const ctaEl = document.getElementById("estimateCta");

        const formatMoney = (val) => {
            if (currency === "INR") {
                return `\u20B9${val.toLocaleString("en-IN")}`;
            }
            return `$${val.toLocaleString("en-US")}`;
        };

        const render = () => {
            // Update track & addon labels for active currency
            trackBtns.forEach((btn) => {
                const amount = Number(btn.getAttribute(currency === "INR" ? "data-inr" : "data-usd")) || 0;
                const priceTag = btn.querySelector("[data-track-price]");
                if (priceTag) {
                    priceTag.textContent = `From ${formatMoney(amount)}`;
                }
            });

            addonBtns.forEach((btn) => {
                const amount = Number(btn.getAttribute(currency === "INR" ? "data-inr" : "data-usd")) || 0;
                const priceTag = btn.querySelector("[data-addon-price]");
                if (priceTag) {
                    priceTag.textContent = `+${formatMoney(amount)}`;
                }
            });

            const activeTrack = shell.querySelector(".track-option.active") || trackBtns[0];
            if (!activeTrack) return;

            const trackName = activeTrack.getAttribute("data-track") || "Business Website";
            const baseAmount = Number(activeTrack.getAttribute(currency === "INR" ? "data-inr" : "data-usd")) || 0;
            const baseDays = Number(activeTrack.getAttribute("data-days")) || 14;

            let totalAmount = baseAmount;
            let totalDays = baseDays;
            const selectedAddons = [];

            addonBtns.forEach((btn) => {
                if (!btn.classList.contains("active")) return;
                totalAmount += Number(btn.getAttribute(currency === "INR" ? "data-inr" : "data-usd")) || 0;
                totalDays += Number(btn.getAttribute("data-days")) || 0;
                const label = btn.getAttribute("data-addon");
                if (label) selectedAddons.push(label);
            });

            totalDays = Math.max(5, totalDays);
            const upperAmount = Math.round((totalAmount * 1.2) / (currency === "INR" ? 500 : 10)) * (currency === "INR" ? 500 : 10);
            const rangeText = `${formatMoney(totalAmount)} \u2013 ${formatMoney(upperAmount)}`;
            const weekRange = totalDays <= 10 ? "1\u20132 weeks" : totalDays <= 21 ? "2\u20133 weeks" : "3\u20135 weeks";

            if (priceEl) {
                priceEl.textContent = rangeText;
            }
            if (timelineEl) {
                timelineEl.textContent = `Estimated Delivery: ~${totalDays} days (${weekRange})`;
            }
            if (includedEl) {
                includedEl.innerHTML = "";
                const baseItems = [
                    "Custom responsive layout & source code",
                    "Vercel edge hosting, DNS & SSL setup",
                    ...selectedAddons
                ];
                baseItems.forEach((item) => {
                    const li = document.createElement("li");
                    li.textContent = item;
                    includedEl.appendChild(li);
                });
            }

            if (ctaEl) {
                const params = new URLSearchParams({
                    service: trackName,
                    estimate: rangeText,
                    timeline: weekRange
                });
                if (selectedAddons.length) {
                    params.set("addons", selectedAddons.join(", "));
                }
                ctaEl.setAttribute("href", `contact.html?${params.toString()}`);
            }
        };

        currencyBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                currency = btn.getAttribute("data-currency") === "USD" ? "USD" : "INR";
                currencyBtns.forEach((b) => b.classList.toggle("active", b === btn));
                render();
            });
        });

        trackBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                trackBtns.forEach((b) => b.classList.toggle("active", b === btn));
                render();
            });
        });

        addonBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                const nextState = !btn.classList.contains("active");
                btn.classList.toggle("active", nextState);
                btn.setAttribute("aria-pressed", String(nextState));
                render();
            });
        });

        render();
    }

    /* ---------------- Case Study Breakdown Modal ---------------- */
    function initCaseModal() {
        const modal = document.getElementById("caseModal");
        if (!modal) return;

        const CASE_DATA = {
            mentorind: {
                category: "Full-Stack Platform \u00B7 EdTech",
                title: "MentorIND",
                challenge: "Students and early-career professionals needed a structured way to discover relevant mentors across specialized tracks, verify accounts reliably, and join courses without scattered manual coordination.",
                solution: "Engineered a full-stack educational platform using Python, Django REST Framework, React (Vite), PostgreSQL, and MSG91 OTP verification \u2014 powering admissions, referrals, wallet tracking, and mentor discovery in production.",
                tags: ["Python / Django", "DRF & React", "PostgreSQL", "MSG91 OTP", "Production Deploy"],
                ctaHref: "contact.html?project=MentorIND",
                fullCaseHref: "work/mentorind.html",
                liveUrl: "https://mentorind.com/",
                liveLabel: "Visit mentorind.com \u2197"
            },
            ventoryx: {
                category: "Live Operations App \u00B7 Inventory SaaS",
                title: "Ventoryx",
                challenge: "Retail and warehouse operators often lose visibility over store inventory, fast billing receipts, and SKU restocking thresholds when working with fragmented spreadsheets.",
                solution: "Built an immersive operations control room pairing an interactive 3D warehouse twin with live stock telemetry, fast POS checkout receipts, role-based store accounts, and sales analytics.",
                tags: ["3D Warehouse Twin", "POS & Receipts", "Inventory Telemetry", "Role Auth", "Live App"],
                ctaHref: "contact.html?project=Ventoryx",
                fullCaseHref: "work/ventoryx.html",
                liveUrl: "https://ventoryx-sales-inventory-vhyp.arcada.app/login",
                liveLabel: "Open Ventoryx App \u2197"
            },
            saasmetrics: {
                category: "Multi-Tenant SaaS \u00B7 Revenue OS",
                title: "SaaSMetrics Revenue OS",
                challenge: "SaaS founders need real-time visibility into MRR/ARR growth, metered API quota overages, failed webhook events, and tenant invoices inside one unified ledger.",
                solution: "Architected a multi-tenant subscription analytics platform with interactive ARR forecasting simulator, usage overage billing, webhook replay telemetry, printable PDF invoices, and CSV exports.",
                tags: ["React + Vite", "Django REST", "MRR/ARR Engine", "Webhook Sim", "PDF & CSV"],
                ctaHref: "contact.html?project=SaaSMetrics",
                fullCaseHref: null,
                liveUrl: "https://github.com/yashbohat/arrowstack-subscription-analytics-saas",
                liveLabel: "View on GitHub \u2197"
            },
            opsdesk: {
                category: "Enterprise Portal \u00B7 Service Desk",
                title: "OpsDesk Service Portal",
                challenge: "Internal IT, HR, and Facilities teams struggle with unprioritized email tickets, missed SLAs, and zero audit visibility across departments.",
                solution: "Developed an internal employee ticketing portal featuring department auto-routing, live 1-second priority SLA countdown timers, breach alerts, role-based access control, and full audit trails.",
                tags: ["React + DRF", "Live SLA Timer", "Auto-Routing", "RBAC Auth", "Audit Ledger"],
                ctaHref: "contact.html?project=OpsDesk",
                fullCaseHref: null,
                liveUrl: "https://github.com/yashbohat/arrowstack-employee-service-desk",
                liveLabel: "View on GitHub \u2197"
            },
            b2borders: {
                category: "B2B Commerce \u00B7 Order Engine",
                title: "Apex B2B Order Management",
                challenge: "Wholesale procurement suffers from race-condition overselling, ignored minimum order quantities (MOQ), and manual GST invoice calculation errors.",
                solution: "Engineered a multi-role B2B wholesale ordering platform using Django REST Framework, React (Vite), PostgreSQL, and Docker \u2014 enforcing atomic stock locking, MOQ checks, and automated 18% GST billing.",
                tags: ["Django REST", "PostgreSQL", "Docker", "Atomic Locks", "18% GST Invoices"],
                ctaHref: "contact.html?project=Apex%20B2B",
                fullCaseHref: null,
                liveUrl: "https://github.com/yashbohat/arrowstack-b2b-order-management",
                liveLabel: "View on GitHub \u2197"
            },
            saisupermart: {
                category: "Full-Stack E-Commerce \u00B7 Retail",
                title: "Sai Supermart",
                challenge: "Local supermarket shoppers needed a responsive online storefront to browse groceries cleanly, save wishlists, and track cash-on-delivery orders directly.",
                solution: "Built a full-stack e-commerce web application powered by Python, Django, and PostgreSQL featuring product search, curated category shelves, wishlist management, persistent cart, and order tracking.",
                tags: ["Python / Django", "PostgreSQL", "Cart & Wishlist", "Order Flow", "Responsive UI"],
                ctaHref: "contact.html?project=Sai%20Supermart",
                fullCaseHref: "work/sai-supermart.html",
                liveUrl: "https://github.com/yashbohat/sai-supermart",
                liveLabel: "View on GitHub \u2197"
            },
            royalstay: {
                category: "Hospitality Software \u00B7 Java Spring",
                title: "RoyalStay Hotel System",
                challenge: "Hotels need automated guest authentication, real-time date availability search, staff room administration, and downloadable booking receipts without manual desk ledgers.",
                solution: "Built an end-to-end hotel reservation platform powered by Java 17, Spring Boot 3, Spring Security, Spring Data JPA, and Thymeleaf \u2014 featuring date-filtered suite discovery, profile bookings, admin tools, and PDF receipts.",
                tags: ["Java 17", "Spring Boot 3", "Spring Security", "Thymeleaf", "PDF Receipts"],
                ctaHref: "contact.html?project=RoyalStay%20Hotel",
                fullCaseHref: null,
                liveUrl: "https://github.com/yashbohat/Hotel_Management_System",
                liveLabel: "View on GitHub \u2197"
            }
        };

        const catEl = document.getElementById("modalCategory");
        const titleEl = document.getElementById("modalTitle");
        const challengeEl = document.getElementById("modalChallenge");
        const solutionEl = document.getElementById("modalSolution");
        const tagsEl = document.getElementById("modalTags");
        const ctaEl = document.getElementById("modalCta");
        const liveEl = document.getElementById("modalLiveUrl");
        const fullCaseEl = document.getElementById("modalFullCase");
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
            if (fullCaseEl) {
                if (data.fullCaseHref) {
                    fullCaseEl.style.display = "inline-flex";
                    fullCaseEl.setAttribute("href", data.fullCaseHref);
                } else {
                    fullCaseEl.style.display = "none";
                }
            }
            if (liveEl) {
                if (data.liveUrl) {
                    liveEl.style.display = "inline-flex";
                    liveEl.setAttribute("href", data.liveUrl);
                    liveEl.textContent = data.liveLabel || "Visit Live \u2197";
                } else {
                    liveEl.style.display = "none";
                }
            }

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
                    showToast("Copy unavailable \u2014 please copy manually.");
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

        const sendWhatsappBtn = document.getElementById("sendWhatsappBrief");
        const sendGmailBtn = document.getElementById("sendGmailBrief");
        const sendEmailBtn = document.getElementById("sendEmailBrief");
        const copyBriefBtn = document.getElementById("copyBriefBtn");

        const params = new URLSearchParams(window.location.search);
        const requestedService = params.get("service");
        const requestedProject = params.get("project");
        const estimateParam = params.get("estimate");
        const timelineParam = params.get("timeline");
        const addonsParam = params.get("addons");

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

        if (estimateParam) {
            if (refInput) {
                refInput.value = `Estimator Range: ${estimateParam}`;
            }
            if (timelineSelect && timelineParam) {
                timelineSelect.value = timelineParam.includes("1") ? "ASAP (1-2 weeks)" : "This Month (2-4 weeks)";
            }
            if (notesInput && !notesInput.value && addonsParam) {
                notesInput.value = `Interested in ${requestedService || "Custom Build"} with: ${addonsParam}.`;
            }
            if (contextBanner) {
                contextBanner.textContent = `Loaded estimator scope: ${requestedService || "Project"} (${estimateParam} \u00B7 ${timelineParam || "Flexible"})`;
                contextBanner.classList.add("visible");
            }
        } else if (requestedProject) {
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
                "Project Inquiry \u2014 NovaSyndicate Studios",
                `Client / Company: ${name}`,
                `Project Type: ${type}`,
                `Target Timeline: ${timeline}`
            ];

            if (reference) {
                lines.push(`Reference / Estimate: ${reference}`);
            }

            lines.push("", "Project Goals & Scope:", notes);

            return {
                subject: `[Project Inquiry] ${type} \u2014 ${name}`,
                body: lines.join("\n")
            };
        }

        sendWhatsappBtn?.addEventListener("click", () => {
            const payload = buildBriefPayload();
            if (!payload) return;

            const waUrl = `https://wa.me/${STUDIO_WHATSAPP}?text=${encodeURIComponent(payload.body)}`;
            setFeedback("Launching WhatsApp with your project brief...");
            showToast("Opening WhatsApp consultation");
            window.open(waUrl, "_blank", "noopener");
        });

        sendGmailBtn?.addEventListener("click", () => {
            const payload = buildBriefPayload();
            if (!payload) return;

            const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(STUDIO_EMAIL)}&su=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.body)}`;
            setFeedback("Opening Gmail web compose with your structured brief...");
            showToast("Opening Gmail compose window");
            window.open(gmailUrl, "_blank", "noopener");
        });

        sendEmailBtn?.addEventListener("click", () => {
            const payload = buildBriefPayload();
            if (!payload) return;

            const mailtoUrl = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(payload.body)}`;
            setFeedback("Opening your default mail app...");
            showToast("Opening email draft for NovaSyndicate Studios");
            window.location.href = mailtoUrl;
        });

        copyBriefBtn?.addEventListener("click", async () => {
            const payload = buildBriefPayload();
            if (!payload) return;

            try {
                await copyText(payload.body);
                setFeedback("Project brief copied to your clipboard.");
                showToast("Project brief copied!");
            } catch (_err) {
                setFeedback("Clipboard access blocked \u2014 please copy manually.", true);
            }
        });
    }

    /* ---------------- Cold Snow 404 Engine ---------------- */
    function initColdSnowPage() {
        const routeEl = document.getElementById("missingRoute");
        if (routeEl) {
            routeEl.textContent = window.location.pathname || "/404";
        }

        const canvas = document.getElementById("snowCanvas");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let mode = prefersReduced ? "calm" : "drift";
        let windX = 0.25;
        let width = 0;
        let height = 0;
        let flakes = [];
        let rafId = null;

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        const createFlakes = (count) => {
            flakes = Array.from({ length: count }, () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                r: 1.2 + Math.random() * 2.8,
                vy: 0.55 + Math.random() * 1.45,
                vx: -0.35 + Math.random() * 0.7,
                alpha: 0.28 + Math.random() * 0.6
            }));
        };

        const drawFrame = () => {
            ctx.clearRect(0, 0, width, height);
            const isLight = document.documentElement.getAttribute("data-theme") === "light";
            const speedMul = mode === "blizzard" ? 2.4 : 1;
            const windMul = mode === "blizzard" ? 2.8 : 1;

            flakes.forEach((f) => {
                if (mode !== "calm") {
                    f.y += f.vy * speedMul;
                    f.x += (f.vx + windX * windMul) * speedMul;

                    if (f.y > height + 8) {
                        f.y = -8;
                        f.x = Math.random() * width;
                    }
                    if (f.x > width + 8) f.x = -8;
                    if (f.x < -8) f.x = width + 8;
                }

                ctx.beginPath();
                ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                ctx.fillStyle = isLight
                    ? `rgba(2, 132, 199, ${f.alpha * 0.45})`
                    : `rgba(224, 242, 254, ${f.alpha})`;
                ctx.fill();
            });

            if (mode !== "calm") {
                rafId = window.requestAnimationFrame(drawFrame);
            }
        };

        const setSnowMode = (nextMode) => {
            mode = nextMode;
            if (rafId) {
                window.cancelAnimationFrame(rafId);
                rafId = null;
            }
            if (mode === "calm") {
                ctx.clearRect(0, 0, width, height);
                return;
            }
            const targetCount = mode === "blizzard" ? 135 : 65;
            createFlakes(targetCount);
            drawFrame();
        };

        resize();
        window.addEventListener("resize", () => {
            resize();
            if (mode !== "calm") {
                createFlakes(mode === "blizzard" ? 135 : 65);
            }
        });

        window.addEventListener("pointermove", (event) => {
            if (!width) return;
            windX = ((event.clientX / width) - 0.5) * 1.4;
        });

        document.querySelectorAll("[data-snow-mode]").forEach((chip) => {
            chip.addEventListener("click", () => {
                const chosen = chip.getAttribute("data-snow-mode") || "drift";
                document.querySelectorAll("[data-snow-mode]").forEach((c) => {
                    c.classList.toggle("active", c === chip);
                });
                setSnowMode(chosen);
            });
        });

        if (mode !== "calm") {
            setSnowMode(mode);
        }
    }

    /* ---------------- Subtle 3D Perspective Tilt ---------------- */
    function initPerspectiveTilt() {
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        document.querySelectorAll(".hero-showcase, .case-card").forEach((el) => {
            el.addEventListener("pointermove", (event) => {
                const rect = el.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                const nx = (event.clientX - rect.left) / rect.width - 0.5;
                const ny = (event.clientY - rect.top) / rect.height - 0.5;
                el.classList.add("is-tilting");
                el.style.setProperty("--tilt-x", `${(-ny * 6).toFixed(2)}deg`);
                el.style.setProperty("--tilt-y", `${(nx * 6).toFixed(2)}deg`);
            });

            el.addEventListener("pointerleave", () => {
                el.classList.remove("is-tilting");
                el.style.setProperty("--tilt-x", "0deg");
                el.style.setProperty("--tilt-y", "0deg");
            });
        });
    }

    /* ---------------- Interactive Client Delivery Roadmap ---------------- */
    function initDeliveryRoadmap() {
        const steps = document.querySelectorAll(".process-step[data-step]");
        const phaseEl = document.getElementById("milestonePhase");
        const titleEl = document.getElementById("milestoneTitle");
        const descEl = document.getElementById("milestoneDesc");
        const listEl = document.getElementById("milestoneList");
        if (!steps.length || !phaseEl || !titleEl || !descEl || !listEl) return;

        const ROADMAP = [
            {
                phase: "Phase 01 \u00B7 Day 1\u20132",
                title: "Discovery, Positioning & Technical Blueprint",
                desc: "We map your core client offer, audit existing links or competitors, lock page architecture, and share a clear milestone plan before writing code.",
                items: [
                    "Scope & sitemap blueprint confirmed",
                    "Fixed timeline & milestone schedule",
                    "Direct WhatsApp / Email check-in channel"
                ]
            },
            {
                phase: "Phase 02 \u00B7 Day 3\u20137",
                title: "Design Architecture & Interactive Prototype",
                desc: "We craft your typography hierarchy, color tokens (Dark & Light parity), mobile navigation flows, and bespoke card/UI previews for review.",
                items: [
                    "Live staging preview URL on Vercel",
                    "Desktop & mobile layout sign-off",
                    "Refined copy hierarchy & CTA placement"
                ]
            },
            {
                phase: "Phase 03 \u00B7 Week 2\u20133",
                title: "Clean Full-Stack Build & Cross-Device QA",
                desc: "We build fast, dependency-light frontend and full-stack modules, test every interactive state, and audit speed and accessibility.",
                items: [
                    "Responsive testing across viewports",
                    "SEO meta, Open Graph & sitemap verification",
                    "Zero console errors & optimized payloads"
                ]
            },
            {
                phase: "Phase 04 \u00B7 Launch Day",
                title: "Custom Domain, SSL & 100% Ownership Handover",
                desc: "We connect your domain DNS, enforce HTTPS, run final live link verification, and hand over full repository ownership.",
                items: [
                    "Custom domain DNS & SSL active",
                    "Full Git repository & code handoff",
                    "Post-launch support & maintenance readiness"
                ]
            }
        ];

        steps.forEach((step) => {
            step.addEventListener("click", () => {
                const idx = Number(step.getAttribute("data-step")) || 0;
                const data = ROADMAP[idx];
                if (!data) return;

                steps.forEach((s) => {
                    const active = s === step;
                    s.classList.toggle("active", active);
                    s.setAttribute("aria-selected", String(active));
                });

                phaseEl.textContent = data.phase;
                titleEl.textContent = data.title;
                descEl.textContent = data.desc;
                listEl.innerHTML = "";
                data.items.forEach((text) => {
                    const li = document.createElement("li");
                    li.textContent = text;
                    listEl.appendChild(li);
                });
            });
        });
    }

    /* ---------------- Studio Command Palette (Ctrl+K) ---------------- */
    function initCommandPalette() {
        const trigger = document.getElementById("cmdTrigger");
        const isNested = window.location.pathname.split("/").filter(Boolean).includes("work");
        const prefix = isNested ? "../" : "";

        const backdrop = document.createElement("div");
        backdrop.className = "cmd-backdrop";
        backdrop.id = "commandPalette";
        backdrop.setAttribute("role", "dialog");
        backdrop.setAttribute("aria-modal", "true");
        backdrop.setAttribute("aria-label", "Studio Quick Command Menu");
        backdrop.setAttribute("aria-hidden", "true");
        backdrop.innerHTML = `
            <div class="cmd-dialog">
                <div class="cmd-input-wrap">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
                    <input type="text" id="cmdInput" placeholder="Jump to case studies, estimator, live sites, or actions..." autocomplete="off">
                </div>
                <div class="cmd-list" id="cmdList" role="listbox"></div>
                <div class="cmd-footer">
                    <span>Up/Down to navigate &middot; Enter to run</span>
                    <span>ESC to close</span>
                </div>
            </div>
        `;
        document.body.appendChild(backdrop);

        const input = document.getElementById("cmdInput");
        const listEl = document.getElementById("cmdList");

        const COMMANDS = [
            { title: "Founder & Director: Yash Bohat", hint: "Leadership", run: () => { window.location.href = `${prefix}index.html#founder`; } },
            { title: "Featured Work & Case Studies", hint: "Section", run: () => { window.location.href = `${prefix}index.html#work`; } },
            { title: "Technical Arsenal (Languages, AI, 3D & Tools)", hint: "Skills", run: () => { window.location.href = `${prefix}index.html#tech-arsenal`; } },
            { title: "Estimate Project Scope (INR / USD)", hint: "Calculator", run: () => { window.location.href = `${prefix}index.html#estimator`; } },
            { title: "Before vs. After Redesign Slider", hint: "Compare", run: () => { window.location.href = `${prefix}index.html#redesignSlider`; } },
            { title: "Case Study: MentorIND", hint: "Full-Stack", run: () => { window.location.href = `${prefix}work/mentorind.html`; } },
            { title: "Visit Live: mentorind.com", hint: "External \u2197", run: () => { window.open("https://mentorind.com/", "_blank", "noopener"); } },
            { title: "Case Study: Ventoryx", hint: "Operations App", run: () => { window.location.href = `${prefix}work/ventoryx.html`; } },
            { title: "Visit Live: Ventoryx App", hint: "External \u2197", run: () => { window.open("https://ventoryx-sales-inventory-vhyp.arcada.app/login", "_blank", "noopener"); } },
            { title: "Case Study: Sai Supermart", hint: "Django Store", run: () => { window.location.href = `${prefix}work/sai-supermart.html`; } },
            { title: "GitHub: SaaSMetrics Revenue OS", hint: "Multi-Tenant", run: () => { window.open("https://github.com/yashbohat/arrowstack-subscription-analytics-saas", "_blank", "noopener"); } },
            { title: "GitHub: OpsDesk Service Portal", hint: "SLA Desk", run: () => { window.open("https://github.com/yashbohat/arrowstack-employee-service-desk", "_blank", "noopener"); } },
            { title: "GitHub: Apex B2B Order Management", hint: "DRF + React", run: () => { window.open("https://github.com/yashbohat/arrowstack-b2b-order-management", "_blank", "noopener"); } },
            { title: "GitHub: RoyalStay Hotel System", hint: "Spring Boot", run: () => { window.open("https://github.com/yashbohat/Hotel_Management_System", "_blank", "noopener"); } },
            { title: "Services & Capabilities", hint: "Page", run: () => { window.location.href = `${prefix}services.html`; } },
            { title: "About NovaSyndicate Studios", hint: "Page", run: () => { window.location.href = `${prefix}about.html`; } },
            { title: "Start a Project / Brief Builder", hint: "Contact", run: () => { window.location.href = `${prefix}contact.html#brief-builder`; } },
            { title: "Switch Day / Night Theme", hint: "Action", run: () => { document.getElementById("themeToggle")?.click(); } },
            {
                title: "Copy Studio Email (novasyndicate.studio@gmail.com)",
                hint: "Clipboard",
                run: async () => {
                    try {
                        await copyText(STUDIO_EMAIL);
                        showToast(`Copied: ${STUDIO_EMAIL}`);
                    } catch (_e) {
                        showToast(STUDIO_EMAIL);
                    }
                }
            },
            { title: "Message on WhatsApp", hint: "External \u2197", run: () => { window.open(`https://wa.me/${STUDIO_WHATSAPP}`, "_blank", "noopener"); } }
        ];

        let filtered = COMMANDS.slice();
        let selectedIdx = 0;

        const closePalette = () => {
            backdrop.classList.remove("open");
            backdrop.setAttribute("aria-hidden", "true");
        };

        const renderList = () => {
            if (!listEl) return;
            listEl.innerHTML = "";
            if (!filtered.length) {
                const empty = document.createElement("div");
                empty.className = "cmd-item";
                empty.textContent = "No matching studio routes or actions.";
                listEl.appendChild(empty);
                return;
            }

            filtered.forEach((cmd, idx) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = idx === selectedIdx ? "cmd-item selected" : "cmd-item";
                btn.setAttribute("role", "option");
                btn.setAttribute("aria-selected", String(idx === selectedIdx));

                const titleSpan = document.createElement("span");
                titleSpan.className = "cmd-item-title";
                titleSpan.textContent = cmd.title;

                const hintSpan = document.createElement("span");
                hintSpan.className = "cmd-item-hint";
                hintSpan.textContent = cmd.hint;

                btn.appendChild(titleSpan);
                btn.appendChild(hintSpan);
                btn.addEventListener("click", () => {
                    closePalette();
                    cmd.run();
                });
                listEl.appendChild(btn);
            });
        };

        const openPalette = () => {
            filtered = COMMANDS.slice();
            selectedIdx = 0;
            if (input) input.value = "";
            renderList();
            backdrop.classList.add("open");
            backdrop.setAttribute("aria-hidden", "false");
            setTimeout(() => input?.focus(), 30);
        };

        trigger?.addEventListener("click", openPalette);

        input?.addEventListener("input", () => {
            const q = input.value.trim().toLowerCase();
            filtered = COMMANDS.filter(
                (c) => c.title.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q)
            );
            selectedIdx = 0;
            renderList();
        });

        input?.addEventListener("keydown", (event) => {
            if (event.key === "ArrowDown") {
                event.preventDefault();
                if (filtered.length) {
                    selectedIdx = (selectedIdx + 1) % filtered.length;
                    renderList();
                }
            } else if (event.key === "ArrowUp") {
                event.preventDefault();
                if (filtered.length) {
                    selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
                    renderList();
                }
            } else if (event.key === "Enter" && filtered[selectedIdx]) {
                event.preventDefault();
                const chosen = filtered[selectedIdx];
                closePalette();
                chosen.run();
            }
        });

        backdrop.addEventListener("click", (event) => {
            if (event.target === backdrop) closePalette();
        });

        document.addEventListener("keydown", (event) => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
                event.preventDefault();
                if (backdrop.classList.contains("open")) {
                    closePalette();
                } else {
                    openPalette();
                }
            } else if (event.key === "Escape" && backdrop.classList.contains("open")) {
                closePalette();
            }
        });
    }

    /* ---------------- Animated Studio Metric Counters ---------------- */
    function initMetricCounters() {
        const counters = document.querySelectorAll("[data-count-to]");
        if (!counters.length) return;

        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const formatVal = (val, decimals, prefix, suffix) => {
            const str = decimals > 0 ? val.toFixed(decimals) : String(Math.round(val));
            return `${prefix}${str}${suffix}`;
        };

        const runCounter = (el) => {
            const target = parseFloat(el.getAttribute("data-count-to") || "0");
            const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
            const prefix = el.getAttribute("data-prefix") || "";
            const suffix = el.getAttribute("data-suffix") || "";
            if (prefersReduced) {
                el.textContent = formatVal(target, decimals, prefix, suffix);
                return;
            }
            const duration = 1150;
            const startTime = performance.now();
            const step = (now) => {
                const progress = Math.min((now - startTime) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = formatVal(target * eased, decimals, prefix, suffix);
                if (progress < 1) requestAnimationFrame(step);
                else el.textContent = formatVal(target, decimals, prefix, suffix);
            };
            requestAnimationFrame(step);
        };

        if (prefersReduced || !("IntersectionObserver" in window)) {
            counters.forEach(runCounter);
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    runCounter(entry.target);
                    obs.unobserve(entry.target);
                });
            },
            { threshold: 0.35 }
        );
        counters.forEach((el) => observer.observe(el));
    }

    /* ---------------- Tactile Magnetic CTA Buttons ---------------- */
    function initMagneticButtons() {
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        document.querySelectorAll(".btn-primary, .nav-cta").forEach((btn) => {
            btn.addEventListener("pointermove", (event) => {
                const rect = btn.getBoundingClientRect();
                if (!rect.width || !rect.height) return;
                const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 9;
                const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 7;
                btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
            });
            btn.addEventListener("pointerleave", () => {
                btn.style.transform = "";
            });
        });
    }

    /* ---------------- Mobile & Scroll-Driven Choreography ---------------- */
    function initMobileScrollFX() {
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced) return;

        const root = document.documentElement;
        const focusTargets = Array.from(
            document.querySelectorAll(".case-card, .skill-card, .arsenal-card, .card, .compare-card, .scope-card, .info-card, .founder-spotlight")
        );

        let ticking = false;
        const updateScrollDynamics = () => {
            ticking = false;
            const sy = window.scrollY || 0;
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            const ratio = sy / maxScroll;
            // Subtle ambient mesh parallax depth behind glass cards
            root.style.setProperty("--orb-shift-y", `${(-ratio * 95).toFixed(1)}px`);

            const isCompactOrTouch =
                window.innerWidth <= MOBILE_BREAKPOINT ||
                window.matchMedia("(hover: none), (pointer: coarse)").matches;

            if (!focusTargets.length) return;

            const sweetSpot = window.innerHeight * 0.46;
            let bestCard = null;
            let bestDist = Infinity;

            focusTargets.forEach((el) => {
                if (el.classList.contains("is-hidden")) {
                    el.classList.remove("is-scroll-active");
                    return;
                }
                const rect = el.getBoundingClientRect();
                // Continuous subtle vertical pan inside project poster screenshots as you scroll past
                if (el.classList.contains("case-card") && rect.bottom > 0 && rect.top < window.innerHeight) {
                    const visProgress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
                    el.style.setProperty("--poster-pan", `${(visProgress * 32).toFixed(1)}%`);
                }

                if (!isCompactOrTouch) {
                    el.classList.remove("is-scroll-active");
                    return;
                }

                if (rect.bottom < 70 || rect.top > window.innerHeight - 60) {
                    el.classList.remove("is-scroll-active");
                    return;
                }

                const center = rect.top + rect.height * 0.45;
                const dist = Math.abs(center - sweetSpot);
                if (dist < bestDist) {
                    bestDist = dist;
                    bestCard = el;
                }
            });

            if (isCompactOrTouch) {
                focusTargets.forEach((el) => {
                    el.classList.toggle("is-scroll-active", el === bestCard);
                });
            }
        };

        const onScrollOrResize = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(updateScrollDynamics);
            }
        };

        window.addEventListener("scroll", onScrollOrResize, { passive: true });
        window.addEventListener("resize", onScrollOrResize, { passive: true });
        updateScrollDynamics();

        // Tactile finger-tap radial feedback on mobile cards and buttons
        document.querySelectorAll(".case-card, .skill-card, .arsenal-card, .card, .btn-primary, .btn-secondary").forEach((el) => {
            el.addEventListener(
                "pointerdown",
                (event) => {
                    if (event.pointerType !== "touch") return;
                    const rect = el.getBoundingClientRect();
                    el.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
                    el.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
                    el.classList.add("is-tapped");
                    setTimeout(() => el.classList.remove("is-tapped"), 220);
                },
                { passive: true }
            );
        });
    }

    /* ---------------- Your Name (Kimi no Na wa) Musubi Growing Scroll Ribbon ---------------- */
    function initMusubiRibbon() {
        const core = document.getElementById("musubiTrailCore");
        const glow = document.getElementById("musubiTrailGlow");
        const sub = document.getElementById("musubiTrailSub");
        const knot = document.getElementById("musubiKnot");
        const halo = document.getElementById("musubiHalo");
        if (!core || typeof core.getTotalLength !== "function") return;

        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const coreLen = core.getTotalLength();
        const glowLen = glow ? glow.getTotalLength() : coreLen;
        const subLen = sub ? sub.getTotalLength() : coreLen;

        core.style.strokeDasharray = `${coreLen}`;
        if (glow) glow.style.strokeDasharray = `${glowLen}`;
        if (sub) sub.style.strokeDasharray = `${subLen}`;

        if (prefersReduced) {
            core.style.strokeDashoffset = "0";
            if (glow) glow.style.strokeDashoffset = "0";
            if (sub) sub.style.strokeDashoffset = "0";
            return;
        }

        let currentProg = 0.14;
        let targetProg = 0.14;
        let rafId = null;

        const getScrollProgress = () => {
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            const ratio = Math.max(0, Math.min(1, (window.scrollY || 0) / maxScroll));
            return 0.14 + ratio * 0.86;
        };

        const renderRibbon = (prog) => {
            core.style.strokeDashoffset = String(coreLen * (1 - prog));
            if (glow) glow.style.strokeDashoffset = String(glowLen * (1 - prog));
            if (sub) sub.style.strokeDashoffset = String(subLen * (1 - Math.max(0, prog - 0.04)));

            if (knot || halo) {
                const pt = core.getPointAtLength(Math.max(0, Math.min(coreLen, coreLen * prog)));
                if (knot) {
                    knot.setAttribute("cx", pt.x.toFixed(1));
                    knot.setAttribute("cy", pt.y.toFixed(1));
                }
                if (halo) {
                    halo.setAttribute("cx", pt.x.toFixed(1));
                    halo.setAttribute("cy", pt.y.toFixed(1));
                }
            }
        };

        const tick = () => {
            const diff = targetProg - currentProg;
            if (Math.abs(diff) < 0.001) {
                currentProg = targetProg;
                renderRibbon(currentProg);
                rafId = null;
                return;
            }
            currentProg += diff * 0.18;
            renderRibbon(currentProg);
            rafId = requestAnimationFrame(tick);
        };

        const onScroll = () => {
            targetProg = getScrollProgress();
            if (!rafId) rafId = requestAnimationFrame(tick);
        };

        targetProg = getScrollProgress();
        currentProg = targetProg;
        renderRibbon(currentProg);
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
    }

    /* ---------------- Your Name (Kimi no Na wa) Tiamat Splitting Comet Canvas ---------------- */
    function initTiamatComet() {
        const canvas = document.getElementById("tiamatCometCanvas");
        if (!canvas || !canvas.getContext) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const ctx = canvas.getContext("2d");
        let w = 0;
        let h = 0;
        let dpr = 1;
        let rafId = null;

        const stars = Array.from({ length: 34 }, () => ({
            x: Math.random(),
            y: Math.random() * 0.78,
            r: 0.6 + Math.random() * 1.25,
            phase: Math.random() * Math.PI * 2,
            speed: 0.8 + Math.random() * 1.4,
            warm: Math.random() > 0.72
        }));

        const embers = Array.from({ length: 18 }, (_, i) => ({
            t: i / 18,
            offset: (Math.random() - 0.5) * 20,
            drift: 0.018 + Math.random() * 0.03,
            r: 0.8 + Math.random() * 1.6,
            hue: Math.random()
        }));

        let shooter = null;
        let nextShootAt = 2400;

        const resize = () => {
            dpr = Math.min(window.devicePixelRatio || 1, 1.25);
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = Math.floor(w * dpr);
            canvas.height = Math.floor(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();
        window.addEventListener("resize", resize, { passive: true });

        const bezierPt = (p0, p1, p2, t) => {
            const u = 1 - t;
            return {
                x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
                y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y
            };
        };

        const render = (now) => {
            ctx.clearRect(0, 0, w, h);
            const isLight = document.documentElement.getAttribute("data-theme") === "light";
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            const scrollProg = Math.max(0, Math.min(1, (window.scrollY || 0) / maxScroll));
            const sec = now * 0.001;

            // 1. Subtle dusk amber glow at horizon + twinkling sky stars
            if (!isLight) {
                const dusk = ctx.createRadialGradient(w * 0.25, h * 0.96, 20, w * 0.35, h * 0.98, Math.max(w, h) * 0.65);
                dusk.addColorStop(0, "rgba(251, 146, 60, 0.09)");
                dusk.addColorStop(0.45, "rgba(139, 92, 246, 0.05)");
                dusk.addColorStop(1, "rgba(6, 8, 16, 0)");
                ctx.fillStyle = dusk;
                ctx.fillRect(0, 0, w, h);
            }

            stars.forEach((s) => {
                const alpha = (isLight ? 0.14 : 0.42) + Math.sin(sec * s.speed + s.phase) * (isLight ? 0.08 : 0.28);
                ctx.fillStyle = s.warm
                    ? `rgba(253, 224, 171, ${Math.max(0.04, alpha).toFixed(2)})`
                    : `rgba(186, 230, 253, ${Math.max(0.04, alpha).toFixed(2)})`;
                ctx.beginPath();
                ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
                ctx.fill();
            });

            // 2. Tiamat Comet Trajectory (top-right nebula tail sweeping diagonally across twilight sky)
            const travel = Math.sin(sec * 0.18) * 0.03 + scrollProg * 0.22;
            const pStart = { x: w * 1.06, y: h * (-0.06) };
            const endY = w < 640 ? h * 0.22 : h * 0.48;
            const endPt = { x: w * (w < 640 ? 0.22 : 0.16), y: endY };
            const pCtrl = { x: w * 0.64, y: h * (0.08 + travel * 0.06) };
            const headPos = bezierPt(pStart, pCtrl, endPt, Math.min(0.88, 0.62 + travel));

            ctx.save();
            ctx.globalCompositeOperation = isLight ? "source-over" : "lighter";

            // Layer A: Broad ionized violet-magenta-cyan plasma ribbon tail
            const nebulaGrad = ctx.createLinearGradient(pStart.x, pStart.y, headPos.x, headPos.y);
            if (isLight) {
                nebulaGrad.addColorStop(0, "rgba(139, 92, 246, 0.04)");
                nebulaGrad.addColorStop(0.45, "rgba(56, 189, 248, 0.12)");
                nebulaGrad.addColorStop(0.8, "rgba(14, 165, 233, 0.22)");
                nebulaGrad.addColorStop(1, "rgba(255, 255, 255, 0.45)");
            } else {
                nebulaGrad.addColorStop(0, "rgba(139, 92, 246, 0.03)");
                nebulaGrad.addColorStop(0.32, "rgba(217, 70, 239, 0.14)");
                nebulaGrad.addColorStop(0.68, "rgba(56, 189, 248, 0.24)");
                nebulaGrad.addColorStop(1, "rgba(224, 247, 255, 0.55)");
            }

            const steps = 28;
            for (let pass = 0; pass < 3; pass++) {
                ctx.beginPath();
                const spread = pass === 0 ? 34 : pass === 1 ? 14 : 3.2;
                ctx.lineWidth = spread;
                ctx.lineCap = "round";
                if (pass === 0) {
                    ctx.strokeStyle = nebulaGrad;
                } else if (pass === 1) {
                    ctx.strokeStyle = isLight ? "rgba(14, 165, 233, 0.18)" : "rgba(56, 189, 248, 0.34)";
                } else {
                    ctx.strokeStyle = isLight ? "rgba(2, 132, 199, 0.45)" : "rgba(224, 249, 255, 0.92)";
                }

                for (let i = 0; i <= steps; i++) {
                    const t = (i / steps) * Math.min(0.88, 0.62 + travel);
                    const pt = bezierPt(pStart, pCtrl, endPt, t);
                    if (i === 0) ctx.moveTo(pt.x, pt.y);
                    else ctx.lineTo(pt.x, pt.y);
                }
                ctx.stroke();
            }

            // Layer B: Splitting amber/coral comet fragment (the iconic Kimi no Na wa split!)
            const splitStart = bezierPt(pStart, pCtrl, endPt, 0.38);
            const splitTip = {
                x: headPos.x + w * 0.10,
                y: headPos.y + h * (0.04 + scrollProg * 0.11)
            };
            const splitCtrl = {
                x: (splitStart.x + splitTip.x) * 0.52,
                y: (splitStart.y + splitTip.y) * 0.5 + 18
            };
            const splitGrad = ctx.createLinearGradient(splitStart.x, splitStart.y, splitTip.x, splitTip.y);
            splitGrad.addColorStop(0, "rgba(168, 85, 247, 0)");
            splitGrad.addColorStop(0.55, isLight ? "rgba(245, 158, 11, 0.28)" : "rgba(255, 107, 130, 0.38)");
            splitGrad.addColorStop(1, isLight ? "rgba(217, 119, 6, 0.68)" : "rgba(254, 240, 138, 0.9)");

            ctx.beginPath();
            ctx.moveTo(splitStart.x, splitStart.y);
            ctx.quadraticCurveTo(splitCtrl.x, splitCtrl.y, splitTip.x, splitTip.y);
            ctx.lineWidth = 2.2;
            ctx.strokeStyle = splitGrad;
            ctx.stroke();

            // Glowing splinter fragment orb + halo
            const fragGlow = ctx.createRadialGradient(splitTip.x, splitTip.y, 1, splitTip.x, splitTip.y, 16);
            fragGlow.addColorStop(0, isLight ? "rgba(245, 158, 11, 0.85)" : "rgba(255, 244, 214, 0.95)");
            fragGlow.addColorStop(0.45, "rgba(251, 146, 60, 0.38)");
            fragGlow.addColorStop(1, "rgba(251, 146, 60, 0)");
            ctx.fillStyle = fragGlow;
            ctx.beginPath();
            ctx.arc(splitTip.x, splitTip.y, 16, 0, Math.PI * 2);
            ctx.fill();

            // Layer C: Main Tiamat Comet blazing core + 4-point star flare
            const headBloom = ctx.createRadialGradient(headPos.x, headPos.y, 2, headPos.x, headPos.y, 38);
            headBloom.addColorStop(0, isLight ? "rgba(255, 255, 255, 0.95)" : "rgba(240, 253, 255, 0.98)");
            headBloom.addColorStop(0.28, isLight ? "rgba(56, 189, 248, 0.45)" : "rgba(56, 189, 248, 0.62)");
            headBloom.addColorStop(0.65, "rgba(168, 85, 247, 0.16)");
            headBloom.addColorStop(1, "rgba(24, 230, 200, 0)");
            ctx.fillStyle = headBloom;
            ctx.beginPath();
            ctx.arc(headPos.x, headPos.y, 38, 0, Math.PI * 2);
            ctx.fill();

            // Subtle cross diffraction flare on main comet head
            ctx.strokeStyle = isLight ? "rgba(14, 165, 233, 0.45)" : "rgba(224, 249, 255, 0.72)";
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(headPos.x - 16, headPos.y);
            ctx.lineTo(headPos.x + 16, headPos.y);
            ctx.moveTo(headPos.x, headPos.y - 16);
            ctx.lineTo(headPos.x, headPos.y + 16);
            ctx.stroke();

            // Layer D: Drifting ionized comet embers
            embers.forEach((e) => {
                e.t = (e.t - e.drift * 0.014 + 1) % 1;
                const arcT = e.t * Math.min(0.86, 0.6 + travel);
                const pt = bezierPt(pStart, pCtrl, endPt, arcT);
                const ey = pt.y + e.offset * (1 - e.t * 0.5);
                const ex = pt.x + Math.sin(sec + e.t * 9) * 4;
                const a = (isLight ? 0.18 : 0.48) * Math.sin(e.t * Math.PI);
                ctx.fillStyle = e.hue > 0.55
                    ? `rgba(217, 70, 239, ${a.toFixed(2)})`
                    : e.hue > 0.25
                        ? `rgba(56, 189, 248, ${a.toFixed(2)})`
                        : `rgba(253, 224, 71, ${a.toFixed(2)})`;
                ctx.beginPath();
                ctx.arc(ex, ey, e.r, 0, Math.PI * 2);
                ctx.fill();
            });

            // Layer E: Periodic fast shooting star meteor in upper sky
            if (now > nextShootAt && !shooter) {
                shooter = {
                    x: w * (0.45 + Math.random() * 0.45),
                    y: h * (0.04 + Math.random() * 0.18),
                    vx: -(7 + Math.random() * 5),
                    vy: 2.5 + Math.random() * 2,
                    life: 1
                };
            }
            if (shooter) {
                shooter.x += shooter.vx;
                shooter.y += shooter.vy;
                shooter.life -= 0.032;
                const sx2 = shooter.x - shooter.vx * 7;
                const sy2 = shooter.y - shooter.vy * 7;
                const sg = ctx.createLinearGradient(sx2, sy2, shooter.x, shooter.y);
                sg.addColorStop(0, "rgba(56, 189, 248, 0)");
                sg.addColorStop(1, `rgba(255, 255, 255, ${(shooter.life * (isLight ? 0.45 : 0.85)).toFixed(2)})`);
                ctx.beginPath();
                ctx.moveTo(sx2, sy2);
                ctx.lineTo(shooter.x, shooter.y);
                ctx.lineWidth = 1.6;
                ctx.strokeStyle = sg;
                ctx.stroke();
                if (shooter.life <= 0) {
                    shooter = null;
                    nextShootAt = now + 3800 + Math.random() * 2800;
                }
            }

            ctx.restore();
            rafId = requestAnimationFrame(render);
        };

        const startLoop = () => {
            if (!rafId && !document.hidden) rafId = requestAnimationFrame(render);
        };
        document.addEventListener("visibilitychange", () => {
            if (document.hidden && rafId) {
                cancelAnimationFrame(rafId);
                rafId = null;
            } else {
                startLoop();
            }
        });
        startLoop();
    }

    /* ---------------- Interactive Hero Showcase Live Preview Deck ---------------- */
    function initHeroShowcaseTabs() {
        const tabs = Array.from(document.querySelectorAll("#showcaseTabs .showcase-row[data-sc-img]"));
        const previewImg = document.getElementById("showcasePreviewImg");
        const previewLink = document.getElementById("showcasePreviewLink");
        const previewCat = document.getElementById("showcasePreviewCat");
        const previewTitle = document.getElementById("showcasePreviewTitle");
        const previewCta = document.getElementById("showcasePreviewCta");
        const urlBar = document.getElementById("showcaseUrl");
        const progBar = document.getElementById("showcaseProgressBar");
        const showcase = document.getElementById("heroShowcase");
        if (!tabs.length || !previewImg) return;

        let activeIdx = 0;
        let timerId = null;
        const CYCLE_MS = 4200;

        const restartProgress = () => {
            if (!progBar) return;
            progBar.style.transition = "none";
            progBar.style.transform = "scaleX(0)";
            void progBar.offsetWidth;
            progBar.style.transition = `transform ${CYCLE_MS}ms linear`;
            progBar.style.transform = "scaleX(1)";
        };

        const selectSlide = (idx) => {
            const tab = tabs[idx];
            if (!tab) return;
            activeIdx = idx;

            tabs.forEach((t, i) => {
                const isActive = i === idx;
                t.classList.toggle("is-active", isActive);
                t.setAttribute("aria-selected", String(isActive));
            });

            const imgSrc = tab.getAttribute("data-sc-img") || "";
            const title = tab.getAttribute("data-sc-title") || "";
            const cat = tab.getAttribute("data-sc-cat") || "";
            const url = tab.getAttribute("data-sc-url") || "";
            const href = tab.getAttribute("data-sc-href") || "#work";
            const isExt = tab.getAttribute("data-sc-ext") === "true";
            const cta = tab.getAttribute("data-sc-cta") || "Inspect \u2192";

            previewImg.classList.add("is-swapping");
            setTimeout(() => {
                previewImg.setAttribute("src", imgSrc);
                previewImg.setAttribute("alt", `${title} preview banner`);
                if (previewTitle) previewTitle.textContent = title;
                if (previewCat) previewCat.textContent = cat;
                if (urlBar) urlBar.textContent = url;
                if (previewCta) previewCta.textContent = cta;
                if (previewLink) {
                    previewLink.setAttribute("href", href);
                    if (isExt) {
                        previewLink.setAttribute("target", "_blank");
                        previewLink.setAttribute("rel", "noopener");
                    } else {
                        previewLink.removeAttribute("target");
                        previewLink.removeAttribute("rel");
                    }
                }
                previewImg.classList.remove("is-swapping");
            }, 130);

            restartProgress();
        };

        const startCycle = () => {
            clearInterval(timerId);
            restartProgress();
            timerId = setInterval(() => {
                selectSlide((activeIdx + 1) % tabs.length);
            }, CYCLE_MS);
        };

        tabs.forEach((tab, idx) => {
            tab.addEventListener("click", () => {
                selectSlide(idx);
                startCycle();
            });
            tab.addEventListener("pointerenter", () => {
                if (window.matchMedia("(hover: hover)").matches && idx !== activeIdx) {
                    selectSlide(idx);
                }
            });
        });

        showcase?.addEventListener("pointerenter", () => clearInterval(timerId));
        showcase?.addEventListener("pointerleave", startCycle);

        startCycle();
    }

    /* ---------------- The Notebook (2004) Botanical Petals & Leaves ---------------- */
    function initNotebookBotanicals() {
        if (!document.body.classList.contains("notebook-page")) return;

        const canvas = document.getElementById("notebookPetalsCanvas");
        if (!canvas || !canvas.getContext) return;

        const breezeBtn = document.getElementById("notebookBreezeBtn");
        const breezeLabel = document.getElementById("notebookBreezeLabel");

        const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduceMotion) return;

        const ctx = canvas.getContext("2d");
        let w = 0;
        let h = 0;
        let dpr = 1;
        let petalRainMode = false;
        let animId = 0;
        let particles = [];

        const isMobile = () => window.innerWidth <= 760;

        const targetCount = () => {
            if (isMobile()) return petalRainMode ? 32 : 18;
            return petalRainMode ? 52 : 28;
        };

        const createParticle = (spawnTop) => {
            const roll = Math.random();
            const kind = roll < 0.44 ? "petal" : (roll < 0.72 ? "camellia" : "leaf");
            const size = kind === "leaf" ? (7 + Math.random() * 6) : (5 + Math.random() * 5.5);
            return {
                kind,
                x: Math.random() * (w || window.innerWidth),
                y: spawnTop ? (-20 - Math.random() * 140) : Math.random() * (h || window.innerHeight),
                vx: (Math.random() - 0.3) * 0.45 + 0.16,
                vy: 0.42 + Math.random() * 0.58,
                size,
                rot: Math.random() * Math.PI * 2,
                vrot: (Math.random() - 0.5) * 0.018,
                swayAmp: 0.28 + Math.random() * 0.48,
                swayFreq: 0.008 + Math.random() * 0.012,
                phase: Math.random() * Math.PI * 2,
                alpha: 0.36 + Math.random() * 0.34,
                hueIdx: Math.floor(Math.random() * 3)
            };
        };

        const syncCount = () => {
            const needed = targetCount();
            while (particles.length < needed) particles.push(createParticle(true));
            if (particles.length > needed) particles.length = needed;
        };

        const resize = () => {
            dpr = Math.min(window.devicePixelRatio || 1, 1.25);
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = Math.floor(w * dpr);
            canvas.height = Math.floor(h * dpr);
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            syncCount();
        };

        const drawShape = (p, isLight) => {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.globalAlpha = isLight ? Math.min(0.75, p.alpha * 1.05) : p.alpha;

            if (p.kind === "leaf") {
                const leafPalette = isLight
                    ? ["#3c6a4a", "#4f7e5c", "#6a9165"]
                    : ["#7caf8c", "#95c2a2", "#b3cfb0"];
                ctx.fillStyle = leafPalette[p.hueIdx];
                ctx.beginPath();
                ctx.moveTo(0, -p.size);
                ctx.bezierCurveTo(p.size * 0.58, -p.size * 0.32, p.size * 0.52, p.size * 0.48, 0, p.size);
                ctx.bezierCurveTo(-p.size * 0.52, p.size * 0.48, -p.size * 0.58, -p.size * 0.32, 0, -p.size);
                ctx.fill();

                ctx.strokeStyle = isLight ? "rgba(255,250,240,0.38)" : "rgba(18,32,24,0.35)";
                ctx.lineWidth = 0.7;
                ctx.beginPath();
                ctx.moveTo(0, -p.size * 0.8);
                ctx.lineTo(0, p.size * 0.8);
                ctx.stroke();
            } else if (p.kind === "camellia") {
                const creamPalette = isLight
                    ? ["#e8d7be", "#eddcc8", "#dfc8ab"]
                    : ["#fdf4e6", "#f7e7cf", "#f2dcbe"];
                ctx.fillStyle = creamPalette[p.hueIdx];
                ctx.beginPath();
                ctx.moveTo(0, -p.size * 0.9);
                ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.7, p.size * 0.85, p.size * 0.5, 0, p.size * 0.85);
                ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.5, -p.size * 0.9, -p.size * 0.7, 0, -p.size * 0.9);
                ctx.fill();
            } else {
                const rosePalette = isLight
                    ? ["#c7677e", "#d47c8e", "#b55269"]
                    : ["#f2b5c4", "#e799ac", "#f6ccd6"];
                ctx.fillStyle = rosePalette[p.hueIdx];
                ctx.beginPath();
                ctx.moveTo(0, -p.size * 0.85);
                ctx.bezierCurveTo(p.size * 0.82, -p.size * 0.55, p.size * 0.65, p.size * 0.72, 0, p.size * 0.88);
                ctx.bezierCurveTo(-p.size * 0.65, p.size * 0.72, -p.size * 0.82, -p.size * 0.55, 0, -p.size * 0.85);
                ctx.fill();
            }

            ctx.restore();
        };

        let tick = 0;
        const render = () => {
            if (document.hidden) {
                animId = 0;
                return;
            }
            tick += 1;
            ctx.clearRect(0, 0, w, h);

            const isLight = document.documentElement.getAttribute("data-theme") === "light";
            const speedBoost = petalRainMode ? 1.48 : 1;

            for (let i = 0; i < particles.length; i += 1) {
                const p = particles[i];
                const wind = Math.sin(tick * p.swayFreq + p.phase) * p.swayAmp;
                p.x += (p.vx * speedBoost) + wind;
                p.y += p.vy * speedBoost;
                p.rot += p.vrot * speedBoost;

                if (p.y > h + 24 || p.x < -40 || p.x > w + 40) {
                    particles[i] = createParticle(true);
                    particles[i].x = Math.random() * w;
                }
                drawShape(p, isLight);
            }

            animId = window.requestAnimationFrame(render);
        };

        if (breezeBtn) {
            breezeBtn.addEventListener("click", () => {
                petalRainMode = !petalRainMode;
                breezeBtn.setAttribute("aria-pressed", String(petalRainMode));
                if (breezeLabel) {
                    breezeLabel.textContent = petalRainMode ? "Cypress Breeze: Lush" : "Lake Breeze: Gentle";
                }
                syncCount();
            });
        }

        document.addEventListener("visibilitychange", () => {
            if (!document.hidden && !animId) {
                animId = window.requestAnimationFrame(render);
            }
        });

        window.addEventListener("resize", resize, { passive: true });

        resize();
        particles = Array.from({ length: targetCount() }, () => createParticle(false));
        animId = window.requestAnimationFrame(render);
    }

    /* ---------------- Retro 2000s Twilight Fireflies ---------------- */
    function initRetroFireflies() {
        if (!document.body.classList.contains("retro2k-page")) return;

        const canvas = document.getElementById("retroFirefliesCanvas");
        if (!canvas || !canvas.getContext) return;

        const btn = document.getElementById("retroFireflyBtn");
        const label = document.getElementById("retroFireflyLabel");

        const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reduceMotion) return;

        const ctx = canvas.getContext("2d");
        let w = 0;
        let h = 0;
        let dpr = 1;
        let denseMode = false;
        let animId = 0;
        let flies = [];

        const isMobile = () => window.innerWidth <= 760;
        const targetCount = () => {
            if (isMobile()) return denseMode ? 28 : 15;
            return denseMode ? 48 : 24;
        };

        const createFly = () => ({
            x: Math.random() * (w || window.innerWidth),
            y: Math.random() * (h || window.innerHeight),
            vx: (Math.random() - 0.5) * 0.42,
            vy: -0.14 - Math.random() * 0.34,
            r: 1.4 + Math.random() * 2.1,
            phase: Math.random() * Math.PI * 2,
            pulseFreq: 0.025 + Math.random() * 0.032,
            swayFreq: 0.01 + Math.random() * 0.014,
            warmKind: Math.random() < 0.72 ? "lime" : "peach"
        });

        const syncCount = () => {
            const needed = targetCount();
            while (flies.length < needed) flies.push(createFly());
            if (flies.length > needed) flies.length = needed;
        };

        const resize = () => {
            dpr = Math.min(window.devicePixelRatio || 1, 1.25);
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = Math.floor(w * dpr);
            canvas.height = Math.floor(h * dpr);
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            syncCount();
        };

        let tick = 0;
        const render = () => {
            if (document.hidden) {
                animId = 0;
                return;
            }
            tick += 1;
            ctx.clearRect(0, 0, w, h);

            const isLight = document.documentElement.getAttribute("data-theme") === "light";

            for (let i = 0; i < flies.length; i += 1) {
                const f = flies[i];
                f.x += f.vx + Math.sin(tick * f.swayFreq + f.phase) * 0.25;
                f.y += f.vy;

                if (f.y < -20 || f.x < -25 || f.x > w + 25) {
                    flies[i] = createFly();
                    flies[i].y = h + 14;
                }

                const pulse = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(tick * f.pulseFreq + f.phase));
                const glowR = f.r * (denseMode ? 5.2 : 4.2);

                const rgb = isLight
                    ? (f.warmKind === "lime" ? "138, 168, 42" : "212, 108, 62")
                    : (f.warmKind === "lime" ? "220, 248, 122" : "255, 162, 112");

                const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, glowR);
                grad.addColorStop(0, `rgba(${rgb}, ${(pulse * (isLight ? 0.55 : 0.78)).toFixed(3)})`);
                grad.addColorStop(0.45, `rgba(${rgb}, ${(pulse * 0.22).toFixed(3)})`);
                grad.addColorStop(1, `rgba(${rgb}, 0)`);

                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(f.x, f.y, glowR, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = `rgba(255, 253, 232, ${(pulse * (isLight ? 0.65 : 0.92)).toFixed(3)})`;
                ctx.beginPath();
                ctx.arc(f.x, f.y, f.r * 0.65, 0, Math.PI * 2);
                ctx.fill();
            }

            animId = window.requestAnimationFrame(render);
        };

        if (btn) {
            btn.addEventListener("click", () => {
                denseMode = !denseMode;
                btn.setAttribute("aria-pressed", String(denseMode));
                if (label) {
                    label.textContent = denseMode ? "Fireflies: Summer Field" : "Fireflies: Twilight Glow";
                }
                syncCount();
            });
        }

        document.addEventListener("visibilitychange", () => {
            if (!document.hidden && !animId) {
                animId = window.requestAnimationFrame(render);
            }
        });

        window.addEventListener("resize", resize, { passive: true });
        resize();
        flies = Array.from({ length: targetCount() }, createFly);
        animId = window.requestAnimationFrame(render);
    }

    /* ---------------- Full-Page Your Name Ribbon Looping Around Contact Cards ---------------- */
    function initContactMusubiRibbon() {
        if (!document.body.classList.contains("retro2k-page")) return;

        const svg = document.getElementById("contactMusubiSvg");
        const core = document.getElementById("contactRibbonCore");
        const glow = document.getElementById("contactRibbonGlow");
        const sub = document.getElementById("contactRibbonSub");
        const knot = document.getElementById("contactRibbonKnot");
        const halo = document.getElementById("contactRibbonHalo");
        if (!svg || !core || typeof core.getTotalLength !== "function") return;

        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReduced) return;

        const docBox = (el) => {
            if (!el) return null;
            const r = el.getBoundingClientRect();
            const sx = window.scrollX || 0;
            const sy = window.scrollY || 0;
            return {
                left: r.left + sx,
                right: r.right + sx,
                top: r.top + sy,
                bottom: r.bottom + sy,
                width: r.width,
                height: r.height,
                cx: r.left + sx + r.width * 0.5,
                cy: r.top + sy + r.height * 0.5
            };
        };

        const catmullRomToBezier = (pts) => {
            if (pts.length < 2) return "";
            let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
            const tension = 0.44;
            for (let i = 0; i < pts.length - 1; i += 1) {
                const p0 = pts[i === 0 ? i : i - 1];
                const p1 = pts[i];
                const p2 = pts[i + 1];
                const p3 = pts[i + 2 < pts.length ? i + 2 : pts.length - 1];

                const cp1x = p1[0] + ((p2[0] - p0[0]) / 6) * (tension / 0.5);
                const cp1y = p1[1] + ((p2[1] - p0[1]) / 6) * (tension / 0.5);
                const cp2x = p2[0] - ((p3[0] - p1[0]) / 6) * (tension / 0.5);
                const cp2y = p2[1] - ((p3[1] - p1[1]) / 6) * (tension / 0.5);

                d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
            }
            return d;
        };

        let coreLen = 1;
        let glowLen = 1;
        let subLen = 1;
        let currentProg = 0.25;
        let targetProg = 0.25;
        let rafId = 0;
        let docH = 1;

        const getScrollProgress = () => {
            const viewReach = (window.scrollY || 0) + window.innerHeight * 0.80;
            return Math.max(0.16, Math.min(1, viewReach / Math.max(1, docH)));
        };

        const renderRibbon = (prog) => {
            const p = Math.max(0, Math.min(1, prog));
            core.style.strokeDashoffset = String(coreLen * (1 - p));
            if (glow) glow.style.strokeDashoffset = String(glowLen * (1 - p));
            if (sub) sub.style.strokeDashoffset = String(subLen * (1 - Math.max(0, p - 0.03)));

            if (knot || halo) {
                const pt = core.getPointAtLength(Math.max(0, Math.min(coreLen, coreLen * p)));
                if (knot) {
                    knot.setAttribute("cx", pt.x.toFixed(1));
                    knot.setAttribute("cy", pt.y.toFixed(1));
                }
                if (halo) {
                    halo.setAttribute("cx", pt.x.toFixed(1));
                    halo.setAttribute("cy", pt.y.toFixed(1));
                }
            }
        };

        const buildPath = () => {
            const W = document.documentElement.clientWidth || window.innerWidth;
            docH = Math.max(document.documentElement.scrollHeight, window.innerHeight);
            svg.setAttribute("viewBox", `0 0 ${W} ${docH}`);

            const clampX = (x) => Math.max(12, Math.min(W - 12, x));
            const pts = [];

            const hero = docBox(document.querySelector(".retro-hero-card"));
            const cards = Array.from(document.querySelectorAll("#retroContactGrid .contact-card"))
                .map(docBox)
                .filter(Boolean);
            const brief = docBox(document.querySelector(".brief-box.retro-window"));
            const cta = docBox(document.querySelector(".retro-cta-panel"));

            pts.push([clampX(W * 0.86), 72]);

            if (hero) {
                pts.push([clampX(hero.right + 44), hero.top + hero.height * 0.28]);
                pts.push([clampX(hero.right + 30), hero.bottom + 14]);
                pts.push([clampX(hero.left - 34), hero.bottom + 34]);
            }

            if (cards.length) {
                const rows = [];
                cards.forEach((box) => {
                    const existing = rows.find((row) => Math.abs(row[0].top - box.top) < 38);
                    if (existing) existing.push(box);
                    else rows.push([box]);
                });

                rows.forEach((row, rIdx) => {
                    row.sort((a, b) => a.left - b.left);
                    if (row.length === 1) {
                        const c = row[0];
                        if (rIdx % 2 === 0) {
                            pts.push([clampX(c.left - 22), c.top + c.height * 0.24]);
                            pts.push([clampX(c.left - 14), c.bottom + 14]);
                            pts.push([clampX(c.right + 16), c.bottom + 18]);
                        } else {
                            pts.push([clampX(c.right + 22), c.top + c.height * 0.24]);
                            pts.push([clampX(c.right + 14), c.bottom + 14]);
                            pts.push([clampX(c.left - 16), c.bottom + 18]);
                        }
                        return;
                    }

                    if (rIdx % 2 === 0) {
                        pts.push([clampX(row[0].left - 24), row[0].top + row[0].height * 0.18]);
                        pts.push([row[0].cx, row[0].bottom + 16]);
                        for (let i = 1; i < row.length; i += 1) {
                            const prev = row[i - 1];
                            const cur = row[i];
                            const gapX = (prev.right + cur.left) * 0.5;
                            if (i % 2 === 1) {
                                pts.push([gapX, cur.top - 16]);
                                pts.push([cur.cx, cur.top - 22]);
                            } else {
                                pts.push([gapX, cur.bottom + 16]);
                                pts.push([cur.cx, cur.bottom + 18]);
                            }
                        }
                        const last = row[row.length - 1];
                        pts.push([clampX(last.right + 26), last.bottom + 16]);
                    } else {
                        const rev = [...row].reverse();
                        pts.push([clampX(rev[0].right + 26), rev[0].top + rev[0].height * 0.20]);
                        pts.push([rev[0].cx, rev[0].bottom + 18]);
                        for (let i = 1; i < rev.length; i += 1) {
                            const prev = rev[i - 1];
                            const cur = rev[i];
                            const gapX = (prev.left + cur.right) * 0.5;
                            if (i % 2 === 1) {
                                pts.push([gapX, cur.top - 16]);
                                pts.push([cur.cx, cur.top - 20]);
                            } else {
                                pts.push([gapX, cur.bottom + 18]);
                                pts.push([cur.cx, cur.bottom + 20]);
                            }
                        }
                        const last = rev[rev.length - 1];
                        pts.push([clampX(last.left - 26), last.bottom + 18]);
                    }
                });
            }

            if (brief) {
                pts.push([clampX(brief.left - 24), brief.top + 54]);
                pts.push([clampX(brief.left - 18), brief.bottom - 38]);
                pts.push([brief.cx, brief.bottom + 20]);
                pts.push([clampX(brief.right + 24), brief.bottom - 24]);
            }

            if (cta) {
                pts.push([clampX(cta.right + 24), cta.top + cta.height * 0.45]);
                pts.push([cta.cx, cta.bottom + 18]);
                pts.push([clampX(cta.left - 22), cta.bottom + 32]);
            }

            pts.push([clampX(W * 0.52), docH - 36]);

            const d = catmullRomToBezier(pts);
            core.setAttribute("d", d);
            if (glow) glow.setAttribute("d", d);
            if (sub) sub.setAttribute("d", d);

            coreLen = Math.max(1, core.getTotalLength());
            glowLen = glow ? Math.max(1, glow.getTotalLength()) : coreLen;
            subLen = sub ? Math.max(1, sub.getTotalLength()) : coreLen;

            core.style.strokeDasharray = `${coreLen}`;
            if (glow) glow.style.strokeDasharray = `${glowLen}`;
            if (sub) sub.style.strokeDasharray = `${subLen}`;

            targetProg = getScrollProgress();
            currentProg = targetProg;
            renderRibbon(currentProg);
        };

        const tick = () => {
            const diff = targetProg - currentProg;
            if (Math.abs(diff) < 0.001) {
                currentProg = targetProg;
                renderRibbon(currentProg);
                rafId = 0;
                return;
            }
            currentProg += diff * 0.18;
            renderRibbon(currentProg);
            rafId = window.requestAnimationFrame(tick);
        };

        const onScroll = () => {
            targetProg = getScrollProgress();
            if (!rafId) rafId = window.requestAnimationFrame(tick);
        };

        let resizeTimer = 0;
        const onResize = () => {
            clearTimeout(resizeTimer);
            resizeTimer = window.setTimeout(buildPath, 120);
        };

        buildPath();
        window.addEventListener("load", buildPath, { once: true });
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(buildPath);
        }
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onResize, { passive: true });
    }

    /* ---------------- Initialize Studio Engine ---------------- */
    initStudioIntro();
    initPageLoader();
    initThemeToggle();
    initStudioClock();
    initActiveNav();
    initHeaderScroll();
    initScrollProgressAndTop();
    initMobileDrawer();
    initSmoothScroll();
    initGhostTypography();
    initRevealAnimations();
    initMetricCounters();
    initMagneticButtons();
    initMusubiRibbon();
    initTiamatComet();
    initHeroShowcaseTabs();
    initWorkShowcase();
    initSkillsReveal();
    initArsenalReveal();
    initCardSpotlight();
    initNavbarSpotlight();
    initDeliveryRoadmap();
    initCommandPalette();
    initSkillFilter();
    initBeforeAfterSlider();
    initScopeEstimator();
    initCaseModal();
    initFaqAccordion();
    initCopyButtons();
    initBriefComposer();
    initColdSnowPage();
    initNotebookBotanicals();
    initRetroFireflies();
    initContactMusubiRibbon();
})();
