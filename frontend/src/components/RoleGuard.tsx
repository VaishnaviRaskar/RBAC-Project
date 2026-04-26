import { Navigate } from "react-router-dom";

export default function RoleGuard({ role, children }: any) {
  const userRole = localStorage.getItem("role");

  if (userRole !== role) {
    return <Navigate to="/dashboard" />;
  }

  return children;
}