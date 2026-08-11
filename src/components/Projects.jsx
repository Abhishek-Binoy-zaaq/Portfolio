import { ProjectsContent } from "../data/contents";
import "./Projects.css";

function Projects() {
  const renderProjectVisual = (projectId) => {
    if (projectId === "resume-builder") {
      return (
        <div className="project-visual-mock resume-visual">
          <div className="ats-header">
            <span>ATS Compatibility Scanner</span>
            <span className="dot-pulse"></span>
          </div>
          <div className="ats-score-box">
            <div className="score-ring">
              <span className="score-num">87%</span>
              <span className="score-label">MATCH</span>
            </div>
            <div className="score-stats">
              <div className="stat-line"><span>Keywords</span> <span className="green">+12</span></div>
              <div className="stat-line"><span>Formatting</span> <span className="green">Pass</span></div>
              <div className="stat-line"><span>Missing skills</span> <span className="cyan">FastAPI</span></div>
            </div>
          </div>
          <div className="ats-parser-code">
            <div className="parser-line">Extracting text using Gemini API...</div>
            <div className="parser-line highlight">Recommended: Add 'RESTful API' under Backend.</div>
          </div>
        </div>
      );
    }

    if (projectId === "emotion-recognition") {
      return (
        <div className="project-visual-mock emotion-visual">
          <div className="cam-header">
            <span>Live Stream: WebCam_0</span>
            <span className="rec-dot"></span>
          </div>
          <div className="cam-viewport">
            {/* SVG outline of face grid */}
            <svg viewBox="0 0 100 100" className="face-mesh">
              <ellipse cx="50" cy="50" rx="30" ry="38" fill="none" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="1" />
              <path d="M35 45 Q50 35 65 45" fill="none" stroke="rgba(56, 189, 248, 0.6)" strokeWidth="1.5" /> {/* Eyes line */}
              <circle cx="42" cy="46" r="3" fill="#38bdf8" />
              <circle cx="58" cy="46" r="3" fill="#38bdf8" />
              <path d="M50 48 V58 L47 58" fill="none" stroke="rgba(56, 189, 248, 0.6)" strokeWidth="1.5" /> {/* Nose */}
              <path d="M40 70 Q50 80 60 70" fill="none" stroke="#34d399" strokeWidth="2.5" /> {/* Smile */}
              {/* Scanning lines */}
              <line x1="15" y1="50" x2="85" y2="50" stroke="rgba(52, 211, 153, 0.5)" strokeWidth="1.5" className="scan-line" />
            </svg>
            <div className="emotion-overlay">
              <span className="emotion-name">HAPPY</span>
              <span className="emotion-confidence">96.8%</span>
            </div>
          </div>
          <div className="emotion-bars">
            <div className="bar-row">
              <span className="bar-lbl">Happy</span>
              <div className="bar-bg"><div className="bar-fill happy-fill"></div></div>
            </div>
            <div className="bar-row">
              <span className="bar-lbl">Neutral</span>
              <div className="bar-bg"><div className="bar-fill neutral-fill"></div></div>
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <h2>Key Projects</h2>
          <p>A showcase of systems I've engineered, illustrating full-stack implementation and AI integration.</p>
        </div>

        <div className="projects-list">
          {ProjectsContent.map((project, idx) => (
            <div 
              key={project.id} 
              className={`project-row ${idx % 2 === 1 ? "row-reverse" : ""}`}
            >
              {/* Left/Right Text Content */}
              <div className="project-text-card glass-card">
                <span className="project-subtitle-badge">{project.subtitle}</span>
                <h3 className="project-title">{project.title}</h3>
                
                <ul className="project-highlights">
                  {project.highlights.map((bullet, bulletIdx) => (
                    <li key={bulletIdx}>{bullet}</li>
                  ))}
                </ul>

                <div className="project-tech-tags">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>

              {/* Left/Right Visual Mockup */}
              <div className="project-visual-wrapper">
                {renderProjectVisual(project.id)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
