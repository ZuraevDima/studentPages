import styles from './Main.module.css';
import { Link } from 'react-router-dom';
import { useEffect, useRef, Suspense } from 'react';
import Swiper from 'swiper/bundle';
import 'swiper/css/bundle';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import Model3D from 'components/Model3D.js';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function Main() {
  const chartRef = useRef(null);

  useEffect(() => {
    new Swiper(`.${styles.lessonsSwiper}`, {
      slidesPerView: 3,
      spaceBetween: 20,
      navigation: {
        nextEl: `.${styles.swiperButtonNext}`,
        prevEl: `.${styles.swiperButtonPrev}`,
      },
      breakpoints: {
        320: { slidesPerView: 1 },
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      },
    });
  }, []);

  const chartData = {
    labels: [
      ['Регулировка', 'притока'],
      ['Распределение', 'потоков'],
      ['Аварийный', 'режим'],
      ['Система', 'отключения'],
    ],
    datasets: [
      {
        label: 'Прогресс',
        data: [75, 60, 85, 90],
        backgroundColor: '#3498db',
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
      },
    },
    plugins: {
      legend: {
        display: true,
        align: 'center',
      },
    },
  };

  return (
    <main className={styles.mainContent}>
      <section className={styles.latestTask}>
        <h2 className={styles.continueHeader}>Продолжить прогресс</h2>
        <div className={styles.taskContainer}>
          <a href="./lessons/lastUserTask.html" className={styles.taskLink}>
            <div className={styles.taskPreview}>Урок по скважине</div>
            <div className={styles.taskInfo}>
              <h2 className={styles.taskTitle}>2. Основы работы со скважиной</h2>
              <p className={styles.taskDescription}>
                Нужно сделать задание по скважине. Изучите методы регулировки дебита фонтанной скважины с учетом:<br />
                Динамики пластового давления, Кривой продуктивности, Данных дистанционного мониторинга за последние 30 суток
              </p>
              <div className={styles.continueProgress}>Продолжить прогресс →</div>
            </div>
          </a>
        </div>
      </section>

      <section className={styles.modelSection}>
        <h3 className={styles.sectionTitle}>3D Модель subsea wellhead</h3>
        <Link to="/manageModel" className={styles.link}>Изучить модель</Link>
        
        <div className={styles.modelContainer}>
          <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} />
            <Suspense fallback={null}>
              <Model3D modelPath="/models/wellhead.glb" />
              <OrbitControls enableZoom enablePan enableRotate minDistance={3} maxDistance={10} />
            </Suspense>
          </Canvas>
        </div>
        <p className={styles.modelDescription}>Вращайте модель с помощью мыши. Масштабируйте колесиком мыши.</p>
      </section>

      <section className={styles.progressSection}>
        <div className={styles.progressCard}>
          <h3 className={styles.sectionTitle}>Прогресс обучения</h3>
          <div className={styles.progressGraph}>
            <Bar data={chartData} options={chartOptions} />
          </div>
          <div className={styles.progressStats}>
            <div className={styles.statItem}>
              <div className={styles.statValue}>75%</div>
              <div className={styles.statLabel}>Общий прогресс</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statValue}>12</div>
              <div className={styles.statLabel}>Пройдено уроков</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statValue}>3</div>
              <div className={styles.statLabel}>Осталось дней</div>
            </div>
          </div>
        </div>

        <div className={styles.upcomingCard}>
          <h3 className={styles.sectionTitle}>Ближайшие задания</h3>
          <ul className={styles.upcomingList}>
            <li className={styles.upcomingItem}>
              <a href="#" className={styles.upcomingLink}>3. Остановка скважины</a>
              <span className={styles.upcomingDate}>до 25.04</span>
            </li>
            <li className={styles.upcomingItem}>
              <a href="#" className={styles.upcomingLink}>4. Гидродинамические расчёты</a>
              <span className={styles.upcomingDate}>до 28.04</span>
            </li>
            <li className={styles.upcomingItem}>
              <a href="#" className={styles.upcomingLink}>5. Смена штуцера</a>
              <span className={styles.upcomingDate}>до 02.05</span>
            </li>
            <li className={styles.upcomingItem}>
              <a href="#" className={styles.upcomingLink}>6. Вывод на режим</a>
              <span className={styles.upcomingDate}>до 05.05</span>
            </li>
          </ul>
          <Link to="/allTasks" className={styles.viewAll}>Все задания →</Link>
        </div>
      </section>

      <section className={styles.lessonsSection}>
        <h3>Рекомендуемые уроки</h3>
        <div className={`swiper ${styles.lessonsSwiper}`}>
          <div className="swiper-wrapper">
            <div className={`${styles.lessonCard} ${styles.colorBlue}`}>
              <div className={styles.lessonPreview}>Бурение</div>
              <h4>Гидравлика скважин</h4>
              <p>Основы расчётов давления и потока.</p>
              <a href="#" className={styles.btnStart}>Начать →</a>
            </div>
            <div className={`${styles.lessonCard} ${styles.colorGreen}`}>
              <div className={styles.lessonPreview}>Геология</div>
              <h4>Анализ керна</h4>
              <p>Методы исследования пород.</p>
              <a href="#" className={styles.btnStart}>Начать →</a>
            </div>
            <div className={`${styles.lessonCard} ${styles.colorPink}`}>
              <div className={styles.lessonPreview}>Скважины</div>
              <h4>Конструкция</h4>
              <p>Типы обсадных колонн и обсадки.</p>
              <a href="#" className={styles.btnStart}>Начать →</a>
            </div>
            <div className={`${styles.lessonCard} ${styles.colorPink}`}>
              <div className={styles.lessonPreview}>Площадки</div>
              <h4>Постройка</h4>
              <p>Виды постройки</p>
              <a href="#" className={styles.btnStart}>Начать →</a>
            </div>
          </div>
          <div className={styles.swiperButtonNext}></div>
          <div className={styles.swiperButtonPrev}></div>
        </div>
      </section>
    </main>
  );
}
