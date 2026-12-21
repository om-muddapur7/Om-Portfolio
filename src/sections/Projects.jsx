import { projects } from '../data/projects.js';

function ProjectCard({ project }) {
  const { title, kind, description, technologies, demo, source, featured, preview } = project;
  return (
    <article className="card glass project-card" id={'project-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-')} data-kind={kind.toLowerCase()}>
      {featured && preview && <div className="project-media"><img src={preview} alt={title + ' screenshot'} loading="lazy" decoding="async" /></div>}
      <div className="project-body">
        <p className="project-kind">{kind}</p>
        <h3>{title}</h3>
        <p className="project-description">{description}</p>
        <div className="tags">{technologies.map(technology => <span key={technology}>{technology}</span>)}</div>
        <div className="links">
          {demo && <a className="project-link primary" href={demo} target="_blank" rel="noreferrer"><svg aria-hidden="true" focusable="false"><use href="#project-demo" /></svg>Live demo</a>}
          {source && <a className="project-link" href={source} target="_blank" rel="noreferrer"><svg aria-hidden="true" focusable="false"><use href="#social-github" /></svg>Source</a>}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="project-grid project-grid--featured" id="featured-projects">
        {projects.filter(project => project.featured).map(project => <ProjectCard key={project.title} project={project} />)}
      </div>
      <div className="project-grid project-grid--other" id="other-projects">
        {projects.filter(project => !project.featured).map(project => <ProjectCard key={project.title} project={project} />)}
      </div>
    </section>
  );
}
