import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__left">
            <a href="#" className="footer__logo">
              <span className="footer__logo-mark">⬡</span>
              <span className="footer__logo-text">RAGUNATH</span>
            </a>
            <p className="footer__tagline">Software Engineer</p>
          </div>

          <div className="footer__center">
            <span className="footer__copyright label-caps">
              © {new Date().getFullYear()} RAGUNATH S J
            </span>
          </div>

          <div className="footer__right">
            <div className="footer__status">
              <span className="footer__status-dot" />
              <span className="footer__status-text label-caps">Systems Online</span>
            </div>
          </div>
        </div>

        {/* Progress line at very top */}
        <div className="footer__line" />
      </div>
    </footer>
  );
}
