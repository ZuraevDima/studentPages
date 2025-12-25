import './Footer.css'

export default function Footer(){
    return (
        <footer className="site-footer">
                <div className="footer-container">
                <div className="footer-column">
                    <h4>О нас</h4>
                    <ul>
                    <li><a href="#">Наша команда</a></li>
                    <li><a href="#">Контакты</a></li>
                    <li><a href="#">Блог</a></li>
                    </ul>
                </div>
                <div className="footer-column">
                    <h4>Поддержка</h4>
                    <ul>
                    <li><a href="#">Центр помощи</a></li>
                    <li><a href="#">Политика конфиденциальности</a></li>
                    <li><a href="#">Условия использования</a></li>
                    </ul>
                </div>
                </div>
                <div className="footer-bottom">
                <p>&copy; 2025 Студент. Все права защищены.</p>
                </div>
        </footer>
    )
}