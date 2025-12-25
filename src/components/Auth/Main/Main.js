import React, { useState, useEffect } from 'react';
import './Main.css';
import logo from './Gazprom-Logo.png';
import { useNavigate } from 'react-router-dom';

export default function AuthMain() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false,
  });

  const navigate = useNavigate();

  useEffect(() => {
    const container = document.querySelector('.login-container');
    if (container) container.style.animation = 'fadeInUp 0.5s forwards';
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const container = document.querySelector('.login-container');
    if (container) container.style.animation = 'fadeInUp 0.5s reverse forwards';

    setTimeout(() => {
      alert('Прошел вход именно в тот аккаунт с такими данными\n\nДобро пожаловать!');
      navigate('/student');
    }, 500);
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    console.log("Забыли пароль?");
  };

  return (

  <div className="auth-page">
    <main>
      <div className="background-logo">
        <img src={logo} alt="Gazprom Logo" className="logo" />
      </div>

      <div className="login-container">
        <div className="login-header animated-element">
          <h2 className="login-title">Вход в аккаунт</h2>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-group animated-element" style={{ animationDelay: '0.2s' }}>
            <label htmlFor="email">Логин</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="input-group animated-element" style={{ animationDelay: '0.4s' }}>
            <label htmlFor="password">Пароль</label>
            <input
              type="password"
              id="password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          <div className="options animated-element" style={{ animationDelay: '0.6s' }}>
            <label>
              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
              />
              Запомнить
            </label>
            <a href="#" onClick={handleForgotPassword}>Забыли пароль?</a>
          </div>

          <button type="submit" className="login-btn animated-element" style={{ animationDelay: '0.8s' }}>
            ВОЙТИ
          </button>
        </form>
      </div>
    </main>
    </div>
  );
}
