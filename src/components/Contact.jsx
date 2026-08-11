import { AboutContent } from "../data/contents";
import "./Contact.css";

function Contact() {
  return (
    <section id="contact" className="section">
      {/* Decorative Blob */}
      <div className="contact-blob"></div>

      <div className="container">
        <div className="section-header">
          <h2>Get In Touch</h2>
          <p>Have an interesting project or career opportunity? Let's connect.</p>
        </div>

        <div className="contact-centered-container">
          <p className="contact-tagline-centered">
            I am currently open to new roles and collaborative projects. Reach out directly through any of the channels below, and I will get back to you promptly.
          </p>

          <div className="contact-cards-grid">
            <a href={`mailto:${AboutContent.email}`} className="contact-card-link glass-card">
              <span className="contact-card-icon">✉️</span>
              <span className="contact-card-label">Email</span>
              <span className="contact-card-value">{AboutContent.email}</span>
            </a>

            <a href={`tel:${AboutContent.phone}`} className="contact-card-link glass-card">
              <span className="contact-card-icon">📞</span>
              <span className="contact-card-label">Phone</span>
              <span className="contact-card-value">{AboutContent.phone}</span>
            </a>

            <a href={AboutContent.linkedin} target="_blank" rel="noopener noreferrer" className="contact-card-link glass-card">
              <span className="contact-card-icon">💼</span>
              <span className="contact-card-label">LinkedIn</span>
              <span className="contact-card-value">Abhishek Binoy</span>
            </a>

            <a href={AboutContent.github} target="_blank" rel="noopener noreferrer" className="contact-card-link glass-card">
              <span className="contact-card-icon">🐙</span>
              <span className="contact-card-label">GitHub</span>
              <span className="contact-card-value">Abhishek-Binoy-zaaq</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
