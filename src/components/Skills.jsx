import { useRef, useEffect, useState } from 'react';
import './Skills.css';

const skillCategories = [
  {
    title: 'Languages',
    icon: 'code',
    skills: ['Java', 'C', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Backend',
    icon: 'dns',
    skills: ['Spring Boot', 'Netty Framework', 'ActiveMQ', 'REST APIs', 'PostgreSQL'],
  },
  {
    title: 'Workflow & AI',
    icon: 'account_tree',
    skills: ['Camunda BPM', 'n8n', 'MCP', 'BPMN 2.0', 'Process Automation'],
  },
  {
    title: 'Frontend',
    icon: 'web',
    skills: ['React', 'Vite', 'AngularJS', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'Vanilla CSS', 'Google Fonts', 'Material Icons', 'Responsive Design'],
  },
];

export default function Skills() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="skills" id="skills" ref={sectionRef}>
      <div className="container">
        <div className="skills__header">
          <span className="label-caps skills__label">Capabilities</span>
          <h2 className="display-xl">The Arsenal</h2>
          <p className="body-lg skills__desc">
            A battle-tested toolkit spanning backend systems, workflow orchestration,
            and frontend development.
          </p>
        </div>

        <div className={`skills__grid ${isVisible ? 'skills__grid--visible' : ''}`}>
          {skillCategories.map((cat, i) => (
            <div
              key={cat.title}
              className="skills__card glass-card"
              style={{ '--card-delay': `${i * 0.12}s` }}
              id={`skill-${cat.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="skills__card-icon">
                <span className="material-icons">{cat.icon}</span>
              </div>
              <h3 className="headline-md skills__card-title">{cat.title}</h3>
              <ul className="skills__list">
                {cat.skills.map((skill) => (
                  <li key={skill} className="skills__item">
                    <span className="skills__item-dot" />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
