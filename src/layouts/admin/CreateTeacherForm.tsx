import { useState } from "react";
import axiosInstance from "../../api/axiosInstance";

const CreateTeacherForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");

  const handleCreateTeacher = async () => {
    try {
      await axiosInstance.post("/users/create", {
        email,
        password,
        role: "Teacher",
        fullName,
      });

      alert("Учитель создан ✅");

      setEmail("");
      setPassword("");
      setFullName("");
    } catch (err) {
      console.error(err);
      alert("Ошибка ❌");
    }
    if (!email || !password || !fullName) {
      alert("Пожалуйста, заполните все поля");
      return;
    }
  };

  return (
    <div>
      <h2>Создать учителя</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        placeholder="Пароль"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <input
        placeholder="ФИО"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
      />

      <button onClick={handleCreateTeacher}>Создать</button>
    </div>
  );
};

export default CreateTeacherForm;