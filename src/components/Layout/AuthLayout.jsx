import { Outlet } from 'react-router-dom';
import styles from './AuthLayout.module.css';

function AuthLayout() {
  return (
    <div className={styles.wrapper}>
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}

export default AuthLayout;
