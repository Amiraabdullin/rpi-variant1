import { useState } from 'react';

export default function ContactModal({ isOpen, onClose }) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    message: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.contact.trim()) return;
    setFormSubmitted(true);
  };

  const handleReset = () => {
    setFormSubmitted(false);
    setFormData({ name: '', contact: '', message: '' });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleReset}>
      <div
        className="modal-window"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <button
          type="button"
          className="modal-close"
          onClick={handleReset}
          aria-label="Закрыть"
        >
          ✕
        </button>

        {formSubmitted ? (
          <div className="modal-success">
            <h3>Заявка отправлена</h3>
            <p>Спасибо за обращение! Мы ответим вам в течение рабочего дня.</p>
            <button type="button" className="btn-modal-action" onClick={handleReset}>
              Понятно
            </button>
          </div>
        ) : (
          <div>
            <span className="modal-category">СВЯЗЬ</span>
            <h3 className="modal-title">Обсудить проект</h3>
            <p className="modal-subtitle">
              Заполните поля ниже, и мы свяжемся с вами для уточнения деталей.
            </p>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label htmlFor="contact-name">Ваше имя</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Иван"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-info">Телефон или Email</label>
                <input
                  id="contact-info"
                  type="text"
                  placeholder="name@example.com или +7 999 123-45-67"
                  required
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-message">Комментарий или задача</label>
                <textarea
                  id="contact-message"
                  rows="3"
                  placeholder="Расскажите о вашей идее..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button type="submit" className="btn-modal-submit">
                Отправить заявку
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
