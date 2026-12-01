import { useEffect } from 'react';

export default function StageModal({ item, items, onSelect, onClose }) {
  useEffect(() => {
    if (!item) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-window stage-modal-window"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="stage-modal-title"
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Закрыть"
        >
          ✕
        </button>

        <div className="stage-modal-header">
          <span className="stage-modal-badge">ЭТАП {item.num}</span>
          <h3 id="stage-modal-title" className="stage-modal-title">
            {item.heading}
          </h3>
          <p className="stage-modal-lead">{item.desc}</p>
        </div>

        <div className="stage-modal-body">
          <p className="stage-modal-text">{item.details}</p>

          <ul className="stage-modal-list">
            {item.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="stage-modal-summary">
          <span className="stage-summary-label">Результат этапа:</span>
          <span className="stage-summary-value">{item.summary}</span>
        </div>

        <div className="stage-modal-footer">
          <div className="stage-switcher" role="tablist" aria-label="Переключение этапов">
            {items.map((entry) => (
              <button
                key={entry.num}
                type="button"
                role="tab"
                aria-selected={entry.num === item.num}
                className={`stage-switch-btn ${entry.num === item.num ? 'active' : ''}`}
                onClick={() => onSelect(entry.num)}
              >
                {entry.num} {entry.title}
              </button>
            ))}
          </div>

          <button type="button" className="btn-modal-action stage-close-btn" onClick={onClose}>
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
}
