import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import styles from "./UserDetails.module.css"; // 👈 импорт CSS-модуля

function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
      const data = await res.json();
      setUser(data);
      setLoading(false);
    }

    fetchUser();
  }, [id]);

  if (loading) return <p>Загрузка...</p>;
  if (!user) return <p>Пользователь не найден</p>;

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{user.name}</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Телефон:</strong> {user.phone}</p>
      <p><strong>Компания:</strong> {user.company.name}</p>
      <p><strong>Город:</strong> {user.address.city}</p>
      <Link to="/users" className={styles.backLink}>← Назад к списку</Link>
    </div>
  );
}

export default UserDetails;

