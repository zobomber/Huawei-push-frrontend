import { NavLink, Outlet } from "react-router-dom";
import "./StudentLayout.css";

export default function StudentLayout() {
  
  const email = localStorage.getItem("authEmail");

  const handleLogout = () => {
    localStorage.removeItem("authEmail");
    window.location.href = "/login";
  }

  return (
    <div className="student-layout">

      <aside className="student-sidebar">
        <div className="student-logo">🎓 edusphere</div>

        <nav className="student-nav">
          <NavLink to="/student" end className="student-link">
            📅 Расписание
          </NavLink>

          <NavLink to="/student/grades" className="student-link">
            📊 Оценки
          </NavLink>

          <NavLink to="/student/assignments" className="student-link">
            📚 Задания
          </NavLink>

          
        </nav>

        <div className="student-profile">
          <div className="student-avatar">👤</div>
          <div className="student-info">
            <div className="student-email">{email}</div>
            <div className="student-role">Student</div>
            {/* <button onClick={handleLogout}>EXIT FROM ACCOUNT</button> */}
          </div>
        </div>
      </aside>

      <div className="student-main">

        <header className="student-header">
          <div className="student-title">Панель ученика</div>
          <div className="student-user">{email}</div>
        </header>

        <main className="student-content">
          <Outlet />
        </main>

      </div>
    </div>
  );
}