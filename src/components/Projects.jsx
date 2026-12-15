import React from 'react';

const projects = [
  {
    name: 'Nexus — Service Marketing System',
    stack: 'ASP.NET Core · Angular · SQL Server',
    image: `${import.meta.env.BASE_URL}assets/images/t001-nova/nexus.png`,
    videoEmbed: 'https://drive.google.com/file/d/1tcH0Gl_led6Vjoq4dmPq8_BDD1ZJ79Y4/preview',
    videoLink: 'https://drive.google.com/file/d/1tcH0Gl_led6Vjoq4dmPq8_BDD1ZJ79Y4/view?usp=drivesdk',
    description:
      'A service marketing management system with role-based modules, an Angular frontend and an ASP.NET Core backend.',
    github: '',
    live: '',
  },
  {
    name: 'Fan Hub Plus',
    stack: 'React · Laravel · MySQL',
    image: `${import.meta.env.BASE_URL}assets/images/t001-nova/fanhub.png`,
    videoEmbed: 'https://drive.google.com/file/d/1SarC3QP4VprKlB9HEgJw9puN6YJTaTfd/preview',
    videoLink: 'https://drive.google.com/file/d/1SarC3QP4VprKlB9HEgJw9puN6YJTaTfd/view?usp=sharing',
    description:
      'A fan community platform featuring favorites, bookmarks, events, user dashboards and administration features.',
    github: '',
    live: '',
  },
  {
    name: 'Eyeonic — Optical & Eyewear Store',
    stack: 'HTML · CSS · Bootstrap · JavaScript',
    image: `${import.meta.env.BASE_URL}assets/images/t001-nova/eyeonic.png`,
    videoEmbed: 'https://drive.google.com/file/d/1yPpOFpMtESd91I1ibVJAt5nvd4IRvmvA/preview',
    videoLink: 'https://drive.google.com/file/d/1yPpOFpMtESd91I1ibVJAt5nvd4IRvmvA/view?usp=drivesdk',
    description:
      'An online optical storefront showcasing eyeglasses, sunglasses, contact lenses, sign in/up pages, and checkout UI.',
    github: '',
    live: '',
  },
  {
    name: 'SalesBuddy — AI Sales Assistant',
    stack: 'React · Node.js · Express · Groq AI',
    image: `${import.meta.env.BASE_URL}assets/images/t001-nova/salesbuddy.png`,
    videoEmbed: '',
    videoLink: '',
    description:
      'An AI-powered sales assistant for managing leads, tracking sales activities and generating WhatsApp messages.',
    github: '',
    live: 'https://harmonious-selkie-7f16b4.netlify.app/',
  },
];

export default function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="section-heading project-heading">
        <div>
          <p className="eyebrow">SELECTED WORK</p>
          <h2>
            Projects I've <span>worked on</span>
          </h2>
        </div>

        <p className="section-lead">
          A few projects that reflect my learning and hands-on development experience.
        </p>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.name}>
            <div className="project-image" style={{ position: 'relative' }}>
              {project.videoEmbed ? (
                <>
                  <iframe
                    src={project.videoEmbed}
                    title={`${project.name} Demo`}
                    allow="autoplay; fullscreen"
                    allowFullScreen
                    style={{
                      width: '100%',
                      height: '100%',
                      border: 'none',
                      display: 'block',
                    }}
                  />
                  <a
                    href={project.videoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open video in new tab"
                    style={{
                      position: 'absolute',
                      top: '10px',
                      left: '10px',
                      padding: '6px 12px',
                      borderRadius: '999px',
                      backgroundColor: 'rgba(17, 24, 39, 0.85)',
                      color: '#ffffff',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      textDecoration: 'none',
                      zIndex: 2,
                    }}
                  >
                    New Tab ↗
                  </a>
                </>
              ) : project.live ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%',
                    height: '100%',
                    textDecoration: 'none',
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      filter: 'brightness(0.55)',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      padding: '10px 18px',
                      borderRadius: '999px',
                      backgroundColor: '#111827',
                      color: '#ffffff',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                    }}
                  >
                    Live Demo ↗
                  </span>
                </a>
              ) : (
                <img src={project.image} alt={project.name} />
              )}
            </div>

            <div className="project-info">
              <p className="project-stack">{project.stack}</p>

              <h3>{project.name}</h3>

              <p>{project.description}</p>

              {project.github && (
                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub ↗
                  </a>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}