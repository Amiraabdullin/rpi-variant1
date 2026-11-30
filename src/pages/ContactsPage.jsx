import { Link } from 'react-router-dom';

export default function ContactsPage({ onOpenContact }) {
  return (
    <div className="subpage-container">
      <div className="subpage-card">
        <span className="hero-badge">КОНТАКТЫ</span>
        <h1 className="subpage-title">Будем на связи</h1>
        <p className="subpage-desc">
          Готовы обсудить новую идею, проект или ответить на любые возникшие вопросы.
        </p>

        <div className="subpage-grid">
          <div className="feature-card">
            <span className="card-num">01</span>
            <div>
              <div className="card-title">Электронная почта</div>
              <p className="subpage-card-text">contact@northform.dev</p>
            </div>
          </div>
          <div className="feature-card">
            <span className="card-num">02</span>
            <div>
              <div className="card-title">Локация</div>
              <p className="subpage-card-text">г. Казань, ул. Карла Маркса, 72</p>
            </div>
          </div>
          <div className="feature-card">
            <span className="card-num">03</span>
            <div>
              <div className="card-title">График работы</div>
              <p className="subpage-card-text">Пн — Пт: 9:00 – 18:00 (МСК)</p>
            </div>
          </div>
        </div>

        <div className="subpage-actions" style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
          <button type="button" className="btn-explore" onClick={onOpenContact}>
            Написать нам
          </button>
          <Link to="/" className="btn-secondary-link">
            ← На главную
          </Link>
        </div>
      </div>
    </div>
  );
}
