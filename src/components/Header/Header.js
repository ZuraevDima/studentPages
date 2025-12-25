
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css'
import logo from './Gazprom-Logo.png'
import accountIcon from './account-icon.png';
export default function Header() {
    const [isSidebarVisible, setSidebarVisible] = useState(false);
    const sidebarRef = useRef(null);
    const burgerRef = useRef(null);
    const location = useLocation();

    const handleClickOutside = (event) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target) &&
        !burgerRef.current.contains(event.target)
      ) {
        setSidebarVisible(false);
      }
    };

    useEffect(() => {
        setSidebarVisible(false);
    }, [location.pathname]);

    useEffect(() => {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }, []);

    return (
        <>
        <header className="header">
            <a href='/teacher'>Учитель</a>
            <div className="container header-inner">
                <div className="header-left">
                <div
                    className={`burger ${isSidebarVisible ? 'active' : ''}`}
                    onClick={(e) => {
                    e.stopPropagation();
                    setSidebarVisible((prev) => !prev);
                    }}
                    ref={burgerRef}
                >
                    <div></div>
                    <div></div>
                    <div></div>
                </div>
                <a href="/student" className="nav-link">
                    <img src={logo} alt="Логотип" className="logo" />
                </a>
                </div>
                <div className="header-right">
                <nav className="nav-menu">
                    <Link to="/student" className="nav-link">Главная</Link>
                    <Link to="/Lessons" className="nav-link">Уроки</Link>
                    <Link to="/Documents" className="nav-link">Документация</Link>
                    <Link to="/allTasks" className="nav-link">Задания</Link>
                </nav>
                <div className="account-icon">
                    <img src={accountIcon} alt="acc-icon" className="account-icon-img"/>
                </div>
                </div>
            <div
                className={`sidebar ${isSidebarVisible ? 'show' : ''}`}
                ref={sidebarRef}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sidebar-title">Задания</div>
                <ul className="task-list">
                <li className="task-item"><a href="#" className="task-link">1. Основы геологии</a></li>
                <li className="task-item"><a href="#" className="task-link">2. Основы бурения</a></li>
                <li className="task-item"><a href="#" className="task-link">3. Нефть</a></li>
                <li className="task-item"><a href="#" className="task-link">4. Газ</a></li>
                <li className="task-item"><a href="#" className="task-link">5. Финальный проект</a></li>
                <li className="task-item"><Link to="/allTasks" className="task-link show-all">Показать все задания →</Link></li>
                </ul>
            </div>
            </div>
        </header>
        </>
    )
}