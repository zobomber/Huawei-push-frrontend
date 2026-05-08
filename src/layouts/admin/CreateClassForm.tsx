import { useEffect, useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import "../AdminLayout.css";

interface SchoolClass {
  id: number;
  name: string;
  description: string;
}

const CreateClassForm = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [classes, setClasses] = useState<SchoolClass[]>([]);

  const fetchClasses = async () => {
    try {
      const response = await axiosInstance.get("/schoolclasses");
      setClasses(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  const handleCreate = async () => {
    try {
      await axiosInstance.post("/schoolclasses", {
        name,
        description,
      });

      alert("Класс создан ✅");

      setName("");
      setDescription("");

      fetchClasses();
    } catch (err) {
      console.error(err);
      alert("Ошибка ❌");
    }
  };

  return (
    <div>
      <h2>Создать класс</h2>

      <input
        placeholder="Название (например 10A)"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Описание"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button onClick={handleCreate}>Создать</button>

      <div style={{ marginTop: "20px" }}>
        <h3>Список классов</h3>

        {classes.length === 0 ? (
          <p>Нет классов</p>
        ) : (
          <ul>
            {classes.map((cls) => (
              <li key={cls.id}>
                <strong>{cls.name}</strong> — {cls.description}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default CreateClassForm;