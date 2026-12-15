
import React from 'react';

export default function Hero() {
  const heroImage = `${import.meta.env.BASE_URL}assets/images/t001-nova/t001-nova-hero-girl.webp.png`;

  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">
          FULL STACK DEVELOPMENT / WEB APPLICATIONS / TECHNOLOGY
        </p>

        <h1>
          Building digital<br />
          <span>experiences that work</span>
        </h1>

        <p className="hero-description">
          I'm Asra Asif, a Full Stack Developer who enjoys turning ideas
          into practical, responsive web applications using modern
          frontend and backend technologies.
        </p>

        <div className="hero-actions">
          <a className="button button-dark" href="#projects">
            View my projects <span>↗</span>
          </a>

          <a className="button button-outline" href="#about">
            About me
          </a>
        </div>

        <div className="hero-tech">
          <span>TECHNOLOGIES I WORK WITH</span>

          <div>
            <b>MERN</b>
            <i>/</i>
            <b>PHP · LARAVEL</b>
            <i>/</i>
            <b>C# · .NET</b>
            <i>/</i>
            <b>SQL</b>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <img
          src={heroImage}
          alt="Asra Asif - Full Stack Developer"
        />

        <div className="image-caption">
          FULL STACK DEVELOPER <span>✳</span>
        </div>
      </div>
    </section>
  );
}
