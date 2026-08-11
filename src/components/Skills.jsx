import { useState } from "react";
import { skills } from "../data/skills";
import "./Skills.css";

const CUSTOM_ICONS = {
  responsive: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="custom-skill-svg">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
      <line x1="8" y1="21" x2="16" y2="21"></line>
      <line x1="12" y1="17" x2="12" y2="21"></line>
    </svg>
  ),
  api: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="custom-skill-svg">
      <line x1="22" y1="12" x2="16" y2="12"></line>
      <line x1="8" y1="12" x2="2" y2="12"></line>
      <rect x="8" y="8" width="8" height="8" rx="1"></rect>
      <path d="M12 2v6"></path>
      <path d="M12 16v6"></path>
    </svg>
  ),
  lock: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="custom-skill-svg">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>
  )
};

function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Languages", "Frontend", "Backend", "Databases", "Tools & Frameworks"];

  const filteredSkills = activeCategory === "All" 
    ? skills 
    : skills.filter(skill => skill.category === activeCategory);

  const renderIcon = (iconSource) => {
    if (CUSTOM_ICONS[iconSource]) {
      return CUSTOM_ICONS[iconSource];
    }
    return <img src={iconSource} alt="" className="skill-icon-img" />;
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Skills & Expertise</h2>
          <p>Proficiencies and development technologies I utilize to build modern systems.</p>
        </div>

        {/* Tab Filters */}
        <div className="skills-tabs">
          {categories.map((category) => (
            <button
              key={category}
              className={`skills-tab-btn ${activeCategory === category ? "active" : ""}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {filteredSkills.map((skill) => (
            <div key={skill.id} className="skill-card glass-card">
              <div className="skill-icon-container">
                {renderIcon(skill.icon)}
              </div>
              <h3 className="skill-name">{skill.name}</h3>
              <span className="skill-category-badge">{skill.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
