// src/components/Reviews.jsx
import { useEffect, useState } from 'react';

function Reviews() {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    // Замінити 1 на свій номер варіанту, якщо потрібно
    fetch('https://jsonplaceholder.typicode.com/posts/2/comments')
      .then((res) => res.json())
      .then((data) => setComments(data))
      .catch((err) => console.error('Помилка завантаження коментарів:', err));
  }, []);

  return (
    <section className="w-full max-w-3xl space-y-4">
      <h2 className="text-2xl font-bold mb-4 text-center">Відгуки</h2>
      <div className="grid gap-4">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="bg-white p-4 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
          >
            <p className="font-semibold text-slate-800">{comment.name}</p>
            <p className="text-gray-600 text-sm mb-2">{comment.email}</p>
            <p className="text-gray-700">{comment.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;