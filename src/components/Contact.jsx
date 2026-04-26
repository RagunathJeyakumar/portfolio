import { useRef, useEffect, useState } from 'react';
import './Contact.css';

export default function Contact() {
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
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      {/* Ambient orbs */}
      <div className="contact__orb contact__orb--blue" />
      <div className="contact__orb contact__orb--violet" />

      <div className="container">
        <div className={`contact__inner ${isVisible ? 'contact__inner--visible' : ''}`}>
          <span className="label-caps contact__label">Get In Touch</span>

          <h2 className="contact__heading">
            Got a project in mind?
            <br />
            <span className="contact__heading-accent">Let's build it together.</span>
          </h2>

          <p className="body-lg contact__desc">
            I&apos;m always open to discussing new opportunities, interesting
            projects, or just talking tech over coffee.
          </p>

          <div className="contact__actions">
            <a href="mailto:your.email@example.com" className="contact__btn contact__btn--primary" id="cta-email">
              <span className="material-icons">mail</span>
              <span>Say Hello</span>
            </a>
            <a href="/Ragunath_SJ_Resume.pdf" download="Ragunath_SJ_Resume.pdf" className="contact__btn contact__btn--secondary" id="cta-resume">
              <span className="material-icons">description</span>
              <span>Download Resume</span>
            </a>
          </div>

          <div className="contact__divider" />

          <div className="contact__socials">
            <a href="https://www.linkedin.com/in/ragunath-jeyakumar-368211231/" target="_blank" rel="noopener noreferrer" className="contact__social" id="social-linkedin">
              <span>LinkedIn</span>
              <span className="material-icons contact__social-icon">north_east</span>
            </a>
            <a href="https://github.com/RagunathJeyakumar?tab=repositories" target="_blank" rel="noopener noreferrer" className="contact__social" id="social-github">
              <span>GitHub</span>
              <span className="material-icons contact__social-icon">north_east</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
