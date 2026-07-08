import { TESTIMONIALS } from "../siteData";

export default function Testimonials() {
  return (
    <section className="section section-alt">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Testimonials</span>
          <h2>Loved by homeowners & businesses</h2>
          <p>Sample reviews — swap in your own once you start collecting them.</p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((t) => (
            <div className="testimonial-card" key={t.name}>
              <span className="testimonial-quote-mark" aria-hidden="true">
                "
              </span>
              <p>{t.quote}</p>
              <div className="testimonial-author">
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
