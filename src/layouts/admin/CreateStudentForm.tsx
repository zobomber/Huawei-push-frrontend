import { useState } from "react";
import axiosInstance from "../../api/axiosInstance";

const CreateStudentForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [schoolClassId, setSchoolClassId] = useState("");

  const handleCreateStudent = async () => {
    try {
      await axiosInstance.post("/users/create", {
        email,
        password,
        role: "Student",
        fullName,
        schoolClassId: Number(schoolClassId),
      });

      alert("Студент создан ✅");

      setEmail("");
      setPassword("");
      setFullName("");
      setSchoolClassId("");
    } catch (err) {
      console.error(err);
      alert("Ошибка ❌");
    }
  };

  return (
    <div>
      <h2>Создать ученика</h2>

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

      <input
        placeholder="ID класса"
        value={schoolClassId}
        onChange={(e) => setSchoolClassId(e.target.value)}
      />

      <button onClick={handleCreateStudent}>Создать</button>
    </div>
  );
};

export default CreateStudentForm;