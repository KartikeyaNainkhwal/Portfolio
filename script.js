/* ============================================
   KARTIKEYA NAINKHWAL — Portfolio JS
   Custom cursor, loader, scroll reveals,
   magnetic effects, counter animation,
   scroll progress, floating nav
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ==================
    // LOADER
    // ==================
    const loader = document.getElementById('loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('done');
        }, 1500);
    }

    // ==================
    // CUSTOM CURSOR
    // ==================
    const cursorEl = document.getElementById('cursor');
    const cursorDot = document.getElementById('cursor-dot');
    let cx = 0, cy = 0, dx = 0, dy = 0;

    document.addEventListener('mousemove', (e) => {
        dx = e.clientX;
        dy = e.clientY;
        cursorDot.style.left = dx + 'px';
        cursorDot.style.top  = dy + 'px';
    });

    function animateCursor() {
        cx += (dx - cx) * 0.12;
        cy += (dy - cy) * 0.12;
        cursorEl.style.left = cx + 'px';
        cursorEl.style.top  = cy + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover states
    const hoverTargets = document.querySelectorAll(
        'a, button, .glink, .social-icon, .stags span, .proj-stack span, .xp-stack span, .contact-card, .also-card, .magnetic, .fn-dot'
    );
    hoverTargets.forEach(el => {
        el.addEventListener('mouseenter', () => cursorEl.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursorEl.classList.remove('hover'));
    });

    // ==================
    // SMOOTH SCROLL
    // ==================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ==================
    // SCROLL PROGRESS BAR
    // ==================
    const progressBar = document.getElementById('scroll-progress');

    function updateScrollProgress() {
        if (!progressBar) return;
        const scrollTop    = window.scrollY;
        const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled     = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = scrolled + '%';
    }

    window.addEventListener('scroll', updateScrollProgress, { passive: true });

    // ==================
    // FLOATING NAV
    // ==================
    const floatNav   = document.getElementById('float-nav');
    const sections   = document.querySelectorAll('#home, #experience, #work, #about, #contact');
    const fnDots     = document.querySelectorAll('.fn-dot');

    function updateFloatNav() {
        if (!floatNav) return;
        const scrollY = window.scrollY;

        // Show after scrolling past 80% of viewport height
        if (scrollY > window.innerHeight * 0.8) {
            floatNav.classList.add('show');
        } else {
            floatNav.classList.remove('show');
        }

        // Determine active section
        let activeSectionId = 'home';
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.45) {
                activeSectionId = section.id;
            }
        });

        fnDots.forEach(dot => {
            const href = dot.getAttribute('href');
            if (href === '#' + activeSectionId) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    window.addEventListener('scroll', updateFloatNav, { passive: true });
    updateFloatNav();

    // ==================
    // SCROLL REVEAL
    // ==================
    const revealEls = document.querySelectorAll(
        '.proj, .xp, .also-card, .about-grid, .about-hero, .stats-bar, .contact-inner'
    );

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    revealEls.forEach(el => revealObserver.observe(el));

    // ==================
    // COUNTER ANIMATION
    // ==================
    const statNums = document.querySelectorAll('.stat-num');
    let countersStarted = false;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersStarted) {
                countersStarted = true;
                statNums.forEach(num => {
                    const target   = parseInt(num.getAttribute('data-target'));
                    let current    = 0;
                    const duration = 1600;
                    const step     = target / (duration / 16);
                    const counter  = setInterval(() => {
                        current += step;
                        if (current >= target) {
                            current = target;
                            clearInterval(counter);
                        }
                        num.textContent = Math.round(current).toLocaleString('en-IN');
                    }, 16);
                });
            }
        });
    }, { threshold: 0.3 });

    const statsBar = document.querySelector('.stats-bar');
    if (statsBar) counterObserver.observe(statsBar);

    // ==================
    // LOCAL TIME
    // ==================
    function updateTime() {
        const now = new Date();
        const timeStr = now.toLocaleTimeString('en-IN', {
            hour:     '2-digit',
            minute:   '2-digit',
            second:   '2-digit',
            hour12:   false,
            timeZone: 'Asia/Kolkata'
        });
        const el = document.getElementById('local-time');
        if (el) el.textContent = timeStr;
    }
    updateTime();
    setInterval(updateTime, 1000);

    // ==================
    // MAGNETIC EFFECT ON CONTACT EMAIL
    // ==================
    document.querySelectorAll('.magnetic').forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width  / 2;
            const y = e.clientY - rect.top  - rect.height / 2;
            el.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
            el.style.transition = 'transform 0.6s cubic-bezier(0.19, 1, 0.22, 1)';
        });

        el.addEventListener('mouseenter', () => {
            el.style.transition = 'none';
        });
    });

    // ==================
    // GIANT LINK — HOVER PARALLAX SHIFT
    // ==================
    document.querySelectorAll('.glink').forEach(link => {
        link.addEventListener('mousemove', (e) => {
            const rect = link.getBoundingClientRect();
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            const text = link.querySelector('.glink-text');
            text.style.transform = `translateX(-24px) skewX(${y * -2}deg)`;
        });

        link.addEventListener('mouseleave', () => {
            const text = link.querySelector('.glink-text');
            text.style.transform = '';
        });
    });

    // ==================
    // SKILL TAG STAGGER ON SCROLL
    // ==================
    const skillSections = document.querySelectorAll('.skill-section');
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const tags = entry.target.querySelectorAll('.stags span');
                tags.forEach((tag, i) => {
                    tag.style.opacity   = '0';
                    tag.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        tag.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.19, 1, 0.22, 1)';
                        tag.style.opacity    = '1';
                        tag.style.transform  = 'translateY(0)';
                    }, i * 55);
                });
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    skillSections.forEach(section => skillObserver.observe(section));

    // ==================
    // PROJECT VISUAL — PARALLAX TILT
    // ==================
    document.querySelectorAll('.proj-visual').forEach(visual => {
        visual.addEventListener('mousemove', (e) => {
            const rect = visual.getBoundingClientRect();
            const x = (e.clientX - rect.left)  / rect.width  - 0.5;
            const y = (e.clientY - rect.top)    / rect.height - 0.5;
            visual.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
        });

        visual.addEventListener('mouseleave', () => {
            visual.style.transform  = '';
            visual.style.transition = 'all 0.7s cubic-bezier(0.19, 1, 0.22, 1)';
        });

        visual.addEventListener('mouseenter', () => {
            visual.style.transition = 'border-color 0.4s ease, box-shadow 0.4s ease';
        });
    });

    // ==================
    // CONTACT CARD — HOVER GLOW
    // ==================
    document.querySelectorAll('.contact-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.background = `radial-gradient(300px circle at ${x}px ${y}px, rgba(237, 228, 206, 0.05), transparent)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.background = '';
        });
    });

    // ==================
    // PROJECT STAGGER DELAY
    // ==================
    document.querySelectorAll('.proj').forEach((proj, i) => {
        proj.style.transitionDelay = (i * 0.12) + 's';
    });

    // ==================
    // EXPERIENCE STAGGER DELAY
    // ==================
    document.querySelectorAll('.xp').forEach((xp, i) => {
        xp.style.transitionDelay = (i * 0.09) + 's';
    });

});
