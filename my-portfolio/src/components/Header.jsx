import styles from "./Header.module.css";
function Header() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <h2>Gopal Mahato</h2>
        <ul>
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
