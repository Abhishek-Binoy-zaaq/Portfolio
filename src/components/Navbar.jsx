import { useState, useEffect } from "react";
import "./Navbar.css";

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "projects", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="#home" className="navbar-brand" onClick={(e) => { e.preventDefault(); handleNavClick("home"); }}>
          <span className="logo-dot"></span>
          Abhishek Binoy
        </a>

        {/* Desktop Navigation Links */}
        <div className="navbar-links">
          {["About", "Skills", "Projects", "Contact"].map((item) => {
            const sectionId = item.toLowerCase();
            return (
              <a
                key={sectionId}
                href={`#${sectionId}`}
                className={`navbar-link ${activeSection === sectionId ? "active" : ""}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(sectionId);
                }}
              >
                {item}
              </a>
            );
          })}
        </div>

        {/* Mobile Hamburger Button */}
        <button
          className={`hamburger ${isMobileMenuOpen ? "open" : ""}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Drawer menu */}
      <div className={`mobile-menu ${isMobileMenuOpen ? "open" : ""}`}>
        {["About", "Skills", "Projects", "Contact"].map((item) => {
          const sectionId = item.toLowerCase();
          return (
            <a
              key={sectionId}
              href={`#${sectionId}`}
              className={`mobile-link ${activeSection === sectionId ? "active" : ""}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(sectionId);
              }}
            >
              {item}
            </a>
          );
        })}
      </div>
    </nav>
  );
}

export default Navbar;