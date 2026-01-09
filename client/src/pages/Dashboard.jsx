import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "../styles/Dashboard.css";
import StudentDashboard from "./StudentDashboard";
import TeacherDashboard from "./TeacherDashboard";

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="dashboard">
      <header>
        <h2>Welcome {user.role.toUpperCase()}</h2>
        <button onClick={logout}>Logout</button>
      </header>

      {user.role === "teacher" ? <TeacherDashboard /> : <StudentDashboard />}
    </div>
  );
}
