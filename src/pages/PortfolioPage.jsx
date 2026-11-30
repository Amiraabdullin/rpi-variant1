import { Link } from 'react-router-dom';

export default function PortfolioPage() {
  const projects = [
    {
      num: '01',
      title: 'Digital Platform',
      category: 'Веб-сервис',
      desc: 'Интерактивная среда для совместной работы распределённых команд.',
    },
    {
      num: '02',
      title: 'Design System',
      category: 'UI-кит',
      desc: 'Комплект переиспользуемых React-компонентов со строгой документацией.',
    },
    {
      num: '03',
      title: 'Spatial Brand',
      category: 'Брендинг',
      desc: 'Визуальная концепция и цифровая презентация архитектурного бюро.',
    },
  ];

  return (
    <div className="subpage-container">
      <div className="subpage-card">
        <span className="hero-badge">ПОРТФОЛИО</span>
        <h1 className="subpage-title">Избранные проекты</h1>
        <p className="subpage-desc">
          Примеры реализованных интерфейсов, сочетающих визуальную лаконичность и техническую продуманность.
        </p>

        <div className="subpage-grid">
          {projects.map((p) => (
            <div key={p.num} className="feature-card">
              <span className="card-num">{p.num}</span>
              <div>
                <span className="subpage-tag">{p.category}</span>
                <div className="card-title">{p.title}</div>
                <p className="subpage-card-text">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="subpage-actions">
          <Link to="/" className="btn-explore">
            ← На главную
          </Link>
        </div>
      </div>
    </div>
  );
}
