import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { lessons } from "../../../data/LessonsData.js";
import styles from './LessonsMain.module.css';

export default function LessonsMain() {
    const [activeCategory, setActiveCategory] = useState('Все');
    const [currentPage, setCurrentPage] = useState(1);
    const [showScrollUp, setShowScrollUp] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const lessonsPerPage = 16;
    
    const paginationRef = useRef(null);
    const containerRef = useRef(null);
    const [showScrollDown, setShowScrollDown] = useState(true);
    const navigate = useNavigate();

    const categories = [
        'Все',
        'Нефтедобыча',
        'Геология',
        'Бурение',
        'Переработка',
        'Экономика',
        'Экология',
        'Оборудование',
        'Логистика',
        'История',
        'Химия',
        'Технологии',
        'Оффшор',
        'География',
        'Политология',
        'Энергетика',
        'Финансы',
        'Медицина',
        'Культура',
        'Социология',
        'Прогнозы'
    ];

    const scrollToBottom = () => {
        paginationRef.current?.scrollIntoView({ behavior: 'smooth' });
        setShowScrollUp(true);
    };

    const scrollToTop = () => {
        containerRef.current?.scrollIntoView({ behavior: 'smooth' });
        setShowScrollUp(false);
    };

    const filteredByCategory = activeCategory === 'Все' 
        ? lessons 
        : lessons.filter(lesson => lesson.category === activeCategory);

    const filteredLessons = filteredByCategory.filter(lesson => 
        lesson.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const totalPages = Math.ceil(filteredLessons.length / lessonsPerPage);
    const indexOfLastLesson = currentPage * lessonsPerPage;
    const indexOfFirstLesson = indexOfLastLesson - lessonsPerPage;
    const currentLessons = filteredLessons.slice(indexOfFirstLesson, indexOfLastLesson);

    const renderPageNumbers = () => {
        const pageNumbers = [];
        const maxVisiblePages = 5;
        let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }

        if (startPage > 1) {
            pageNumbers.push(
                <button 
                    key={1} 
                    onClick={() => setCurrentPage(1)} 
                    className={styles.pageButton}
                >
                    1
                </button>
            );
            if (startPage > 2) {
                pageNumbers.push(
                    <span key="start-ellipsis" className={styles.ellipsis}>...</span>
                );
            }
        }

        for (let i = startPage; i <= endPage; i++) {
            pageNumbers.push(
                <button
                    key={i}
                    onClick={() => setCurrentPage(i)}
                    className={`${styles.pageButton} ${currentPage === i ? styles.activePage : ''}`}
                >
                    {i}
                </button>
            );
        }

        if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                pageNumbers.push(
                    <span key="end-ellipsis" className={styles.ellipsis}>...</span>
                );
            }
            pageNumbers.push(
                <button 
                    key={totalPages} 
                    onClick={() => setCurrentPage(totalPages)} 
                    className={styles.pageButton}
                >
                    {totalPages}
                </button>
            );
        }

        return pageNumbers;
    };

    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;

            setShowScrollUp(scrollTop > 300);
            setShowScrollDown(!(scrollTop + windowHeight >= documentHeight - 10));
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className={styles.container} ref={containerRef}>
            <button 
                onClick={scrollToBottom}
                className={`${styles.scrollButton} ${styles.scrollDown} ${showScrollDown && !showScrollUp ? styles.visibleButton : ''}`}
            >
                Вниз ↓
            </button>

            {showScrollUp && (
                <button 
                    onClick={scrollToTop}
                    className={`${styles.scrollButton} ${styles.scrollUp} ${styles.visibleButton}`}
                >
                    Вверх ↑
                </button>
            )}

            {/* <div className={styles.headerContainer}>
                <h1 className={styles.header}>Изучайте онлайн-уроки здесь</h1>
                <button 
                    className={styles.createBtn} 
                    onClick={() => navigate('/createLesson')}
                >
                    + Создать урок
                </button>
            </div> */}
            
            <div className={styles.controls}>
                <input
                    className={styles.search}
                    placeholder="Поиск по названию..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                />
            </div>
            
            <div className={styles.categories}>
                {categories.map(category => (
                    <button
                        key={category}
                        className={`${styles.category} ${activeCategory === category ? styles.activeCategory : ''}`}
                        onClick={() => {
                            setActiveCategory(category);
                            setCurrentPage(1);
                        }}
                    >
                        {category}
                    </button>
                ))}
            </div>
            
            <div className={styles.grid}>
                {currentLessons.map(lesson => (
                    <Link to={`/lessons/${lesson.id}`} key={lesson.id} className={styles.card}>
                        <div className={styles.thumbnail}>
                            {lesson.type === 'video' ? (
                                <video src={lesson.thumbnail} muted preload="metadata" />
                            ) : (
                                <img src={lesson.thumbnail} alt={lesson.title} />
                            )}
                            <span className={styles.durationBadge}>{lesson.duration}</span>
                        </div>
                        <div className={styles.info}>
                            <div className={styles.title}>{lesson.title}</div>
                            <div className={styles.meta}>{lesson.students} студентов</div>
                        </div>
                    </Link>
                ))}
            </div>

            <div ref={paginationRef}>
                {totalPages > 1 && (
                    <div className={styles.pagination}>
                        <button 
                            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                            disabled={currentPage === 1}
                            className={`${styles.pageButton} ${currentPage === 1 ? styles.disabledButton : ''}`}
                        >
                            Назад
                        </button>
                        
                        {renderPageNumbers()}
                        
                        <button 
                            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                            disabled={currentPage === totalPages}
                            className={`${styles.pageButton} ${currentPage === totalPages ? styles.disabledButton : ''}`}
                        >
                            Вперед
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}