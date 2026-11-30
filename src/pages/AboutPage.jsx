import { Link } from 'react-router-dom';

export default function AboutPage() {
  return (
    <div className="subpage-container">
      <div className="subpage-card">
        <span className="hero-badge">О ПРОЕКТЕ</span>
        <h1 className="subpage-title">Философия NORTH / FORM</h1>
        <p className="subpage-desc">
          Мы объединяем строгую геометрию, выразительную цветовую палитру и передовые веб-технологии.
          Каждый наш интерфейс проектируется с фокусом на ясность восприятия, удобство пользователя и высокую скорость загрузки.
        </p>

        <div className="subpage-grid">
          <div className="feature-card">
            <span className="card-num">01</span>
            <div>
              <div className="card-title">Форма</div>
              <p className="subpage-card-text">Чистая визуальная структура и выверенная сетка.</p>
            </div>
          </div>
          <div className="feature-card">
            <span className="card-num">02</span>
            <div>
              <div className="card-title">Цвет</div>
              <p className="subpage-card-text">Гармоничные природные оттенки и контрастные акценты.</p>
            </div>
          </div>
          <div className="feature-card">
            <span className="card-num">03</span>
            <div>
              <div className="card-title">Смысл</div>
              <p className="subpage-card-text">Понятная навигация без визуального шума.</p>
            </div>
          </div>
        </div>

        <div className="subpage-actions">
          <Link to="/" className="btn-explore">
            ← Вернуться на главную
          </Link>
        </div>
      </div>
    </div>
  );
}
