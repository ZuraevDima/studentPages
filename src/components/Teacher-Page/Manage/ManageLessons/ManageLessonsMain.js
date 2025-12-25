import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { lessons as initialLessons } from "../../../../data/LessonsData.js";
import styles from './ManageLessonsMain.module.css';

export default function ManageLessonsMain() {
    const [lessons, setLessons] = useState(initialLessons);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const filteredLessons = lessons.filter(lesson => 
        lesson.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleEditLesson = (lesson) => {
        navigate('/createLesson', { state: { lesson } });
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Управление уроками</h1>
                <button 
                    className={styles.createBtn} 
                    onClick={() => navigate('/createLesson')}
                >
                    + Создать урок
                </button>
            </header>

            <div className={styles.controls}>
                <input
                    className={styles.search}
                    placeholder="Поиск по названию..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                />
            </div>

            <ul className={styles.list}>
                {filteredLessons.map((lesson) => (
                    <li key={lesson.id} className={styles.card}>
                        <div className={styles.info}>
                            <h3 className={styles.cardTitle}>{lesson.title}</h3>
                            <div className={styles.meta}>
                                <span>{lesson.duration} мин</span>
                                <span>{lesson.studentsCompleted} студентов прошли</span>
                            </div>
                        </div>
                        <div className={styles.actions}>
                            <button 
                                className={styles.actionBtn} 
                                onClick={() => handleEditLesson(lesson)}
                            >
                                ✏️ Редактировать
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}