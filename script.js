/* ========================================
   BABCOCK TECH WEEK — INTERACTIONS
   Cursor, Countdown, Scroll, Parallax
   ======================================== */

(function () {
    'use strict';

    // ---- Wait for DOM ----
    document.addEventListener('DOMContentLoaded', init);

    function init() {
        initCustomCursor();
        initNavScroll();
        initMobileMenu();
        initCountdown();
        initRevealAnimations();
        initParticleCanvas();
        initStatCounters();
    }

    // ========================================
    // CUSTOM CURSOR
    // ========================================
    function initCustomCursor() {
        const dot = document.getElementById('cursorDot');
        const glow = document.getElementById('cursorGlow');

        if (!dot || !glow) return;
        if (window.innerWidth <= 768) return;

        let mouseX = 0, mouseY = 0;
        let dotX = 0, dotY = 0;
        let glowX = 0, glowY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Hover detection
        const hoverTargets = 'a, button, .btn, .nav-link, .countdown-cta, input, textarea';
        document.addEventListener('mouseover', (e) => {
            if (e.target.closest(hoverTargets)) {
                dot.classList.add('hovering');
                glow.classList.add('hovering');
            }
        });
        document.addEventListener('mouseout', (e) => {
            if (e.target.closest(hoverTargets)) {
                dot.classList.remove('hovering');
                glow.classList.remove('hovering');
            }
        });

        // Smooth follow animation
        function animateCursor() {
            // Dot follows tightly
            dotX += (mouseX - dotX) * 0.45;
            dotY += (mouseY - dotY) * 0.45;
            dot.style.left = dotX + 'px';
            dot.style.top = dotY + 'px';

            // Glow follows with slight delay
            glowX += (mouseX - glowX) * 0.18;
            glowY += (mouseY - glowY) * 0.18;
            glow.style.left = glowX + 'px';
            glow.style.top = glowY + 'px';

            requestAnimationFrame(animateCursor);
        }
        animateCursor();
    }

    // ========================================
    // NAVBAR SCROLL EFFECT
    // ========================================
    function initNavScroll() {
        const navbar = document.getElementById('navbar');
        if (!navbar) return;

        let lastScroll = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            lastScroll = currentScroll;
        }, { passive: true });
    }

    // ========================================
    // MOBILE MENU
    // ========================================
    function initMobileMenu() {
        const hamburger = document.getElementById('hamburger');
        const mobileMenu = document.getElementById('mobileMenu');

        if (!hamburger || !mobileMenu) return;

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close on link click
        const mobileLinks = mobileMenu.querySelectorAll('.mobile-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ========================================
    // COUNTDOWN TIMER
    // ========================================
    function initCountdown() {
        // March 22, 2026 09:00:00 WAT (UTC+1)
        const targetDate = new Date('2026-03-22T09:00:00+01:00').getTime();

        const daysEl = document.getElementById('countDays');
        const hoursEl = document.getElementById('countHours');
        const minutesEl = document.getElementById('countMinutes');
        const secondsEl = document.getElementById('countSeconds');

        if (!daysEl) return;

        function updateCountdown() {
            const now = Date.now();
            const diff = targetDate - now;

            if (diff <= 0) {
                daysEl.textContent = '00';
                hoursEl.textContent = '00';
                minutesEl.textContent = '00';
                secondsEl.textContent = '00';
                return;
            }

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            daysEl.textContent = String(days).padStart(2, '0');
            hoursEl.textContent = String(hours).padStart(2, '0');
            minutesEl.textContent = String(minutes).padStart(2, '0');
            secondsEl.textContent = String(seconds).padStart(2, '0');
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    // ========================================
    // SCROLL REVEAL ANIMATIONS
    // ========================================
    function initRevealAnimations() {
        const reveals = document.querySelectorAll('.reveal');
        if (!reveals.length) return;

        // Trigger hero reveals immediately on load
        const heroReveals = document.querySelectorAll('.hero-content .reveal');
        setTimeout(() => {
            heroReveals.forEach(el => el.classList.add('visible'));
        }, 300);

        // IntersectionObserver for other reveals
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        reveals.forEach(el => {
            if (!el.closest('.hero-content')) {
                observer.observe(el);
            }
        });

        // Scroll indicator
        const scrollIndicator = document.querySelector('.scroll-indicator');
        if (scrollIndicator) {
            setTimeout(() => scrollIndicator.classList.add('visible'), 1500);
        }
    }

    // ========================================
    // STAT COUNTER ANIMATION
    // ========================================
    function initStatCounters() {
        const stats = document.querySelectorAll('.stat-number[data-target]');
        if (!stats.length) return;

        let animated = false;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animated = true;
                    animateCounters();
                    observer.disconnect();
                }
            });
        }, { threshold: 0.5 });

        stats.forEach(stat => observer.observe(stat));

        function animateCounters() {
            stats.forEach(stat => {
                const target = parseInt(stat.dataset.target);
                const duration = 2000;
                const startTime = performance.now();

                function updateCount(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);

                    // Ease out cubic
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const current = Math.floor(eased * target);

                    stat.textContent = current.toLocaleString();

                    if (progress < 1) {
                        requestAnimationFrame(updateCount);
                    } else {
                        stat.textContent = target.toLocaleString();
                    }
                }

                requestAnimationFrame(updateCount);
            });
        }
    }

    // ========================================
    // PARTICLE CANVAS (Network/Constellation)
    // ========================================
    function initParticleCanvas() {
        const canvas = document.getElementById('particleCanvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        let mouse = { x: null, y: null, radius: 150 };
        let animationId;

        const PARTICLE_COUNT = Math.min(80, Math.floor(window.innerWidth / 15));
        const CONNECTION_DIST = 150;
        const ACCENT = { r: 71, g: 161, b: 239 };
        const HIGHLIGHT = { r: 179, g: 246, b: 164 };
        const WHITE = { r: 245, g: 250, b: 249 };

        function resize() {
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
        }

        function createParticles() {
            particles = [];
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.4,
                    vy: (Math.random() - 0.5) * 0.4,
                    radius: Math.random() * 1.5 + 0.5,
                    isGold: Math.random() < 0.15,
                    isHighlight: Math.random() < 0.08,
                    opacity: Math.random() * 0.5 + 0.2
                });
            }
        }

        function drawParticles() {
            ctx.clearRect(0, 0, width, height);

            // Draw connections
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < CONNECTION_DIST) {
                        const opacity = (1 - dist / CONNECTION_DIST) * 0.15;
                        const color = particles[i].isGold || particles[j].isGold
                            ? `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, ${opacity})`
                            : particles[i].isHighlight || particles[j].isHighlight
                                ? `rgba(${HIGHLIGHT.r}, ${HIGHLIGHT.g}, ${HIGHLIGHT.b}, ${opacity * 0.7})`
                                : `rgba(${WHITE.r}, ${WHITE.g}, ${WHITE.b}, ${opacity * 0.5})`;

                        ctx.beginPath();
                        ctx.strokeStyle = color;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            // Draw particles
            particles.forEach(p => {
                // Mouse interaction
                if (mouse.x !== null) {
                    const dx = p.x - mouse.x;
                    const dy = p.y - mouse.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < mouse.radius) {
                        const force = (mouse.radius - dist) / mouse.radius;
                        p.x += dx * force * 0.02;
                        p.y += dy * force * 0.02;
                    }
                }

                // Move
                p.x += p.vx;
                p.y += p.vy;

                // Bounce
                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                // Clamp
                p.x = Math.max(0, Math.min(width, p.x));
                p.y = Math.max(0, Math.min(height, p.y));

                // Draw
                const color = p.isGold
                    ? `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, ${p.opacity})`
                    : p.isHighlight
                        ? `rgba(${HIGHLIGHT.r}, ${HIGHLIGHT.g}, ${HIGHLIGHT.b}, ${p.opacity})`
                        : `rgba(${WHITE.r}, ${WHITE.g}, ${WHITE.b}, ${p.opacity * 0.6})`;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = color;
                ctx.fill();

                if (p.isGold) {
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(${ACCENT.r}, ${ACCENT.g}, ${ACCENT.b}, ${p.opacity * 0.1})`;
                    ctx.fill();
                }

                if (p.isHighlight) {
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(${HIGHLIGHT.r}, ${HIGHLIGHT.g}, ${HIGHLIGHT.b}, ${p.opacity * 0.08})`;
                    ctx.fill();
                }
            });

            animationId = requestAnimationFrame(drawParticles);
        }

        // Mouse tracking for canvas
        canvas.addEventListener('mousemove', (e) => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        });

        canvas.addEventListener('mouseleave', () => {
            mouse.x = null;
            mouse.y = null;
        });

        // Parallax on scroll
        window.addEventListener('scroll', () => {
            const scrollY = window.pageYOffset;
            const heroHeight = document.getElementById('hero').offsetHeight;
            if (scrollY < heroHeight) {
                canvas.style.transform = `translateY(${scrollY * 0.3}px)`;
            }
        }, { passive: true });

        // Init
        resize();
        createParticles();
        drawParticles();

        // Handle resize
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                resize();
                createParticles();
            }, 250);
        });
    }

})();
