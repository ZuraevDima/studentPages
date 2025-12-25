import { useParams } from 'react-router-dom';
import './SingleLessonMain.css';

const allLessons = [
    { 
        id: 1, 
        title: 'Figma UI UX Design Essentials', 
        thumbnail: '/images/figma.png', 
        type: 'video', 
        category: 'UI/UX design', 
        students: '20,796', 
        duration: '30m',
        content: `
            <h3>Основы Figma для UI/UX дизайна</h3>
            <p>В этом уроке вы научитесь работать с Figma:</p>
            <ul>
                <li>Создавать интерактивные прототипы</li>
                <li>Использовать компоненты и стили</li>
                <li>Экспортировать ресурсы для разработчиков</li>
            </ul>
        `,
        videoUrl: '/videos/figma-course.mp4'
    },
    { 
        id: 2, 
        title: 'Intro to UX: Designing with a User-Centered Approach', 
        thumbnail: '/images/user-centered.png', 
        type: 'video', 
        category: 'UI/UX design', 
        students: '20,045', 
        duration: '14m',
        content: `
            <h3>Введение в UX дизайн</h3>
            <p>Основные принципы user-centered подхода:</p>
            <ul>
                <li>Исследование пользователей</li>
                <li>Создание user personas</li>
                <li>Прототипирование и тестирование</li>
            </ul>
        `,
        videoUrl: '/videos/ux-intro.mp4'
    },
    { 
        id: 3, 
        title: 'Inclusive UX: Designing Websites for Everyone', 
        thumbnail: '/images/inclusive.png', 
        type: 'video', 
        category: 'UI/UX design', 
        students: '6,645', 
        duration: '33m',
        content: `
            <h3>Инклюзивный UX дизайн</h3>
            <p>Как создавать доступные интерфейсы:</p>
            <ul>
                <li>Принципы доступности (a11y)</li>
                <li>Цветовые контрасты и шрифты</li>
                <li>ARIA-атрибуты</li>
            </ul>
        `,
        videoUrl: '/videos/inclusive-ux.mp4'
    },
    { 
        id: 4, 
        title: 'Designing for the Future: UI/UX Prototyping', 
        thumbnail: '/images/prototyping.png', 
        type: 'video', 
        category: 'UI/UX design', 
        students: '6,645', 
        duration: '33m',
        content: `
            <h3>Designing for the Future: UI/UX Prototyping</h3>
            <p>Как создавать дизайн интерфейсы:</p>
            <ul>
                <li>Принципы доступности (a11y)</li>
                <li>Цветовые контрасты и шрифты</li>
                <li>ARIA-атрибуты</li>
            </ul>
        `,
        videoUrl: '/videos/inclusive-ux.mp4'
    },

    { 
        id: 6, 
        title: 'Micro-Interactions in UI Design', 
        thumbnail: '/images/micro-interactions.png', 
        type: 'article', 
        category: 'UI/UX design', 
        students: '12,876', 
        duration: '15m',
        content: `
            <h3>Микроинтеракции в UI</h3>
            <p>Как небольшие анимации улучшают UX:</p>
            <ul>
                <li>Типы микроинтеракций</li>
                <li>Примеры удачных решений</li>
                <li>Инструменты для создания</li>
            </ul>
        `
    },
    { 
        id: 10, 
        title: 'Test',
        thumbnail: '/images/Test', 
        type: 'Test', 
        category: 'Test', 
        students: '0', 
        duration: '0лет',
        content: `
            <h3>Test</h3>
            <p>Test Test Test</p>
            <ul>
                <li>Типы Test</li>
                <li>Примеры Test Test</li>
                <li>Test Test Test</li>
            </ul>
        `
    },
    //  остальные уроки по такому же принципу
];

export default function SingleLessonMain() {
    const { id } = useParams();
    
    const lesson = allLessons.find(lesson => lesson.id === parseInt(id));
    
    if (!lesson) {
        return <div className="not-found">Урок не найден</div>;
    }

    return (
        <div className="single-lesson-container">
            <div className="lesson-content">
                {lesson.type === 'video' ? (
                    <div className="video-player">
                        <video controls src={lesson.videoUrl} poster={lesson.thumbnail}>
                            Ваш браузер не поддерживает видео.
                        </video>
                    </div>
                ) : (
                    <div className="article-image">
                        <img src={lesson.thumbnail} alt={lesson.title} />
                    </div>
                )}
                
                <div className="lesson-details">
                    <h1>{lesson.title}</h1>
                    
                    <div className="lesson-meta">
                        <span className="duration">{lesson.duration}</span>
                        <span className="students">{lesson.students} студентов</span>
                        <span className="category">{lesson.category}</span>
                    </div>
                    
                    <div 
                        className="lesson-text" 
                        dangerouslySetInnerHTML={{ __html: lesson.content || '' }}
                    />
                </div>
            </div>
        </div>
    );
}