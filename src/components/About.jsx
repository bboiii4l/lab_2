// src/components/About.jsx
function About() {
  return (
    <section className="bg-white p-6 rounded-xl shadow-lg border-2 border-red-200 hover:scale-105 transition-transform duration-300 w-full max-w-3xl">
      <h2 className="text-2xl font-semibold mb-4">Про мене</h2>
      <p className="text-slate-800">
        Я студент 3 курсу, який цікавиться веб-розробкою, UI/UX дизайном та технологіями.
        Зараз активно вивчаю HTML, CSS та основи дизайну інтерфейсів.
        Моя мета — стати професійним Frontend розробником.
      </p>
    </section>
  );
}

export default About;