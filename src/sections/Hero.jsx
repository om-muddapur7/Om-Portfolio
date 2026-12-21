import { useEffect, useRef, useState } from 'react';
import { projects } from '../data/projects.js';

const previews = projects.filter(project => project.featured && project.preview);
const visibleCount = Math.min(6, previews.length);
const split = Math.ceil(visibleCount / 2);

function PreviewRail({ side, items }) {
  return (
    <div className={'hero-preview-rail hero-preview-rail--' + side}>
      {items.map((project, slot) => (
        <a key={slot} className="hero-preview" href={project.demo || project.source}
          target="_blank" rel="noreferrer"
          aria-label={'Open ' + project.title + (project.demo ? ' live demo' : ' source') + ' in a new tab'}>
          <img key={project.title} src={project.preview} alt="" loading="lazy" decoding="async" />
          <span key={project.title + "-title"} className="hero-preview-title">{project.shortTitle || project.title}</span>
        </a>
      ))}
    </div>
  );
}

function HeroPreviews() {
  const container = useRef(null);
  const [rotation, setRotation] = useState({ order: previews, slot: 0 });

  useEffect(() => {
    if (previews.length <= visibleCount) return;
    const timer = window.setInterval(() => {
      if (document.hidden || container.current?.querySelector('.hero-preview:hover, .hero-preview:focus-within')) return;
      setRotation(({ order, slot }) => {
        const next = [...order];
        const incoming = next.splice(visibleCount, 1)[0];
        const outgoing = next[slot];
        next[slot] = incoming;
        next.push(outgoing);
        return { order: next, slot: (slot + 1) % visibleCount };
      });
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div ref={container} className="hero-previews" aria-label="Featured project previews">
      <PreviewRail side="left" items={rotation.order.slice(0, split)} />
      <PreviewRail side="right" items={rotation.order.slice(split, visibleCount)} />
    </div>
  );
}

export default function Hero() {
  return (
<header className="hero">
    <div className="hero-copy">
      <span className="pill glass"><span className="dot"></span>Available for work</span>
      <h1>Om Muddapur</h1>
      <p className="role">
        <span className="role-accessible">I’m a Full Stack Developer</span>
        <span className="role-line" aria-hidden="true">I’m a <b id="typed-role">Full Stack Developer</b><span className="role-caret"></span></span>
        <span className="role-reserve" aria-hidden="true">I’m a <b>AI Integration Developer</b><span className="role-caret"></span></span>
      </p>
      <p className="sub">I build AI tools, developer platforms, and real-time web apps, taking projects from prototype to deployment.</p>
      <div className="btns">
        <a className="btn primary" href="#contact">Contact me</a>
        <a className="btn glass" href="https://drive.google.com/file/d/1Tql_mY4mZQmGf3ahEjuHlIYX6wimF2g7/view?usp=sharing" target="_blank" rel="noreferrer">Download CV</a>
      </div>
      <div className="socials">
        <a className="glass" href="https://github.com/om-muddapur7" target="_blank" rel="noreferrer"><svg aria-hidden="true" focusable="false"><use href="#social-github"></use></svg>GitHub</a>
        <a className="glass" href="https://www.linkedin.com/in/om-muddapur-aa56a525b/" target="_blank" rel="noreferrer"><svg aria-hidden="true" focusable="false"><use href="#social-linkedin"></use></svg>LinkedIn</a>
        <a className="glass" href="https://x.com/Om7248" target="_blank" rel="noreferrer"><svg aria-hidden="true" focusable="false"><use href="#social-x"></use></svg>X</a>
      </div>
    </div>
    <HeroPreviews />
  </header>
  );
}
