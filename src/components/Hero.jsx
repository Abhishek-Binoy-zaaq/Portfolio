import { HeroContent } from "../data/contents";
import "./Hero.css";

function Hero() {
  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="hero-section">
      {/* Background Decorative Blobs */}
      <div className="hero-blob blob-1"></div>
      <div className="hero-blob blob-2"></div>

      <div className="container hero-grid">
        <div className="hero-content-area">
          <div className="badge-container">
            <span className="badge">
              <span className="badge-pulse"></span>
              Available for Opportunities
            </span>
          </div>
          
          <h1 className="hero-title">
            Hi, I'm <span className="text-gradient-cyan-purple">{HeroContent.name}</span>
          </h1>
          
          <h2 className="hero-subtitle">
            {HeroContent.role}
          </h2>
          
          <p className="hero-summary">
            {HeroContent.summary}
          </p>
          
          <div className="hero-actions">
            <button 
              onClick={() => handleScrollTo("projects")} 
              className="btn-primary"
            >
              View Work
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
            <button 
              onClick={() => handleScrollTo("contact")} 
              className="btn-secondary"
            >
              Contact Me
            </button>
          </div>
        </div>

        {/* Abstract code visual card */}
        <div className="hero-visual-area">
          <div className="code-window">
            <div className="code-header">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
              <span className="code-tab">main.py</span>
            </div>
            <pre className="code-body">
              <code>
                <span className="keyword">from</span> fastapi <span className="keyword">import</span> FastAPI<br />
                <span className="keyword">from</span> pydantic <span className="keyword">import</span> BaseModel<br /><br />
                app = <span className="function">FastAPI</span>(title=<span className="string">"Abhishek's API"</span>)<br /><br />
                <span className="keyword">class</span> <span className="class-name">Developer</span>(<span className="type">BaseModel</span>):<br />
                &nbsp;&nbsp;&nbsp;&nbsp;name: <span className="type">str</span> = <span className="string">"Abhishek Binoy"</span><br />
                &nbsp;&nbsp;&nbsp;&nbsp;skills: <span className="type">list</span> = [<span className="string">"FastAPI"</span>, <span className="string">"React"</span>, <span className="string">"MERN"</span>]<br />
                &nbsp;&nbsp;&nbsp;&nbsp;focus: <span className="type">str</span> = <span className="string">"Scalable API Architectures"</span><br /><br />
                <span className="decorator">@app.get</span>(<span className="string">"/"</span>)<br />
                <span className="keyword">def</span> <span className="function">get_profile</span>():<br />
                &nbsp;&nbsp;&nbsp;&nbsp;<span className="keyword">return</span> <span className="class-name">Developer</span>().<span className="function">dict</span>()
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;