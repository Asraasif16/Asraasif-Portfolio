
import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';

const skills = [
  {
    title: 'Frontend Development',
    text: 'Creating responsive interfaces with HTML, CSS, JavaScript, React and Tailwind CSS.',
  },
  {
    title: 'Backend Development',
    text: 'Building application logic and APIs with Node.js, Express, PHP, Laravel, C# and .NET.',
  },
  {
    title: 'Databases',
    text: 'Working with MongoDB, MySQL and SQL Server to store and manage application data.',
  },
  {
    title: 'Full Stack Projects',
    text: 'Connecting frontend, backend and databases to build complete web applications.',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const aboutImage = `${import.meta.env.BASE_URL}assets/images/t001-nova/t001-nova-about-team.webp`;

  return (
    <>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main>
        <Hero />

        <section className="section about" id="about">
          <div className="section-copy">
            <p className="eyebrow">A LITTLE ABOUT ME</p>

            <h2>
              Curious mind.
              <br />
              <span>Practical solutions.</span>
            </h2>

            <p className="section-lead">
              I'm Asra Asif, a Full Stack Developer and ACCP in AI student
              at Aptech. I enjoy learning by building practical projects
              and exploring both frontend and backend development.
            </p>

            <a className="text-link" href="#skills">
              Explore my skills <span>↗</span>
            </a>
          </div>

          <div className="about-image-wrap">
            <img
              src={aboutImage}
              alt="Workspace"
            />
          </div>
        </section>

        <section className="section skills" id="skills">
          <div className="section-heading">
            <p className="eyebrow">WHAT I WORK WITH</p>

            <h2>
              My development <span>toolkit</span>
            </h2>

            <p className="section-lead">
              Technologies I use across frontend, backend and database development.
            </p>
          </div>

          <div className="skill-grid">
            {skills.map((skill, index) => (
              <article className="skill-card" key={skill.title}>
                <span className="card-number">
                  0{index + 1}.
                </span>

                <h3>{skill.title}</h3>

                <p>{skill.text}</p>
              </article>
            ))}
          </div>

          <div className="tech-strip">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>React</span>
            <span>Node.js</span>
            <span>Express</span>
            <span>MongoDB</span>
            <span>PHP</span>
            <span>Laravel</span>
            <span>C# / .NET</span>
            <span>SQL</span>
          </div>
        </section>

        <Projects />

        <Contact />
      </main>

      <footer className="footer">
        <a className="brand" href="#top">
          ASRA<span>.</span>
        </a>

        <p>
          © {new Date().getFullYear()} Asra Asif · Full Stack Developer
        </p>

        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}

export default App;
