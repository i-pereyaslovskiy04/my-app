import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import PublicLayout from '../components/Layout/PublicLayout';
import AuthLayout from '../components/Layout/AuthLayout';

// Pages
import Home from '../pages/Home/Home';
import UsersList from '../pages/UsersList/UsersList';
import UserDetails from '../pages/UserDetails/UserDetails';
import Login from '../pages/Login/Login';
import NotFound from '../pages/NotFound/NotFound';

// Guards
import PrivateRoute from './PrivateRoute';

function AppRoutes({ isAuthenticated }) {
  return (
    <Routes>
      {/* Публичные страницы */}
      <Route path="/" element={<PublicLayout />}>
        <Route index element={<Home />} />

        {/* Защищённые маршруты */}
        <Route element={<PrivateRoute isAuthenticated={isAuthenticated} />}>
          <Route path="users" element={<UsersList />} />
          <Route path="users/:id" element={<UserDetails />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>

      {/* Авторизация */}
      <Route path="/login" element={<AuthLayout />}>
        <Route index element={<Login />} />
      </Route>

      {/* Редирект на главную, если путь не найден */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
