import { Link } from 'react-router-dom';

export default function ServicesPage() {
  const services = [
    {
      num: '01',
      title: 'Проектирование UI/UX',
      text: 'Создание интуитивно понятных интерфейсов, интерактивных прототипов и дизайн-систем.',
    },
    {
      num: '02',
      title: 'Фронтенд-разработка на React',
      text: 'Разработка быстрых Single Page Applications с поддержкой современных веб-стандартов.',
    },
    {
      num: '03',
      title: 'Оптимизация производительности',
      text: 'Анализ метрик Core Web Vitals, аудит Lighthouse и ускорение загрузки страниц.',
    },
  ];

  return (
    <div className="subpage-container">
      <div className="subpage-card">
        <span className="hero-badge">УСЛУГИ</span>
        <h1 className="subpage-title">Направления работы</h1>
        <p className="subpage-desc">
          Полный цикл создания веб-решений: от концептуального эскиза и прототипа до продакшн-кода.
        </p>

        <div className="subpage-grid">
          {services.map((s) => (
            <div key={s.num} className="feature-card">
              <span className="card-num">{s.num}</span>
              <div>
                <div className="card-title">{s.title}</div>
                <p className="subpage-card-text">{s.text}</p>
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
