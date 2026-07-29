import { useState, useEffect } from 'react'
import './App.css'

const Icons = {
  Menu: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
  ),
  X: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
  ),
  Sparkle: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/></svg>
  ),
  Brain: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/></svg>
  ),
  Compass: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
  ),
  Briefcase: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
  ),
  Book: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>
  ),
  Rocket: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>
  ),
  Users: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  ),
  Globe: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>
  ),
  Trending: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
  ),
  Shield: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>
  ),
  FileText: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg>
  ),
  Receipt: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/></svg>
  ),
  Building: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>
  ),
  Wallet: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>
  ),
  Store: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v3a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zm0 3v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-9"/><path d="M6 14v4M10 14v4M14 14v4M18 14v4"/></svg>
  ),
  Cpu: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>
  ),
  DollarSign: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="2" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
  ),
  ArrowUp: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5m0 0-7 7m7-7 7 7"/></svg>
  ),
  Star: () => (
    <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
  ),
  Mail: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
  ),
  Phone: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
  ),
  ArrowRight: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
  ),
  Linkedin: () => (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
  ),
  Twitter: () => (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 5.8a8.5 8.5 0 0 1-2.36.64 4.13 4.13 0 0 0 1.81-2.27 8.21 8.21 0 0 1-2.61 1 4.1 4.1 0 0 0-7 3.74A11.64 11.64 0 0 1 3.39 4.62a4.1 4.1 0 0 0 1.27 5.49A4.1 4.1 0 0 1 2.8 9.6v.05a4.1 4.1 0 0 0 3.29 4.03 4.1 4.1 0 0 1-1.85.07 4.1 4.1 0 0 0 3.83 2.85A8.23 8.23 0 0 1 2 18.29a11.6 11.6 0 0 0 6.29 1.84c7.55 0 11.68-6.25 11.68-11.67v-.53A8.3 8.3 0 0 0 22 5.8z"/></svg>
  ),
  Instagram: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
  ),
  Facebook: () => (
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
  ),
  Check: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
  ),
  Clock: () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
  ),
}

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Insights', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-content">
        <a href="#home" className="logo">
          <span className="logo-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/></svg>
          </span>
          <span>AIMRPX</span>
        </a>

        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        <div className="nav-cta">
          <a href="#contact" className="btn btn-primary">
            Get Started
            <Icons.ArrowRight />
          </a>
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <Icons.X /> : <Icons.Menu />}
          </button>
        </div>
        <div className={`mobile-nav ${mobileOpen ? 'is-open' : ''}`}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary" onClick={() => setMobileOpen(false)}>
            Start a conversation
            <Icons.ArrowRight />
          </a>
        </div>
      </div>
    </nav>
  )
}

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-grid" />
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />

      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge animate-fade-in-up">
              <span className="hero-badge-dot" />
              AI-Powered Financial Intelligence
            </div>

            <h1 className="hero-title animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              Innovation, Finance &<br />
              <span className="gradient-text">Business Consulting</span>,<br />
              Simplified
            </h1>

            <p className="hero-subtitle animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              Tailored strategies for every industry, powered by expert AI insights. 
              We combine financial expertise with intelligent automation to help 
              your business thrive in the digital era.
            </p>

            <div className="hero-actions animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <a href="#contact" className="btn btn-primary">
                Get Started
                <Icons.ArrowRight />
              </a>
              <a href="#services" className="btn btn-secondary">
                Explore Services
              </a>
            </div>

            <div className="hero-trust animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <div className="hero-trust-badges">
                <div className="trust-badge">
                  <Icons.Shield />
                  Trusted by 150+
                </div>
                <div className="trust-badge">
                  <Icons.Globe />
                  15+ Pan-India
                </div>
                <div className="trust-badge">
                  <Icons.Sparkle />
                  AI-Driven
                </div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-ai-core animate-fade-in-right">
              <div className="ai-ring ai-ring-1" />
              <div className="ai-ring ai-ring-2" />
              <div className="ai-ring ai-ring-3" />
              <div className="ai-center">
                <div className="ai-center-inner">
                  <div className="ai-brain">
                    <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="url(#brainGrad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <defs>
                        <linearGradient id="brainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#6366f1" />
                          <stop offset="50%" stopColor="#8b5cf6" />
                          <stop offset="100%" stopColor="#06b6d4" />
                        </linearGradient>
                      </defs>
                      <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/>
                      <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const Features = () => {
  const features = [
    {
      icon: <Icons.Compass />,
      title: 'Advisory',
      desc: 'Guiding your financial decisions with clarity through AI-powered analysis and expert insights.',
      items: [
        'Guiding your financial decisions with clarity',
        'Customized plans for sustainable growth',
        'Expert support across diverse industries',
      ],
    },
    {
      icon: <Icons.Book />,
      title: 'Workshops',
      desc: 'Interactive training sessions designed to upskill your team with cutting-edge financial strategies.',
      items: [
        'Hands-on financial literacy programs',
        'Industry-specific best practices',
        'Continuous learning & development',
      ],
    },
    {
      icon: <Icons.Rocket />,
      title: 'Expansion',
      desc: 'Scalable growth strategies backed by data intelligence and market forecasting for sustainable business expansion.',
      items: [
        'Pan-India market entry strategy',
        'Scalable operational frameworks',
        'Merger & acquisition support',
      ],
    },
  ]

  return (
    <section className="features section-padding" id="features">
      <div className="container">
        <div className="section-header">
          <div className="section-label">
            <Icons.Sparkle />
            What We Offer
          </div>
          <h2>
            Comprehensive <span className="gradient-text">AI-Enhanced</span> Solutions
          </h2>
          <p className="section-description">
            Three pillars of excellence working in harmony to transform your business trajectory.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, idx) => (
            <div key={idx} className="glass-card feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.desc}</p>
              <ul className="feature-list">
                {feature.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const About = () => {
  const aboutPoints = [
    'Understand their true profitability',
    'Improve cash flow visibility',
    'Maintain statutory discipline',
    'And present bank-ready financials',
  ]

  return (
    <section className="about section-padding" id="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text-wrap">
            <div className="section-header about-header">
              <div className="section-label">
                <Icons.Brain />
                About AIMRPx
              </div>
              <h2>
                Where <span className="gradient-text">Finance Meets AI</span> Strategy
              </h2>
            </div>

            <p className="about-text">
              We work at the intersection of accounting, compliance, and business strategy, 
              helping promoters navigate the complex financial landscape with confidence 
              and foresight.
            </p>

            <ul className="about-points">
              {aboutPoints.map((point, idx) => (
                <li key={idx}>
                  <span className="about-point-number">{idx + 1}</span>
                  <span className="about-point-text">{point}</span>
                </li>
              ))}
            </ul>

            <div className="about-highlight">
              <p className="about-highlight-text">
                "We do not just prepare reports — we help business owners see what is working, 
                what is leaking, and what can be improved."
              </p>
            </div>

            <p className="about-text" style={{ marginBottom: 0 }}>
              By combining financial expertise with a deep understanding of how Indian 
              businesses actually operate, Aimrpx becomes not just a service provider, 
              but a long-term finance partner in the client's growth journey.
            </p>
          </div>

          <div className="about-visual">
            <div className="glass-card about-data-card about-data-card-1">
              <div className="data-card-header">
                <span className="data-card-title">Revenue Growth</span>
                <span className="data-card-status">● LIVE</span>
              </div>
              <div className="data-card-value gradient-text">+127%</div>
              <div className="data-card-change">
                <Icons.ArrowUp />
                vs last quarter
              </div>
            </div>

            <div className="glass-card about-data-card about-data-card-2">
              <div className="data-card-header">
                <span className="data-card-title">Compliance Score</span>
                <span className="data-card-status">● LIVE</span>
              </div>
              <div className="data-card-value gradient-text">98.5%</div>
              <div className="data-card-change">
                <Icons.ArrowUp />
                Industry best
              </div>
            </div>

            <div className="glass-card about-data-card about-data-card-3">
              <div className="data-card-header">
                <span className="data-card-title">Cash Flow</span>
                <span className="data-card-status">● LIVE</span>
              </div>
              <div className="data-card-value gradient-text">₹4.2Cr</div>
              <div className="data-card-change">
                <Icons.ArrowUp />
                45% optimized
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const Stats = () => {
  const stats = [
    { icon: <Icons.Users />, value: '150+', label: 'Trusted Partners' },
    { icon: <Icons.Globe />, value: '15', label: 'Pan-India Presence' },
    { icon: <Icons.Briefcase />, value: '500+', label: 'Projects Delivered' },
    { icon: <Icons.Trending />, value: '98%', label: 'Client Retention' },
  ]

  return (
    <section className="stats-section section-padding">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-card">
              <div className="stat-icon">{stat.icon}</div>
              <div className="stat-number gradient-text">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const Services = () => {
  const services = [
    { icon: <Icons.FileText />, title: 'Financial Reporting & MIS Specialization', desc: 'Accurate, timely reports powered by AI for data-driven decision making.' },
    { icon: <Icons.Shield />, title: 'Statutory & Regulatory Compliance', desc: 'Stay audit-ready with intelligent compliance tracking and automation.' },
    { icon: <Icons.Receipt />, title: 'GST / TDS / Income Tax', desc: 'End-to-end tax management with predictive filing and optimization.' },
    { icon: <Icons.Building />, title: 'ROC & Corporate Compliance', desc: 'Seamless corporate governance with automated ROC filing systems.' },
    { icon: <Icons.DollarSign />, title: 'Bank Readiness & Loan Support', desc: 'Bank-ready financials and strategic loan advisory for funding readiness.' },
    { icon: <Icons.Wallet />, title: 'Cash Flow & Working Capital Advisory', desc: 'Optimize liquidity with AI-powered cash flow forecasting models.' },
    { icon: <Icons.Store />, title: 'MSME Consulting', desc: 'Specialized guidance for MSME growth, registration, and benefits.' },
    { icon: <Icons.Briefcase />, title: 'Virtual CFO to Start-ups', desc: 'Expert CFO-level strategy without the full-time cost, powered by AI.' },
    { icon: <Icons.Compass />, title: 'Strategic Advisors to Start-ups', desc: 'Navigate your startup journey with seasoned strategic guidance.' },
    { icon: <Icons.Book />, title: 'Book-keeping Services', desc: 'Professional bookkeeping with automated reconciliation and reporting.' },
    { icon: <Icons.Cpu />, title: 'Industrial IT Solutions', desc: 'Custom IT infrastructure and software solutions for industrial needs.' },
  ]

  return (
    <section className="services section-padding" id="services">
      <div className="container">
        <div className="section-header">
          <div className="section-label">
            <Icons.Sparkle />
            Our Services
          </div>
          <h2>
            Full-Spectrum <span className="gradient-text">Business Solutions</span>
          </h2>
        </div>

        <div className="glass-card services-intro">
          <p>
            Aimrpx combines our multi-disciplinary approach with deep, practical industry 
            knowledge to help clients meet challenges and respond to opportunities. The 
            business attributes of our service model include deep understanding of a 
            company's business and sectors, clear understanding of the reporting, compliance 
            and audit issues with strong emphasis on high quality and robust process.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, idx) => (
            <div key={idx} className="glass-card service-card">
              <div className="service-card-number">0{idx + 1 < 10 ? idx + 1 : idx + 1}</div>
              <div className="service-card-icon">{service.icon}</div>
              <h4 className="service-card-title">{service.title}</h4>
              <p className="service-card-desc">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const Testimonials = () => {
  const testimonials = [
    {
      text: 'Their insights transformed our financial strategy, boosting growth beyond expectations. The AI-powered MIS system gave us real-time visibility we never had before.',
      name: 'Ravi S.',
      role: 'Manufacturing Industry CEO',
      initials: 'RS',
    },
    {
      text: 'AIMRPX is more than a consultant — they are our growth partners. Their Virtual CFO service helped us secure Series A funding with bank-ready financials.',
      name: 'Priya K.',
      role: 'Tech Startup Founder',
      initials: 'PK',
    },
    {
      text: 'The compliance automation they implemented saved us 40+ hours monthly. Zero penalties since onboarding, and the team is always available when we need them.',
      name: 'Amit M.',
      role: 'Retail Chain Owner',
      initials: 'AM',
    },
  ]

  return (
    <section className="testimonials section-padding" id="testimonials">
      <div className="container">
        <div className="section-header">
          <div className="section-label">
            <Icons.Users />
            Success Stories
          </div>
          <h2>
            Trusted by <span className="gradient-text">Visionary Leaders</span>
          </h2>
          <p className="section-description">
            Real results from businesses that transformed with AIMRPX.
          </p>
        </div>

        <div className="testimonials-track">
          {testimonials.map((t, idx) => (
            <div key={idx} className="glass-card testimonial-card">
              <div className="testimonial-stars">
                {[...Array(5)].map((_, i) => (
                  <Icons.Star key={i} />
                ))}
              </div>
              <div className="testimonial-quote">"</div>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.initials}</div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const Newsletter = () => {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  return (
    <section className="newsletter section-padding">
      <div className="container">
        <div className="glass-card newsletter-card">
          <div className="newsletter-content">
            <div className="section-label">
              <Icons.Mail />
              Stay Updated
            </div>
            <h2 className="newsletter-title">
              Get Insights on <span className="gradient-text">Finance & Consulting</span> Trends
            </h2>
            <p className="newsletter-desc">
              Join 10,000+ business leaders receiving our expert analysis, case studies, 
              and AI-driven strategies straight to your inbox.
            </p>
            <form
              className="newsletter-form"
              onSubmit={(e) => {
                e.preventDefault()
                setEmail('')
                setSubscribed(true)
              }}
            >
              <input
                type="email"
                className="newsletter-input"
                placeholder="Enter your business email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary">
                Subscribe
                <Icons.ArrowRight />
              </button>
            </form>
            {subscribed && <p className="form-success" role="status">Thanks — you’re on the list.</p>}
          </div>
        </div>
      </div>
    </section>
  )
}

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  return (
    <section className="contact section-padding" id="contact">
      <div className="container">
        <div className="section-header">
          <div className="section-label">
            <Icons.Phone />
            Get In Touch
          </div>
          <h2>
            Ready to <span className="gradient-text">Transform</span> Your Business?
          </h2>
          <p className="section-description">
            Reach out for tailored finance consulting. We respond within 24 hours.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="glass-card contact-card">
              <div className="contact-icon">
                <Icons.Mail />
              </div>
              <div>
                <div className="contact-label">Email</div>
                <div className="contact-value">connect@aimrpx.com</div>
              </div>
            </div>

            <div className="glass-card contact-card">
              <div className="contact-icon">
                <Icons.Phone />
              </div>
              <div>
                <div className="contact-label">Phone</div>
                <div className="contact-value">+91-9078071866</div>
              </div>
            </div>

            <div className="glass-card contact-card">
              <div className="contact-icon">
                <Icons.Globe />
              </div>
              <div>
                <div className="contact-label">Presence</div>
                <div className="contact-value">Pan-India Operations</div>
              </div>
            </div>

            <div className="glass-card contact-card">
              <div className="contact-icon">
                <Icons.Clock />
              </div>
              <div>
                <div className="contact-label">Business Hours</div>
                <div className="contact-value">Mon - Sat · 9:00 AM - 7:00 PM IST</div>
              </div>
            </div>
          </div>

          <div className="glass-card contact-form-wrap">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setForm({ name: '', email: '', company: '', phone: '', message: '' })
                setSent(true)
              }}
            >
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={update('name')}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Company</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Your company"
                    value={form.company}
                    onChange={update('company')}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="john@company.com"
                    value={form.email}
                    onChange={update('email')}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="+91 XXXXX XXXXX"
                    value={form.phone}
                    onChange={update('phone')}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">How can we help?</label>
                <textarea
                  className="form-textarea"
                  placeholder="Tell us about your project, goals, and timeline..."
                  value={form.message}
                  onChange={update('message')}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Send Message
                <Icons.ArrowRight />
              </button>
              {sent && <p className="form-success" role="status">Thanks — we’ll be in touch within one business day.</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

const Footer = () => {
  const footerLinks = {
    company: [
      { label: 'About Us', href: '#about' },
      { label: 'Our Team', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Press', href: '#' },
    ],
    services: [
      { label: 'Financial Advisory', href: '#services' },
      { label: 'Tax Compliance', href: '#services' },
      { label: 'Virtual CFO', href: '#services' },
      { label: 'IT Solutions', href: '#services' },
    ],
    resources: [
      { label: 'Blog & Insights', href: '#testimonials' },
      { label: 'Case Studies', href: '#' },
      { label: 'Whitepapers', href: '#' },
      { label: 'FAQ', href: '#' },
    ],
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#home" className="logo">
              <span className="logo-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z"/></svg>
              </span>
              <span>AIMRPX</span>
            </a>
            <p className="footer-brand-desc">
              AI-powered finance and compliance advisory firm helping MSMEs, manufacturers, 
              traders, and growing businesses gain financial clarity and regulatory confidence.
            </p>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Company</h4>
            <ul className="footer-links">
              {footerLinks.company.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href}>
                    <Icons.ArrowRight />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Services</h4>
            <ul className="footer-links">
              {footerLinks.services.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href}>
                    <Icons.ArrowRight />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-col-title">Resources</h4>
            <ul className="footer-links">
              {footerLinks.resources.map((link, idx) => (
                <li key={idx}>
                  <a href={link.href}>
                    <Icons.ArrowRight />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {new Date().getFullYear()} AIMRPX Consultancy. All rights reserved.
          </p>
          <div className="footer-social">
            <a href="#" aria-label="LinkedIn"><Icons.Linkedin /></a>
            <a href="#" aria-label="Twitter"><Icons.Twitter /></a>
            <a href="#" aria-label="Instagram"><Icons.Instagram /></a>
            <a href="#" aria-label="Facebook"><Icons.Facebook /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <About />
        <Stats />
        <Services />
        <Testimonials />
        <Newsletter />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
