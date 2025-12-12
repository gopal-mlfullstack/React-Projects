import { useState } from "react";
import styles from "./Header.module.css";
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <h2>Gopal Mahato</h2>

        {/* hamburger button */}
        <div className={styles.hamburger} onClick={() => setOpen(!open)}>
          <div className={open ? styles.bar1Active : styles.bar1}></div>
          <div className={open ? styles.bar2Active : styles.bar2}></div>
          <div className={open ? styles.bar3Active : styles.bar3}></div>
        </div>

        {/*  navigation links */}

        <ul className={`${styles.menu} ${open ? styles.menuOpen : ""}`}>
          <li>
            <a href="#home" onClick={() => setOpen(false)}>
              Home
            </a>
          </li>
          <li>
            <a href="#about" onClick={() => setOpen(false)}>
              About
            </a>
          </li>
          <li>
            <a href="#projects" onClick={() => setOpen(false)}>
              Projects
            </a>
          </li>
          <li>
            <a href="#contact" onClick={() => setOpen(false)}>
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
