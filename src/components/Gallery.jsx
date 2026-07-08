import { GALLERY_ITEMS } from "../siteData";

export default function Gallery() {
  return (
    <section id="gallery" className="section">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Our Work</span>
          <h2>See the difference</h2>
          <p>Placeholder tiles — swap these for real before/after photos of your work.</p>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item) => (
            <div className="gallery-tile" key={item.label}>
              <span className="gallery-icon">{item.icon}</span>
              <span className="gallery-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
