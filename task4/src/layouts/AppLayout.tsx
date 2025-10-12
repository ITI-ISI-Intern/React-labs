import { Outlet } from "react-router-dom";
export default function AppLayout() {
  return (
    <div className="container">
      <h2>Dashboard</h2>
      <Outlet />
    </div>
  );
}
