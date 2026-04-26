import { useRef, useEffect, useState } from 'react';
import './Projects.css';

const projects = [
  {
    id: 'taskflow-engine',
    title: 'TASKFLOW ENGINE',
    subtitle: 'BPMN Workflow Orchestrator',
    description: 'A lightweight BPMN-based task orchestration engine built from scratch. Supports parallel gateways, timer events, and human task forms with a clean REST API layer.',
    tags: ['Java', 'Spring Boot', 'BPMN 2.0', 'REST API'],
    year: '2025',
    color: '#4b8eff',
  },
  {
    id: 'netty-chat',
    title: 'REALTALK',
    subtitle: 'High-Performance Chat Server',
    description: 'A real-time messaging server powered by Netty\'s non-blocking I/O. Supports WebSocket connections, message queuing via ActiveMQ, and horizontal scaling.',
    tags: ['Netty', 'ActiveMQ', 'Java', 'WebSocket'],
    year: '2024',
    color: '#ff6b4b',
  },
  {
    id: 'automate-hub',
    title: 'AUTOMATE HUB',
    subtitle: 'n8n + MCP Integration Platform',
    description: 'A self-hosted automation platform combining n8n workflows with Model Context Protocol (MCP) to build AI-powered data pipelines and cross-service integrations.',
    tags: ['n8n', 'MCP', 'Node.js', 'Automation'],
    year: '2025',
    color: '#BF5AF2',
  },
  {
    id: 'devboard',
    title: 'DEVBOARD',
    subtitle: 'Developer Dashboard SPA',
    description: 'A single-page developer dashboard built with AngularJS featuring real-time system metrics, CI/CD pipeline status, and project health monitoring with responsive charts.',
    tags: ['AngularJS', 'JavaScript', 'HTML/CSS', 'REST'],
    year: '2024',
    color: '#34c759',
  },
];

function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <article
      ref={cardRef}
      className={`project-card glass-card ${isVisible ? 'project-card--visible' : ''}`}
      style={{
        '--card-accent': project.color,
        '--delay': `${index * 0.12}s`,
        transform: `perspective(800px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      id={`project-${project.id}`}
    >
      {/* Top glow accent */}
      <div className="project-card__glow" />

      <div className="project-card__header">
        <span className="label-caps project-card__year">{project.year}</span>
        <span className="material-icons project-card__arrow">north_east</span>
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__subtitle">{project.subtitle}</p>
        <p className="project-card__description">{project.description}</p>
      </div>

      <div className="project-card__tags">
        {project.tags.map((tag) => (
          <span key={tag} className="project-card__tag label-caps">{tag}</span>
        ))}
      </div>

      {/* Simulated preview area */}
      <div className="project-card__preview">
        <div className="project-card__preview-grid">
          <div className="project-card__preview-bar" />
          <div className="project-card__preview-bar" />
          <div className="project-card__preview-bar" />
          <div className="project-card__preview-circle" />
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="container">
        <div className="projects__header">
          <div className="projects__header-text">
            <span className="label-caps projects__label">Portfolio</span>
            <h2 className="display-xl">Selected Works</h2>
            <p className="body-lg projects__desc">
              Personal projects and experiments showcasing my passion for
              backend engineering and workflow automation.
            </p>
          </div>
          <a href="#" className="projects__view-all">
            <span>VIEW ALL</span>
            <span className="material-icons">arrow_forward</span>
          </a>
        </div>

        <div className="projects__grid">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
