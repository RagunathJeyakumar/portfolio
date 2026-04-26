import { useEffect, useRef } from 'react';
import './Hero.css';

export default function Hero() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Create floating particles
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.5 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connecting lines
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(75, 142, 255, ${0.06 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      // Draw particles
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(173, 198, 255, ${p.opacity})`;
        ctx.fill();

        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });

      animationId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="hero" id="hero">
      <canvas ref={canvasRef} className="hero__canvas" />

      {/* Ambient glow orbs */}
      <div className="hero__orb hero__orb--blue" />
      <div className="hero__orb hero__orb--violet" />

      <div className="hero__content container">
        <div className="hero__badge animate-in">
          <span className="hero__badge-dot" />
          <span className="label-caps">Open to Opportunities</span>
        </div>

        <h1 className="hero__title animate-in delay-1">
          <span className="hero__title-line">SOFTWARE</span>
          <span className="hero__title-line hero__title-line--accent">
            ENGINEER <span className="hero__title-gradient">&amp; BUILDER</span>
          </span>
        </h1>

        <p className="hero__subtitle body-lg animate-in delay-2">
          Backend engineer specializing in Java, Spring Boot, and workflow
          orchestration with Camunda BPM. Building robust, scalable systems
          that power real-world business processes.
        </p>

        <div className="hero__actions animate-in delay-3">
          <a href="#projects" className="hero__btn hero__btn--primary">
            <span>View My Work</span>
            <span className="material-icons">south</span>
          </a>
          <a href="#about" className="hero__btn hero__btn--ghost">
            <span>About Me</span>
          </a>
        </div>

        <div className="hero__scroll-indicator animate-in delay-5">
          <div className="hero__scroll-line" />
          <span className="label-caps">Scroll</span>
        </div>
      </div>
    </section>
  );
}
