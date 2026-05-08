import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/LoginPage.css";
import { login } from "../api/auth";

const LoginPage: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const result = await login({ email, password });

      localStorage.setItem("authToken", result.token);
      localStorage.setItem("authEmail", result.email);
      localStorage.setItem("authRole", result.role);

      navigate("/", { replace: true });
    } catch (err: any) {
      if (err.response?.status === 403) {
        setError("Аккаунт ожидает подтверждения администратора.");
      } else if (err.response?.status === 401) {
        setError("Неверный email или пароль.");
      } else {
        setError("Не удалось подключиться к серверу.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-root">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo-circle">e</div>
          <div>
            <h1 className="login-title">Вход в edusphere</h1>
            <p className="login-subtitle">Введите email и пароль.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <label className="login-field">
            <span className="login-field__label">Электронная почта</span>
            <input
              type="email"
              className="login-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </label>

          <label className="login-field">
            <span className="login-field__label">Пароль</span>
            <input
              type="password"
              className="login-input"
              placeholder="Введите пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>

          {error && <div className="login-error">{error}</div>}

          <button type="submit" className="login-button" disabled={loading}>
            {loading ? "Входим..." : "Войти"}
          </button>
        </form>

        <div className="login-footer">
          <span className="login-footer__hint">
            Если у вас нет аккаунта — обратитесь к администратору.
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
