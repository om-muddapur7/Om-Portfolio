
export default function About() {
  return (
<section id="about">
    <div className="about-grid">
      <div className="about-copy">
        <p className="section-eyebrow">About me</p>
        <h2>Passionate about <span>building great things</span></h2>
        <p>I’m <strong>Om Muddapur</strong>, a <strong>full-stack developer</strong> based in India. I build AI tools, developer platforms, and real-time web apps, taking projects from prototype to deployment.</p>
        <p>I work across the stack, from building responsive interfaces and APIs to designing data models and running background jobs. I focus on making the apps I build easy to use, fast, and straightforward to maintain as they grow.</p>
      </div>
      <dl className="stats">
        <div className="stat glass"><dt>Projects built</dt><dd>10+</dd></div>
        <div className="stat glass"><dt>Technologies learned</dt><dd>15+</dd></div>
        <div className="stat stat--contributions glass">
          <dt><a href="https://github.com/om-muddapur7" target="_blank" rel="noreferrer">GitHub contributions in the past year</a></dt>
          <dd id="github-contribution-count">351</dd>
        </div>
      </dl>
    </div>
    <h3 className="skills-title">Skills &amp; Technologies</h3>
    <div className="skills">
      <div className="skill-group">
        <h4>Frontend</h4>
        <div className="tags">
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#html"></use></svg>HTML5</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#css"></use></svg>CSS3</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#javascript"></use></svg>JavaScript</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#typescript"></use></svg>TypeScript</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#react"></use></svg>React</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#nextjs"></use></svg>Next.js</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#react"></use></svg>React Native</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#tailwind"></use></svg>Tailwind CSS</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#shadcn"></use></svg>shadcn/ui</span>
        </div>
      </div>
      <div className="skill-group">
        <h4>Backend</h4>
        <div className="tags">
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#nodejs"></use></svg>Node.js</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#bun"></use></svg>Bun</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#express"></use></svg>Express.js</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#rest-api"></use></svg>REST APIs</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#jwt"></use></svg>JWT</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#google"></use></svg>Google OAuth</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#redis"></use></svg>Redis</span>
        </div>
      </div>
      <div className="skill-group">
        <h4>Databases</h4>
        <div className="tags">
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#mongodb"></use></svg>MongoDB</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#postgresql"></use></svg>PostgreSQL</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#mysql"></use></svg>MySQL</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#prisma"></use></svg>Prisma</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#firebase"></use></svg>Firebase</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#supabase"></use></svg>Supabase</span>
          <span><img className="skill-logo" src="/neon-mark.svg" alt="" width="17" height="17" />Neon</span>
        </div>
      </div>
      <div className="skill-group">
        <h4>Tools</h4>
        <div className="tags">
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#git"></use></svg>Git</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#github"></use></svg>GitHub</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#docker"></use></svg>Docker</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#postman"></use></svg>Postman</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#vercel"></use></svg>Vercel</span>
          <span><svg className="skill-logo" aria-hidden="true" focusable="false"><use href="/tech-logos.svg#render"></use></svg>Render</span>
        </div>
      </div>
    </div>
  </section>
  );
}
