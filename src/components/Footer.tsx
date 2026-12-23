import { useLayoutEffect, useRef } from 'react';
import { RouteSlug, SHOW_PLAYGROUND } from '../routes';

// Share of the footer that must be uncovered before the page settles back
const OPEN_RATIO = 0.4;

interface FooterProps {
  currentRoute: RouteSlug;
  onNavigate: (slug: RouteSlug, hash?: string) => void;
}

export function Footer({ currentRoute, onNavigate }: FooterProps) {
  const ref = useRef<HTMLElement>(null);
  // Marks where the page ends. The pinned footer is always "in view", so scrolling and measuring use this instead.
  const endRef = useRef<HTMLDivElement>(null);

  // The footer stays pinned while the page slides off it, then `main` settles back into a rounded card.
  // `footer-near` enables the transition only while the footer is showing, so jumping to the top never
  // shows the page sliding back.
  useLayoutEffect(() => {
    const footer = ref.current;
    const end = endRef.current;
    if (!footer || !end) return;
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = footer.offsetHeight;
      const uncovered = window.innerHeight - end.getBoundingClientRect().top;
      root.classList.toggle('footer-near', uncovered > 0);
      root.classList.toggle('footer-open', uncovered >= height * OPEN_RATIO);
      // A footer taller than the screen has to scroll, or its top could never be reached
      footer.classList.toggle('is-tall', height > window.innerHeight);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = new ResizeObserver(queue);
    resize.observe(document.body);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    queue();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      root.classList.remove('footer-near', 'footer-open');
    };
  }, [currentRoute]);

  // Tabbing to a link that is still covered by the page scrolls the footer into the open
  const uncover = () => {
    if (document.documentElement.classList.contains('footer-open')) return;
    // Next frame, so the browser's own scroll-to-focus doesn't cancel it
    requestAnimationFrame(() => endRef.current?.scrollIntoView());
  };

  return (
    <>
      <div id="contact" ref={endRef} />
      <footer className="footer" ref={ref} onFocus={uncover}>
        <div className="footer-top">
          <div className="footer-left">
            <p className="eyebrow">Contact</p>
            <h2>Let’s start creating together</h2>
            <div className="contact-info">
              <div className="ci-item">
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
        <div className="footer-bottom">
          <p>© Siddharth Pushkar, Experience &amp; Product Designer</p>
        </div>
      </footer>
    </>
  );
}
