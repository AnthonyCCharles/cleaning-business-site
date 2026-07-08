import { WHY_US } from "../siteData";

export default function WhyUs() {
  return (
    <section id="why-us" className="section section-alt">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Why Choose Us</span>
          <h2>Cleaning you can count on</h2>
          <p>We treat every home, office, and venue like it's our own.</p>
        </div>

        <div className="why-grid">
          {WHY_US.map((item) => (
            <div className="why-card" key={item.title}>
              <span className="why-icon">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
