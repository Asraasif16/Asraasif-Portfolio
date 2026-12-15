
import React from 'react';

const projects = [
  {
    name: 'Nexus — Service Marketing System',
    stack: 'ASP.NET Core · Angular · SQL Server',
    image: `${import.meta.env.BASE_URL}assets/images/t001-nova/t001-nova-project-laptop.webp`,
    description:
      'A service marketing management system with role-based modules, an Angular frontend and an ASP.NET Core backend.',
    github: '',
    live: '',
  },
  {
    name: 'SalesBuddy — AI Sales Assistant',
    stack: 'React · Node.js · Express · Groq AI',
    image: `${import.meta.env.BASE_URL}assets/images/t001-nova/t001-nova-project-building.webp`,
    description:
      'An AI-powered sales assistant for managing leads, tracking sales activities and generating WhatsApp messages.',
    github: '',
    live: 'https://harmonious-selkie-7f16b4.netlify.app/',
  },
  {
    name: 'Fan Hub Plus',
    stack: 'React · Laravel · MySQL',
    image: `${import.meta.env.BASE_URL}assets/images/t001-nova/t001-nova-about-team.webp`,
    description:
      'A fan community platform featuring favorites, bookmarks, events, user dashboards and administration features.',
    github: '',
    live: '',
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
            <div className="project-image">
              <img
                src={project.image}
                alt={project.name}
                loading="lazy"
              />
            </div>

            <div className="project-info">
              <p className="project-stack">{project.stack}</p>

              <h3>{project.name}</h3>

              <p>{project.description}</p>

              <div className="project-links">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub ↗
                  </a>
                )}

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
