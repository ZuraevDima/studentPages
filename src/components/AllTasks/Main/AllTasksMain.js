import { useState } from 'react';
import { Link } from 'react-router-dom';
import './AllTasksMain.css';

export default function AllTasksMain() {
    const [activeFilter, setActiveFilter] = useState('Все');
    const [sortBy, setSortBy] = useState('date');
    const [searchQuery, setSearchQuery] = useState('');

    const tasks = [
        {
            id: 1,
            title: 'Разработка API для нефтяных скважин',
            description: 'Создать REST API для сбора данных с датчиков',
            status: 'В процессе',
            difficulty: 3,
            deadline: '2023-12-15',
            category: 'Разработка'
        },
        {
            id: 2,
            title: 'Анализ данных геологоразведки',
            description: 'Провести статистический анализ данных за последний квартал',
            status: 'Новое',
            difficulty: 4,
            deadline: '2023-12-20',
            category: 'Аналитика'
        },
        {
            id: 3,
            title: 'Оптимизация процесса бурения',
            description: 'Разработать рекомендации по сокращению времени бурения',
            status: 'Завершено',
            difficulty: 2,
            deadline: '2023-11-30',
            category: 'Инженерия'
        },
        {
            id: 4,
            title: 'Обновление системы безопасности',
            description: 'Внедрить новые протоколы защиты данных',
            status: 'В процессе',
            difficulty: 5,
            deadline: '2024-01-10',
            category: 'Безопасность'
        }
    ];

    const filters = ['Все', 'Новое', 'В процессе', 'Завершено'];

    const sortOptions = [
        { value: 'date', label: 'По дате' },
        { value: 'difficulty', label: 'По сложности' },
        { value: 'title', label: 'По названию' }
    ];

    const filteredTasks = activeFilter === 'Все'
        ? tasks
        : tasks.filter(task => task.status === activeFilter);

    const searchedTasks = filteredTasks.filter(task =>
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const sortedTasks = [...searchedTasks].sort((a, b) => {
        if (sortBy === 'date') {
            return new Date(a.deadline) - new Date(b.deadline);
        } else if (sortBy === 'difficulty') {
            return b.difficulty - a.difficulty;
        } else {
            return a.title.localeCompare(b.title);
        }
    });

    return (
        <div className="tasks-container">
            <h1 className="tasks-header">Мои Задания</h1>

            {/* Поиск */}
            <div className="search search-top">
                <input
                    type="text"
                    placeholder="Поиск по заданиям..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                />
            </div>

            {/* Фильтры и сортировка */}
            <div className="tasks-controls">
                <div className="filters">
                    {filters.map(filter => (
                        <button
                            key={filter}
                            className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                <div className="sorting">
                    <label htmlFor="sort-select">Сортировка: </label>
                    <select
                        id="sort-select"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="sort-select"
                    >
                        {sortOptions.map(option => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Список задач */}
            <div className="tasks-grid">
                {sortedTasks.map(task => (
                    <div key={task.id} className="task-card">
                        <div className="task-header">
                            <h3 className="task-title">{task.title}</h3>
                            <span className={`task-status ${task.status.toLowerCase().replace(' ', '-')}`}>
                                {task.status}
                            </span>
                        </div>

                        <p className="task-description">{task.description}</p>

                        <div className="task-meta">
                            <div className="task-difficulty">
                                {Array(5).fill(0).map((_, i) => (
                                    <span key={i} className={i < task.difficulty ? 'filled' : ''}>★</span>
                                ))}
                                <span>({task.difficulty}/5)</span>
                            </div>

                            <div className="task-deadline">
                                <span className="deadline-label">Срок:</span>
                                {new Date(task.deadline).toLocaleDateString()}
                            </div>

                            <div className="task-category">
                                {task.category}
                            </div>
                        </div>

                        <Link to={`/task/${task.id}`} className="task-link">
                            Подробнее →
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
