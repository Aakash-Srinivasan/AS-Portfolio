import React from "react";
import { Link } from "react-router-dom";
import { FiExternalLink, FiMapPin } from "react-icons/fi";
import PageHeader from "../components/ui/PageHeader";
import ActionLink from "../components/ui/ActionLink";
import { experience } from "../data/experience";
import { profile } from "../data/profile";
import { getProject } from "../data/projects";
import "./experience.css";

function CompanyName({ company }) {
  if (!company.url) return <span>{company.name}</span>;
  return (
    <a
      href={company.url}
      target="_blank"
      rel="noopener noreferrer"
      className="company-link"
    >
      {company.name}
      <FiExternalLink aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function Experience() {
  return (
    <div className="container page">
      <PageHeader
        eyebrow="Experience"
        title="Professional experience"
        lead={`${profile.experienceYears.professional} years of professional software development, including ${profile.experienceYears.reactNative} years of cross-platform React Native development across healthcare, communication, e-commerce, workflow, and document scanning products. The internship is listed separately and is not counted in these figures.`}
      />

      <ol className="timeline" aria-label="Work history, most recent first">
        {experience.map((employer) => (
          <li key={employer.id} className="timeline__item reveal">
            <span
              className={`timeline__marker${employer.minor ? " timeline__marker--minor" : ""}`}
              aria-hidden="true"
            />
            <article className={`card timeline__card${employer.minor ? " timeline__card--minor" : ""}`}>
              <header className="timeline__header">
                <div>
                  <h2 className="timeline__employer">
                    <CompanyName company={employer.company} />
                  </h2>
                  <p className="timeline__span">{employer.period}</p>
                </div>
                <div className="timeline__meta">
                  {employer.current && <span className="badge">Current</span>}
                </div>
              </header>

              {employer.roles.map((role) => (
                <section key={role.id} className="role" aria-labelledby={`${role.id}-title`}>
                  <div className="role__head">
                    <h3 id={`${role.id}-title`} className="role__title">
                      {role.title}
                    </h3>
                    <p className="role__meta">
                      <span className="timeline__period">{role.period}</span>
                      <span>
                        {role.type}
                        {role.department ? `, ${role.department}` : ""}
                      </span>
                      <span className="timeline__place">
                        <FiMapPin aria-hidden="true" /> {role.location}
                      </span>
                    </p>
                  </div>
                  <p className="timeline__summary">{role.summary}</p>
                  {role.responsibilities.length > 0 && (
                    <ul className="check-list check-list--columns">
                      {role.responsibilities.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {role.technologies && (
                    <p className="timeline__summary timeline__tech">
                      <strong>Technologies:</strong> {role.technologies.join(", ")}
                    </p>
                  )}
                </section>
              ))}

              {employer.projects.length > 0 && (
                <>
                  <h3 className="timeline__subhead">
                    Projects at {employer.company.name}
                  </h3>
                  <ul className="chip-links">
                    {employer.projects.map((slug) => {
                      const project = getProject(slug);
                      return (
                        <li key={slug}>
                          <Link to={project.detailPath || `/projects/${slug}`}>
                            {project.title}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </article>
          </li>
        ))}
      </ol>

      <section className="education reveal" aria-labelledby="education-title">
        <h2 id="education-title" className="education__title">
          Education
        </h2>
        <article className="card">
          <div className="role__head">
            <h3 className="role__title">{profile.education.degree}</h3>
            <p className="role__meta">
              <span className="timeline__period">{profile.education.period}</span>
            </p>
          </div>
          <p className="timeline__summary">
            {profile.education.institution}. {profile.education.note}.
          </p>
        </article>
      </section>

      <div className="page-actions reveal">
        <ActionLink to="/resume" variant="primary">
          View full resume
        </ActionLink>
        <ActionLink to="/projects" variant="ghost">
          Browse projects
        </ActionLink>
      </div>
    </div>
  );
}
