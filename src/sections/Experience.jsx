
export default function Experience() {
  return (
<section id="experience">
    <h2>Experience</h2>
    <div className="timeline">
      <span className="timeline-dot" aria-hidden="true"></span>
      <article className="job glass timeline-card">
        <div className="timeline-header">
          <div>
            <h3>Research Intern</h3>
            <p className="meta"><strong>University of Borås</strong> · Sweden</p>
          </div>
          <p className="timeline-period"><time dateTime="2026-02-02">Feb 2026</time>–<time dateTime="2026-05-31">May 2026</time></p>
        </div>
        <p className="job-summary">Explored applications of ML, deep learning, generative AI and VLA technologies in textile and fashion technology within the Department of Engineering.</p>
        <div className="links"><a className="project-link" href="/university-of-boras-certificate.png" target="_blank" rel="noreferrer"><svg aria-hidden="true" focusable="false"><use href="#project-demo"></use></svg>View certificate</a></div>
      </article>
    </div>
    <div className="timeline">
      <span className="timeline-dot" aria-hidden="true"></span>
      <article className="job glass timeline-card">
        <div className="timeline-header">
          <div>
            <h3>Full Stack Development Intern</h3>
            <p className="meta"><strong>Sudeeksha Technologies</strong> · Remote</p>
          </div>
          <p className="timeline-period"><time dateTime="2024-09">Sep 2024</time>–<time dateTime="2025-02">Feb 2025</time></p>
        </div>
        <p className="job-summary">Built and tested “India’s Heritage Tapestry,” a MERN app for 12+ temple communities.</p>
      </article>
    </div>
  </section>
  );
}
