import { useState, useEffect } from "react";
import Greeting from "./components/Greeting";
import UserCard from "./components/UserCard";
import TaskList from "./components/TaskList";
import TechnologyNotes from "./components/TechnologyNotes";
import Counter from "./components/Counter";
import RegistrationForm from "./components/RegistrationForm";
import ContactForm from "./components/ContactForm";
import WindowSizeTracker from "./components/WindowSizeTracker";
import UserProfile from "./components/UserProfile";

function App() {
  const [technologies, setTechnologies] = useState([
    {
      id: 1,
      title: "React Components",
      description: "Изучение базовых компонентов",
      status: "not-started",
      notes: ""
    },
    {
      id: 2,
      title: "Hooks",
      description: "useState, useEffect, мемоизация",
      status: "in-progress",
      notes: ""
    },
    {
      id: 3,
      title: "Routing",
      description: "Навигация между страницами",
      status: "completed",
      notes: ""
    }
  ]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("techTrackerData");
      if (saved) {
        setTechnologies(JSON.parse(saved));
        console.log("Данные загружены из localStorage");
      }
    } catch (err) {
      console.warn("Ошибка загрузки из localStorage:", err);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("techTrackerData", JSON.stringify(technologies));
    } catch (err) {
      console.warn("Ошибка записи в localStorage:", err);
    }
  }, [technologies]);

  const updateTechnologyNotes = (techId, newNotes) => {
    setTechnologies((prev) =>
      prev.map((t) => (t.id === techId ? { ...t, notes: newNotes } : t))
    );
  };

  const [searchQuery, setSearchQuery] = useState("");
  const filteredTechnologies = technologies.filter(
    (tech) =>
      tech.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tech.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="site">
      <header className="site-header">
        <div className="site-header__inner container">
          <a className="site-header__brand" href="#">Ильяс Улубеков — ЭФБО 14 24</a>
          <nav className="site-nav" aria-label="Основная навига">
            <ul className="site-nav__list">
              <li><a href="#top">Главная</a></li>
              <li><a href="#projects">Проекты</a></li>
              <li><a href="#contacts">Контакты</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="container" id="top">
        <Greeting />

        <section id="widgets" className="section">
          <h2>Виджеты и примеры (Практики 19-21)</h2>
          <div className="grid">
            <div className="card">
              <h3>Счётчик (useState)</h3>
              <Counter />
            </div>

            <div className="card">
              <h3>Форма регистрации</h3>
              <RegistrationForm />
            </div>

            <div className="card">
              <h3>Контактная форма (контролируемая)</h3>
              <ContactForm />
            </div>

            <div className="card">
              <h3>Отслеживание окна (useEffect)</h3>
              <WindowSizeTracker />
            </div>

            <div className="card">
              <h3>Профиль (fetch example)</h3>
              <UserProfile />
            </div>
          </div>
        </section>

        <section id="projects" className="section">
          <h2>Изучаемые технологии</h2>

          <div className="search-box">
            <input
              type="text"
              placeholder="Поиск технологий..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <span>Найдено: {filteredTechnologies.length}</span>
          </div>

          {filteredTechnologies.map((tech) => (
            <article key={tech.id} className="technology-card">
              <h3>{tech.title}</h3>
              <p>{tech.description}</p>
              <p><strong>Статус:</strong> {tech.status}</p>

              <TechnologyNotes
                techId={tech.id}
                notes={tech.notes}
                onNotesChange={updateTechnologyNotes}
              />
            </article>
          ))}
        </section>

        <section id="students" className="section">
          <h2>Карточка студента и задачи</h2>
          <UserCard name="Ильяс Улубеков" role="Студент, ЭФБО 14 24" />
          <TaskList />
        </section>

        <section id="contacts" className="section">
          <h2>Контакты</h2>
          <p>Email: Ilias@gmail.com</p>
        </section>

      </main>

      <footer className="site-footer">
        <div className="container">
          <p>&copy; 2025 Ильяс Улубеков — ЭФБО 14 24</p>
        </div>
      </footer>
    </div>
  );
}

export default App;