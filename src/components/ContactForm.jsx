// src/components/ContactForm.jsx
import { useEffect, useState } from 'react';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Відкриваємо модальне вікно через 1 хвилину
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 5000); // 60000 мс = 1 хв

    // Очистка таймера при розмонтуванні
    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null; // Не показуємо модальне вікно поки isOpen = false

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-6 rounded-xl shadow-2xl w-full max-w-md relative">
        <button
          className="absolute top-2 right-2 text-red-500 font-bold hover:text-red-700"
          onClick={() => setIsOpen(false)}
        >
          Закрити
        </button>

        <h2 className="text-2xl font-bold mb-4 text-center">Зв'яжіться зі мною</h2>

        <form
          action="https://formspree.io/f/mkopgekd"
          method="POST"
          className="flex flex-col space-y-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Ім'я"
            className="border border-gray-300 p-2 rounded"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="border border-gray-300 p-2 rounded"
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Телефон"
            className="border border-gray-300 p-2 rounded"
            required
          />
          <textarea
            name="message"
            placeholder="Повідомлення"
            rows="4"
            className="border border-gray-300 p-2 rounded"
            required
          ></textarea>

          <button
            type="submit"
            className="bg-red-500 text-white p-2 rounded hover:bg-red-600 transition-colors"
          >
            Відправити
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;