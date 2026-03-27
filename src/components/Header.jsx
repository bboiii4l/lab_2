// src/components/Header.jsx
import React from 'react';

function Header({ theme, toggleTheme }) {
  return (
    <header className="flex flex-col items-center bg-red-500 text-white p-8 rounded-b-3xl shadow-lg w-full max-w-3xl">
      <h1 className="text-4xl font-bold tracking-wide mb-2">Андрій Бобик</h1>
      <p className="text-xl opacity-90">Студент | Майбутній Frontend розробник</p>
      <button
        onClick={toggleTheme}
        className="mt-4 px-4 py-2 bg-white text-red-500 font-semibold rounded-lg shadow hover:bg-gray-100 transition"
      >
        {theme === 'light' ? 'Темна тема' : 'Світла тема'}
      </button>
    </header>
  );
}

export default Header;