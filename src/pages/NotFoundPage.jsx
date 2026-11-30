import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="subpage-container">
      <div className="subpage-card" style={{ textAlign: 'center' }}>
        <span className="hero-badge">404 ОШИБКА</span>
        <h1 className="subpage-title">Страница не найдена</h1>
        <p className="subpage-desc" style={{ margin: '0 auto 32px' }}>
          Запрашиваемый раздел не существует или был перемещён.
        </p>
        <Link to="/" className="btn-explore">
          ← Вернуться на главную
        </Link>
      </div>
    </div>
  );
}
