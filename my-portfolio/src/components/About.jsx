import styles from "./About.module.css";

function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={styles.container}>
        <h2>About Me</h2>
        <div className={styles.content}>
          <div className={styles.text}>
            <p>
              Hey! I'm passionate developler currently mastering React on Arch
              Linux. I love clean code, open-source, and building things that
              live on the web.
            </p>
            <p>
              When I'm not Programming, you can find me tweaking my riced i3wm
              setup, exploring new packages on the AUR, or drinking way to much
              coffee.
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
                src="src/profile.jpg"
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
