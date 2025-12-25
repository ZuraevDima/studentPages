
import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './TeacherHeader.css'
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

    /* закрытие бургера*/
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
        <a href='/student'>Студент</a>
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
                <a href="/teacher" className="nav-link">
                    <img src={logo} alt="Логотип" className="logo" />
                </a>

                </div>
                <div className="header-right">
                <nav className="nav-menu">
                    <Link to="/teacher" className="nav-link">Главная</Link>
                    <Link to="/manageLessons" className="nav-link">Управление уроками</Link>
                    <Link to="/manageDocuments" className="nav-link">Управление документацией</Link>
                    <Link to="/manageTasks" className="nav-link">Управление заданиями</Link>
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
                <div className="sidebar-title">Управление</div>
                <ul className="task-list">
                <li className="task-item"><a href="/manageLessons" className="task-link">1. Уроки</a></li>
                <li className="task-item"><a href="/manageDocuments" className="task-link">2. Документы</a></li>
                <li className="task-item"><a href="/manageTasks" className="task-link">3. Задания</a></li>
                <li className="task-item"><a href="/manageStudents" className="task-link">4. Студенты</a></li>
                {/* <li className="task-item"><Link to="/allTasks" className="task-link show-all">Показать все задания →</Link></li> */}
                </ul>
            </div>
            </div>
        </header>
        </>
    )
}