import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h2>Страница не найдена 😕</h2>
      <p>Такой путь не существует.</p>
      <Link to="/">← Вернуться на главную</Link>
    </div>
  );
}

export default NotFound;
