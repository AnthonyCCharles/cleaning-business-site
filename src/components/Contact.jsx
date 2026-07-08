import { useState } from "react";
import { BUSINESS, SERVICE_OPTIONS } from "../siteData";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: SERVICE_OPTIONS[0],
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = `Quote request: ${form.service}`;
    const body =
      `Name: ${form.name}\n` +
      `Email: ${form.email}\n` +
      `Phone: ${form.phone}\n` +
      `Service: ${form.service}\n\n` +
      `${form.message}`;
    window.location.href = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container contact-inner">
        <div className="contact-info">
          <span className="eyebrow">Get In Touch</span>
          <h2>Ready for a spotless space?</h2>
          <p>
            Request a free, no-obligation quote for your home, business, or upcoming event. We
            typically respond within one business day.
          </p>

          <ul className="contact-details">
            <li>
              <span className="contact-icon">📞</span>
              <div>
                <strong>Call or text</strong>
                <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
              </div>
            </li>
            <li>
              <span className="contact-icon">✉️</span>
              <div>
                <strong>Email</strong>
                <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
              </div>
            </li>
            <li>
              <span className="contact-icon">📍</span>
              <div>
                <strong>Service Area</strong>
                <span>{BUSINESS.serviceArea}</span>
              </div>
            </li>
          </ul>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label>
              Name
              <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Your name" />
            </label>
            <label>
              Phone
              <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="(555) 000-0000" />
            </label>
          </div>

          <label>
            Email
            <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" />
          </label>

          <label>
            Service Needed
            <select name="service" value={form.service} onChange={handleChange}>
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label>
            Message
            <textarea
              name="message"
              rows="4"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us about your space and what you need cleaned..."
            />
          </label>

          <button type="submit" className="btn btn-primary form-submit">
            Send Request
          </button>

          {sent && <p className="form-note">Your email app should open shortly — thanks for reaching out!</p>}
        </form>
      </div>
    </section>
  );
}
