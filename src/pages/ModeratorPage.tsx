import React, { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";

type UserListItem = {
  id: number;
  email: string;
  role: string;
  fullName?: string;
  schoolName?: string;
  isActive: boolean;
  isApproved: boolean;
  createdAt: string;
};

const ModeratorPage: React.FC = () => {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"Student" | "Teacher" | "Moderator">("Student");
  const [fullName, setFullName] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [password, setPassword] = useState<string | null>(null);
  const [users, setUsers] = useState<UserListItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const resp = await axiosInstance.get("/users");
      setUsers(resp.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setError(null);
    setPassword(null);

    try {
      const resp = await axiosInstance.post("/users/create", {
        email,
        role,
        fullName,
        schoolName,
      });

      // resp.data.password содержит plaintext пароль (сгенерированный или тот, что модератор указал)
      setPassword(resp.data.password);
      // обновляем список
      await loadUsers();
      // очищаем форму (если хочешь)
      setEmail("");
      setFullName("");
      setSchoolName("");
    } catch (err: any) {
      console.error(err);
      setError(err?.response?.data?.message ?? "Ошибка при создании пользователя");
    } finally {
      setCreating(false);
    }
  };

  const handleReset = async (id: number) => {
    if (!confirm("Сбросить пароль и показать новый?")) return;
    try {
      const resp = await axiosInstance.post(`/users/${id}/reset-password`);
      alert(`Новый пароль для ${resp.data.email}: ${resp.data.password}\nСкопируйте и передайте пользователю.`);
      await loadUsers();
    } catch (err) {
      console.error(err);
      alert("Ошибка при сбросе пароля");
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Панель модератора — создание пользователей</h2>

      <form onSubmit={handleCreate} style={{ maxWidth: 640, marginBottom: 16 }}>
        <div>
          <label>Электронная почта</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: "100%" }} />
        </div>

        <div>
          <label>Роль</label>
          <select value={role} onChange={(e) => setRole(e.target.value as any)}>
            <option value="Student">Ученик</option>
            <option value="Teacher">Учитель</option>
          </select>
        </div>

        <div>
          <label>ФИО (опционально)</label>
          <input value={fullName} onChange={(e) => setFullName(e.target.value)} style={{ width: "100%" }} />
        </div>

        <div>
          <label>Школа (опционально)</label>
          <input value={schoolName} onChange={(e) => setSchoolName(e.target.value)} style={{ width: "100%" }} />
        </div>

        <div style={{ marginTop: 10 }}>
          <button type="submit" disabled={creating}>
            {creating ? "Создаём..." : "Создать аккаунт"}
          </button>
        </div>

        {error && <div style={{ color: "red", marginTop: 8 }}>{error}</div>}
      </form>

      {password && (
        <div style={{ background: "#fff3cd", padding: 12, borderRadius: 8 }}>
          <strong>Скопируйте пароль и передайте пользователю (показывается 1 раз):</strong>
          <div style={{ marginTop: 8, fontFamily: "monospace" }}>{password}</div>
        </div>
      )}

      <h3 style={{ marginTop: 20 }}>Список пользователей</h3>
      {loading ? (
        <div>Загрузка...</div>
      ) : (
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Email</th>
              <th>Роль</th>
              <th>ФИО</th>
              <th>Школа</th>
              <th>Статус</th>
              <th>Действие</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>{u.fullName}</td>
                <td>{u.schoolName}</td>
                <td>{u.isActive ? "Активен" : "Заблокирован"}</td>
                <td>
                  <button onClick={() => handleReset(u.id)}>Сбросить пароль</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ModeratorPage;
