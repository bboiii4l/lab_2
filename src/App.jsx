import { useState, useEffect } from "react";
import Header from './components/Header';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  const [theme, setTheme] = useState("light");

  // Автоматичне встановлення теми по часу
  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 7 && hour < 21) {
      setTheme("light");
    } else {
      setTheme("dark");
    }
  }, []);

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <main className={`min-h-screen flex flex-col items-center p-6 space-y-8 font-serif transition-colors duration-500
      ${theme === "dark" ? "dark bg-gray-900 text-gray-100" : "bg-slate-100 text-gray-900"}`}>
      
      <Header theme={theme} toggleTheme={toggleTheme} />
      <About />
      <Experience />
      <Skills />
      <Education />
      <Reviews />
      <Footer />
      <ContactForm />
    </main>
  );
}

export default App;