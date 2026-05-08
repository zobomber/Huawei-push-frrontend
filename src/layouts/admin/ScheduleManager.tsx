import { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";

interface Schedule {
  id: number;
  name: string;
}

interface Teacher {
  id: number;
  firstName: string;
  lastName: string;
}

const ScheduleManager = () => {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);

  const [scheduleId, setScheduleId] = useState<number | null>(null);
  const [dayOfWeek, setDayOfWeek] = useState(1);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [teacherId, setTeacherId] = useState<number | null>(null);
  const [subject, setSubject] = useState("");

  useEffect(() => {
    fetchSchedules();
    fetchTeachers();
  }, []);

  const fetchSchedules = async () => {
    try {
      const res = await axiosInstance.get("/schedule");
      setSchedules(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchTeachers = async () => {
    try {
      const res = await axiosInstance.get("/teachers");
      setTeachers(res.data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddEntry = async () => {
    if (!scheduleId) return alert("Выбери расписание");

    try {
      await axiosInstance.post("/schedule/entry", {
        scheduleId,
        dayOfWeek,
        startTime,
        endTime,
        teacherId,
        subject,
      });

      alert("Урок добавлен ✅");

      setStartTime("");
      setEndTime("");
      setSubject("");
    } catch (e: any) {
      alert(e?.response?.data || "Ошибка ❌");
    }
  };

  return (
    <div>
      <h2>📅 Добавить урок</h2>

      <select
        value={scheduleId ?? ""}
        onChange={(e) => setScheduleId(Number(e.target.value))}
      >
        <option value="">Выбери расписание</option>
        {schedules.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>

      <select
        value={dayOfWeek}
        onChange={(e) => setDayOfWeek(Number(e.target.value))}
      >
        <option value={1}>Понедельник</option>
        <option value={2}>Вторник</option>
        <option value={3}>Среда</option>
        <option value={4}>Четверг</option>
        <option value={5}>Пятница</option>
      </select>

      <input
        type="time"
        value={startTime}
        onChange={(e) => setStartTime(e.target.value)}
      />

      <input
        type="time"
        value={endTime}
        onChange={(e) => setEndTime(e.target.value)}
      />

      <select
        value={teacherId ?? ""}
        onChange={(e) => setTeacherId(Number(e.target.value))}
      >
        <option value="">Выбери учителя</option>
        {teachers.map((t) => (
          <option key={t.id} value={t.id}>
            {t.firstName} {t.lastName}
          </option>
        ))}
      </select>

      <input
        placeholder="Предмет"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <button onClick={handleAddEntry}>Добавить урок</button>
    </div>
  );
};

export default ScheduleManager;