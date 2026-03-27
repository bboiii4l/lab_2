// src/components/Skills.jsx
function Skills() {
    return (
      <section className="bg-white p-6 rounded-xl shadow-xl hover:shadow-2xl border-2 border-red-200 hover:scale-105  transition-all duration-300 w-full max-w-3xl">
        <h2 className="text-3xl font-bold mb-4 border-b-2 pb-2 border-indigo-300">Навички</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>HTML (базовий рівень)</li>
          <li>Основи UI/UX дизайну</li>
          <li>Робота у Figma</li>
          <li>Основи веб-дизайну</li>
        </ul>
      </section>
    );
  }
  
  export default Skills;