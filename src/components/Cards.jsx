import { useState } from 'react';
import StageModal from './StageModal';

const STAGES = [
  {
    num: '01',
    title: 'Идея',
    heading: 'Идея и концепция',
    desc: 'Анализ задач и формирование концептуального видения проекта.',
    details:
      'На первом этапе определяются цели сервиса, ключевые сценарии пользователя и общая визуальная интонация. Важно оставить только нужные элементы, чтобы интерфейс оставался лёгким и понятным с первого экрана.',
    points: [
      'Разбор целевой аудитории и задач продукта',
      'Проработка структуры разделов и логики переходов',
      'Подбор цветовых акцентов и типографической сетки',
    ],
    summary: 'Чёткая концепция и структура будущего интерфейса',
  },
  {
    num: '02',
    title: 'Подход',
    heading: 'Архитектура и подход',
    desc: 'Чистая архитектура, продуманный UX и внимание к деталям.',
    details:
      'Разработка строится на разделении интерфейса на независимые переиспользуемые компоненты. Единые правила отступов, контраста и интерактивных состояний делают взаимодействие предсказуемым на любом экране.',
    points: [
      'Модульная компонентная структура на React',
      'Маршрутизация между разделами без перезагрузки',
      'Адаптивная вёрстка для десктопа, планшета и телефона',
    ],
    summary: 'Масштабируемый код и целостный пользовательский опыт',
  },
  {
    num: '03',
    title: 'Результат',
    heading: 'Готовый результат',
    desc: 'Готовый цифровой продукт с высокой производительностью.',
    details:
      'Финальный этап включает сборку проекта, проверку доступности, аудит скорости загрузки и тестирование всех интерактивных сценариев. Интерфейс работает быстро и не перегружает браузер.',
    points: [
      'Минимальный размер бандла и быстрый первый рендер',
      'Отсутствие визуальных сдвигов при загрузке страниц',
      'Проверка работы форм, модальных окон и навигации',
    ],
    summary: 'Надёжный и быстрый веб-проект, готовый к запуску',
  },
];

export default function Cards() {
  const [activeNum, setActiveNum] = useState(null);

  const activeStage = STAGES.find((item) => item.num === activeNum) || null;

  return (
    <section className="cards-section" id="cards">
      <div className="cards-grid">
        {STAGES.map((item) => (
          <button
            key={item.num}
            type="button"
            className="feature-card feature-card-btn"
            onClick={() => setActiveNum(item.num)}
          >
            <span className="card-num">{item.num}</span>
            <span className="card-title">{item.title}</span>
            <span className="card-arrow" aria-hidden="true">
              →
            </span>
          </button>
        ))}
      </div>
      <div className="variant-label">ВАРИАНТ 01 &nbsp;/&nbsp; 30</div>

      <StageModal
        item={activeStage}
        items={STAGES}
        onSelect={setActiveNum}
        onClose={() => setActiveNum(null)}
      />
    </section>
  );
}
