import { useState, useEffect, useRef } from 'react'
import './App.css'

const dimensions = [
  {
    id: 'physical',
    number: '01',
    title: 'Physical Wellness',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
    ),
    tagline: 'Move, Nourish, Thrive',
    description: 'Build strength, endurance, and vitality through mindful movement, balanced nutrition, and restorative sleep patterns that energize every cell.',
    features: ['Custom fitness routines', 'Nutritional guidance', 'Sleep optimization', 'Posture & mobility'],
    gradient: 'from-pink-500 to-rose-500',
    color: '#ec4899'
  },
  {
    id: 'emotional',
    number: '02',
    title: 'Emotional Wellness',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>
    ),
    tagline: 'Feel, Heal, Grow',
    description: 'Cultivate emotional intelligence, resilience, and authentic self-expression. Navigate life\'s waves with grace, compassion, and inner balance.',
    features: ['Mindfulness practices', 'Stress management', 'Self-awareness tools', 'Mood tracking'],
    gradient: 'from-amber-400 to-orange-500',
    color: '#f59e0b'
  },
  {
    id: 'intellectual',
    number: '03',
    title: 'Intellectual Wellness',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
    ),
    tagline: 'Learn, Explore, Expand',
    description: 'Stimulate your mind with continuous learning, creative problem-solving, and open-minded curiosity that keeps your cognitive edge sharp and alive.',
    features: ['Curated learning paths', 'Creative exercises', 'Critical thinking', 'Memory enhancement'],
    gradient: 'from-blue-500 to-cyan-500',
    color: '#3b82f6'
  },
  {
    id: 'social',
    number: '04',
    title: 'Social Wellness',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
    ),
    tagline: 'Connect, Belong, Contribute',
    description: 'Forge meaningful connections, build supportive communities, and experience the profound power of authentic human connection that enriches every dimension.',
    features: ['Community circles', 'Events & meetups', 'Accountability partners', 'Group challenges'],
    gradient: 'from-emerald-500 to-teal-500',
    color: '#10b981'
  },
  {
    id: 'spiritual',
    number: '05',
    title: 'Spiritual Wellness',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
    ),
    tagline: 'Purpose, Peace, Presence',
    description: 'Discover deeper meaning, align with your core values, and cultivate inner peace through practices that nourish your soul and elevate your spirit.',
    features: ['Guided meditation', 'Value alignment', 'Gratitude practice', 'Breathwork journeys'],
    gradient: 'from-violet-500 to-purple-600',
    color: '#8b5cf6'
  },
  {
    id: 'occupational',
    number: '06',
    title: 'Occupational Wellness',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
    ),
    tagline: 'Purpose-Driven Work',
    description: 'Find fulfillment and growth in your professional journey. Align your work with passion, strengths, and values that make each day meaningful.',
    features: ['Career mapping', 'Work-life harmony', 'Skill development', 'Burnout prevention'],
    gradient: 'from-indigo-500 to-blue-600',
    color: '#6366f1'
  },
  {
    id: 'financial',
    number: '07',
    title: 'Financial Wellness',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
    ),
    tagline: 'Freedom, Security, Abundance',
    description: 'Build healthy money habits, reduce financial stress, and create sustainable prosperity that supports your ideal lifestyle and dreams.',
    features: ['Budgeting systems', 'Savings strategies', 'Debt freedom plans', 'Wealth mindset'],
    gradient: 'from-green-500 to-emerald-600',
    color: '#22c55e'
  },
  {
    id: 'environmental',
    number: '08',
    title: 'Environmental Wellness',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
    ),
    tagline: 'Clean Spaces, Clear Mind',
    description: 'Design harmonious environments and sustainable habits that support your well-being while honoring our beautiful planet home.',
    features: ['Space optimization', 'Sustainable living', 'Nature connection', 'Eco-friendly habits'],
    gradient: 'from-lime-500 to-green-500',
    color: '#84cc16'
  },
  {
    id: 'cultural',
    number: '09',
    title: 'Cultural Wellness',
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
    ),
    tagline: 'Celebrate Diversity',
    description: 'Honor traditions, embrace diversity, and engage with arts & traditions that enrich your worldview and collective human experience.',
    features: ['Arts & creativity', 'Cultural exploration', 'Tradition honoring', 'Global perspectives'],
    gradient: 'from-fuchsia-500 to-pink-600',
    color: '#d946ef'
  }
]

function App() {
  const [activeDimension, setActiveDimension] = useState('physical')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [revealed, setRevealed] = useState({})
  const [countsAnimated, setCountsAnimated] = useState({})
  const statsRef = useRef(null)
  const dimensionRefs = useRef([])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setRevealed(prev => ({ ...prev, [entry.target.dataset.revealId]: true }))
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })

    document.querySelectorAll('[data-reveal-id]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const animateCounters = () => {
    const counters = document.querySelectorAll('.stat-number-value')
    counters.forEach(counter => {
      const target = parseInt(counter.dataset.target)
      const duration = 1800
      const startTime = performance.now()
      const update = (now) => {
        const elapsed = now - startTime
        const progress = Math.min(elapsed / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        const current = Math.round(target * eased)
        counter.textContent = current.toLocaleString()
        if (progress < 1) requestAnimationFrame(update)
      }
      requestAnimationFrame(update)
    })
  }

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !countsAnimated.stats) {
          setCountsAnimated(prev => ({ ...prev, stats: true }))
          animateCounters()
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.4 })

    if (statsRef.current) observer.observe(statsRef.current)
    return () => observer.disconnect()
  }, [countsAnimated, animateCounters])

  const handleSmoothScroll = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      const offset = 80
      const position = target.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top: position, behavior: 'smooth' })
    }
    setMobileMenuOpen(false)
  }

  const handleDimensionCard = (card, index) => {
    setActiveDimension(card.id)
    dimensionRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
  }

  const activeDim = dimensions.find(d => d.id === activeDimension) || dimensions[0]

  return (
    <div className="app">
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#" className="nav-logo" onClick={(e) => handleSmoothScroll(e, '#home')}>
            <div className="logo-mark">
              <svg width="22" height="22" viewBox="0 0 48 46" fill="none">
                <path fill="url(#logoGrad)" d="M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z"/>
                <defs><linearGradient id="logoGrad" x1="0" y1="0" x2="48" y2="46" gradientUnits="userSpaceOnUse"><stop stopColor="#62dcb5"/><stop offset="1" stopColor="#087054"/></linearGradient></defs>
              </svg>
            </div>
            <span className="logo-text">HiWox</span>
          </a>
          <ul className={`nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
            <li><a href="#dimensions" className="nav-link" onClick={(e) => handleSmoothScroll(e, '#dimensions')}>Dimensions</a></li>
            <li><a href="#how" className="nav-link" onClick={(e) => handleSmoothScroll(e, '#how')}>How It Works</a></li>
            <li><a href="#features" className="nav-link" onClick={(e) => handleSmoothScroll(e, '#features')}>Features</a></li>
            <li><a href="#stories" className="nav-link" onClick={(e) => handleSmoothScroll(e, '#stories')}>Stories</a></li>
          </ul>
          <div className="nav-actions">
            <a href="#join" className="btn btn-ghost" onClick={(e) => handleSmoothScroll(e, '#join')}>Sign In</a>
            <a href="#start" className="btn btn-primary" onClick={(e) => handleSmoothScroll(e, '#start')}>
              <span>Start Free</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 19 12 19"></polyline></svg>
            </a>
          </div>
          <button className={`hamburger ${mobileMenuOpen ? 'active' : ''}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>

      <section className="hero" id="home">
        <div className="hero-bg">
          <div className="hero-gradient"></div>
          <div className="hero-blob blob-1"></div>
          <div className="hero-blob blob-2"></div>
          <div className="hero-blob blob-3"></div>
          <div className="hero-grid"></div>
        </div>
        <div className="container hero-container">
          <div className="hero-content">
            <div className={`hero-badge reveal-anim ${revealed.heroBadge ? 'active' : ''}`} data-reveal-id="heroBadge">
              <span className="badge-dot"></span>
              The 9 Dimensions of Complete Wellness
            </div>
            <h1 className={`hero-title reveal-anim ${revealed.heroTitle ? 'active' : ''}`} data-reveal-id="heroTitle">
              <span className="hero-title-line">Elevate Every</span>
              <span className="hero-title-line">Dimension of <span className="gradient-text">Your Being</span>.</span>
            </h1>
            <p className={`hero-subtitle reveal-anim ${revealed.heroSub ? 'active' : ''}`} data-reveal-id="heroSub">
              HiWox is your holistic wellness ecosystem — integrating 9 interconnected dimensions to help you flourish in body, mind, heart, and spirit. Build a life of balance, purpose, and radiant health.
            </p>
            <div className={`hero-cta reveal-anim ${revealed.heroCta ? 'active' : ''}`} data-reveal-id="heroCta">
              <a href="#dimensions" className="btn btn-primary btn-lg" onClick={(e) => handleSmoothScroll(e, '#dimensions')}>
                <span>Explore 9 Dimensions</span>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </a>
              <a href="#how" className="btn btn-secondary btn-lg" onClick={(e) => handleSmoothScroll(e, '#how')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
                <span>See How It Works</span>
              </a>
            </div>
            <div className={`hero-stats reveal-anim ${revealed.heroStats ? 'active' : ''}`} data-reveal-id="heroStats" ref={statsRef}>
              <div className="stat">
                <div className="stat-number"><span className="stat-number-value" data-target="250">0</span>K+</div>
                <div className="stat-label">Lives Changed</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat">
                <div className="stat-number"><span className="stat-number-value" data-target="9">0</span></div>
                <div className="stat-label">Wellness Dimensions</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat">
                <div className="stat-number"><span className="stat-number-value" data-target="98">0</span>%</div>
                <div className="stat-label">Happiness Rate</div>
              </div>
            </div>
          </div>
          <div className={`hero-visual reveal-anim ${revealed.heroVisual ? 'active' : ''}`} data-reveal-id="heroVisual">
            <div className="hero-photo-frame">
              <img src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1400&q=85" alt="A peaceful yoga practice in nature" />
            </div>
            <div className="hero-photo-caption">
              <span className="caption-dot"></span>
              A calmer way forward
            </div>
            <div className="wellness-wheel">
              <div className="wheel-center">
                <div className="wheel-center-inner">
                  <span className="wheel-label">Your</span>
                  <span className="wheel-label gradient-text">Wellness</span>
                </div>
              </div>
              {dimensions.map((dim, i) => {
                const angle = (i * 360) / dimensions.length - 90
                const rad = (angle * Math.PI) / 180
                const radius = 170
                const x = 210 + radius * Math.cos(rad)
                const y = 210 + radius * Math.sin(rad)
                const isActive = activeDimension === dim.id
                return (
                  <div
                    key={dim.id}
                    ref={(el) => { dimensionRefs.current[i] = el; }}
                    className={`wheel-item ${isActive ? 'active' : ''}`}
                    style={{
                      left: `${x}px`,
                      top: `${y}px`,
                      '--dim-color': dim.color
                    }}
                    onClick={() => setActiveDimension(dim.id)}
                  >
                    <div className="wheel-dot" style={{ background: dim.color, boxShadow: `0 0 20px ${dim.color}66` }}></div>
                    <div className="wheel-tooltip" style={{ borderColor: dim.color }}>
                      <div className="tooltip-icon" style={{ color: dim.color }}>{dim.icon}</div>
                      <div className="tooltip-title">{dim.title}</div>
                    </div>
                  </div>
                )
              })}
              <svg className="wheel-svg" viewBox="0 0 420 420">
                {dimensions.map((dim, i) => {
                  const angle = (i * 360) / dimensions.length - 90
                  const rad = (angle * Math.PI) / 180
                  const x1 = 210 + 40 * Math.cos(rad)
                  const y1 = 210 + 40 * Math.sin(rad)
                  const x2 = 210 + 150 * Math.cos(rad)
                  const y2 = 210 + 150 * Math.sin(rad)
                  return <line key={dim.id} x1={x1} y1={y1} x2={x2} y2={y2} stroke={dim.color} strokeWidth="1.5" strokeDasharray="4 6" opacity="0.4"/>
                })}
              </svg>
            </div>
          </div>
        </div>
        <div className="hero-scroll">
          <div className="scroll-line"></div>
          <span>Discover Your Balance</span>
        </div>
      </section>

      <section className="trusted-strip">
        <div className="container">
          <p className={`trusted-label reveal-anim ${revealed.trustedLabel ? 'active' : ''}`} data-reveal-id="trustedLabel">
            Trusted by wellness pioneers worldwide
          </p>
        </div>
      </section>

      <section className="dimensions" id="dimensions">
        <div className="container">
          <div className={`section-header center reveal-anim ${revealed.dimHeader ? 'active' : ''}`} data-reveal-id="dimHeader">
          <span className="section-tag">The 9 Dimensions</span>
          <h2 className="section-title">Whole-Person Wellness. <span className="gradient-text">Every Dimension.</span></h2>
          <p className="section-subtitle">True wellness is more than just the absence of illness. It's the harmonious integration of all 9 interconnected pillars of a flourishing life.</p>
          </div>

          <div className={`dimensions-tabs reveal-anim ${revealed.dimTabs ? 'active' : ''}`} data-reveal-id="dimTabs">
            {dimensions.map((dim, i) => (
              <button
                key={dim.id}
                className={`dim-tab ${activeDimension === dim.id ? 'active' : ''}`}
                onClick={() => handleDimensionCard(dim, i)}
                style={{
                  '--tab-color': dim.color
                }}
              >
                <span className="dim-tab-icon" style={{ color: dim.color }}>{dim.icon}</span>
                <span className="dim-tab-label">{dim.title}</span>
              </button>
            ))}
          </div>

          <div className={`dimension-detail reveal-anim ${revealed.dimDetail ? 'active' : ''}`} data-reveal-id="dimDetail">
            <div className={`dimension-card ${activeDim.id}`} key={activeDim.id} style={{ '--dim-color': activeDim.color }}>
              <div className="dim-card-bg" style={{ background: `radial-gradient(circle at 80% 20%, ${activeDim.color}22, transparent 60%), radial-gradient(circle at 10% 80%, ${activeDim.color}15, transparent 50%)` }}></div>
              <div className="dim-card-left">
                <div className="dim-number" style={{ color: activeDim.color }}>{activeDim.number}</div>
                <div className="dim-icon-wrap" style={{ borderColor: `${activeDim.color}44`, background: `${activeDim.color}14`, color: activeDim.color }}>
                  {activeDim.icon}
                </div>
                <span className="dim-tagline">{activeDim.tagline}</span>
                <h3 className="dim-title">{activeDim.title}</h3>
                <p className="dim-desc">{activeDim.description}</p>
                <ul className="dim-features">
                  {activeDim.features.map((f, i) => (
                    <li key={i}>
                      <span className="dim-check" style={{ background: `${activeDim.color}22`, color: activeDim.color }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="#start" className="btn btn-primary" onClick={(e) => handleSmoothScroll(e, '#start')} style={{ '--btn-color': activeDim.color }}>
                  Begin Your {activeDim.title.split(' ')[0]} Journey
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </a>
              </div>
              <div className="dim-card-right">
                <div className="dim-visual-wrap">
                  <div className="dim-visual-image">
                    <img src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85" alt={`${activeDim.title} in nature`} />
                  </div>
                  <div className="dim-visual-accent" style={{ borderColor: activeDim.color }}></div>
                  <div className="dim-glow" style={{ background: `radial-gradient(circle, ${activeDim.color}33, transparent 70%)` }}></div>
                </div>
                <div className="dim-floating">
                  <div className="float-stat" style={{ borderColor: `${activeDim.color}33` }}>
                    <div className="float-stat-ring" style={{ '--ring-color': activeDim.color }}>
                      <svg viewBox="0 0 36 36">
                      <path className="ring-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/>
                      <path className="ring-fg" stroke={activeDim.color} strokeDasharray="85, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"/>
                      </svg>
                      <div className="ring-text">85%</div>
                    </div>
                    <div>
                      <div className="float-stat-title">Balance Score</div>
                      <div className="float-stat-sub">After 30 days</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={`dimensions-grid reveal-anim ${revealed.dimGrid ? 'active' : ''}`} data-reveal-id="dimGrid">
            {dimensions.map((dim, i) => (
              <div
                key={dim.id}
                className={`dim-card-mini ${activeDimension === dim.id ? 'highlight' : ''}`}
                style={{ '--dim-color': dim.color, '--stagger': `${i * 60}ms` }}
                onClick={() => setActiveDimension(dim.id)}
              >
                <div className="dim-mini-icon" style={{ color: dim.color }}>{dim.icon}</div>
                <div className="dim-mini-number" style={{ color: dim.color }}>{dim.number}</div>
                <h4 className="dim-mini-title">{dim.title}</h4>
                <p className="dim-mini-tag">{dim.tagline}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="how" id="how">
        <div className="container">
          <div className={`section-header center reveal-anim ${revealed.howHeader ? 'active' : ''}`} data-reveal-id="howHeader">
            <span className="section-tag">Your Path to Wholeness</span>
            <h2 className="section-title">How HiWox <span className="gradient-text">Works.</span></h2>
            <p className="section-subtitle">A simple, science-backed journey that transforms how you feel, think, and live — one dimension at a time.</p>
          </div>
          <div className="how-steps">
            {[
              { num: '01', title: 'Assess Your Baseline', desc: 'Take our comprehensive wellness assessment across all 9 dimensions to understand your unique starting point and identify growth areas.', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg> },
              { num: '02', title: 'Get Your Custom Plan', desc: 'Our AI and wellness experts design a personalized roadmap with daily practices, weekly goals, and dimension-specific programs.', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg> },
              { num: '03', title: 'Daily Practice & Grow', desc: 'Engage with guided sessions, community challenges, and micro-habits that build real momentum every single day.', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg> },
              { num: '04', title: 'Track & Transform', desc: 'Watch your wellness wheel expand with beautiful insights, milestones, and celebrations of your incredible progress.', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg> }
            ].map((step, i) => (
              <div key={i} className={`step reveal-anim ${revealed['step' + i] ? 'active' : ''}`} data-reveal-id={'step' + i} style={{ '--stagger': `${i * 100}ms` }}>
                <div className="step-number">{step.num}</div>
                <div className="step-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
                {i < 3 && <div className="step-connector"><div className="connector-dot"></div><div className="connector-line"></div></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="features" id="features">
        <div className="container">
          <div className={`section-header center reveal-anim ${revealed.featHeader ? 'active' : ''}`} data-reveal-id="featHeader">
            <span className="section-tag">Everything You Need</span>
            <h2 className="section-title">A Complete <span className="gradient-text">Wellness Toolkit.</span></h2>
            <p className="section-subtitle">Powerful tools, expert guidance, and loving community — all designed to make transformation joyful and sustainable.</p>
          </div>
          <div className="features-grid">
            {[
              { title: 'AI Wellness Coach', desc: '24/7 personalized guidance that learns your patterns, celebrates wins, and gently holds space for your unique journey.', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="10" rx="2"></rect><circle cx="12" cy="5" r="2"></circle><path d="M12 7v4"></path><line x1="8" y1="16" x2="8.01" y2="16"></line><line x1="16" y1="16" x2="16.01" y2="16"></line></svg>, bg: 'from-violet-500/10 to-fuchsia-500/10', border: 'border-violet-500/20' },
              { title: 'Guided Sessions Library', desc: 'Thousands of meditations, workouts, breathwork, yoga flows, and practices for every mood and goal.', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>, bg: 'from-rose-500/10 to-pink-500/10', border: 'border-rose-500/20' },
              { title: 'Community Circles', desc: 'Connect with soul-aligned humans on the same path. Share, support, and grow stronger together.', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>, bg: 'from-emerald-500/10 to-teal-500/10', border: 'border-emerald-500/20' },
              { title: 'Dimension Tracking', desc: 'Visualize your growth across all 9 dimensions with stunning, data-rich wellness wheel analytics.', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>, bg: 'from-blue-500/10 to-cyan-500/10', border: 'border-blue-500/20' },
              { title: 'Expert Masterclasses', desc: 'Learn from world-class doctors, coaches, therapists, and teachers in on-demand deep-dive programs.', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"></path><path d="M6 12v5c3 3 9 3 12 0v-5"></path></svg>, bg: 'from-amber-500/10 to-orange-500/10', border: 'border-amber-500/20' },
              { title: 'Habit Builder', desc: 'Science-backed micro-habit system with gentle streaks, reminders, and integration with your calendar.', icon: <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>, bg: 'from-green-500/10 to-lime-500/10', border: 'border-green-500/20' }
            ].map((f, i) => (
              <div key={i} className={`feature-card reveal-anim ${revealed['feat' + i] ? 'active' : ''}`} data-reveal-id={'feat' + i} style={{ '--stagger': `${i * 80}ms` }}>
                <div className={`feature-icon-wrap bg-gradient-to-br ${f.bg} ${f.border} border`}>{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="stories" id="stories">
        <div className="container">
          <div className={`section-header center reveal-anim ${revealed.storyHeader ? 'active' : ''}`} data-reveal-id="storyHeader">
            <span className="section-tag">Real Transformations</span>
            <h2 className="section-title">Stories of <span className="gradient-text">Flourishing.</span></h2>
            <p className="section-subtitle">Every journey begins with one small, brave step. These are just a few of the thousands of lives blossoming with HiWox.</p>
          </div>
          <div className="stories-grid">
            {[
              { name: 'Aarav Mehta', role: 'Reclaimed balance after burnout', quote: 'Six months ago I was exhausted, anxious, and disconnected. HiWox\'s 9-dimension approach gently rebuilt me back to myself. I\'ve never felt more alive, present, and purposeful.', avatar: 'AM', stars: 5, color: '#a855f7' },
              { name: 'Sophia Chen', role: 'Mother of 3, Rediscovered self', quote: 'I put everyone else first for 15 years. The emotional & spiritual dimensions awakened parts I\'d forgotten. Now I show up for my family AND for me. Game changer.', avatar: 'SC', stars: 5, color: '#ec4899' },
              { name: 'Marcus Johnson', role: 'CEO, Peak performer', quote: 'Occupational + physical + financial wellness came together beautifully. My productivity is up 40% but I work less. True prosperity.', avatar: 'MJ', stars: 5, color: '#10b981' },
              { name: 'Luna García', role: 'Artist, Creative soul', quote: 'The intellectual, cultural & creative dimensions gave my art new depth. And the community? My people. Finally home in every sense.', avatar: 'LG', stars: 5, color: '#f59e0b' }
            ].map((s, i) => (
              <div key={i} className={`story-card reveal-anim ${revealed['story' + i] ? 'active' : ''}`} data-reveal-id={'story' + i} style={{ '--stagger': `${i * 100}ms`, '--story-color': s.color }}>
                <div className="story-quote-mark">&ldquo;</div>
                <p className="story-text">{s.quote}</p>
                <div className="story-person">
                  <div className="story-avatar" style={{ background: `linear-gradient(135deg, ${s.color}, ${s.color}aa)` }}>{s.avatar}</div>
                  <div>
                    <div className="story-name">{s.name}</div>
                    <div className="story-role">{s.role}</div>
                  </div>
                  <div className="story-stars">{'★'.repeat(s.stars)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" id="start">
        <div className="container">
          <div className={`cta-card reveal-anim ${revealed.ctaCard ? 'active' : ''}`} data-reveal-id="ctaCard">
            <div className="cta-bg-blob"></div>
            <div className="cta-bg-blob cta-bg-blob-2"></div>
            <div className="cta-content">
              <span className="section-tag light">Begin Today</span>
              <h2>Your Most Vibrant Life Is <span className="gradient-text light-gradient">Waiting.</span></h2>
              <p>Join <strong>250,000+ humans</strong> already flourishing across all 9 dimensions. Start with a <strong>free 14-day trial</strong> — no credit card, no pressure. Just possibility.</p>
              <div className="cta-actions">
                <a href="#" className="btn btn-white btn-lg">
                  Start Your Free Trial
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                </a>
                <a href="#dimensions" className="btn btn-outline-light btn-lg" onClick={(e) => handleSmoothScroll(e, '#dimensions')}>
                  Explore Dimensions
                </a>
              </div>
              <div className="cta-benefits">
                <span>✓ 14 days free</span>
                <span>✓ Cancel anytime</span>
                <span>✓ Expert community</span>
                <span>✓ 1-on-1 onboarding</span>
              </div>
            </div>
            <div className="cta-visual">
              <div className="cta-image-wrap">
                <img src="https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=1200&q=85" alt="Peaceful yoga and mindfulness practice" />
              </div>
              <div className="cta-float-1">
                <div className="cta-float-icon">✨</div>
                <div>
                  <div className="cta-float-title">Day 1</div>
                  <div className="cta-float-sub">Begin assessment</div>
                </div>
              </div>
              <div className="cta-float-2">
                <div className="cta-float-icon">🌱</div>
                <div>
                  <div className="cta-float-title">Day 7</div>
                  <div className="cta-float-sub">Notice shifts</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer" id="join">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#" className="nav-logo" onClick={(e) => handleSmoothScroll(e, '#home')}>
                <div className="logo-mark">
                  <svg width="22" height="22" viewBox="0 0 48 46" fill="none">
                    <path fill="url(#footerLogoGrad)" d="M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z"/>
                    <defs><linearGradient id="footerLogoGrad" x1="0" y1="0" x2="48" y2="46" gradientUnits="userSpaceOnUse"><stop stopColor="#62dcb5"/><stop offset="1" stopColor="#087054"/></linearGradient></defs>
                  </svg>
                </div>
                <span className="logo-text">HiWox</span>
              </a>
              <p className="footer-desc">Flourish across every dimension. The wellness ecosystem for body, mind, heart, and spirit — designed to help you live fully alive.</p>
              <div className="footer-social">
                {['🌐', '📱', '💬', '📧'].map((s, i) => (
                  <a key={i} href="#" className="social-icon">{s}</a>
                ))}
              </div>
            </div>
            <div className="footer-col">
              <h4>Dimensions</h4>
              <ul>
                <li><a href="#">Physical</a></li>
                <li><a href="#">Emotional</a></li>
                <li><a href="#">Intellectual</a></li>
                <li><a href="#">Social</a></li>
                <li><a href="#">Spiritual</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Press</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Contact</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Resources</h4>
              <ul>
                <li><a href="#">Help Center</a></li>
                <li><a href="#">Community</a></li>
                <li><a href="#">Experts</a></li>
                <li><a href="#">Partners</a></li>
                <li><a href="#">Research</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2025 HiWox. Made with 💜 for every dimension of you. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
