import { useState } from 'react'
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
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icons[name]}</svg>
}

const services = [
  { icon: 'snow', title: 'Installation', text: 'Professional supply and installation for residential and commercial systems.' },
  { icon: 'wrench', title: 'Sales & Contracting', text: 'Reliable HVAC equipment, project contracting and complete system solutions.' },
  { icon: 'tool', title: 'Repair & Check-up', text: 'Fast diagnostics and expert repair to restore comfort and performance.' },
  { icon: 'shield', title: 'Maintenance', text: 'Scheduled care and general cleaning that keep systems efficient and dependable.' },
]

const projects = [
  { name: 'CW Home Depot', type: 'Commercial', image: '/projects/commercial.png' },
  { name: 'Bureau of Customs', type: 'Government', image: '/projects/government.webp' },
  { name: 'Bondoc Peninsula District Hospital', type: 'Healthcare', image: '/projects/healthcare.jpg' },
  { name: 'Amherst Laboratories, Inc.', type: 'Pharmaceutical', image: '/projects/pharmaceutical.jpg' },
]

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

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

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
                <div><strong>4</strong><span>Locations</span></div>
                <i/>
                <div><strong>16+</strong><span>Partner brands</span></div>
              </div>
            </div>

            <div className="hero-art" aria-label="Split-type air conditioning unit">
              <div className="art-sun"/>
              <img className="unit" src="/air-conditioner.png" alt="Split-type air conditioner"/>
              <div className="art-card">
                <span className="pulse"><Icon name="snow" size={18}/></span>
                <div><small>System status</small><strong>Cool & efficient</strong></div>
              </div>
              <div className="art-badge"><strong>PH</strong><span>Nationwide<br/>service</span></div>
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Company highlights">
          <div><Icon name="shield" size={22}/><span><strong>Experienced team</strong><small>Since 2011</small></span></div>
          <div><Icon name="building" size={22}/><span><strong>Commercial & residential</strong><small>Complete solutions</small></span></div>
          <div><Icon name="phone" size={22}/><span><strong>Responsive support</strong><small>Metro Manila & Quezon</small></span></div>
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
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-item" key={project.name}>
                <img src={project.image} alt={`${project.name} logo`} />
                <h3>{project.type}</h3>
                <p>{project.name}</p>
              </article>
            ))}
          </div>
        </section>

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

        <section className="contact section" id="contact">
          <div className="contact-card">
            <div className="contact-copy">
              <p className="eyebrow"><span/> Start a conversation</p>
              <h2>Need a reliable HVAC team?</h2>
              <p>Tell us what you need. Our team will help you find the right air conditioning solution.</p>
            </div>
            <div className="contact-actions">
              <a className="contact-action" href="tel:+63 926 468 5715 / +63 975 057 4524"><span><Icon name="phone" size={22}/></span><div><small>Call us</small><strong>+63 926 468 5715 / +63 975 057 4524</strong></div></a>
              <a className="contact-action" href="mailto:czedrich05@gmail.com"><span><Icon name="mail" size={22}/></span><div><small>Email us</small><strong>czedrich05@gmail.com</strong></div></a>
              <a className="contact-action" href="https://maps.google.com/?q=Las+Pinas+Philippines" target="_blank" rel="noreferrer"><span><Icon name="pin" size={22}/></span><div><small>Visit us</small><strong>Las Piñas, Philippines</strong></div></a>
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
          <div className="footer-links"><a href="#about">Company</a><a href="#services">Services</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} CZEDRICH Airconditioning Services</span><span>Metro Manila · Quezon Province</span></div>
      </footer>
    </div>
  )
}

export default App
