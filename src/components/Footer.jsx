// src/components/Footer.jsx
import { useEffect, useState } from 'react';

function Footer() {
  const [systemInfo, setSystemInfo] = useState({ userAgent: '', platform: '' });

  useEffect(() => {
    // Отримуємо інформацію про систему
    const userAgent = navigator.userAgent;
    const platform = navigator.platform;

    // Зберігаємо в localStorage
    localStorage.setItem('userAgent', userAgent);
    localStorage.setItem('platform', platform);

    // Зчитуємо з localStorage та оновлюємо стан
    const storedUserAgent = localStorage.getItem('userAgent') || '';
    const storedPlatform = localStorage.getItem('platform') || '';

    setSystemInfo({ userAgent: storedUserAgent, platform: storedPlatform });
  }, []);

  return (
    <footer className="bg-red-500 text-white p-6 rounded-t-3xl shadow-lg text-center hover:bg-red-600 transition-colors duration-300 w-full max-w-3xl">
      <h2 className="text-xl font-semibold mb-2">Контакти</h2>
      <p>Email: andrewi4zzz@email.com</p>

      {/* Системна інформація */}
      <div className="mt-4 text-sm text-gray-200">
        <p><strong>Платформа:</strong> {systemInfo.platform}</p>
        <p><strong>Браузер / UA:</strong> {systemInfo.userAgent}</p>
      </div>

      <p className="mt-4 text-sm">© 2026 Андрій Бобик</p>
    </footer>
  );
}

export default Footer;