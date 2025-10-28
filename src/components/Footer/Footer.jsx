import styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} Мой проект на React</p>
    </footer>
  );
}

export default Footer;
