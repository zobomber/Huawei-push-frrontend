import { useEffect, useState } from "react";
import { getTeacherIdFromToken } from "../api/auth";
import { getTeacherSchedule } from "../api/schedule";

import "../styles/HomePage.css";

const TeacherDashboard = () => {

  const [todayLessons, setTodayLessons] = useState<any[]>([]);
  const [allLessons, setAllLessons] = useState<any[]>([]);
  const [showSchedule, setShowSchedule] = useState(false);

  const teacherId = getTeacherIdFromToken();

  useEffect(() => {

    if (!teacherId) return;

    console.log("Teacher ID:", teacherId);

    getTeacherSchedule(teacherId)
      .then((data) => {

        console.log("SCHEDULE DATA:", data);

        const jsDay = new Date().getDay();
        const today = jsDay === 0 ? 7 : jsDay;

        const filtered = data.filter(
          (lesson) => lesson.dayOfWeek === today
        );

        setTodayLessons(filtered);
        setAllLessons(data);
      });

  }, [teacherId]);

  const dayNames: any = {
    1: "Понедельник",
    2: "Вторник",
    3: "Среда",
    4: "Четверг",
    5: "Пятница"
  };

  if (showSchedule) {
    return (

      <div className="edusphere-dashboard">

        <div className="edusphere-card">

          <div className="edusphere-card-header">

            <h2>Расписание учителя</h2>

            <span
              className="edusphere-link"
              onClick={() => setShowSchedule(false)}
            >
              ← Назад
            </span>

          </div>

          {[1, 2, 3, 4, 5].map((day) => {

            const dayLessons = allLessons.filter(
              (lesson) => lesson.dayOfWeek === day
            );

            return (
              <div key={day} className="teacher-day-column">

                <h3 className="teacher-day-title">
                  {dayNames[day]}
                </h3>

                {dayLessons.length === 0 ? (

                  <div className="teacher-empty-day">
                    Нет занятий
                  </div>

                ) : (

                  dayLessons.map((lesson) => (

                    <div
                      key={lesson.id}
                      className="teacher-lesson-card"
                    >

                      <div className="teacher-lesson-time">
                        {lesson.startTime.slice(0, 5)}
                        {" — "}
                        {lesson.endTime.slice(0, 5)}
                      </div>

                      <div className="teacher-lesson-subject">
                        {lesson.subject}
                      </div>

                      {lesson.location && (
                        <div className="teacher-lesson-location">
                          📍 {lesson.location}
                        </div>
                      )}

                    </div>
                  ))
                )}
              </div>
            );
          })}

        </div>

      </div>
    );
  }

  return (
    <div className="edusphere-dashboard">

      {/* Статистика */}
      <div className="edusphere-dashboard-grid">

        <div className="edusphere-card">
          <h3>Встреч сегодня</h3>
          <p>3</p>
          <span className="edusphere-link">
            Посмотреть все
          </span>
        </div>

        <div className="edusphere-card">
          <h3>Активных заданий</h3>
          <p>0</p>
          <span className="edusphere-link">
            К заданиям
          </span>
        </div>

        <div className="edusphere-card">
          <h3>Проверено работ</h3>
          <p>0</p>
          <span className="edusphere-link">
            История
          </span>
        </div>

      </div>

      {/* Нижний блок */}
      <div className="edusphere-dashboard-grid">

        <div className="edusphere-card">

          <div className="edusphere-card-header">
            <h3>Задания</h3>

            <span className="edusphere-link">
              Открыть страницу заданий
            </span>
          </div>

          <p className="edusphere-muted">
            Пока нет данных или ошибка загрузки
          </p>

        </div>

        <div className="edusphere-card">

          <div className="edusphere-card-header">

            <h3>Сегодня</h3>

            <span
              className="edusphere-link"
              onClick={() => setShowSchedule(true)}
            >
              Открыть расписание
            </span>

          </div>

          {todayLessons.length === 0 ? (

            <p className="edusphere-muted">
              Сегодня занятий нет 🎉
            </p>

          ) : (

            todayLessons.map((lesson) => (

              <div
                key={lesson.id}
                style={{ marginTop: "14px" }}
              >

                <strong>
                  {lesson.startTime.slice(0, 5)}
                </strong>

                <div>
                  {lesson.subject}
                </div>

              </div>
            ))
          )}

        </div>

      </div>

    </div>
  );
};

export default TeacherDashboard;