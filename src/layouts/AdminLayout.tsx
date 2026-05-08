import { useState } from "react";
import "./AdminLayout.css";

import ScheduleManager from "./admin/ScheduleManager";
import CreateClassForm from "./admin/CreateClassForm";
import CreateStudentForm from "./admin/CreateStudentForm";
import CreateTeacherForm from "./admin/CreateTeacherForm";
//import CreateAssignmentForm from "../components/CreateAssignmentForm";

type Section =
  | "none"
  | "student"
  | "teacher"
  | "schedule"
  | "assignment"
  | "class";

const AdminLayout = () => {
  const [activeSection, setActiveSection] = useState<Section>("none");

  const renderContent = () => {
    switch (activeSection) {
      case "schedule":
        return <ScheduleManager />;

    //   case "assignment":
    //     return <CreateAssignmentForm />;

      case "student":
        return <CreateStudentForm />;

      case "teacher":
        return <CreateTeacherForm />;

        case "class":
          return <CreateClassForm />;

      default:
        return <div>Выбери действие слева</div>;
    }
  };

  return (
    <div className="admin-layout">
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <h2 className="admin-title">Admin Panel</h2>

        <div className="admin-nav">
          <button onClick={() => setActiveSection("student")}>
            Создать ученика
          </button>

          <button onClick={() => setActiveSection("teacher")}>
            Создать учителя
          </button>

          <button onClick={() => setActiveSection("schedule")}>
            Создать расписание
          </button>

          <button onClick={() => setActiveSection("assignment")}>
            Создать задание
          </button>

          <button onClick={() => setActiveSection("class")}>
            Создать класс
          </button>
        </div>
      </aside>

      {/* CONTENT */}
      <main className="admin-content">{renderContent()}</main>
    </div>
  );
};

export default AdminLayout;