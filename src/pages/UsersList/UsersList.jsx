import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './UsersList.module.css';

function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUsers() {
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      const data = await res.json();
      setUsers(data);
      setLoading(false);
    }

    fetchUsers();
  }, []);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Список пользователей</h2>
      {loading ? (
        <p>Загрузка...</p>
      ) : (
        <div className={styles.grid}>
          {users.map(user => (
            <div key={user.id} className={styles.card}>
              <div className={styles.name}>{user.name}</div>
              <Link to={`/users/${user.id}`} className={styles.button}>
                Подробнее
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UsersList;
