import styles from "./About.module.css";

function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <h2>About Me</h2>
        <div className={styles.content}>
          <div className={styles.text}>
            <p>
              Hi! I'm Gopal Mahato — a passionate developer who loves building
              fast, clean, and user-friendly applications. I’m currently
              mastering React, Next.js, Node.js, and PostgreSQL, and I enjoy
              working on projects that make me learn something new every day.
            </p>
            <p>
              I use Arch Linux as my main development system, and I’m always
              exploring tools, open-source projects, and modern web
              technologies. I also have growing interest in DevOps, cloud
              computing, and the AI era technologies that shape the future of
              software development.
            </p>
            <p>
              I believe in writing clean code, learning constantly, and building
              things that actually help people.
            </p>
            <div className={styles.skills}>
              <span>React</span>
              <span>JavaScript</span>
              <span>CSS</span>
              <span>Python</span>
              <span>C++</span>
              <span>Linux</span>
              <span>Git</span>
            </div>
          </div>

          <div className={styles.image}>
            <div className={styles.outerRing}>
              <img
                src="/profile.jpg"
                alt="Gopal Mahato"
                className={styles.profilePic}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
