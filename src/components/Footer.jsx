import { AboutContent } from "../data/contents";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <p className="copyright">
          © {currentYear} Abhishek Binoy. All rights reserved.
        </p>
        
        <div className="footer-links">
          <a href={AboutContent.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            LinkedIn
          </a>
          <span className="divider">•</span>
          <a href={AboutContent.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
