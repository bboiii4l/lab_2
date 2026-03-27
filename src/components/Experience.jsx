// src/components/Experience.jsx
function Experience() {
  return (
    <section className="bg-white p-6 rounded-xl shadow-lg border-2 border-red-200 hover:scale-105 transition-transform duration-300 w-full max-w-3xl">
      <h2 className="text-2xl font-semibold mb-4">Досвід</h2>
      <ul className="list-disc list-inside space-y-2 text-slate-800">
        <li>Створення простих веб-сторінок на HTML</li>
        <li>Робота з дизайном інтерфейсів у Figma</li>
        <li>Вивчення основ Frontend розробки</li>
      </ul>
    </section>
  );
}

export default Experience;