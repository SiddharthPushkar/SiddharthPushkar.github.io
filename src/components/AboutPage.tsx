import { useEffect, useRef, type CSSProperties } from 'react';
import {
  Lightbulb, Workflow, PenTool, Layers, Network, Boxes, Sparkles,
  Search, MessagesSquare, FlaskConical, Map, Scale,
  Landmark, HeartPulse, Bot, ShoppingCart, Smartphone,
  Users, Puzzle, Eye, Presentation,
  type LucideIcon,
} from 'lucide-react';
import { routeToPath, RouteSlug, SHOW_PLAYGROUND } from '../routes';

interface AboutPageProps {
  onNavigate: (slug: RouteSlug, hash?: string) => void;
}

// Before/after results, drawn on one shared 0–40% scale so the ranges compare honestly.
const RESULT_SCALE = 40;
const RESULTS: { label: string; from: number; to: number; note: string }[] = [
  { label: 'Blood test bookings', from: 5.4, to: 32, note: 'Employees who booked on welUp' },
  { label: 'Doctor consultations', from: 6, to: 24, note: 'Booked through the new journey' },
  { label: 'Loan conversion', from: 23, to: 28, note: 'Worth an extra ₹1 crore per month' },
  { label: 'Support tickets', from: 35, to: 22, note: 'After adding self-service help' },
];

const PRINCIPLES = [
  {
    title: 'Start with the problem',
    body: 'Before redesigning test bookings, I interviewed employees. 44% didn’t know they had the benefit, and only 12.5% finished booking.',
  },
  {
    title: 'Design the system, not the screen',
    body: 'I led the full design of the Zenze focus app and built it on a scalable system of reusable components.',
  },
  {
    title: 'Plan for when things go wrong',
    body: 'My booking flows cover failed payments, rescheduling and booking for a parent, not only the happy path.',
  },
  {
    title: 'Let evidence decide',
    body: 'At Bobble AI, surveys and interviews shaped an interactive onboarding tutorial. Retention rose by 12%.',
  },
];

interface ExperienceEntry {
  start: string;
  startLabel: string;
  end: string;
  endLabel: string;
  employment: string;
  company: string;
  role: string;
  summary: string;
  metrics?: string[];
  caseStudies?: { title: string; route: RouteSlug }[];
  caseStudyPending?: boolean;
}

const EXPERIENCE: ExperienceEntry[] = [
  {
    start: '2026-06',
    startLabel: 'Jun 2026',
    end: '2026-11',
    endLabel: 'Nov 2026',
    employment: 'Founding team',
    company: '1000XDev',
    role: 'Product Designer · AI shopping assistant (Save8)',
    summary:
      'Designed Save8 from zero to launch with the founders. Turned raw LLM output into a conversational shopping interface that compares deals in real time and matches each purchase with the best bank offer, reward or card.',
    metrics: ['0 → 1 launch with the founders', 'AI / LLM interface'],
    caseStudyPending: true,
  },
  {
    start: '2024-07',
    startLabel: 'Jul 2024',
    end: '2025-12',
    endLabel: 'Dec 2025',
    employment: 'Full-time',
    company: 'SaveIN',
    role: 'UI/UX Designer · Healthcare & lending fintech',
    summary:
      'Redesigned the blood test booking, doctor consultation and loan journeys across welUp and SaveIN, and built a self-assisted journey so users could solve problems without calling support.',
    caseStudies: [
      { title: 'Full Body Test', route: 'full-body-test' },
      { title: 'AI Report Analysis', route: 'ai-report-analysis' },
    ],
  },
  {
    start: '2023-11',
    startLabel: 'Nov 2023',
    end: '2023-12',
    endLabel: 'Dec 2023',
    employment: 'Internship',
    company: 'Betterway',
    role: 'Product Design Intern',
    summary:
      'Designed mobile-first, responsive appointment booking screens and web pages, working with developers and product managers to fit business goals and technical limits.',
  },
  {
    start: '2023-07',
    startLabel: 'Jul 2023',
    end: '2023-09',
    endLabel: 'Sep 2023',
    employment: 'Internship',
    company: 'Atmana',
    role: 'UI/UX Design Intern · BlockerX & Zenze',
    summary:
      'Fixed the onboarding problems that held back BlockerX conversion, then led the full design of the Zenze focus app, including a scalable design system of reusable components.',
    metrics: ['BlockerX onboarding conversion +6%'],
    caseStudies: [{ title: 'Zenze', route: 'zenze' }],
  },
  {
    start: '2022-06',
    startLabel: 'Jun 2022',
    end: '2023-04',
    endLabel: 'Apr 2023',
    employment: 'Internship · 11 mo',
    company: 'Bobble AI',
    role: 'Product Design Intern',
    summary:
      'Turned user surveys and interviews into an interactive onboarding tutorial, designed a live FIFA 2022 scoreboard widget used by thousands during the tournament, and created the Bobble Coins reward system the app still uses.',
    metrics: ['Onboarding retention +12%'],
  },
];

const SKILLS: { group: string; items: { name: string; Icon: LucideIcon }[] }[] = [
  {
    group: 'Design',
    items: [
      { name: 'Product Thinking', Icon: Lightbulb },
      { name: 'End-to-End Flows', Icon: Workflow },
      { name: 'UI & Visual Design', Icon: PenTool },
      { name: 'Wireframes & Prototypes', Icon: Layers },
      { name: 'Information Architecture', Icon: Network },
      { name: 'Design Systems', Icon: Boxes },
      { name: 'Motion & Illustration', Icon: Sparkles },
    ],
  },
  {
    group: 'Research',
    items: [
      { name: 'User Research', Icon: Search },
      { name: 'Empathy & Exploratory Interviews', Icon: MessagesSquare },
      { name: 'Usability Testing', Icon: FlaskConical },
      { name: 'Journey Mapping', Icon: Map },
      { name: 'Competitive Analysis', Icon: Scale },
    ],
  },
  {
    group: 'Domains',
    items: [
      { name: 'Fintech', Icon: Landmark },
      { name: 'Healthcare & Wellness', Icon: HeartPulse },
      { name: 'AI & LLM Interfaces', Icon: Bot },
      { name: 'E-commerce', Icon: ShoppingCart },
      { name: 'Consumer Mobile Apps', Icon: Smartphone },
    ],
  },
  {
    group: 'Working Style',
    items: [
      { name: 'Cross-functional Collaboration', Icon: Users },
      { name: 'Problem Solving', Icon: Puzzle },
      { name: 'Attention to Detail', Icon: Eye },
      { name: 'Stakeholder Storytelling', Icon: Presentation },
    ],
  },
];

const TOOLS: { group: string; items: { name: string; icon: string }[] }[] = [
  {
    group: 'UI & Prototyping',
    items: [
      { name: 'Figma', icon: 'figma.png' },
      { name: 'FigJam', icon: 'figma.png' },
      { name: 'Sketch', icon: 'sketch.png' },
      { name: 'Framer', icon: 'framer.png' },
    ],
  },
  {
    group: 'Visual Design',
    items: [
      { name: 'Photoshop', icon: 'ps.png' },
      { name: 'Illustrator', icon: 'illustrator.png' },
      { name: 'InDesign', icon: 'indesign.png' },
      { name: 'Lightroom', icon: 'lightroom.png' },
    ],
  },
  {
    group: 'Motion & 3D',
    items: [
      { name: 'After Effects', icon: 'after-effects.png' },
      { name: 'Rive', icon: 'rive.jpg' },
      { name: 'Jitter', icon: 'jitter.jpg' },
      { name: 'Blender', icon: 'blender.png' },
    ],
  },
  {
    group: 'AI',
    items: [
      { name: 'Claude', icon: 'claude.jpg' },
      { name: 'ChatGPT', icon: 'chatgpt.png' },
      { name: 'Lovable', icon: 'lovable.webp' },
      { name: 'Figma Make', icon: 'figma.png' },
    ],
  },
  {
    group: 'Collaboration',
    items: [
      { name: 'Jira', icon: 'jira.svg' },
      { name: 'Miro', icon: 'miro.jpg' },
      { name: 'Zeplin', icon: 'zeplin.jpg' },
    ],
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const expTlRef = useRef<HTMLOListElement>(null);
  const resultsRef = useRef<HTMLUListElement>(null);

  // Draw the result ranges from "before" to "after" once, when they come into view.
  useEffect(() => {
    const list = resultsRef.current;
    if (!list) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        list.classList.add('is-drawn');
        observer.disconnect();
      },
      { threshold: 0.25 },
    );
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  // Fill the timeline line in orange as the reader scrolls past each role.
  useEffect(() => {
    const tl = expTlRef.current;
    if (!tl) return;

    let rafId = 0;

    const updateTimeline = () => {
      const items = Array.from(tl.querySelectorAll<HTMLLIElement>(':scope > li'));
      if (items.length < 2) return;

      const tlRect = tl.getBoundingClientRect();
      const firstDotY = 9.5;
      const lastDotY = items[items.length - 1].offsetTop + 9.5;
      const maxSpan = Math.max(1, lastDotY - firstDotY);

      const triggerY = window.innerHeight * 0.56;
      const rawTravel = triggerY - (tlRect.top + firstDotY);
      const clampedTravel = Math.max(0, Math.min(maxSpan, rawTravel));

      tl.style.setProperty('--tl-start', `${firstDotY}px`);
      tl.style.setProperty('--tl-fill', `${clampedTravel.toFixed(1)}px`);

      let currentIdx = 0;
      items.forEach((item, idx) => {
        const dotOffset = item.offsetTop + 9.5 - firstDotY;
        const reached = idx === 0 || clampedTravel >= dotOffset - 2;
        if (reached) currentIdx = idx;
        item.classList.toggle('is-reached', reached);
      });
      items.forEach((item, idx) => item.classList.toggle('is-current', idx === currentIdx));
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateTimeline);
    };

    updateTimeline();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  return (
    <main className="about">
      <section className="about-hero">
        <h1 className="about-name">Siddharth Pushkar</h1>
        <div className="about-hero-inner">
          <div className="sel-frame">
            <div className="sel-move">
              <div className="sel-box">
                <img
                  src="https://framerusercontent.com/images/N9bWljoY20GYniOOS6CduLxHw10.png?scale-down-to=1024"
                  alt="Siddharth Pushkar"
                  draggable={false}
                  width={440}
                  height={550}
                  referrerPolicy="no-referrer"
                />
                <span className="h tl"></span>
                <span className="h tr"></span>
                <span className="h bl"></span>
                <span className="h br"></span>
              </div>
            </div>
          </div>

          <div className="about-intro">
            <p className="about-lede">
              I’m a product designer. I design products that cut through noise and actually work.
            </p>
            <p className="about-sub">
              Most things are overcomplicated. I like simplifying them, not by dumbing things down
              but by thinking harder.
            </p>
            <div className="about-actions">
              <a
                className="resume-btn arrow-link"
                href="https://drive.google.com/file/d/1Ae9ZBi_jyxLZZPdYR0Hk6OBP8ftwvA7w/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Download Resume</span>
                <i className="arr" aria-hidden="true"></i>
              </a>
              <a
                className="about-btn-ghost arrow-link"
                href="/#work"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('', 'work');
                }}
              >
                <span>Projects</span>
                <i className="arr" aria-hidden="true"></i>
              </a>
            </div>
            <dl className="about-facts">
              <div>
                <dt>Experience</dt>
                <dd>3+ years, from startups to a founding team</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>Fintech, healthcare and consumer mobile</dd>
              </div>
              <div>
                <dt>Education</dt>
                <dd>B.Des in Interaction Design, DTU</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="about-body">
        <section className="about-results" aria-labelledby="results-heading">
          <div className="results-head">
            <h2 id="results-heading">What changed after launch</h2>
            <p>
              Four journeys I redesigned at SaveIN.{' '}
              <a
                href={routeToPath('full-body-test')}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  onNavigate('full-body-test');
                }}
              >
                Read the test booking case study
              </a>
            </p>
          </div>
          <ul ref={resultsRef} className="results-list" role="list">
            {RESULTS.map(({ label, from, to, note }) => {
              const style = {
                '--from': `${(from / RESULT_SCALE) * 100}%`,
                '--to': `${(to / RESULT_SCALE) * 100}%`,
                '--low': `${(Math.min(from, to) / RESULT_SCALE) * 100}%`,
                '--span': `${(Math.abs(to - from) / RESULT_SCALE) * 100}%`,
              } as CSSProperties;
              return (
                <li key={label} className={to < from ? 'result is-down' : 'result'} style={style}>
                  <div className="result-text">
                    <h3>{label}</h3>
                    <p>{note}</p>
                  </div>
                  <p className="sr-only">
                    From {from}% to {to}%
                  </p>
                  <div className="result-track" aria-hidden="true">
                    <span className="result-range"></span>
                    <span className="result-handle at-from"></span>
                    <span className="result-handle at-to"></span>
                    <span className="result-num at-from">{from}%</span>
                    <span className="result-num at-to">{to}%</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="about-sec" aria-labelledby="experience-heading">
          <h2 id="experience-heading">Experience</h2>
          <ol ref={expTlRef} className="tl tl-scroll sec-body">
            {EXPERIENCE.map((item, idx) => (
              <li
                key={`${item.company}-${item.start}`}
                className={idx === 0 ? 'is-reached' : undefined}
              >
                <span className="tl-date">
                  <time dateTime={item.start}>{item.startLabel}</time> –{' '}
                  <time dateTime={item.end}>{item.endLabel}</time>
                  <span className="tl-type"> · {item.employment}</span>
                </span>
                <h3>{item.company}</h3>
                <p className="tl-role">{item.role}</p>
                <p className="tl-summary">{item.summary}</p>
                <div className="tl-extra">
                  {item.metrics && (
                    <ul className="experience-metrics" role="list">
                      {item.metrics.map((metric) => <li key={metric}>{metric}</li>)}
                    </ul>
                  )}
                  {item.caseStudies && (
                    <div className="experience-studies">
                      <span>{item.caseStudies.length === 1 ? 'Case study' : 'Case studies'}</span>
                      {item.caseStudies.map(({ title, route }) => (
                        <a
                          key={route}
                          href={routeToPath(route)}
                          onClick={(event) => {
                            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                            event.preventDefault();
                            onNavigate(route);
                          }}
                        >
                          {title}
                        </a>
                      ))}
                    </div>
                  )}
                  {item.caseStudyPending && (
                    <p className="experience-studies">Case study coming soon</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="about-sec">
          <h2>Education</h2>
          <ol className="tl sec-body">
            <li>
              <span className="tl-date">
                <time dateTime="2020-07">Jul 2020</time> – <time dateTime="2024-05">May 2024</time>
              </span>
              <h3>Delhi Technological University</h3>
              <p className="tl-role">Bachelor of Design, Interaction Design</p>
              <small>Formerly known as Delhi College of Engineering (DCE)</small>
            </li>
          </ol>
        </section>

        <section className="about-sec">
          <h2>How I work</h2>
          <ul className="about-principles" role="list">
            {PRINCIPLES.map((p) => (
              <li key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="about-sec about-sec-full" aria-labelledby="tools-skills-heading">
          <h2 id="tools-skills-heading">Tools &amp; Skills</h2>
          <div>
            <div className="about-toolkit about-toolkit-skills">
              {SKILLS.map((col) => (
                <div key={col.group} className="toolkit-col">
                  <h3>{col.group}</h3>
                  <ul>
                    {col.items.map(({ name, Icon }) => (
                      <li key={name}>
                        <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="about-tools">
              {TOOLS.map((row) => (
                <div key={row.group} className="tools-row">
                  <h3>{row.group}</h3>
                  <ul role="list">
                    {row.items.map((item) => (
                      <li key={item.name}>
                        <img
                          src={`/assets/tools/${item.icon}`}
                          alt=""
                          width={22}
                          height={22}
                          loading="lazy"
                          draggable={false}
                        />
                        {item.name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="about-bridge" aria-label="Explore next">
          <a
            href="/#work"
            className="bridge-card arrow-link"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('', 'work');
            }}
          >
            <small>Case studies</small>
            <span>
              Selected Projects
              <i className="arr" aria-hidden="true"></i>
            </span>
          </a>
          {SHOW_PLAYGROUND && (
            <a
              href="/playground"
              className="bridge-card arrow-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('playground');
              }}
            >
              <small>Interactive experiments</small>
              <span>
                Open Playground
                <i className="arr" aria-hidden="true"></i>
              </span>
            </a>
          )}
        </section>
      </div>
    </main>
  );
}
