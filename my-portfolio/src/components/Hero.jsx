import styles from "./Hero.module.css";

function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.content}>
        <h1>
          Hi, I'm <span>Gopal Mahato</span>
        </h1>
        <p>Frontend Developer | React Enthusiast | Linux User 🐧</p>
        <button>Get in Touch</button>
      </div>
    </section>
  );
}
export default Hero;
