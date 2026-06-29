import { useEffect, useState, useRef } from "react";

function RheaAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "rhea", text: "Hey👋 I'm Rhea — your personal guide through Durga's portfolio! Ask me about skills, projects, or anything you are curious about." },
  ]);
  const [input, setInput] = useState("");

  const messagesEndRef = useRef(null);

  useEffect(() => {
    const handler = () => setIsOpen(true);
    window.addEventListener("openRhea", handler);
    return () => window.removeEventListener("openRhea", handler);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const responses = {
    who: "Durga is a passionate developer and learner.",
    age: "Durga is 21 years old.",
    dob: "Durga was born on 26th July 2005.",
    location: "Durga is located in Vijayawada, India.",
    hobbies: "Durga loves yoga, playing Badminton, and exploring new tech.",
    food: "Durga’s favorite food is biryani.",
    strengths: "Consistency, problem-solving, and creativity are Durga's strengths.",
    weakness: "Durga sometimes feels she isn’t progressing fast enough, but always bounces back.",
    

    skills: "Durga is skilled in C, Java, Python, SQL.",
    stack: "Her tech stack includes React, HTML, Node.js basics, CSS, AL/ML.",
    tools: "She often works with Git, GitHub, VS Code, and Figma",
    experience: "Raksha has interned as an AI Quant Research Intern at CiteSert (worked on stock data analysis, clustering, and LLM automation) and as an AI/ML Intern at Prodigal AI (focused on LLM deployment, RAG pipelines, and vector DBs).",
    education: "Durga completed her schooling at Narayana CBSE  School Nellore, and is currently pursuing a Bachelor's degree in Computer Science at KL University, Vijayawada.",
    certifications: "Durga has completed certifications in Mongodb and AdvancedRPA.",
    achievements: "Built multiple full-stack apps and a portfolio showcasing them.",
    goals: "Durga aspires to become a Software Developer and build innovative, user-centric tech solutions by seamlessly integrating AI/ML into their core functionality.",
    availability: "Currently exploring opportunities and open to collaborations.",
    zone: "Durga works in IST (Indian Standard Time).",
    projects: "Durga built NeuroScan AI (AI-Powered Brain Tumor Detection Platform), ScamRadar (Real-Time Phishing & Scam Detection System), Gruha Svaadh (Smart Home Services), Stock Trading Platform (Market Simulation & Trading Dashboard), and FreshCart Clone (Modern E-Commerce User Interface). 🚀 More projects are on the way!",
    website: "This website is Durga’s personal website.",
    source: "Durga plans to contribute to open source projects soon!",
    hire: "Durga builds practical full-stack apps with real backend logic, has worked with large datasets and focuses on writing clean, scalable code. You can explore her projects to see more.",
    internship: "Durga is currently looking for Software Development or Frontend/Full-Stack internship opportunities for Summer 2026. You can reach her via LinkedIn or email.",
    why: "Durga focuses on building real-world full-stack apps with backend APIs, databases, and automation pipelines rather than just UI projects.",
    candidate: "Durga is a motivated developer focused on AI/ML and full-stack development with hands-on project experience.",
    strength: "Durga’s biggest strengths are consistency, practical problem-solving, and building complete working applications.",
    job: "Durga is open to internship and entry-level developer roles where she can work on backend & Frontend systems, APIs, and real applications.",
    opportunity: "Durga is actively exploring software development internship opportunities.",
    team: "Durga enjoys collaborative environments and learning through real project work.",
    work: "Durga prefers hands-on project-based learning and building real applications.",
    learning: "Durga believes in learning by building practical systems rather than only studying theory.",
    available: "Durga is currently available for internships, collaborations, and developer opportunities.",
    

    contact: "You can contact Durga via email: sree70075@gmail.com",
    email: "sree70075@gmail.com",
    github: "Durga’s GitHub: https://github.com/Durga7007",
    linkedin: "Durga’s LinkedIn: https://www.linkedin.com/in/durgasree-avvaru-406934341/",
    leetcode: "Durga’s LeetCode: https://leetcode.com/u/k2300031591/",

    hello: "Hey there! 😊",
    hi: "Hi! How can I help you today?",
    about: "Durga is a developer who enjoys building projects and learning new skills.",
    thanks: "You're welcome! 🤍",
    bye: "Goodbye! Have a wonderful day!",

    color: "Durga’s favorite color is White 🤍.",
    motto: "Her motto is: Keep learning, keep building.",
    rhea: "Rhea is Durga’s personal portfolio assistant, here to answer your questions 😉",
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    const lower = input.toLowerCase();
    let reply =
      Object.keys(responses).find((k) => lower.includes(k)) &&
      responses[Object.keys(responses).find((k) => lower.includes(k)) || ""];

    if (!reply)
      reply =
        "That’s a good question 🙂 I may not have that info yet, but I can help you explore Durga’s projects, skills, experience, or contact details.";

    setMessages((prev) => [...prev, { sender: "rhea", text: reply }]);
    setInput("");
  };

  return (
    <>
      <div className="rhea-floating-bubble" onClick={() => setIsOpen(!isOpen)}>
        <div className="rhea-text">
          Hi! I’m Rhea
          <br />— Durga’s digital brain.
        </div>
        <img src="rhea.png" alt="Rhea" className="rhea-avatar" />
      </div>

      {isOpen && (
        <div className="rhea-chatbox">
          <div className="rhea-header">
            <span>Rhea 🤖</span>
            <button onClick={() => setIsOpen(false)}>✕</button>
          </div>
          <div className="rhea-messages">
            {messages.map((m, i) => (
              <div key={i} className={`msg ${m.sender}`}>
                {m.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <div className="rhea-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type here..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage}>➤</button>
          </div>
        </div>
      )}
    </>
  );
}

export default RheaAssistant;
