
(function () {
    'use strict';

    const navbar = document.querySelector('.navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const reveals = document.querySelectorAll('.reveal');
    const tabBtns = document.querySelectorAll('.tab-btn');

    let lastScrollY = 0;
    let ticking = false;

    function updateNavbar() {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScrollY = window.scrollY;
        ticking = false;
    }

    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    updateNavbar();

    if (hamburger) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            if (navMenu) {
                if (navMenu.style.display === 'flex') {
                    navMenu.style.display = '';
                    navMenu.style.flexDirection = '';
                    navMenu.style.position = '';
                    navMenu.style.top = '';
                    navMenu.style.left = '';
                    navMenu.style.right = '';
                    navMenu.style.background = '';
                    navMenu.style.padding = '';
                    navMenu.style.borderBottom = '';
                    navMenu.style.flexDirection = '';
                    navMenu.style.gap = '';
                    navMenu.style.backdropFilter = '';
                    navMenu.style.zIndex = '';
                } else {
                    navMenu.style.display = 'flex';
                    navMenu.style.flexDirection = 'column';
                    navMenu.style.position = 'absolute';
                    navMenu.style.top = '100%';
                    navMenu.style.left = '0';
                    navMenu.style.right = '0';
                    navMenu.style.background = 'rgba(10, 26, 20, 0.98)';
                    navMenu.style.padding = '24px';
                    navMenu.style.borderBottom = '1px solid rgba(74, 222, 128, 0.12)';
                    navMenu.style.gap = '4px';
                    navMenu.style.backdropFilter = 'blur(20px)';
                    navMenu.style.zIndex = '99';
                }
            }
        });
    }

    document.querySelectorAll('.nav-link, .nav-logo, .btn, .link-arrow').forEach(function (link) {
        link.addEventListener('click', function (e) {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#') && href.length > 1) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    const offset = 90;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    if (hamburger && hamburger.classList.contains('active')) {
                        hamburger.click();
                    }
                }
            }
        });
    });

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry, index) {
                if (entry.isIntersecting) {
                    const delay = parseInt(entry.target.dataset.delay || '0', 10);
                    const siblings = entry.target.parentElement ? Array.from(entry.target.parentElement.querySelectorAll('.reveal')) : [];
                    const siblingIndex = siblings.indexOf(entry.target);
                    const staggerDelay = siblingIndex > -1 ? siblingIndex * 80 : 0;

                    setTimeout(function () {
                        entry.target.classList.add('active');
                    }, delay + staggerDelay);

                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -60px 0px'
        });

        reveals.forEach(function (el) {
            revealObserver.observe(el);
        });
    } else {
        reveals.forEach(function (el) {
            el.classList.add('active');
        });
    }

    tabBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
            tabBtns.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');

            const tab = btn.dataset.tab;
            const cards = document.querySelectorAll('.program-card');

            cards.forEach(function (card, i) {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(function () {
                    card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 120 + (i * 80));
            });
        });
    });

    const parallaxElements = document.querySelectorAll('.hero-blob, .c-image, .visual-card');

    function handleParallax() {
        const scrollY = window.scrollY;

        if (scrollY > window.innerHeight) return;

        parallaxElements.forEach(function (el, i) {
            const speed = (i % 3 + 1) * 0.04;
            const yPos = scrollY * speed;
            el.style.transform = 'translateY(' + yPos + 'px)';
        });
    }

    if (window.matchMedia('(min-width: 768px)').matches) {
        window.addEventListener('scroll', handleParallax, { passive: true });
    }

    function animateCounters() {
        const statNumbers = document.querySelectorAll('.stat-number');

        statNumbers.forEach(function (stat) {
            const text = stat.textContent;
            const match = text.match(/(\d+)/);
            if (!match) return;

            const target = parseInt(match[1], 10);
            const suffix = text.replace(match[1], '');
            const duration = 1800;
            const startTime = performance.now();
            const observerTarget = stat;

            if ('IntersectionObserver' in window) {
                const counterObserver = new IntersectionObserver(function (entries) {
                    entries.forEach(function (entry) {
                        if (entry.isIntersecting) {
                            runCounter();
                            counterObserver.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.5 });

                counterObserver.observe(observerTarget);
            } else {
                runCounter();
            }

            function runCounter() {
                function update(now) {
                    const elapsed = now - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const current = Math.round(target * eased);
                    stat.textContent = current + suffix;

                    if (progress < 1) {
                        requestAnimationFrame(update);
                    }
                }
                requestAnimationFrame(update);
            }
        });
    }

    animateCounters();

    const cards3d = document.querySelectorAll('.program-card, .eco-card.feature, .feature-large, .challenge-card');

    cards3d.forEach(function (card) {
        if (!window.matchMedia('(min-width: 1024px)').matches) return;

        card.addEventListener('mousemove', function (e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / centerY * -4;
            const rotateY = (x - centerX) / centerX * 4;

            card.style.transform = 'translateY(-8px) perspective(800px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
            card.style.transition = 'transform 0.1s ease';
        });

        card.addEventListener('mouseleave', function () {
            card.style.transform = '';
            card.style.transition = 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });

    document.querySelectorAll('a[href="#"]').forEach(function (a) {
        a.addEventListener('click', function (e) {
            e.preventDefault();
        });
    });

    const sectionLinks = document.querySelectorAll('.nav-link[href^="#"]');
    const sections = Array.from(sectionLinks)
        .map(function (link) { return document.querySelector(link.getAttribute('href')); })
        .filter(Boolean);

    function updateActiveLink() {
        const scrollPos = window.scrollY + 150;

        let currentIndex = -1;
        sections.forEach(function (section, i) {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            if (scrollPos >= top && scrollPos < bottom) {
                currentIndex = i;
            }
        });

        sectionLinks.forEach(function (link, i) {
            if (i === currentIndex) {
                link.style.color = 'var(--color-primary-light)';
                link.style.background = 'rgba(16, 185, 129, 0.1)';
            } else {
                link.style.color = '';
                link.style.background = '';
            }
        });
    }

    window.addEventListener('scroll', function () {
        requestAnimationFrame(updateActiveLink);
    }, { passive: true });

    updateActiveLink();

})();
