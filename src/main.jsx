import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { profiles, projects, skills } from './content.js';
import { journeyPath, SiteLayout } from './site-layout.jsx';
import { ProjectGallery } from './project-gallery.jsx';

function Project({ project }) {
  const hasMedia = Boolean(project.media?.length);

  return (
    <article className="project" data-project={project.id} data-gallery={hasMedia} aria-labelledby={project.id}>
      <div className="project-copy">
        <p className="eyebrow">{project.role}</p>
        <h3 id={project.id}>{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <ul className="tech-list" aria-label="Tools and topics">
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <details className="project-details">
          <summary>My work<span className="disclosure-icon" aria-hidden="true" /></summary>
          <p>{project.work}</p>
        </details>
        {project.url && (
          <a className="text-link" href={project.url} target="_blank" rel="noopener noreferrer">
            {project.linkLabel}<span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        )}
      </div>
      {hasMedia && <ProjectGallery project={project} />}
    </article>
  );
}

function Profiles() {
  const [feedback, setFeedback] = useState({});

  async function handleAction({ name, handle, action, message }) {
    let text = message;

    if (action === 'copy') {
      try {
        await navigator.clipboard.writeText(handle);
        text = `Copied ${handle}.`;
      } catch {
        text = `Find me on Discord as ${handle}.`;
      }
    }

    setFeedback(previous => ({ ...previous, [name]: text }));
  }

  return (
    <section className="wrap profiles-section" id="profiles" tabIndex={-1} aria-labelledby="profiles-heading">
      <h2 id="profiles-heading">Find me online</h2>
      <p className="section-intro">Got a project in mind or a question about something I’ve built? I’m usually on Reddit or X (Twitter).</p>
      <ul className="profile-list">
        {profiles.map(profile => {
          const { name, handle, url, action } = profile;
          const isEmail = url?.startsWith('mailto:');

          return (
            <li key={name}>
              {url ? (
                <a
                  className="profile-tile"
                  href={url}
                  target={isEmail ? undefined : '_blank'}
                  rel={isEmail ? undefined : 'noopener noreferrer'}
                >
                  <span>{name}</span>
                  <span className="profile-handle">{handle || 'Open profile'}</span>
                  {!isEmail && <span className="visually-hidden"> (opens in a new tab)</span>}
                </a>
              ) : action ? (
                <button className="profile-tile" type="button" data-action={action} onClick={() => handleAction(profile)}>
                  <span>{name}</span>
                  <span className="profile-handle" aria-live="polite">
                    {feedback[name] || (handle ? `Copy ${handle}` : 'Check availability')}
                  </span>
                </button>
              ) : (
                <div className="profile-tile profile-unlinked">{name}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
function App() {
  useEffect(() => {
    const section = document.getElementById(window.location.hash.slice(1));
    section?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <SiteLayout>
      <section className="hero wrap" aria-labelledby="intro">
        <div className="hero-copy">
          <p className="eyebrow hero-label">Tinkerer</p>
          <h1 id="intro">I’ve always liked figuring out how things work<span>.</span></h1>
          <details className="project-details hero-details">
            <summary>
              A little about me
              <span className="disclosure-icon" aria-hidden="true" />
            </summary>
            <p className="hero-intro">I’m Pranay. I started out poking around in phone settings. When I started looking for ways to earn online, I tried surveys first, then got into making content, blogging, and eventually building websites. I used AI to get my first sites up quickly. These days, I’m learning how the code works and how to write the logic for my own projects. I’ve also finally made a habit of reading books, starting with psychology, economics, and human behaviour.</p>
          </details>
          <div className="hero-actions">
            <a href="#projects" className="primary-link">Explore my work</a>
            <a href={journeyPath} className="text-link">About my journey</a>
          </div>
        </div>
        <div className="hero-image">
          <picture>
            <source media="(max-width: 600px)" srcSet="/workbench-small.webp 1x, /workbench.webp 2x" />
            <img src="/workbench.webp" alt="" width="960" height="720" fetchPriority="high" />
          </picture>
        </div>
      </section>

      <section className="wrap projects-section" id="projects" tabIndex={-1} aria-labelledby="projects-heading">
        <header className="section-heading">
          <h2 id="projects-heading">Projects</h2>
                             <p className="section-intro">My work across Facebook, YouTube, Instagram, and independent web publishing.</p>
        </header>
        {projects.map((project) => <Project key={project.id} project={project} />)}
      </section>

      <section className="skills-section" id="skills" tabIndex={-1} aria-labelledby="skills-heading">
        <div className="wrap skills-inner">
          <header>
            <h2 id="skills-heading">Skills</h2>
            <p className="section-intro">Things I’ve picked up while trying to understand how the internet works.</p>
          </header>
          <ul className="skills-list">
            {skills.map(({ name, description }) => (
              <li key={name}>
                <details className="project-details skill-details">
                  <summary>
                    {name}
                    <span className="disclosure-icon" aria-hidden="true" />
                  </summary>
                  <p>{description}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Profiles />
    </SiteLayout>
  );
}

createRoot(document.getElementById('root')).render(<App />);
