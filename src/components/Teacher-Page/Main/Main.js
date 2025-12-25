import './Main.css';
import { Link } from 'react-router-dom';
import { Bar, Pie } from 'react-chartjs-2';
import ChartJS from 'chart.js/auto';

export default function TeacherMain() {
    const studentsProgressData = {
        labels: ['Группа 1', 'Группа 2', 'Группа 3', 'Группа 4'],
        datasets: [{
            label: 'Средний прогресс',
            data: [65, 72, 80, 68],
            backgroundColor: '#3498db',
        }]
    };

    const tasksCompletionData = {
        labels: ['Задание 1', 'Задание 2', 'Задание 3', 'Задание 4'],
        datasets: [{
            data: [85, 72, 90, 65],
            backgroundColor: ['#3498db', '#2ecc71', '#f1c40f', '#e74c3c'],
        }]
    };

    return (
        <main className="teacher-main-content">
            {/* Статистика по группам */}
            <section className="stats-section">
                <div className="stats-card">
                    <h2>Общая статистика</h2>
                    <div className="stats-grid">
                        <div className="stat-item">
                            <div className="stat-value">24</div>
                            <div className="stat-label">Студентов</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-value">8</div>
                            <div className="stat-label">Групп</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-value">15</div>
                            <div className="stat-label">Уроков</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-value">32</div>
                            <div className="stat-label">Задания</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Графики прогресса */}
            <section className="charts-section">
                <div className="chart-card">
                    <h3>Прогресс студентов по группам</h3>
                    <div className="chart-container">
                        <Bar data={studentsProgressData} options={{
                            responsive: true,
                            scales: { y: { beginAtZero: true, max: 100 } }
                        }} />
                    </div>
                </div>

                <div className="chart-card">
                    <h3>Выполнение заданий</h3>
                    <div className="chart-container">
                        <Pie data={tasksCompletionData} />
                    </div>
                </div>
            </section>

            {/* Последние активности */}
            <section className="activity-section">
                <h2>Последние активности</h2>
                <div className="activity-list">
                    <div className="activity-item">
                        <div className="activity-info">
                            <span className="student-name">Иванов А.С.</span>
                            <span className="activity-text">завершил задание "Регулировка притока"</span>
                        </div>
                        <span className="activity-time">2 часа назад</span>
                    </div>
                    <div className="activity-item">
                        <div className="activity-info">
                            <span className="student-name">Петров В.И.</span>
                            <span className="activity-text">начал урок "Гидродинамические расчёты"</span>
                        </div>
                        <span className="activity-time">5 часов назад</span>
                    </div>
                    <div className="activity-item">
                        <div className="activity-info">
                            <span className="student-name">Сидорова Е.К.</span>
                            <span className="activity-text">задала вопрос по теме "Аварийный режим"</span>
                        </div>
                        <span className="activity-time">Вчера, 18:30</span>
                    </div>
                </div>
                <Link to="/allActivities" className="view-all">Показать все активности →</Link>
            </section>

            {/* Быстрые действия */}
            <section className="quick-actions">
                <h2>Быстрые действия</h2>
                <div className="actions-grid">
                    <Link to="/createLesson" className="action-card">
                        <div className="action-icon">+</div>
                        <h3>Создать урок</h3>
                        <p>Добавить новый учебный материал</p>
                    </Link>
                    <Link to="/createTask" className="action-card">
                        <div className="action-icon">+</div>
                        <h3>Добавить задание</h3>
                        <p>Создать новое практическое задание</p>
                    </Link>
                    <Link to="/manageGroups" className="action-card">
                        <div className="action-icon">👥</div>
                        <h3>Управление группами</h3>
                        <p>Настроить состав учебных групп</p>
                    </Link>
                    <Link to="/analytics" className="action-card">
                        <div className="action-icon">📊</div>
                        <h3>Аналитика</h3>
                        <p>Подробные отчеты по успеваемости</p>
                    </Link>
                </div>
            </section>
        </main>
    );
}