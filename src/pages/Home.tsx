import { useState } from 'react'
import './Home.css'
import { PhotoCredits } from '@/components/PhotoCredits'
import { Link } from 'react-router'
import Brand from '@/components/Brand'

const wa = 'https://wa.me/919771335634?text=' + encodeURIComponent('Hello Furniture Worlds, I found your website and would like to know more about your furniture. Please share the details.')
const categories = [
  { title: 'Living room', sub: 'Sofas, occasional tables & more', image: '/images/fw-living.webp', alt: 'Contemporary living room with a tailored sofa and warm wood accents', href: '/living-room' },
  { title: 'Bedroom', sub: 'Beds, wardrobes & restful spaces', image: '/images/fw-bedroom.webp', alt: 'Calm bedroom furnished with a crafted wooden bed', href: '/bedroom' },
  { title: 'Dining room', sub: 'Gather around considered design', image: '/images/fw-dining.webp', alt: 'Elegant dining table set for a relaxed family meal', href: '/dining-room' },
  { title: 'Office', sub: 'Furniture for focused days', image: '/images/fw-office.webp', alt: 'Warm modern home office with a wooden desk', href: '/office-furniture' },
]

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  return <>
    <header>
    <div className="announcement">Discover our furniture collection <span>·</span> Premium designs <span>·</span> Visit our showroom</div>
    <div className="site-header">
      <Brand />
      <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'}</button>
      <nav id="site-nav" className={menuOpen ? 'nav open' : 'nav'} aria-label="Main navigation">
        <Link to="/living-room" onClick={() => setMenuOpen(false)}>Living room</Link><Link to="/bedroom" onClick={() => setMenuOpen(false)}>Bedroom</Link><Link to="/dining-room" onClick={() => setMenuOpen(false)}>Dining</Link><Link to="/office-furniture" onClick={() => setMenuOpen(false)}>Office</Link><Link to="/luxury-furniture" onClick={() => setMenuOpen(false)}>Collections</Link><a href="#inspiration" onClick={() => setMenuOpen(false)}>Inspiration</a><a href="#showroom" onClick={() => setMenuOpen(false)}>Showroom</a>
        <a className="nav-enquire" href={wa}>WhatsApp us ↗</a>
      </nav>
    </div>
    </header>
    <main>
      <section className="hero">
        <img className="hero-image" src="/images/fw-hero.webp" width="1600" height="1000" fetchPriority="high" alt="Sunlit living room featuring natural wood furniture and soft neutral textiles" />
        <div className="hero-shade" />
        <div className="hero-copy"><p className="eyebrow">Furniture Worlds · Giridih</p><h1>Furniture that<br/>defines your space.</h1><p>Beautifully considered furniture for the way you live, gather and unwind.</p><div className="hero-actions"><a className="button button-light" href="#collections">Explore the collection <span>↗</span></a><a className="text-link light-link" href="#story">Discover our approach</a></div></div>
        <span className="hero-caption">Thoughtful pieces. Everyday living.</span>
      </section>
      <section className="intro section-wrap" id="story"><div className="intro-label">A home, in your own style</div><div><h2>Create a home<br/>that reflects you.</h2><p>Find the pieces that feel right for your rooms and your routines. Explore a considered range of furniture, then talk with our team about the details that matter to you.</p><a className="text-link" href={wa}>Talk through your ideas <span>↗</span></a></div><div className="intro-note">Made to live with<br/><span>Furniture Worlds · Jharkhand</span></div></section>
      <section className="categories" id="collections"><div className="section-heading"><div><p className="eyebrow">Find your room</p><h2>Made for living.</h2></div><p>Explore furniture for the spaces<br className="desktop-only"/> that make a house feel like home.</p></div><div className="category-grid">{categories.map((item, i) => <Link className={`category-card category-${i + 1}`} to={item.href} key={item.title}><img src={item.image} width="900" height="1100" loading="lazy" alt={item.alt}/><span className="category-overlay"/><span className="category-copy"><span>{item.sub}</span><strong>{item.title}</strong><em>Explore category ↗</em></span></Link>)}</div></section>
      <section className="craft"><div className="craft-image"><img src="/images/fw-craft.webp" width="1100" height="1000" loading="lazy" alt="Close detail of carefully finished natural wood furniture"/></div><div className="craft-copy"><p className="eyebrow">The details make a difference</p><h2>Designed for living.<br/>Chosen for life.</h2><p>Good furniture belongs in everyday moments. At Furniture Worlds, our showroom brings together varied designs and practical choices, with a team ready to help you find the right fit.</p><a className="text-link light-link" href="#showroom">Experience our showroom <span>↗</span></a></div></section>
      <section className="process section-wrap"><div className="process-title"><p className="eyebrow">From first look to your home</p><h2>Find your<br/>perfect piece.</h2><p>Take your time. Our team is here to help you make a confident choice.</p></div><div className="steps">{[['01','Explore','Discover furniture designs and collections.'],['02','Choose','Find the piece that suits your space and needs.'],['03','Personalize','Discuss dimensions, materials and options with our team.'],['04','Experience','Visit our showroom and complete your selection in person.']].map(([n,t,d])=><article className="step" key={n}><span>{n}</span><div><h3>{t}</h3><p>{d}</p></div></article>)}</div></section>
      <section className="inspiration" id="inspiration"><div className="inspiration-head"><p className="eyebrow">A little inspiration</p><h2>Spaces to settle into.</h2><p>Explore combinations of texture, timber and tone for a home that feels distinctly yours.</p></div><div className="inspiration-images"><img src="/images/fw-inspire-1.webp" width="1000" height="1200" loading="lazy" alt="Neutral living room with relaxed modern furniture"/><img src="/images/fw-inspire-2.webp" width="900" height="700" loading="lazy" alt="Contemporary dining space with a solid wood table"/><img src="/images/fw-inspire-3.webp" width="900" height="1100" loading="lazy" alt="Warm bedroom interior with understated furniture"/></div></section>
      <section className="promise"><p className="eyebrow">The Furniture Worlds experience</p><h2>Good choices start<br/>with good guidance.</h2><div className="promise-list"><span>Furniture variety</span><span>Thoughtful designs</span><span>Customer assistance</span><span>Showroom experience</span><span>Customization discussions</span></div></section>
      <section className="showroom" id="showroom"><div className="showroom-image"><img src="/images/fw-showroom.webp" width="1200" height="900" loading="lazy" alt="Furniture showroom with a welcoming selection of home furnishings"/></div><div className="showroom-copy"><p className="eyebrow">Come see us</p><h2>Find us in<br/>Giridih.</h2><address>Gondlitand, Near Genius Public School,<br/>Shaharpura, Jamua, Giridih,<br/>Jharkhand, India.</address><div className="showroom-actions"><a className="button button-dark" href="https://maps.google.com/?q=Gondlitand%2C+Near+Genius+Public+School%2C+Shaharpura%2C+Jamua%2C+Giridih%2C+Jharkhand" target="_blank" rel="noreferrer">Get directions ↗</a><a className="text-link" href={wa}>WhatsApp enquiry ↗</a></div></div></section>
    </main>
    <footer className="footer"><PhotoCredits className="photo-credits" /><div className="footer-top"><div><Brand/><p>Furniture for living, gathering<br/>and making a place your own.</p></div><div className="footer-links"><div><strong>Explore</strong><Link to="/living-room">Living room</Link><Link to="/bedroom">Bedroom</Link><Link to="/dining-room">Dining room</Link><Link to="/office-furniture">Office furniture</Link></div><div><strong>Visit & connect</strong><a href="#showroom">Showroom</a><a href={wa}>WhatsApp: +91 97713 35634</a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a></div></div></div><div className="footer-bottom"><span>© Furniture Worlds</span><span>Gondlitand · Jamua · Jharkhand</span></div></footer>
    <nav aria-label="Quick enquiry"><a className="floating-wa" href={wa} aria-label="Enquire with Furniture Worlds on WhatsApp">WhatsApp <span>↗</span></a></nav>
  </>
}
