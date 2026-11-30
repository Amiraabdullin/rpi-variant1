export default function Cards() {
  const items = [
    {
      num: '01',
      title: 'Идея',
      desc: 'Анализ задач и формирование концептуального видения проекта.',
    },
    {
      num: '02',
      title: 'Подход',
      desc: 'Чистая архитектура, продуманный UX и внимание к деталям.',
    },
    {
      num: '03',
      title: 'Результат',
      desc: 'Готовый цифровой продукт с высокой производительностью.',
    },
  ];

  return (
    <section className="cards-section" id="cards">
      <div className="cards-grid">
        {items.map((item) => (
          <div key={item.num} className="feature-card">
            <span className="card-num">{item.num}</span>
            <span className="card-title">{item.title}</span>
          </div>
        ))}
      </div>
      <div className="variant-label">ВАРИАНТ 01 &nbsp;/&nbsp; 30</div>
    </section>
  );
}
