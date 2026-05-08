import { useEffect, useState } from "react";
import { getStudentSchedule } from "../api/schedule";
import { getStudentIdFromToken } from "../api/auth";
import "./StudentDashboard.css";

interface Lesson {
  id: number;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  subject: string;
  teacherFullName: string;
}

const StudentDashboard = () => {
  const [todayLessons, setTodayLessons] = useState<Record<number, Lesson[]>>({});

  const studentId = getStudentIdFromToken();
  if (!studentId) {
    return <div>❌ Не удалось определить студента</div>;
  }

  const dayMap: Record<number, string> = {
    1: "Понедельник",
    2: "Вторник",
    3: "Среда",
    4: "Четверг",
    5: "Пятница",
  };

  useEffect(() => {
    if (!studentId) return;

    getStudentSchedule(studentId)
      .then((data) => {

        const normalized = data.map((lesson) => ({
          ...lesson,
          teacherFullName: lesson.teacherFullName ?? "Не указан"
        }));

        const grouped: Record<number, Lesson[]> = {};

        normalized.forEach((lesson) => {
          if (!grouped[lesson.dayOfWeek]) {
            grouped[lesson.dayOfWeek] = [];
          }
          grouped[lesson.dayOfWeek].push(lesson);
        });

        // сортировка по времени внутри дня
        Object.keys(grouped).forEach((day) => {
          grouped[Number(day)].sort((a, b) =>
            a.startTime.localeCompare(b.startTime)
          );
        });

        setTodayLessons(grouped as any);
      })
      .catch(() => {
        alert("Ошибка загрузки расписания ❌");
      });

  }, [studentId]);

  return (
    <div className="student-dashboard">

      <h1 className="student-dashboard-title">
        👋 Добро пожаловать!
      </h1>

      <p className="student-dashboard-subtitle">
        Расписание
      </p>

      <div className="student-week-grid">
        {Object.keys(todayLessons).length === 0 ? (
          <div className="student-empty">Нет расписания 😴</div>
        ) : (
          Object.entries(todayLessons).map(([day, lessons]) => (
            <div key={day} className="student-day-column">

              <div className="student-day-header">
                {dayMap[Number(day)]}
              </div>

              <div className="student-day-lessons">
                {lessons.map((lesson) => (
                  <div key={lesson.id} className="student-lesson-card small">

                    <div className="student-lesson-time">
                      {lesson.startTime}
                    </div>

                    <div className="student-lesson-subject">
                      {lesson.subject}
                    </div>

                    <div className="student-lesson-teacher">
                      {lesson.teacherFullName}
                    </div>

                  </div>
                ))}
              </div>

            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;