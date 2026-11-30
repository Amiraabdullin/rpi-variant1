import { Link } from 'react-router-dom';

export default function BlogPage() {
  const articles = [
    {
      num: '01',
      title: 'Геометрия в интерфейсах',
      date: 'Ноябрь 2026',
      desc: 'Как простые формы и свободное пространство помогают пользователю концентрироваться на главном.',
    },
    {
      num: '02',
      title: 'Быстрый фронтенд на React 19',
      date: 'Октябрь 2026',
      desc: 'Практические приёмы оптимизации размера бандла и минимизации повторных рендеров.',
    },
    {
      num: '03',
      title: 'Цветовая гармония в вебе',
      date: 'Сентябрь 2026',
      desc: 'Баланс контраста, тёплых оттенков и доступности интерфейса по стандарту WCAG.',
    },
  ];

  return (
    <div className="subpage-container">
      <div className="subpage-card">
        <span className="hero-badge">БЛОГ</span>
        <h1 className="subpage-title">Заметки и статьи</h1>
        <p className="subpage-desc">
          Делимся опытом разработки, визуальными экспериментами и инженерными находками.
        </p>

        <div className="subpage-grid">
          {articles.map((a) => (
            <div key={a.num} className="feature-card">
              <span className="card-num">{a.num}</span>
              <div>
                <span className="subpage-tag">{a.date}</span>
                <div className="card-title">{a.title}</div>
                <p className="subpage-card-text">{a.desc}</p>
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
