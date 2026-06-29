import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaReact, FaNodeJs, FaGitAlt,  } from "react-icons/fa";
import { SiMysql, SiJavascript, SiHtml5, SiCss3, SiPostgresql, SiMongodb } from "react-icons/si";
import githubLogo from "../assets/logos/github.png";
import restapiLogo from "../assets/logos/restapi.png";
import vscodeLogo from "../assets/logos/vscode.webp";
import tailwindLogo from "../assets/logos/tailwind.png"
import SpringBootLogo from "../assets/logos/SpringBootlogo.jpeg"; 
import MachineLearningLogo from "../assets/logos/ml-logo.png"; 
import DeepLearningLogo from "../assets/logos/dl-logo.png";
import ComputerVisionLogo from "../assets/logos/cv-logo.png";
import NLPLogo from "../assets/logos/nlp-logo.jpeg";
import dockerLogo from "../assets/logos/docker.png";
import netlifyLogo from "../assets/logos/netlify.png";
import jwtLogo from "../assets/logos/jwtlogo.png";
const skillsData = {
  Frontend: [
    { name: "React", icon: <FaReact className="icon react"/> },
    { name: "TailwindCSS", icon: <img src={tailwindLogo} alt="Tailwind" className="custom-icon" />},
    { name: "JavaScript", icon: <SiJavascript className="icon js"/> },
    { name: "HTML5", icon: <SiHtml5 className="icon html"/> },
    { name: "CSS3", icon: <SiCss3 className="icon css"/> },
  ],
  Backend: [
    { name: "Node.js", icon: <FaNodeJs className="icon node"/> },
    { name: "SpringBoot", icon: <img src={SpringBootLogo} alt="SpringBoot" className="custom-icon" /> },
    { name: "REST APIs", icon: <img src={restapiLogo} alt="REST API" className="custom-icon" /> },
    { name: "JWT Authentication", icon: <img src={jwtLogo} alt="JWT Authentication" className="custom-icon" /> },
  ],
  Databases: [
    { name: "MySQL", icon: <SiMysql className="icon mysql"/> },
    { name: "PostgreSQL", icon: <SiPostgresql className="icon postgresql"/> },
    { name: "MongoDB", icon: <SiMongodb className="icon mongodb"/> },
  ],
  AI_ML: [
    { name: "Machine Learning", icon: <img src={MachineLearningLogo} alt="Machine Learning" className="custom-icon" /> },
    { name: "Deep Learning (CNNs)", icon: <img src={DeepLearningLogo} alt="Deep Learning" className="custom-icon" /> },
    { name: "Computer Vision", icon: <img src={ComputerVisionLogo} alt="Computer Vision" className="custom-icon" /> },
    { name: "Natural Language Processing", icon: <img src={NLPLogo} alt="Natural Language Processing" className="custom-icon" /> },
  ],
  Tools: [
    { name: "Git", icon: <FaGitAlt className="icon git"/> },
    { name: "GitHub", icon: <img src={githubLogo} alt="Github" className="custom-icon" /> },
    { name: "VS Code", icon: <img src={vscodeLogo} alt="VS Code" className="custom-icon" /> },
    { name: "Docker", icon: <img src={dockerLogo} alt="Docker" className="custom-icon" /> },
    { name: "Netlify", icon: <img src={netlifyLogo} alt="Netlify" className="custom-icon" /> },
  ],
  
};

const categories = Object.keys(skillsData);

function Skills() {
  const [activeTab, setActiveTab] = useState("Frontend");

  return (
    <section className="skills-section">
      <div className="skills-container">
        <h1 className="skills-title">Core Skills</h1>

        <div className="tabs">
          {categories.map((category) => (
            <button
              key={category}
              className={`tab-button ${activeTab === category ? "active" : ""}`}
              onClick={() => setActiveTab(category)}
            >
              {category.replace("_", "/")}
            </button>
          ))}
        </div>

        <div className="skills-grid-wrapper">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab} 
              className="skills-grid"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            >
              {skillsData[activeTab].map((skill, index) => (
                <div className="skill-item" key={index}>
                  <div className="icon">{skill.icon}</div>
                  <span className="skill-name">{skill.name}</span>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default Skills;


