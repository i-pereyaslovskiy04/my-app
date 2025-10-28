import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import styles from './Navbar.module.css';

function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className={styles.nav}>
      <div className={styles.left}>
        <NavLink to="/" className={styles.link}>Главная</NavLink>
        {isAuthenticated && <NavLink to="/users" className={styles.link}>Пользователи</NavLink>}
      </div>
      <div className={styles.right}>
        {isAuthenticated ? (
          <button onClick={handleLogout} className={styles.logout}>Выйти</button>
        ) : (
          <NavLink to="/login" className={styles.login}>Войти</NavLink>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
