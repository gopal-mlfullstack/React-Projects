import styles from "./Projects.module.css";

const projects = [
  {
    title: "Portfolio Page",
    decs: "Modern Portfolio Page using pure HTML CSS and JavaScript",
    tech: ["HTML", "CSS", "JavaScript"],
    live: "https://gopalmahatoportfolio.netlify.app/",
  },
  {
    title: "Movie Card UI",
    decs: "A modern card design built with HTML and CSS featuring clean layouts.",
    tech: ["HTML", "CSS"],
    live: "https://movieproductcard.netlify.app/",
  },
  {
    title: "Login Page",
    decs: "Secure, fast, and elegant login design built with pure CSS animations.",
    tech: ["HTML", "CSS"],
    live: "https://sampleanimatedloginpage.netlify.app/",
  },
];
function Projects() {
  return (
    <section id="projects" className={styles.projects}>
      <div className={styles.container}>
        <h2>My Projects</h2>
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.cardContent}>
                <h3>{project.title}</h3>
                <p>{project.decs}</p>
                <div className={styles.tech}>
                  {project.tech.map((t, i) => (
                    <span key={i}>{t}</span>
                  ))}
                </div>
                <div className={styles.links}>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noorpener noreferrer"
                  >
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
