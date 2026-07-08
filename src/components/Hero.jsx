import { BUSINESS } from "../siteData";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-blob hero-blob-1" aria-hidden="true" />
      <div className="hero-blob hero-blob-2" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">{BUSINESS.serviceArea}</span>
          <h1>
            A spotless space for your <span className="highlight">home</span>,{" "}
            <span className="highlight">business</span> & <span className="highlight">next event</span>
          </h1>
          <p>{BUSINESS.tagline} Friendly, reliable, and fully insured cleaning crews ready when you need them.</p>
          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              Get a Free Quote
            </a>
            <a href={BUSINESS.phoneHref} className="btn btn-outline">
              📞 Call {BUSINESS.phone}
            </a>
          </div>
          <div className="hero-stats">
            <div>
              <strong>500+</strong>
              <span>Cleanings completed</span>
            </div>
            <div>
              <strong>4.9★</strong>
              <span>Average rating</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>Event turnaround</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">
            <span className="hero-card-icon">✨</span>
            <p>Same-day & after-hours availability for events and businesses</p>
          </div>
        </div>
      </div>
    </section>
  );
}
