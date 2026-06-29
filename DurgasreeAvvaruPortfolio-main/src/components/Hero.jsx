import { motion } from "framer-motion";
import profile from "../assets/Durga.jpeg";

function Hero({id}) {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id={id}>
      <div className="details">
        <motion.div
          className="info-container"
          initial="hidden"
          animate="show"
          variants={container}
        >
          <motion.div variants={item}>
            <div className="hi">Hi, I'm</div>
            <p className="name">Durgasree Avvaru</p>
          </motion.div>

          <motion.div className="role" variants={item}>
            <p className="typing-text">Full-Stack Developer & AI/ML enthusiast </p>
          </motion.div>

          <motion.div className="social-links" variants={item}>
            <br />
            
            <div className="hero-buttons">
  <motion.a
    className="contact button"
    href="mailto:sree70075@gmail.com"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    <h5>Contact</h5>
  </motion.a>

  <motion.a
    className="projects button"
    href="#projects"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
  >
    <h5>Explore Projects</h5>
  </motion.a>
</div>

            <motion.div
              className="socials"
              variants={container}
              initial="hidden"
              animate="show"
            >
              {[
                {
                  icon: "fab fa-linkedin",
                  link: "https://www.linkedin.com/in/durgasree-avvaru-406934341/",
                },
                {
                  icon: "fab fa-github",
                  link: "https://github.com/Durga7007",
                },
                
                {
                  icon: "fa-solid fa-envelope",
                  link: "mailto:sree70075@gmail.com",
                },
              ].map((s, i) => (
                <motion.a
                  key={i}
                  href={s.link}
                  target="_blank"
                  rel="noreferrer"
                  className={s.icon}
                  variants={item}
                  whileHover={{ scale: 1.2 }}
                />
              ))}
            </motion.div>
          </motion.div>

          <motion.h3 className="quote" variants={item}>
            <em>If you never failed, You never tried anything new.</em>
          </motion.h3>
        </motion.div>

        <motion.div
          className="image-container"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="image"
            animate={{ y: [0, -2, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          >
            <img src={profile} className="fit-image" alt="Durgasree" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
