import React, { useRef } from "react";
import { motion } from "framer-motion";

function Experience() {
  const experiences = [
    {
      id: 1,
      date: "April 2025 – June 2025",
      
      company: "EduSkills Foundation",
      points: [
        
        "Automated data processing workflows using Python, reducing manual effort by 30% and improving operational efficiency.",
        "Developed predictive machine learning models that enhanced forecasting accuracy by 15%.",
        "Optimized deployment pipelines for AI-powered applications, improving scalability and production readiness.",
        "Worked on real-world AI solutions involving data analytics, automation, and model deployment.",
        "Collaborated in a team environment to deliver data-driven solutions and technical documentation."
      ],
      stack: "Python, Machine Learning, Data Analytics, Predictive Modeling, Git, AI Deployment"
    },
    {
      id: 2,
      date: "June 2024 – July 2024",
      
      company: "Cisco Networking Academy",
      points: [
        "Completed Networking Essentials, Cybersecurity Essentials, and Introduction to Packet Tracer certifications.",
        "Designed and simulated network infrastructures using Cisco Packet Tracer.",
        "Developed practical understanding of network protocols, IP addressing, routing, and switching technologies."
      ],
      stack: "Cisco Packet Tracer, Networking, Cybersecurity, Network Design, IP Addressing"
    }
  ];

  const timelineRef = useRef(null);

  React.useEffect(() => {
    const handleScroll = () => {
      if (!timelineRef.current) return;

      const sectionTop = timelineRef.current.offsetTop;
      const sectionHeight = timelineRef.current.offsetHeight;
      const scrollY = window.scrollY + window.innerHeight * 0.7;

      if (scrollY > sectionTop) {
        const progress = Math.min(
          ((scrollY - sectionTop) / sectionHeight) * 100,
          100
        );
        timelineRef.current.style.setProperty("--line-height", `${progress}%`);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="outer-exp">
      <section className="experience-section">
      <h1 className="experience-title">Experience</h1>

      <div className="timeline" ref={timelineRef}>
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.id}
            className="timeline-item"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
              delay: index * 0.2,
            }}
            viewport={{ once: false, amount: 0.2 }}
          >
            <div className="timeline-dot"></div>

            <motion.div
              className="timeline-content"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
                delay: 0.2,
              }}
              viewport={{ once: false, amount: 0.3 }}
            >
              <span className="timeline-date">{exp.date}</span>
              <h3 className="timeline-role">{exp.role}</h3>
              <h4 className="timeline-company">{exp.company}</h4>
              <ul>
                {exp.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
              <p className="timeline-stack">Stack: {exp.stack}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
    </section>
  );
}

export default Experience;
