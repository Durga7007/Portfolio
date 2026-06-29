import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { motion, AnimatePresence } from "framer-motion";
import ProjectCard from "./ProjectCard.jsx";

const projectsData = [
  {
    title: "NeuroScan AI",
    description: "AI-Powered Brain Tumor Detection Platform. Built a deep learning-powered medical imaging application that analyzes MRI scans and detects brain tumors with high accuracy. Designed to demonstrate the potential of AI in healthcare diagnostics through real-time predictions and an intuitive user experience."
,
    image: "/neuro ai.png",
    tech: ["React.js", "FastAPI", " Python", "TensorFlow", "DenseNet121", "Computer Vision"],
    links: {
      github: "https://github.com/Durga7007/NeuroScan-AI",
      demo: "https://neuro-scan-ai.netlify.app/"
    }
  },
  {
    title: "ScamRadar",
    description: "Real-Time Phishing & Scam Detection System. An intelligent cybersecurity platform that uses NLP and machine learning to identify suspicious URLs, phishing attempts, and online scams. Built to help users stay protected from digital fraud.",
    image: "/scam radar.png",
    tech: ["TypeScript", " React", "Python", "Scikit-Learn ", "FastAPI"],
    links: {
      github: "https://github.com/Durga7007/scam-radar",
      demo: "https://scam-radar.lovable.app/"
    }
  },
  {
    title: "Gruhasvaadh",
    description: "A full-stack service booking platform connecting users with trusted home service providers. Built with scalability and maintainability in mind, featuring modular architecture and efficient request handling.Implemented automated build, testing, and deployment workflows for the Gruha Svaadh application to streamline development and release cycles.",
    image: "/gruhasvaadh.png",
    tech: ["React.js", "Node.js", "FastAPI", "MongoDB ", "JavaScript"],
    links: {
      github: "https://github.com/Durga7007/GruhaSvaadh/tree/main/GruhaSvaadh-master",
      
    }
  },
  {
    title: "Stock Trading Platform",
    description: "Developed a web-based stock trading application focused on market tracking, portfolio management, and investment insights.",
    image: "/stockmarket.png",
    tech: ["JavaScript", "React", "APIs", "CSS"],
    links: {
      github: "https://github.com/Durga7007/StockTrading",
      
    }
  },
  {
    title: "FreshCart Clone",
    description: "Modern E-Commerce User Interface. Developed a responsive e-commerce frontend inspired by modern online shopping platforms to strengthen skills in component-based architecture, UI design, and frontend development best practices.",
    image: "/freshcart.png",
    tech: ["React.js", "HTML5", "JavaScript", "CSS3", "Responsive Design"],
    links: {
      github: "https://github.com/Durga7007/FreshCart-Frontend",
      
    }
  },
  {
    title: "More Projects Coming Soon",
    description: "Stay tuned! Exciting new projects are currently in development and will be added here shortly.",
    image: "/loading.jpg",  
    tech: ["Loading...", "Updating...", "Incoming..."],
    links: {
      github: "#",
      demo: "#"
    }
  },
];

function Projects({id}){ 
    return(
        <section id={id} className="projects-section">
            <div className="projects-container">
                <p className="projects-title">Projects</p>

                <Swiper
                  modules={[Navigation, Pagination]}
                  navigation
                  pagination={{ clickable: true }}
                  spaceBetween={40}
                  slidesPerView={1}
                  loop={true}
                >
                  {projectsData.map((project, index) => (
                    <SwiperSlide key={index}>
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={project.title}  
                          initial={{ opacity: 0, y: 50 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -50 }}
                          transition={{ duration: 0.6, ease: "easeOut" }}
                        >
                          <ProjectCard project={project} />
                        </motion.div>
                      </AnimatePresence>
                    </SwiperSlide>
                  ))}
                </Swiper>
            </div>
        </section>
    ); 
} 
export default Projects;

