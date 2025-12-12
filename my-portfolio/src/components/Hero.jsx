"use client";
import { ReactTyped } from "react-typed";
import styles from "./Hero.module.css";

function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.content}>
        <h1>
          Hi, I'm <span>Gopal Mahato</span>
        </h1>

        <h2>
          <ReactTyped
            strings={[
              "Full-Stack Developer",
              "React & Next.js Specialist",
              "Node.js | PostgreSQL | API Developer",
              "Linux & DevOps Learner",
              "Cloud & AI Era Enthusiast",
            ]}
            typeSpeed={50}
            backSpeed={30}
            backDelay={2000}
            loop
          />
        </h2>

        <p>
          Building fast, beautiful, and responsive web experiences with modern
          tools.
        </p>

        <div className={styles.buttons}>
          <a href="#projects" className={styles.btnPrimary}>
            View My Work
          </a>
          <a href="#contact" className={styles.btnSecondary}>
            Get In Touch
          </a>
          <a
            href="/resume.pdf"
            className={styles.btnResume}
            download="Gopal_Mahato_Resume.pdf"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
