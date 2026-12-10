import { useEffect, useRef, useState } from 'react'
import './App.css'

const Icon = ({ name, size = 24 }) => {
  const icons = {
    snow: <><path d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1 19.1 4.9"/><path d="m8 4 4 4 4-4M8 20l4-4 4 4M4 8l4 4-4 4M20 8l-4 4 4 4"/></>,
    wrench: <><path d="M14.7 6.3a4 4 0 0 0-5-5L12 4 9 7 6.7 4.7a4 4 0 0 0 5 5l7.6 7.6a2.1 2.1 0 0 1-3 3l-7.6-7.6"/></>,
    tool: <><path d="M14.7 6.3a4 4 0 0 0-5-5L12 4 9 7 6.7 4.7a4 4 0 0 0 5 5l7.6 7.6a2.1 2.1 0 0 1-3 3l-7.6-7.6"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
    building: <><path d="M3 21h18M6 21V3h12v18M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1"/></>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92Z"/>,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    chevron: <path d="m6 9 6 6 6-6"/>,
    check: <><path d="M20 6 9 17l-5-5"/><path d="M22 12a10 10 0 1 1-5.8-9.1"/></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/></>,
    close: <path d="m18 6-12 12M6 6l12 12"/>,
    message: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z"/></>,
    clipboard: <><rect x="8" y="3" width="12" height="16" rx="2"/><path d="M16 3V2H6a2 2 0 0 0-2 2v13h2"/><path d="m11 11 2 2 4-4"/></>,
    calendar: <><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>,
    clock: <><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
}

const COMPANY_EMAIL = 'czedrich05@gmail.com'
const COMPANY_PHONE_LINKS = [
  { label: '+63 926 468 5715', href: 'tel:+639264685715' },
  { label: '+63 975 057 4524', href: 'tel:+639750574524' },
]
const FACEBOOK_URL = ''
const COMPANY_PROFILE_PATH = '/company-profile.pdf'
const COMPANY_PROFILE_AVAILABLE = true
const ESTABLISHED_YEAR = 2011

const services = [
  { icon: 'snow', title: 'Installation', text: 'Professional supply and installation for residential and commercial systems.' },
  { icon: 'wrench', title: 'Sales & Contracting', text: 'Reliable HVAC equipment, project contracting and complete system solutions.' },
  { icon: 'tool', title: 'Repair & Check-up', text: 'Fast diagnostics and expert repair to restore comfort and performance.' },
  { icon: 'shield', title: 'Maintenance', text: 'Scheduled care and general cleaning that keep systems efficient and dependable.' },
]

const projects = [
  { name: 'CW Home Depot', type: 'Commercial', image: '/projects/commercial.png', imageAlt: 'CW Home Depot logo', showInAll: true },
  { name: 'BDO', type: 'Commercial', image: '/projects/bdo.webp', imageAlt: 'BDO logo' },
  { name: 'Better Living Tile and Bath Center', type: 'Commercial', image: '/projects/betterliving.png', imageAlt: 'Better Living Tile and Bath Center logo' },
  { name: 'Hen Lin', type: 'Commercial', image: '/projects/henlin.png', imageAlt: 'Hen Lin logo' },
  { name: 'Bureau of Customs', type: 'Government', image: '/projects/government.webp', imageAlt: 'Bureau of Customs logo', showInAll: true },
  { name: 'Department of Public Works and Highways', type: 'Government', image: '/projects/dpwhgovt.webp', imageAlt: 'Department of Public Works and Highways logo' },
  { name: 'Land Transportation Office', type: 'Government', image: '/projects/ltowebp.webp', imageAlt: 'Land Transportation Office logo' },
  { name: 'Bondoc Peninsula District Hospital', type: 'Healthcare', image: '/projects/healthcare.jpg', imageAlt: 'Bondoc Peninsula District Hospital logo', showInAll: true },
  { name: 'New World Diagnostics', type: 'Healthcare', image: '/projects/nwd1.png', imageAlt: 'New World Diagnostics logo' },
  { name: 'Amherst Laboratories, Inc.', type: 'Pharmaceutical', image: '/projects/pharmaceutical.jpg', imageAlt: 'Amherst Laboratories, Inc. logo', showInAll: true },
]

const processSteps = [
  { title: 'Customer Inquiry', text: 'Tell us about your air-conditioning needs, preferred service and project location.', icon: 'mail' },
  { title: 'Quotation and Approval', text: 'Receive a quotation for review. Work proceeds after the scope and quotation are approved.', icon: 'clipboard' },
  { title: 'Site Inspection and Assessment', text: 'We review the site requirements to understand the scope and recommend a suitable approach.', icon: 'pin' },
  { title: 'Project Execution and Service Delivery', text: 'Our team carries out the agreed work and provides the requested service.', icon: 'check' },
]

const locations = [
  { name: 'Las Piñas City', region: 'Metro Manila', label: 'Main Office', address: '16 St. Anthony, Pulanglupa 1, Las Piñas, Metro Manila', description: 'Main office for Metro Manila inquiries.' },
  { name: 'Catanauan', region: 'Quezon', label: 'Branch', address: 'Brgy. 04, Catanauan, Quezon', description: 'Quezon Province branch. Contact us for service availability.' },
  { name: 'Tagkawayan', region: 'Quezon', label: 'Branch', address: 'Andaya Highway, Brgy. Sta. Cecilia, Tagkawayan, Quezon', description: 'Quezon Province branch. Contact us for service availability.' },
  { name: 'Gumaca', region: 'Quezon', label: 'Branch', address: 'Zone 4, Brgy. Mabini, Gumaca, Quezon', description: 'Quezon Province branch. Contact us for service availability.' },
]

const faqs = [
  { question: 'What air-conditioning services does CZEDRICH offer?', answer: 'CZEDRICH offers air-conditioning sales, installation, general cleaning, repair and check-up, maintenance, and contracting.' },
  { question: 'What air-conditioning brands do you supply or service?', answer: 'Brand partners shown on this website include AUX, Carrier, CHiQ, Condura, Daikin, Everest, Gree, Kolin, Koppel, LG, Mitsubishi Heavy Industries, Panasonic, Samsung, TCL and York. Please contact the team to confirm availability and service support for a specific model.' },
  { question: 'Do you provide residential and commercial installation?', answer: 'Yes. CZEDRICH provides air-conditioning solutions for residential and commercial clients. Contact the team with your project details for an assessment.' },
  { question: 'Do you accept large-scale commercial projects?', answer: 'CZEDRICH has listed commercial and institutional projects. Share your project scope and location to discuss requirements and suitability.' },
  { question: 'Do you offer air-conditioning maintenance?', answer: 'Yes. Maintenance and general cleaning are among the services offered. Contact the team to discuss your equipment and service needs.' },
  { question: 'Where are your branches located?', answer: 'The main office is in Las Piñas City, Metro Manila. Branches are in Catanauan, Tagkawayan and Gumaca, Quezon.' },
  { question: 'How can customers contact CZEDRICH?', answer: 'Call +63 926 468 5715 or +63 975 057 4524, or email czedrich05@gmail.com.' },
]

const testimonials = []

const partnerBrands = [
  { name: 'AUX', image: '/partners/auxair.png' },
  { name: 'Carrier', image: '/partners/carrier.png' },
  { name: 'CHiQ', image: '/partners/chiq.png' },
  { name: 'Condura', image: '/partners/condura.png' },
  { name: 'Daikin', image: '/partners/daikin.jpg' },
  { name: 'Everest', image: '/partners/everest.jpg' },
  { name: 'Gree', image: '/partners/gree.jpg' },
  { name: 'Kolin', image: '/partners/kolin.png' },
  { name: 'Koppel', image: '/partners/koppel.png' },
  { name: 'LG', image: '/partners/lg.png' },
  { name: 'Mitsubishi Heavy Industries', image: '/partners/mitsubishi.png' },
  { name: 'Panasonic', image: '/partners/panasonic.png' },
  { name: 'Samsung', image: '/partners/samsung.png' },
  { name: 'TCL', image: '/partners/tcl.jpg' },
  { name: 'York', image: '/partners/york.jpg' },
]

function AnimatedCounter({ value, label, suffix = '', icon }) {
  const [count, setCount] = useState(0)
  const counterRef = useRef(null)

  useEffect(() => {
    const element = counterRef.current
    if (!element) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduceMotion) {
        setCount(value)
        return
      }

      const duration = 1200
      const start = performance.now()
      const animate = (now) => {
        const progress = Math.min((now - start) / duration, 1)
        setCount(Math.floor(value * (1 - (1 - progress) ** 3)))
        if (progress < 1) window.requestAnimationFrame(animate)
      }
      window.requestAnimationFrame(animate)
    }, { threshold: 0.35 })

    observer.observe(element)
    return () => observer.disconnect()
  }, [value])

  return <article className="stat-card" ref={counterRef}>
    {icon && <span className="stat-icon"><Icon name={icon} size={23}/></span>}
    <strong>{count}{suffix}</strong>
    <span>{label}</span>
  </article>
}

function ProcessStep({ step, index }) {
  const [isVisible, setIsVisible] = useState(false)
  const stepRef = useRef(null)

  useEffect(() => {
    const element = stepRef.current
    if (!element) return undefined

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setIsVisible(true)
      observer.disconnect()
    }, { threshold: 0.2 })

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <article ref={stepRef} className={`process-step${isVisible ? ' is-visible' : ''}`} style={{ '--step-index': index }}>
    <span className="process-icon"><Icon name={step.icon} size={25}/></span>
    <span className="process-number">STEP 0{index + 1}</span>
    <h3>{step.title}</h3>
    <p>{step.text}</p>
  </article>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All')
  const [openFaq, setOpenFaq] = useState(null)
  const [contactOpen, setContactOpen] = useState(false)
  const [showBackToTop, setShowBackToTop] = useState(false)

  const closeMenu = () => setMenuOpen(false)
  const categories = ['All', ...new Set(projects.map((project) => project.type))]
  const filteredProjects = activeFilter === 'All'
    ? projects.filter((project) => project.showInAll)
    : projects.filter((project) => project.type === activeFilter)
  const yearsOfExperience = new Date().getFullYear() - ESTABLISHED_YEAR

  useEffect(() => {
    const handleScroll = () => {
      const heroBottom = document.querySelector('.hero')?.getBoundingClientRect().bottom ?? Infinity
      setShowBackToTop(heroBottom < 0)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="site-shell">
      <header className="header">
        <div className="nav-wrap">
          <a className="brand" href="#top" aria-label="CZEDRICH home" onClick={closeMenu}>
            <img className="brand-logo" src="/czedrich-logo.png" alt="CZEDRICH Airconditioning Services"/>
          </a>
          <button className="menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
            <span/><span/><span/>
          </button>
          <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#how-we-work" onClick={closeMenu}>Our process</a>
            <a href="#locations" onClick={closeMenu}>Coverage</a>
            <a href="#faq" onClick={closeMenu}>FAQ</a>
            <a href="#achievements" onClick={closeMenu}>Achievements</a>
            <a href="#partners" onClick={closeMenu}>Partners</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span/> Heating · Cooling · Comfort</p>
              <h1>Comfort engineered.<br/><span>Trust built.</span></h1>
              <p className="hero-lead">Dependable air conditioning solutions for homes and businesses, delivered with genuine care and proven expertise.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contact">Request a quote <Icon name="arrow" size={18}/></a>
              </div>
              <div className="hero-proof">
                <div><strong>2011</strong><span>Established</span></div>
                <i/>
                <div><strong>3</strong><span>Branches</span></div>
                <i/>
                <div><strong>16+</strong><span>Partner brands</span></div>
              </div>
            </div>

            <div className="hero-art">
              <div className="art-sun"/>
              <img className="unit" src="/air-conditioner.png" alt="Wall-mounted split-type air conditioner"/>
              <div className="art-card">
                <span className="pulse"><Icon name="snow" size={18}/></span>
                <div><small>System status</small><strong>Cool & efficient</strong></div>
              </div>
              <div className="art-badge"><strong>3</strong><span>Quezon<br/>branches</span></div>
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Company highlights">
          <div><Icon name="shield" size={22}/><span><strong>Experienced team</strong><small>Since 2011</small></span></div>
          <div><Icon name="building" size={22}/><span><strong>Commercial & residential</strong><small>Complete solutions</small></span></div>
          <div><Icon name="phone" size={22}/><span><strong>Responsive support</strong><small>Metro Manila & Quezon</small></span></div>
        </section>

        <section className="statistics section" aria-labelledby="statistics-title">
          <div className="statistics-heading section-heading">
            <p className="eyebrow dark"><span/> CZEDRICH at a glance</p>
            <h2 id="statistics-title">Experience built over time.</h2>
          </div>
          <div className="statistics-grid">
            <AnimatedCounter value={ESTABLISHED_YEAR} label="Established" icon="calendar"/>
            <AnimatedCounter value={yearsOfExperience} label="Years of industry experience" icon="clock"/>
            <AnimatedCounter value={3} label="Branches in Quezon" icon="pin"/>
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-heading">
            <p className="eyebrow dark"><span/> About CZEDRICH</p>
            <h2>Built on trust, expertise and genuine care.</h2>
          </div>
          <div className="about-content">
            <div className="about-copy">
              <p>CZEDRICH Airconditioning Services provides reliable HVAC sales, installation, cleaning, repair and maintenance for residential, commercial and institutional clients.</p>
              <p>From our Las Piñas main office and Quezon Province branches, our team serves Metro Manila and nearby provinces with practical solutions built around every customer's needs.</p>
              <a className="text-link" href="#contact">Discover our locations <Icon name="arrow" size={17}/></a>
            </div>
            <div className="vision-card">
              <span>01</span>
              <div><small>Our vision</small><p>To be a trusted HVAC service partner known for quality workmanship, dependable support and long-term customer relationships.</p></div>
            </div>
          </div>
        </section>

        <section className="services section" id="services">
          <div className="services-heading">
            <div className="section-heading">
              <p className="eyebrow"><span/> What we do</p>
              <h2>Complete HVAC support from one team.</h2>
            </div>
            <p>Practical advice, professional delivery and after-service care for every project size.</p>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <span className="service-number">0{index + 1}</span>
                <div className="service-icon"><Icon name={service.icon} size={28}/></div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                <a href="#contact" aria-label={`Inquire about ${service.title}`}><Icon name="arrow" size={18}/></a>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section" id="projects">
          <div className="projects-heading">
            <div className="section-heading">
              <p className="eyebrow dark"><span/> Accomplished projects</p>
              <h2>Trusted across commercial, government, healthcare and pharmaceutical sectors.</h2>
            </div>
            <a className="text-link" href="#contact">Discuss a project <Icon name="arrow" size={17}/></a>
          </div>
          <div className="project-filters" role="group" aria-label="Filter projects by sector">
            {categories.map((category) => <button key={category} className={activeFilter === category ? 'filter-button active' : 'filter-button'} type="button" aria-pressed={activeFilter === category} onClick={() => setActiveFilter(category)}>{category}</button>)}
          </div>
          <div className="project-grid">
            {filteredProjects.map((project) => (
              <article className="project-item" key={project.name}>
                <div className="project-image-display"><img src={project.image} alt={project.imageAlt} loading="lazy" draggable="false"/></div>
                <div className="project-info"><span className="project-type">{project.type}</span><strong>{project.name}</strong></div>
              </article>
            ))}
          </div>
        </section>

        <section className="process section" id="how-we-work">
          <div className="section-heading">
            <p className="eyebrow dark"><span/> A clear path forward</p>
            <h2>How we work, from first call to finished service.</h2>
          </div>
          <div className="process-grid">
            {processSteps.map((step, index) => <ProcessStep key={step.title} step={step} index={index}/>)}
          </div>
        </section>

        <section className="coverage section" id="locations">
          <div className="coverage-heading section-heading">
            <p className="eyebrow dark"><span/> Where we serve</p>
            <h2>Local teams, across Metro Manila and Quezon.</h2>
            <p>Connect with the CZEDRICH office or branch nearest to your project.</p>
          </div>
          <div className="location-grid">
            {locations.map((location, index) => <article className="location-card" key={location.name}>
              <span className="location-marker"><Icon name="pin" size={23}/></span>
              <span className="location-label">{location.label}{index > 0 ? ` 0${index}` : ''}</span>
              <h3>{location.name}</h3>
              <p>{location.region}</p>
              <small>{location.description}</small>
              {location.address && <>
                <address className="location-address">{location.address}</address>
                <div className="location-map">
                  <iframe
                    title={`${location.name} ${location.label.toLowerCase()} map`}
                    src={`https://www.google.com/maps?q=${encodeURIComponent(location.address)}&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <a className="location-map-link" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.address)}`} target="_blank" rel="noreferrer">Open in Google Maps</a>
              </>}
              <span className="location-pulse" aria-hidden="true"/>
            </article>)}
          </div>
        </section>

        <section className="faq section" id="faq">
          <div className="faq-intro section-heading">
            <p className="eyebrow dark"><span/> Helpful answers</p>
            <h2>Frequently asked questions.</h2>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => <article className={openFaq === index ? 'faq-item open' : 'faq-item'} key={faq.question}>
              <h3><button type="button" id={`faq-question-${index}`} aria-expanded={openFaq === index} aria-controls={`faq-answer-${index}`} onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                <span>{faq.question}</span><span className="faq-chevron"><Icon name="chevron" size={19}/></span>
              </button></h3>
              <div className="faq-answer" id={`faq-answer-${index}`} role="region" aria-labelledby={`faq-question-${index}`} aria-hidden={openFaq !== index}><p>{faq.answer}</p></div>
            </article>)}
          </div>
        </section>

        <section className="profile section" id="company-profile">
          <div className="profile-card">
            <div className="profile-preview"><img src="/czedrich-logo-transparent.png" alt="CZEDRICH Airconditioning Services logo"/><span>COMPANY PROFILE</span><strong>Company<br/>profile</strong><small>Airconditioning Services</small></div>
            <div className="profile-copy">
              <p className="eyebrow"><span/> Learn more about us</p>
              <h2>Get to know CZEDRICH.</h2>
              <p>Explore our company background, air-conditioning services, and project experience in our company profile.</p>
              {COMPANY_PROFILE_AVAILABLE
                ? <a className="button button-primary" href={COMPANY_PROFILE_PATH} download><Icon name="download" size={18}/> Download company profile</a>
                : <span className="button button-disabled" aria-disabled="true"><Icon name="download" size={18}/> Company profile coming soon</span>}
            </div>
          </div>
        </section>

        {testimonials.length > 0 && <section className="testimonials section" id="testimonials">
          <div className="section-heading"><p className="eyebrow dark"><span/> Customer feedback</p><h2>What our customers say.</h2></div>
          <div className="testimonial-grid">{testimonials.map((testimonial) => <article className="testimonial-card" key={`${testimonial.name}-${testimonial.company}`}>
            <p>{testimonial.quote}</p><strong>{testimonial.name}</strong><span>{testimonial.company}</span>
          </article>)}</div>
        </section>}

        <section className="achievements section" id="achievements">
          <div className="achievements-heading section-heading">
            <p className="eyebrow dark"><span/> Recognition</p>
            <h2>Recognized for growth and performance.</h2>
            <p className="achievements-intro">CZEDRICH received Daikin's FY2024 Excellent Growth Award and First-Year Ten Million Peso Sales Award at the 2025 Dealers' Awarding.</p>
          </div>
          <div className="achievement-grid">
            <article className="achievement-card">
              <img src="/achievements/daikin-growth-award.jpg" alt="Daikin Excellent Growth Award trophy presented to CZEDRICH"/>
              <div><small>Daikin Dealers' Awarding · FY2024</small><h3>Excellent Growth Award</h3></div>
            </article>
            <article className="achievement-card">
              <img src="/achievements/daikin-sales-certificate.jpg" alt="Daikin certificate for CZEDRICH's First-Year Ten Million Peso Sales Award"/>
              <div><small>Daikin Dealers' Awarding · 2025</small><h3>First-Year Ten Million Peso Sales Award</h3></div>
            </article>
            <article className="achievement-card">
              <img src="/achievements/daikin-award-ceremony.jpg" alt="CZEDRICH receiving recognition on stage at the Daikin award ceremony"/>
              <div><small>Solaire Resort · June 27, 2025</small><h3>Celebrating with Daikin</h3></div>
            </article>
          </div>
        </section>

        <section className="partners section" id="partners">
          <div className="partners-heading">
            <div className="section-heading">
              <p className="eyebrow dark"><span/> Trusted brands</p>
              <h2>Solutions powered by leading manufacturers.</h2>
            </div>
          </div>
          <div className="brand-carousel" aria-label="Partner brands">
            <div className="brand-track">
              <div className="brand-group">
                {partnerBrands.map((brand) => <span key={brand.name}><img src={brand.image} alt={brand.name}/></span>)}
              </div>
              <div className="brand-group" aria-hidden="true">
                {partnerBrands.map((brand) => <span key={brand.name}><img src={brand.image} alt=""/></span>)}
              </div>
            </div>
          </div>
        </section>


        <section className="contact section" id="contact" aria-labelledby="contact-title">
          <div className="contact-card">
            <div className="contact-copy">
              <p className="eyebrow"><span/> Start a conversation</p>
              <h2 id="contact-title">Need a reliable HVAC team?</h2>
              <p>Tell us what you need. Our team will help you find the right air conditioning solution.</p>
            </div>
            <div className="contact-actions">
              {COMPANY_PHONE_LINKS.map((phone) => <a className="contact-action" href={phone.href} key={phone.href}><span><Icon name="phone" size={22}/></span><div><small>Call us</small><strong>{phone.label}</strong></div></a>)}
              <a className="contact-action" href={`mailto:${COMPANY_EMAIL}`}><span><Icon name="mail" size={22}/></span><div><small>Email us</small><strong>{COMPANY_EMAIL}</strong></div></a>
              <a className="contact-action" href="#locations"><span><Icon name="pin" size={22}/></span><div><small>Main office</small><strong>Las Piñas City, Metro Manila</strong></div></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <a className="brand footer-brand" href="#top">
            <img className="brand-logo" src="/czedrich-logo.png" alt="CZEDRICH Airconditioning Services"/>
          </a>
          <p>Built by trust, expertise & genuine care to our customer.</p>
          <div className="footer-links"><a href="#about">Company</a><a href="#services">Services</a><a href="#projects">Projects</a><a href="#locations">Locations</a><a href="#contact">Contact</a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} CZEDRICH Airconditioning Services</span><span>Metro Manila · Quezon Province</span></div>
      </footer>

      <div className={`floating-contact ${contactOpen ? 'is-open' : ''}`}>
        {contactOpen && <div className="floating-contact-menu">
          {COMPANY_PHONE_LINKS.map((phone) => <a href={phone.href} key={phone.href}><Icon name="phone" size={19}/><span>Call Now · {phone.label}</span></a>)}
          <a href={`mailto:${COMPANY_EMAIL}`}><Icon name="mail" size={19}/><span>Email us</span></a>
          {FACEBOOK_URL
            ? <a href={FACEBOOK_URL} target="_blank" rel="noreferrer"><Icon name="message" size={19}/><span>Facebook Messenger</span></a>
            : <span className="floating-contact-unavailable" aria-label="Facebook Messenger link not configured"><Icon name="message" size={19}/><span>Messenger link coming soon</span></span>}
        </div>}
        <button className="floating-contact-toggle" type="button" aria-expanded={contactOpen} aria-label={contactOpen ? 'Close contact options' : 'Open contact options'} onClick={() => setContactOpen(!contactOpen)}><Icon name={contactOpen ? 'close' : 'message'} size={23}/><span>{contactOpen ? 'Close' : 'Contact us'}</span></button>
      </div>

      {showBackToTop && <button className="back-to-top" type="button" aria-label="Back to top" onClick={() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) window.scrollTo(0, 0)
        else window.scrollTo({ top: 0, behavior: 'smooth' })
      }}><Icon name="arrow" size={21}/></button>}
    </div>
  )
}

export default App
