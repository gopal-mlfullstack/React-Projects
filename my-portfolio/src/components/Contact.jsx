import styles from "./Contact.module.css";

function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <h2>Get In Touch</h2>
        <p>I'm currently open to new opportunities and collaborations!</p>
        <a href="mailto:gopalmahatoinfo@gmail.com" className={styles.email}>
          gopalmahatoinfo@gmail.com
        </a>
        <div className={styles.social}>
          <a
            href="https://github.com/gopal-mlfullstack"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://x.com/GopalMahat2026"
            target="_blank"
            rel="noopener noreferrer"
          >
            X
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
