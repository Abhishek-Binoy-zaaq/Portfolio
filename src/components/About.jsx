import { AboutContent, EducationContent, CertificationsContent } from "../data/contents";
import "./About.css";

function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2>About Me</h2>
          <p>My background, educational path, and professional certifications.</p>
        </div>

        <div className="about-grid">
          {/* Left Column: Bio & Info Cards */}
          <div className="about-info-column">
            <h3 className="column-title">Who I Am</h3>
            <p className="bio-text">{AboutContent.bio}</p>
            
            <div className="personal-details-grid">
              <div className="detail-card">
                <span className="detail-icon">📍</span>
                <div>
                  <h4>Location</h4>
                  <p>{AboutContent.location}</p>
                </div>
              </div>
              <div className="detail-card">
                <span className="detail-icon">📧</span>
                <div>
                  <h4>Email</h4>
                  <p>
                    <a href={`mailto:${AboutContent.email}`} className="hover-link">
                      {AboutContent.email}
                    </a>
                  </p>
                </div>
              </div>
              <div className="detail-card">
                <span className="detail-icon">📞</span>
                <div>
                  <h4>Phone</h4>
                  <p>
                    <a href={`tel:${AboutContent.phone}`} className="hover-link">
                      {AboutContent.phone}
                    </a>
                  </p>
                </div>
              </div>
              <div className="detail-card">
                <span className="detail-icon">💼</span>
                <div>
                  <h4>Professional Status</h4>
                  <p>Open to Roles</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Education & Certifications Timeline */}
          <div className="about-timeline-column">
            <h3 className="column-title">Education & Credentials</h3>
            
            <div className="timeline">
              {/* Education section */}
              {EducationContent.map((edu, idx) => (
                <div key={`edu-${idx}`} className="timeline-item">
                  <div className="timeline-marker edu-marker"></div>
                  <div className="timeline-content glass-card">
                    <span className="timeline-date">{edu.period}</span>
                    <h4 className="timeline-title">{edu.degree}</h4>
                    <h5 className="timeline-subtitle">{edu.institution}</h5>
                    <p className="timeline-details">{edu.details}</p>
                  </div>
                </div>
              ))}

              {/* Certifications section */}
              {CertificationsContent.map((cert, idx) => (
                <div key={`cert-${idx}`} className="timeline-item">
                  <div className="timeline-marker cert-marker"></div>
                  <div className="timeline-content glass-card">
                    <span className="timeline-date">{cert.date}</span>
                    <h4 className="timeline-title">{cert.title}</h4>
                    <h5 className="timeline-subtitle">{cert.issuer}</h5>
                    <p className="timeline-details">{cert.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
