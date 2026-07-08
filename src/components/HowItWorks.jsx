import { STEPS } from "../siteData";

export default function HowItWorks() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">How It Works</span>
          <h2>Booking is simple</h2>
          <p>Three easy steps to a cleaner space.</p>
        </div>

        <div className="steps-grid">
          {STEPS.map((step, index) => (
            <div className="step-card" key={step.number}>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
              {index < STEPS.length - 1 && <span className="step-arrow" aria-hidden="true">→</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
