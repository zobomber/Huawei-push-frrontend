import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import "../styles/HomePage.css";

interface Props {
  children: ReactNode;
}

export default function TeacherLayout({ children }: Props) {
  const email = localStorage.getItem("authEmail");

  const handleLogout = () => {
    localStorage.removeItem("authEmail");
    window.location.href = "/login";
  }

  return (
    <div className="edusphere-shell">
      
      {/* SIDEBAR */}
      <aside className="edusphere-sidebar">

        <div className="edusphere-sidebar__logo">
          <div className="edusphere-logo-mark">e</div>

          <div className="edusphere-logo-text">
            <div className="edusphere-logo-title">edusphere</div>
            <div className="edusphere-logo-subtitle">
              школьная платформа
            </div>
          </div>
        </div>

        <div className="edusphere-sidebar__nav">

          <div>
            <div className="edusphere-sidebar__group-title">
              Главное
            </div>

            <Link to="/teacher" className="edusphere-sidebar__item">
              📊 Панель
            </Link>

            <Link to="/teacher/assignments" className="edusphere-sidebar__item">
              📚 Мои задания
            </Link>
          </div>

          <div>
            <div className="edusphere-sidebar__group-title">
              Общее
            </div>

            <Link to="/teacher/students" className="edusphere-sidebar__item">
              👨‍🎓 Ученики
            </Link>
          </div>

        </div>

        <div>
          <button className="edusphere-exit-account" onClick={handleLogout}>EXIT FROM ACCOUNT</button>
        </div> 

        <div className="profile">
          👤 {email}
        </div>

      </aside>

      {/* MAIN */}
      <div className="edusphere-main">

        {/* HEADER */}
        <div className="edusphere-topbar">

          <div>
            <h1 className="edusphere-topbar__title">
              Панель учителя
            </h1>

            <p className="edusphere-topbar__subtitle">
              Добро пожаловать в edusphere 👋
            </p>
          </div>

          <div className="edusphere-topbar__right">
            <div className="edusphere-avatar">
              {email?.[0]?.toUpperCase()}
            </div>
          </div>

        </div>

        {/* CONTENT */}
        <div className="content">
          {children}
        </div>

      </div>

    </div>
  );
}