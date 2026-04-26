import { useAuth } from "../context/AuthContext";
import AdminCard from "../components/AdminCard";
import UserCard from "../components/UserCard";

export default function Dashboard() {
  const auth = useAuth();

  return (
    <div className="dashboard fade-in">
      <h1>Dashboard</h1>
      <p>Role: {auth.role}</p>

      {auth.role === "USER" && <UserCard />}
      {auth.role === "ADMIN" && <AdminCard />}

      <button onClick={auth.logout}>Logout</button>
    </div>
  );
}