import { useRef, useEffect, useState } from 'react';
import './About.css';

const stats = [
  { value: '1+', label: 'Years Experience' },
  { value: '12+', label: 'Skills & Tools' },
  { value: '5+', label: 'Projects Built' },
  { value: '∞', label: 'Lines of Java' },
];

export default function About() {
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
    <section className="about" id="about" ref={sectionRef}>
      <div className="container">
        <div className={`about__content ${isVisible ? 'about__content--visible' : ''}`}>
          <div className="about__text">
            <span className="label-caps about__label">About</span>
            <h2 className="display-xl about__heading">
              The engineer behind the systems.
            </h2>
            <div className="about__body">
              <p className="body-lg">
                I&apos;m a software engineer with a passion for building backend systems
                that just work. My core expertise lies in Java and Spring Boot, with
                deep hands-on experience orchestrating complex business workflows
                using Camunda BPM.
              </p>
              <p className="body-lg">
                From high-throughput messaging with Netty and ActiveMQ to workflow
                automation with n8n and MCP, I thrive at the intersection of
                reliability engineering and intelligent automation. I also enjoy
                building clean frontends with HTML, CSS, JavaScript, and AngularJS.
              </p>
            </div>
          </div>

          <div className="about__visual">
            <div className="about__avatar-frame">
              <div className="about__avatar-ring about__avatar-ring--outer" />
              <div className="about__avatar-ring about__avatar-ring--inner" />
              <img
                src="/ragunath-photo.jpeg"
                alt="Ragunath S J"
                className="about__avatar-img"
              />
            </div>
          </div>
        </div>

        <div className={`about__stats ${isVisible ? 'about__stats--visible' : ''}`}>
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="about__stat glass-card"
              style={{ '--stat-delay': `${0.3 + i * 0.1}s` }}
            >
              <span className="about__stat-value">{stat.value}</span>
              <span className="about__stat-label label-caps">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
