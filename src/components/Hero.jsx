export default function Hero({ onExplore }) {
  return (
    <section className="hero-section">
      <div className="hero-text-col">
        <span className="hero-badge">ЦИФРОВАЯ СРЕДА</span>
        <h1 className="hero-title">
          Создаём пространство
          <br />
          для ваших идей
        </h1>
        <p className="hero-desc">
          Продуманный подход, ясная навигация и решения, которые помогают двигаться вперёд.
        </p>
        <div>
          <button type="button" className="btn-explore" onClick={onExplore}>
            Изучить
          </button>
        </div>
      </div>

      <div className="hero-visual-col">
        <div className="visual-card">
          <div className="art-composition">
            <div className="art-circle-yellow" aria-hidden="true"></div>
            <div className="art-circle-green" aria-hidden="true"></div>
            <div className="art-pill">
              <span>ФОРМА • ЦВЕТ • СМЫСЛ</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
