import { SERVICES } from "../siteData";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">What We Do</span>
          <h2>Cleaning services for every space</h2>
          <p>From everyday tidiness to post-party chaos, our crews are equipped to handle it all.</p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service) => (
            <div className="service-card" key={service.title}>
              <span className="service-icon">{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature) => (
                  <li key={feature}>
                    <span aria-hidden="true">✓</span> {feature}
                  </li>
                ))}
              </ul>
              <a href="#contact" className="service-link">
                Get a quote →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
