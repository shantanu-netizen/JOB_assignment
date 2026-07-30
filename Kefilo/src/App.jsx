import React, { useEffect } from 'react'

export default function App() {

  useEffect(() => {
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
  }, []);

  return (
    <div>
      <nav class="navbar">
        <div class="nav-container">
          <a href="#" class="nav-logo">
            <span class="logo-mark">K</span>
            <span class="logo-text">KEFILO</span>
          </a>
          <ul class="nav-menu">
            <li><a href="#programs" class="nav-link">Programs</a></li>
            <li><a href="#how" class="nav-link">How It Works</a></li>
            <li><a href="#about" class="nav-link">About</a></li>
            <li><a href="#community" class="nav-link">Community</a></li>
            <li><a href="#testimonials" class="nav-link">Results</a></li>
          </ul>
          <div class="nav-actions">
            <a href="#consultation" class="btn btn-ghost">Book Consultation</a>
            <a href="#shop" class="btn btn-primary">
              <span>Shop Now</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                stroke-linecap="round" stroke-linejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
          </div>
          <button class="hamburger" id="hamburger">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      <section class="hero">
        <div class="hero-bg">
          <div class="hero-gradient"></div>
          <div class="hero-blob blob-1"></div>
          <div class="hero-blob blob-2"></div>
          <div class="hero-pattern"></div>
        </div>
        <div class="container hero-container">
          <div class="hero-content">
            <div class="hero-badge reveal">
              <span class="badge-dot"></span>
              Trusted by 50,000+ Health Enthusiasts
            </div>
            <h1 class="hero-title reveal">
              Transform Your <span class="gradient-text">Health</span>.<br />
              <span class="text-outline">One Lifestyle.</span> One Ecosystem.
            </h1>
            <p class="hero-subtitle reveal">
              KEFILO combines personalized nutrition, expert guidance, healthy meals, and measurable progress to
              help you build sustainable habits that last — without extreme diets or temporary fixes.
            </p>
            <div class="hero-cta reveal">
              <a href="#consultation" class="btn btn-primary btn-lg">
                <span>Start Your Transformation</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
              <a href="#programs" class="btn btn-secondary btn-lg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
                <span>Explore Programs</span>
              </a>
            </div>
            <div class="hero-stats reveal">
              <div class="stat">
                <div class="stat-number">50+</div>
                <div class="stat-label">Nutritious Items</div>
              </div>
              <div class="stat-divider"></div>
              <div class="stat">
                <div class="stat-number">10+</div>
                <div class="stat-label">Categories</div>
              </div>
              <div class="stat-divider"></div>
              <div class="stat">
                <div class="stat-number">50K+</div>
                <div class="stat-label">Transformations</div>
              </div>
            </div>
          </div>
          <div class="hero-visual reveal">
            <div class="visual-card card-main">
              <div class="card-image">
                <img src="/assets/hero-meal.jpg" alt="Colourful nourishing meal bowl" />
              </div>
              <div class="card-float card-float-1">
                <div class="float-icon">🥗</div>
                <div>
                  <div class="float-title">Fresh Daily</div>
                  <div class="float-sub">Chef-prepared meals</div>
                </div>
              </div>
            </div>
            <div class="visual-card card-secondary">
              <div class="card-image">
                <img src="/assets/expert.jpg" alt="Nutrition expert consultation" />
              </div>
              <div class="card-float card-float-2">
                <div class="progress-ring">
                  <svg viewBox="0 0 36 36">
                    <path class="ring-bg"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path class="ring-fg" stroke-dasharray="87, 100"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  </svg>
                  <div class="progress-text">87%</div>
                </div>
                <div>
                  <div class="float-title">Success Rate</div>
                  <div class="float-sub">Goal achievement</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="hero-scroll">
          <div class="scroll-line"></div>
          <span>Scroll to Explore</span>
        </div>
      </section>

      <section class="trusted">
        <div class="container">
          <p class="trusted-label reveal">Trusted by Individuals, Families & Leading Organizations</p>
          <div class="trusted-logos">
            <div class="logo-item reveal">
              <div class="logo-icon">🏥</div>
              <span>Healthcare Partners</span>
            </div>
            <div class="logo-item reveal">
              <div class="logo-icon">💪</div>
              <span>Fitness Experts</span>
            </div>
            <div class="logo-item reveal">
              <div class="logo-icon">🎓</div>
              <span>Educational Institutions</span>
            </div>
            <div class="logo-item reveal">
              <div class="logo-icon">🏢</div>
              <span>Corporate Wellness</span>
            </div>
            <div class="logo-item reveal">
              <div class="logo-icon">🏋️</div>
              <span>Gym Partnerships</span>
            </div>
            <div class="logo-item reveal">
              <div class="logo-icon">👨‍⚕️</div>
              <span>Nutritionists Network</span>
            </div>
          </div>
        </div>
      </section>

      <section class="about" id="about">
        <div class="container">
          <div class="section-header reveal">
            <span class="section-tag">Our Philosophy</span>
            <h2 class="section-title">More Than Healthy Meals.<br />We Build <span class="gradient-text">Healthier
              Lives</span>.</h2>
          </div>
          <div class="about-grid">
            <div class="about-content reveal">
              <p class="about-text">
                At KEFILO, we believe that real transformation doesn't begin with a diet—it begins with
                understanding your body, your lifestyle, and your long-term health goals.
              </p>
              <p class="about-text">
                Our ecosystem combines nutrition experts, healthy meal solutions, wellness education,
                partnerships, and personalized guidance to help you achieve sustainable health.
              </p>
              <p class="about-text">
                Whether you're a working professional, student, athlete, parent, or business leader, KEFILO
                empowers you to build healthier habits that last.
              </p>
              <div class="about-cta">
                <a href="#consultation" class="link-arrow">
                  Book Free Health Consultation
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>
              </div>
            </div>
            <div class="about-visual reveal">
              <div class="about-image-wrap">
                <img src="/assets/hero-meal.jpg" alt="Fresh ingredients for a healthy lifestyle" />
                <div class="about-accent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="challenges">
        <div class="container">
          <div class="section-header center reveal">
            <span class="section-tag">Why KEFILO Exists</span>
            <h2 class="section-title">Modern Lifestyles Have Changed <span class="gradient-text">Everything</span>.
            </h2>
            <p class="section-subtitle">These everyday challenges silently affect productivity, immunity, fitness,
              and overall well-being.</p>
          </div>
          <div class="challenges-grid">
            <div class="challenge-card reveal">
              <div class="challenge-icon">⏰</div>
              <h3 class="challenge-title">Long Working Hours</h3>
              <p class="challenge-desc">No time to plan or cook nutritious meals.</p>
            </div>
            <div class="challenge-card reveal">
              <div class="challenge-icon">🍽️</div>
              <h3 class="challenge-title">Irregular Eating</h3>
              <p class="challenge-desc">Skipping meals leads to energy crashes.</p>
            </div>
            <div class="challenge-card reveal">
              <div class="challenge-icon">🧠</div>
              <h3 class="challenge-title">Chronic Stress</h3>
              <p class="challenge-desc">Affects metabolism and mental clarity.</p>
            </div>
            <div class="challenge-card reveal">
              <div class="challenge-icon">🍔</div>
              <h3 class="challenge-title">Processed Food</h3>
              <p class="challenge-desc">Empty calories, no real nutrition.</p>
            </div>
            <div class="challenge-card reveal">
              <div class="challenge-icon">😴</div>
              <h3 class="challenge-title">Poor Sleep</h3>
              <p class="challenge-desc">Disrupts recovery and hormone balance.</p>
            </div>
            <div class="challenge-card reveal">
              <div class="challenge-icon">🔋</div>
              <h3 class="challenge-title">Low Energy</h3>
              <p class="challenge-desc">Holding you back from your full potential.</p>
            </div>
          </div>
          <div class="solution-card reveal">
            <div class="solution-icon">✨</div>
            <div>
              <h3>KEFILO was created to solve this.</h3>
              <p>A science-backed transformation ecosystem where healthy nutrition meets practical lifestyle
                support.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="ecosystem">
        <div class="container">
          <div class="section-header center reveal">
            <span class="section-tag">Our Transformation Ecosystem</span>
            <h2 class="section-title">One Platform. <span class="gradient-text">Multiple Solutions.</span></h2>
            <p class="section-subtitle">50+ items from 10+ categories with both veg and non-veg options customized
              for you.</p>
          </div>
          <div class="ecosystem-grid">
            <div class="eco-card feature reveal">
              <div class="eco-card-inner">
                <div class="eco-icon-wrap">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                    <path d="M2 17l10 5 10-5"></path>
                    <path d="M2 12l10 5 10-5"></path>
                  </svg>
                </div>
                <h3>Scientifically Designed</h3>
                <p>Every meal crafted with precision nutrition by certified experts.</p>
              </div>
            </div>
            <div class="eco-card feature reveal">
              <div class="eco-card-inner">
                <div class="eco-icon-wrap">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path
                      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z">
                    </path>
                  </svg>
                </div>
                <h3>Personalized Plans</h3>
                <p>Tailored to your body type, goals, preferences and lifestyle.</p>
              </div>
            </div>
            <div class="eco-card feature reveal">
              <div class="eco-card-inner">
                <div class="eco-icon-wrap">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  </svg>
                </div>
                <h3>Immunity Focused</h3>
                <p>Functional foods designed to strengthen your natural defenses.</p>
              </div>
            </div>
            <div class="eco-card feature reveal">
              <div class="eco-card-inner">
                <div class="eco-icon-wrap">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </div>
                <h3>Sustainable Energy</h3>
                <p>Clean fuel for stable energy — no crashes, no fatigue.</p>
              </div>
            </div>
            <div class="eco-card image reveal">
              <div class="eco-card-image">
                <img src="/assets/hero-meal.jpg" alt="Fresh salad for weight management" />
                <div class="eco-overlay">
                  <span class="eco-chip">Weight Management</span>
                  <h4>Gut-friendly, anti-inflammatory meals that help your body repair naturally.</h4>
                </div>
              </div>
            </div>
            <div class="eco-card image reveal">
              <div class="eco-card-image">
                <img src="/assets/protein.jpg" alt="Balanced high protein meal" />
                <div class="eco-overlay">
                  <span class="eco-chip">Muscle Building</span>
                  <h4>Optimal macros for performance, recovery and lean muscle growth.</h4>
                </div>
              </div>
            </div>
            <div class="eco-card image reveal">
              <div class="eco-card-image">
                <img src="/assets/community.jpg" alt="Wholesome food for gut health" />
                <div class="eco-overlay">
                  <span class="eco-chip">Gut Health</span>
                  <h4>Designed for peak performance — professionals, athletes, and students.</h4>
                </div>
              </div>
            </div>
            <div class="eco-card image reveal">
              <div class="eco-card-image">
                <img src="/assets/community.jpg" alt="Prepared healthy meals for busy workdays" />
                <div class="eco-overlay">
                  <span class="eco-chip">Corporate Wellness</span>
                  <h4>Build healthier, more productive teams with tailored nutrition programs.</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="programs" id="programs">
        <div class="container">
          <div class="section-header reveal">
            <span class="section-tag">Programs</span>
            <h2 class="section-title">Find The Right Program For Your <span class="gradient-text">Health
              Goals</span>.</h2>
          </div>
          <div class="programs-tabs reveal">
            <button class="tab-btn active" data-tab="weight">Weight Loss</button>
            <button class="tab-btn" data-tab="muscle">Muscle Gain</button>
            <button class="tab-btn" data-tab="gut">Gut Health</button>
            <button class="tab-btn" data-tab="corporate">Corporate</button>
          </div>
          <div class="programs-grid">
            <div class="program-card reveal">
              <div class="program-image">
                <img src="/assets/hero-meal.jpg" alt="Weight loss program meal" />
                <div class="program-badge">Most Popular</div>
              </div>
              <div class="program-body">
                <div class="program-price">
                  <span class="price-from">from</span>
                  <span class="price-amount">₹2,499</span>
                  <span class="price-period">/week</span>
                </div>
                <h3 class="program-title">Slim & Sculpt Program</h3>
                <p class="program-desc">Calorie-controlled, high-protein meals designed for healthy and
                  sustainable weight loss.</p>
                <ul class="program-features">
                  <li><span class="check">✓</span> 14 meals / week</li>
                  <li><span class="check">✓</span> Nutritionist consultation</li>
                  <li><span class="check">✓</span> Weekly progress tracking</li>
                </ul>
                <a href="#" class="btn btn-outline btn-block">Choose Plan</a>
              </div>
            </div>
            <div class="program-card reveal">
              <div class="program-image">
                <img src="/assets/protein.jpg" alt="Muscle gain program meal" />
                <div class="program-badge gold">Best Results</div>
              </div>
              <div class="program-body">
                <div class="program-price">
                  <span class="price-from">from</span>
                  <span class="price-amount">₹3,299</span>
                  <span class="price-period">/week</span>
                </div>
                <h3 class="program-title">Lean Muscle Builder</h3>
                <p class="program-desc">High-calorie, macro-optimized meals for clean muscle gains without the
                  fat.</p>
                <ul class="program-features">
                  <li><span class="check">✓</span> 21 meals / week</li>
                  <li><span class="check">✓</span> Sports nutritionist support</li>
                  <li><span class="check">✓</span> Custom macro targets</li>
                </ul>
                <a href="#" class="btn btn-outline btn-block">Choose Plan</a>
              </div>
            </div>
            <div class="program-card reveal">
              <div class="program-image">
                <img src="/assets/community.jpg" alt="Gut health program ingredients" />
              </div>
              <div class="program-body">
                <div class="program-price">
                  <span class="price-from">from</span>
                  <span class="price-amount">₹2,899</span>
                  <span class="price-period">/week</span>
                </div>
                <h3 class="program-title">Gut Restoration Program</h3>
                <p class="program-desc">Probiotic-rich, anti-inflammatory meals to heal and balance your
                  digestive system.</p>
                <ul class="program-features">
                  <li><span class="check">✓</span> 14 meals / week</li>
                  <li><span class="check">✓</span> Gut health specialist</li>
                  <li><span class="check">✓</span> Food sensitivity guide</li>
                </ul>
                <a href="#" class="btn btn-outline btn-block">Choose Plan</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="how" id="how">
        <div class="container">
          <div class="section-header center reveal">
            <span class="section-tag">Simple Process</span>
            <h2 class="section-title">How Kefilo Works</h2>
            <p class="section-subtitle">Your Transformation Journey in 4 Simple Steps</p>
          </div>
          <div class="how-steps">
            <div class="step reveal">
              <div class="step-number">01</div>
              <div class="step-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
              <h3>Tell Us About You</h3>
              <p>Take our free health assessment. Share your goals, lifestyle, and food preferences.</p>
            </div>
            <div class="step-line">
              <div class="step-line-fill"></div>
            </div>
            <div class="step reveal">
              <div class="step-number">02</div>
              <div class="step-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                </svg>
              </div>
              <h3>Get Your Plan</h3>
              <p>Our nutrition experts design a personalized meal plan just for your body and goals.</p>
            </div>
            <div class="step-line">
              <div class="step-line-fill"></div>
            </div>
            <div class="step reveal">
              <div class="step-number">03</div>
              <div class="step-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="1" y="3" width="15" height="13"></rect>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                  <circle cx="5.5" cy="18.5" r="2.5"></circle>
                  <circle cx="18.5" cy="18.5" r="2.5"></circle>
                </svg>
              </div>
              <h3>Fresh Meals Delivered</h3>
              <p>Chef-prepared meals arrive at your doorstep — fresh, hygienic, ready to eat.</p>
            </div>
            <div class="step-line">
              <div class="step-line-fill"></div>
            </div>
            <div class="step reveal">
              <div class="step-number">04</div>
              <div class="step-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                  <polyline points="17 6 23 6 23 12"></polyline>
                </svg>
              </div>
              <h3>Track & Transform</h3>
              <p>Monitor progress with expert guidance. Adjust and optimize as you level up.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="features-grid">
        <div class="container">
          <div class="section-header center reveal">
            <span class="section-tag">Why Choose Us</span>
            <h2 class="section-title">Science-backed. Personalized. <span class="gradient-text">Sustainable.</span>
            </h2>
          </div>
          <div class="features-container">
            <div class="feature-large reveal">
              <div class="feature-large-icon">🎯</div>
              <h3>Personalized Nutrition Plans</h3>
              <p>Customized according to your body, lifestyle and health goals — no generic templates.</p>
            </div>
            <div class="feature-large reveal">
              <div class="feature-large-icon">🍃</div>
              <h3>Fresh & Hygienic Meals</h3>
              <p>Prepared using premium quality ingredients with nutrition-first cooking methods.</p>
            </div>
            <div class="feature-large reveal">
              <div class="feature-large-icon">👩‍⚕️</div>
              <h3>Expert Guidance</h3>
              <p>Ongoing support from certified nutrition professionals and wellness experts.</p>
            </div>
            <div class="feature-large reveal">
              <div class="feature-large-icon">📅</div>
              <h3>Flexible Meal Plans</h3>
              <p>Choose plans that fit your schedule, preferences and evolving health goals.</p>
            </div>
            <div class="feature-large reveal">
              <div class="feature-large-icon">📊</div>
              <h3>Progress Tracking</h3>
              <p>Monitor improvements and stay accountable throughout your entire journey.</p>
            </div>
            <div class="feature-large reveal">
              <div class="feature-large-icon">🏢</div>
              <h3>Corporate Wellness</h3>
              <p>Helping organizations build healthier, happier and more productive teams.</p>
            </div>
            <div class="feature-large reveal">
              <div class="feature-large-icon">🏋️</div>
              <h3>Gym Partnerships</h3>
              <p>Nutrition support integrated seamlessly with leading fitness communities.</p>
            </div>
            <div class="feature-large reveal">
              <div class="feature-large-icon">👥</div>
              <h3>Community Support</h3>
              <p>Grow with a thriving community focused on building healthier lives together.</p>
            </div>
          </div>
        </div>
      </section>

      <section class="community" id="community">
        <div class="container">
          <div class="community-wrap">
            <div class="community-content reveal">
              <span class="section-tag light">Our Community</span>
              <h2 class="section-title light">Together We Build <span class="gradient-text">Healthier
                Communities</span>.</h2>
              <p class="community-desc">KEFILO collaborates with healthcare professionals, fitness experts,
                educational institutions and organizations to create healthier lifestyles through personalized
                nutrition and wellness education.</p>
              <div class="community-grid">
                <div class="community-item">
                  <div class="ci-icon">👨‍⚕️</div>
                  <span>Doctors</span>
                </div>
                <div class="community-item">
                  <div class="ci-icon">🥗</div>
                  <span>Nutritionists</span>
                </div>
                <div class="community-item">
                  <div class="ci-icon">💪</div>
                  <span>Fitness Coaches</span>
                </div>
                <div class="community-item">
                  <div class="ci-icon">🏋️</div>
                  <span>Gyms</span>
                </div>
                <div class="community-item">
                  <div class="ci-icon">🏥</div>
                  <span>Hospitals</span>
                </div>
                <div class="community-item">
                  <div class="ci-icon">🏢</div>
                  <span>Corporate Offices</span>
                </div>
                <div class="community-item">
                  <div class="ci-icon">🎓</div>
                  <span>Educational</span>
                </div>
                <div class="community-item">
                  <div class="ci-icon">📱</div>
                  <span>Influencers</span>
                </div>
              </div>
              <a href="#partners" class="btn btn-light btn-lg mt-lg">
                Become a Partner
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
            </div>
            <div class="community-visual reveal">
              <div class="community-image-stack">
                <div class="c-image c-1">
                  <img src="/assets/hero-meal.jpg" alt="Friends enjoying a healthy lifestyle" />
                </div>
                <div class="c-image c-2">
                  <img src="/assets/expert.jpg" alt="Fitness training partner" />
                </div>
                <div class="c-image c-3">
                  <img src="/assets/community.jpg" alt="Trusted health experts" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="testimonials" id="testimonials">
        <div class="container">
          <div class="section-header center reveal">
            <span class="section-tag">Real Results</span>
            <h2 class="section-title">Real People. <span class="gradient-text">Real Transformations.</span></h2>
            <p class="section-subtitle">Every transformation starts with one healthy decision. Our growing community
              continues to achieve better energy, fitness and long-term wellness.</p>
          </div>
          <div class="testimonials-grid">
            <div class="testimonial-card reveal">
              <div class="quote-mark">&ldquo;</div>
              <p class="testimonial-text">I lost 18kg in 6 months without starving. KEFILO's meals are delicious
                and the nutritionist support made all the difference. This is a lifestyle change, not a diet!
              </p>
              <div class="testimonial-person">
                <div class="person-avatar">AR</div>
                <div>
                  <div class="person-name">Ananya Reddy</div>
                  <div class="person-role">Weight Loss — 18kg Down</div>
                </div>
                <div class="person-stars">★★★★★</div>
              </div>
            </div>
            <div class="testimonial-card reveal">
              <div class="quote-mark">&ldquo;</div>
              <p class="testimonial-text">As a corporate professional working 12 hour days, KEFILO saved my
                health. My energy is stable, I sleep better, and I've gained 6kg of lean muscle. Best investment
                ever.</p>
              <div class="testimonial-person">
                <div class="person-avatar">RS</div>
                <div>
                  <div class="person-name">Rohan Sharma</div>
                  <div class="person-role">Muscle Gain — 6kg Lean</div>
                </div>
                <div class="person-stars">★★★★★</div>
              </div>
            </div>
            <div class="testimonial-card reveal">
              <div class="quote-mark">&ldquo;</div>
              <p class="testimonial-text">My gut issues are finally gone after years of struggle. The gut
                restoration program healed my digestion naturally. The food is amazing and the experts genuinely
                care.</p>
              <div class="testimonial-person">
                <div class="person-avatar">PM</div>
                <div>
                  <div class="person-name">Priya Mehta</div>
                  <div class="person-role">Gut Health — Transformed</div>
                </div>
                <div class="person-stars">★★★★★</div>
              </div>
            </div>
            <div class="testimonial-card reveal">
              <div class="quote-mark">&ldquo;</div>
              <p class="testimonial-text">We rolled out KEFILO corporate wellness for our 200+ employees.
                Productivity is up 22%, sick days down, and the team feedback is overwhelmingly positive. Highly
                recommended.</p>
              <div class="testimonial-person">
                <div class="person-avatar">VK</div>
                <div>
                  <div class="person-name">Vikram Kapoor</div>
                  <div class="person-role">HR Director — TechCorp</div>
                </div>
                <div class="person-stars">★★★★★</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="cta-final" id="consultation">
        <div class="container">
          <div class="cta-card reveal">
            <div class="cta-bg-blob"></div>
            <div class="cta-content">
              <span class="section-tag light">Start Today</span>
              <h2>Ready to Transform Your Health for Good?</h2>
              <p>Book a <strong>FREE 30-minute health consultation</strong> with our nutrition experts. We'll
                assess your goals and create a roadmap for your transformation.</p>
              <div class="cta-actions">
                <a href="#" class="btn btn-white btn-lg">
                  Book Free Consultation
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>
                <a href="#shop" class="btn btn-outline-light btn-lg">
                  Browse Meal Plans
                </a>
              </div>
              <div class="cta-benefits">
                <span>✓ No obligation</span>
                <span>✓ 100% Free</span>
                <span>✓ Expert Advice</span>
              </div>
            </div>
            <div class="cta-image">
              <img src="/assets/hero-meal.jpg" alt="Fresh, healthy food ready to enjoy" />
            </div>
          </div>
        </div>
      </section>

      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="#" class="nav-logo">
                <span class="logo-mark">K</span>
                <span class="logo-text">KEFILO</span>
              </a>
              <p class="footer-desc">One lifestyle. One ecosystem. Endless possibilities. Transforming lives
                through science-backed nutrition and sustainable habits.</p>
              <div class="footer-social">
                <a href="#" class="social-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path
                      d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                <a href="#" class="social-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path
                      d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a href="#" class="social-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path
                      d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                  </svg>
                </a>
                <a href="#" class="social-icon">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path
                      d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                  </svg>
                </a>
              </div>
            </div>
            <div class="footer-col">
              <h4>Programs</h4>
              <ul>
                <li><a href="#">Weight Management</a></li>
                <li><a href="#">Muscle Building</a></li>
                <li><a href="#">Gut Health</a></li>
                <li><a href="#">Corporate Wellness</a></li>
                <li><a href="#">Athletic Performance</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Our Experts</a></li>
                <li><a href="#">Partner With Us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Press</a></li>
              </ul>
            </div>
            <div class="footer-col">
              <h4>Support</h4>
              <ul>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">FAQs</a></li>
                <li><a href="#">Shipping & Delivery</a></li>
                <li><a href="#">Refund Policy</a></li>
                <li><a href="#">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <p>&copy; 2026 KEFILO. All rights reserved. Crafted with care for healthier lives.</p>
            <p class="photo-credits">Photos: <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a></p>
          </div>
        </div>
      </footer>

    </div>
  )
}
