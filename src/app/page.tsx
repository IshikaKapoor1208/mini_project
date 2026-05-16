import Image from "next/image";

const products = [
  {
    name: "Mango's",
    image: "/mango.jpeg",
    copy: "Alphonso & other premium varieties, sourced from the best farms.",
  },
  {
    name: "Cashew",
    image: "/cashew.jpeg",
    copy: "High-quality cashews, processed with care for rich taste.",
  },
  {
    name: "Turmeric",
    image: "/turmeric.jpeg",
    copy: "Pure, bold, and aromatic turmeric with high curcumin content.",
  },
  {
    name: "Kokam",
    image: "/kokam.jpeg",
    copy: "Natural kokam with rich flavor and refreshing goodness.",
  },
];

const stats = [
  {
    icon: "/icon1.png",
    value: "25+",
    label: "Countries Served",
    copy: "Global reach across Asia, Europe, Middle East & more.",
  },
  {
    icon: "/icon2.png",
    value: "100%",
    label: "Quality Assured",
    copy: "Strict quality checks from farm to final delivery.",
  },
  {
    icon: "/icon3.png",
    value: "500+",
    label: "Trusted Farmers",
    copy: "Strong sourcing network across India.",
  },
  {
    icon: "/icon4.png",
    value: "98%",
    label: "On-Time Delivery",
    copy: "Reliable logistics and supply chain excellence.",
  },
];

const quickLinks = [
  { label: "Home", href: "#" },
  { label: "About Us", href: "#about" },
  { label: "Our Products", href: "#products" },
  { label: "Export Process", href: "#process" },
  { label: "Contact Us", href: "#contact" },
];

const footerProducts = [
  { name: "Mango's", image: "/mango.jpeg" },
  { name: "Cashew", image: "/cashew.jpeg" },
  { name: "Turmeric", image: "/turmeric.jpeg" },
  { name: "Kokam", image: "/kokam.jpeg" },
];

const assurances = [
  {
    icon: "leaf",
    title: "100% Natural",
    copy: "Pure & authentic products",
  },
  {
    icon: "shield",
    title: "Quality Assured",
    copy: "Strict quality checks",
  },
  {
    icon: "box",
    title: "Safe Packaging",
    copy: "Hygienic & secure packing",
  },
  {
    icon: "truck",
    title: "Global Delivery",
    copy: "On-time worldwide shipping",
  },
];

export default function Home() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="brand" href="#" aria-label="Maa Kamakhya Exports LLP">
          <span className="brand-logo" aria-hidden="true">
            <Image src="/logo.jpeg" alt="" width={120} height={120} priority />
          </span>
          <span className="brand-copy">
            <strong>Maa Kamakhya</strong>
            <small>Exports LLP</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a className="active" href="#">
            Home
          </a>
          <a href="#about">About</a>
          <a href="#products">Products</a>
          <a href="#process">Export Process</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="quote-button" href="#contact">
          Get a Quote <span aria-hidden="true">&rarr;</span>
        </a>
      </header>

      <section className="hero">
        <Image
          className="hero-image"
          src="/hero.png"
          alt="Premium Indian mangoes, cashews, turmeric, and kokam prepared for export"
          fill
          sizes="100vw"
          priority
        />
        <div className="hero-content">
          <p className="eyebrow">Nature&apos;s Finest, From India To The World</p>
          <h1>
            Premium Indian Products.
            <span>Exported Worldwide.</span>
          </h1>
          <p className="hero-copy">
            Trusted sourcing, uncompromising quality, and reliable global
            delivery - bringing the best of India to your market.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#products">
              Explore Our Products <span aria-hidden="true">&rarr;</span>
            </a>
            <a className="secondary-button" href="#contact">
              Request a Quote
            </a>
          </div>
        </div>
      </section>

      <section className="products-section" id="products">
        <div className="products-title">
          <h2>Our Premium Products</h2>
          <span aria-hidden="true">⌁</span>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.name}>
              <Image
                src={product.image}
                alt={product.name}
                width={420}
                height={290}
                className="product-image"
              />
              <h3>{product.name}</h3>
              <p>{product.copy}</p>
              <a href="#contact">
                Learn More <span aria-hidden="true">&rarr;</span>
              </a>
            </article>
          ))}
        </div>

        <div className="stats-panel" aria-label="Export highlights">
          {stats.map((item) => (
            <div className="stat-card" key={item.label}>
              <div className="stat-heading">
                <span className="stat-icon" aria-hidden="true">
                  <Image src={item.icon} alt="" width={56} height={56} />
                </span>
                <div>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              </div>
              <p>{item.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="story-section" id="about">
        <Image
          className="story-image"
          src="/second.png"
          alt="Kamakhya temple and mangoes representing the brand story"
          fill
          sizes="100vw"
        />
        <div className="story-content">
          <p className="eyebrow story-eyebrow">Our Story</p>
          <h2>
            Inspired by Faith.
            <span>Driven by Purpose.</span>
          </h2>
          <p>
            The name &quot;Kamakhya&quot; is inspired by Maa Kamakhya - a symbol of divine
            energy, strength and abundance.
          </p>
          <p>
            Our journey began with a meaningful meeting near the historic
            Kamakhya Temple in Assam, where we envisioned building a business
            rooted in trust, quality and global impact.
          </p>
          <p>
            Today, Maa Kamakhya Exports LLP carries that spirit forward,
            connecting Indian farms to the world with premium mangoes and a
            promise of excellence.
          </p>
          <a className="primary-button" href="#contact" id="contact">
            Know More About Us <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <section className="closing-cta" aria-labelledby="closing-title">
          <Image
            className="closing-image"
            src="/hero.png"
            alt="Fresh mangoes and premium Indian export products"
            fill
            sizes="100vw"
          />
          <div className="closing-copy">
            <p className="eyebrow">Let&apos;s Grow Together</p>
            <h2 id="closing-title">
              Ready to Import
              <span>Premium Indian Products?</span>
            </h2>
            <p>
              Partner with Maa Kamakhya Exports LLP for reliable supply,
              premium quality, and world-class service.
            </p>
          </div>
          <div className="closing-actions">
            <a className="primary-button" href="mailto:info@maakamakhyaexports.com">
              Get a Quote <span aria-hidden="true">&rarr;</span>
            </a>
            <a className="secondary-button contact-button" href="tel:+911234567890">
              Talk to Our Team <span aria-hidden="true">⌕</span>
            </a>
          </div>
        </section>

        <section className="footer-main" aria-label="Footer">
          <div className="footer-brand">
            <a className="brand footer-logo" href="#" aria-label="Maa Kamakhya Exports LLP">
              <span className="brand-logo" aria-hidden="true">
                <Image src="/logo.jpeg" alt="" width={120} height={120} />
              </span>
              <span className="brand-copy">
                <strong>Maa Kamakhya</strong>
                <small>Exports LLP</small>
              </span>
            </a>
            <p>
              Bringing the finest of India to the world. We export premium
              mangoes, cashew, turmeric, kokam and more with quality you can
              trust.
            </p>
            <div className="social-links" aria-label="Social links">
              <a href="#" aria-label="Facebook">f</a>
              <a href="#" aria-label="LinkedIn">in</a>
              <a href="#" aria-label="Instagram">◎</a>
              <a href="mailto:info@maakamakhyaexports.com" aria-label="Email">✉</a>
            </div>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>
            <ul>
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>
                    {link.label} <span aria-hidden="true">&rsaquo;</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column products-links">
            <h3>Our Products</h3>
            <ul>
              {footerProducts.map((product) => (
                <li key={product.name}>
                  <a href="#products">
                    <Image
                      src={product.image}
                      alt=""
                      width={46}
                      height={46}
                      aria-hidden="true"
                    />
                    {product.name}
                    <span aria-hidden="true">&rarr;</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column contact-list">
            <h3>Contact Us</h3>
            <ul>
              <li>
                <span className="contact-icon" aria-hidden="true">⌖</span>
                <span>
                  Maa Kamakhya Exports LLP
                  <br />
                  Guwahati, Assam 781xxx
                  <br />
                  India
                </span>
              </li>
              <li>
                <span className="contact-icon" aria-hidden="true">☏</span>
                <a href="tel:+911234567890">+91 12345 67890</a>
              </li>
              <li>
                <span className="contact-icon" aria-hidden="true">✉</span>
                <a href="mailto:info@maakamakhyaexports.com">
                  info@maakamakhyaexports.com
                </a>
              </li>
              <li>
                <span className="contact-icon" aria-hidden="true">◎</span>
                <a href="https://www.maakamakhyaexports.com">
                  www.maakamakhyaexports.com
                </a>
              </li>
            </ul>
          </div>
        </section>

        <section className="assurance-row" aria-label="Export assurances">
          {assurances.map((item) => (
            <div className="assurance-item" key={item.title}>
              <span className={`assurance-icon ${item.icon}`} aria-hidden="true" />
              <span>
                <strong>{item.title}</strong>
                <small>{item.copy}</small>
              </span>
            </div>
          ))}
        </section>

        <div className="footer-bottom">
          <p>© 2024 Maa Kamakhya Exports LLP. All Rights Reserved.</p>
          <nav aria-label="Legal links">
            <a href="#">Privacy Policy</a>
            <span aria-hidden="true">|</span>
            <a href="#">Terms &amp; Conditions</a>
          </nav>
        </div>

        <button className="message-float" type="button" aria-label="Message us">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 6.8C5 5.25 6.25 4 7.8 4h8.4C17.75 4 19 5.25 19 6.8v5.4c0 1.55-1.25 2.8-2.8 2.8h-4.9l-4.7 3.2v-3.45A2.8 2.8 0 0 1 5 12.2V6.8Z" />
            <path d="M8.4 8.6h7.2M8.4 11.3h4.8" />
          </svg>
        </button>
      </footer>
    </main>
  );
}
