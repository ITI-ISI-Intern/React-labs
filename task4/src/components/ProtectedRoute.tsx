import { Navigate, Outlet } from 'react-router-dom';

const isLoggedIn = () => localStorage.getItem("isLoggedIn") === "true";

export default function ProtectedRoute() {
  return isLoggedIn() ? <Outlet /> : <Navigate to="/login" replace />;
}
