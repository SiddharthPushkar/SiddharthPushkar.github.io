import { useEffect, useRef } from 'react';
import { RouteSlug, SHOW_PLAYGROUND } from '../routes';

interface FooterProps {
  onNavigate: (slug: RouteSlug, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const ref = useRef<HTMLElement>(null);

  // Footer rises into place as it scrolls in (Framer scroll transform: y -500 -> 0 over the footer's own height)
  useEffect(() => {
    const footer = ref.current;
    if (!footer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const lift = () => {
      frame = 0;
      footer.style.transform = '';
      const { top, height } = footer.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight - top) / height));
      footer.style.transform = p < 1 ? `translateY(${-500 * (1 - p)}px)` : '';
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(lift);
    };
    const resize = new ResizeObserver(queue);
    resize.observe(document.body);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    lift();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      footer.style.transform = '';
    };
  }, []);

  return (
    <footer id="contact" className="footer" ref={ref}>
      <div className="footer-top">
        <div className="footer-left">
          <p className="eyebrow">Contact</p>
          <h2>Let’s start creating together</h2>
          <div className="contact-info slide-x">
            <div className="ci-item slide-x">
              <p className="ci-label">Get in touch</p>
              <a className="ci-link arrow-link" href="mailto:sid.pushkar@gmail.com">
                <span>sid.pushkar@gmail.com</span>
                <i className="arr" aria-hidden="true"></i>
              </a>
            </div>
            <div className="ci-item">
              <p className="ci-label">Phone</p>
              <a className="ci-link" href="tel:+919654709285">
                <span>+91 9654709285</span>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-right">
          <ul className="footer-nav">
            <li>
              <a
                href="/"
                className="roll"
                data-text="Home"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('');
                }}
              >
                <span>Home</span>
              </a>
            </li>
            {SHOW_PLAYGROUND && (
              <li>
                <a
                  href="/playground"
                  className="roll"
                  data-text="Playground"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('playground');
                  }}
                >
                  <span>Playground</span>
                </a>
              </li>
            )}
            <li>
              <a
                href="/about"
                className="roll"
                data-text="About"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('about');
                }}
              >
                <span>About</span>
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="roll"
                data-text="Contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Contact</span>
              </a>
            </li>
          </ul>
          <ul className="social">
            <li>
              <a
                className="arrow-link"
                href="https://www.linkedin.com/in/siddharth-pushkar-b8478710b/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>LinkedIn</span>
                <i className="arr" aria-hidden="true"></i>
              </a>
            </li>
            <li>
              <a
                className="arrow-link"
                href="https://www.behance.net/siddharpushkar"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Behance</span>
                <i className="arr" aria-hidden="true"></i>
              </a>
            </li>
            <li>
              <a
                className="arrow-link"
                href="https://www.instagram.com/siddharthpushkar/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Instagram</span>
                <i className="arr" aria-hidden="true"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom"></div>
    </footer>
  );
}
