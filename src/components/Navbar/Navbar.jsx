import styles from './Navbar.module.css'

export default function Navbar() {
  return (
    <header className={styles.nav}>
      <div className={styles.brand}>MyPortfolio</div>
      <nav>
        <a href="#skills">Skills</a>
        <a href="#work">Portfolio</a>
        <a href="#stats">Stats</a>
      </nav>
    </header>
  )
}
