import { Link } from "react-router-dom";
import styles from "./Home.module.css";


function Home() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Добро пожаловать 👋</h1>
      <p className={styles.subtitle}>Выберите раздел для просмотра:</p>
      <Link to="/users" className={styles.link}>Список пользователей</Link>
      <Link to="/about" className={styles.link}>О проекте</Link>
    </div>
  );
}

export default Home;
