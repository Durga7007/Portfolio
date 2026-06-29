import Lottie from "lottie-react";
import codingAnimation from "../assets/coding.json";

function About({id}) {
  return (
    <section id={id} className="about-section">
      
      <div className="about-container">
        <div className="about-content">
          <h1 className="about-title">// About Me</h1>
          
          Over the years, I've worked with modern web technologies, cloud platforms, and machine learning frameworks to create projects that bridge innovation with real-world impact.I'm constantly pushing myself to learn, build, and improve. <br></br>
          <br></br>
           I thrive on solving complex problems, transforming ideas into functional products, and exploring new technologies that shape the future. Beyond coding, I enjoy expanding my knowledge through hands-on experimentation and collaboration.<br></br>
          <br></br>
          When I’m not developing models or building applications, you’ll find me exploring emerging AI technologies, improving system performance, or experimenting with innovative ideas that push the boundaries of intelligent software. <br></br>
        </div>


        <div className="about-animation">
          <Lottie animationData={codingAnimation} loop={true} className="animation-lottie" />
        </div>
      </div>
    </section>
  );
}

export default About;


