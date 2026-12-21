import React from "react";
import { FiDownload, FiPrinter } from "react-icons/fi";
import PageHeader from "../components/ui/PageHeader";
import ActionLink from "../components/ui/ActionLink";
import { profile, RESUME_PDF_PATH, SITE_URL } from "../data/profile";
import { experience } from "../data/experience";
import { getProject } from "../data/projects";
import { skillGroups } from "../data/skills";
import "./resume.css";

const resumeProjectSlugs = ["telemedix", "actavivo", "wim-cart", "pro-scanner"];

// The resume keeps the strongest points per role so it stays on two pages.
const MAX_BULLETS = 6;

const contactLines = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "LinkedIn", value: profile.social.linkedin.url, href: profile.social.linkedin.url },
  { label: "GitHub", value: profile.social.github.url, href: profile.social.github.url },
  { label: "Medium", value: profile.social.medium.url, href: profile.social.medium.url },
  { label: "Portfolio", value: SITE_URL, href: SITE_URL },
];

export default function Resume() {
  return (
    <div className="container page resume-page">
      <div className="resume-actions no-print">
        <PageHeader
          eyebrow="Resume"
          title="Resume"
          lead="A readable summary of my experience. The PDF version is available to download."
        />
        <div className="page-actions">
          <ActionLink
            href={RESUME_PDF_PATH}
            download
            variant="primary"
            icon={<FiDownload aria-hidden="true" />}
          >
            Download PDF
          </ActionLink>
          <button type="button" className="btn btn--ghost" onClick={() => window.print()}>
            <FiPrinter aria-hidden="true" />
            <span>Print or save this page as PDF</span>
          </button>
        </div>
      </div>

      <article className="resume card" aria-label="Resume of Aakash Srinivasan">
        <header className="resume__header">
          <h2 className="resume__name">{profile.name}</h2>
          <p className="resume__title">{profile.title}</p>
          <p className="resume__location">{profile.location}</p>
          <ul className="resume__contact">
            {contactLines.map((line) => (
              <li key={line.label}>
                <span>{line.label}: </span>
                <a href={line.href}>{line.value}</a>
              </li>
            ))}
          </ul>
        </header>

        <section className="resume__section" aria-labelledby="r-summary">
          <h3 id="r-summary">Professional summary</h3>
          <p>{profile.intro}</p>
        </section>

        <section className="resume__section" aria-labelledby="r-experience">
          <h3 id="r-experience">Work experience</h3>
          {experience.map((employer) => (
            <div key={employer.id} className="resume__employer">
              <p className="resume__org">
                {employer.company.name}
                <span>{employer.period}</span>
              </p>
              {employer.roles.map((role) => (
                <div key={role.id} className="resume__entry">
                  <div className="resume__entry-head">
                    <h4>{role.title}</h4>
                    <span>
                      {role.period}, {role.city}
                    </span>
                  </div>
                  {role.responsibilities.length > 0 ? (
                    <ul>
                      {role.responsibilities.slice(0, MAX_BULLETS).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{role.summary}</p>
                  )}
                  {role.technologies && (
                    <p className="resume__tech">
                      <strong>Technologies:</strong> {role.technologies.join(", ")}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ))}
        </section>

        <section className="resume__section" aria-labelledby="r-skills">
          <h3 id="r-skills">Technical expertise</h3>
          <dl className="resume__skills">
            {skillGroups.map((group) => (
              <div key={group.id}>
                <dt>{group.title}</dt>
                <dd>{group.items.map((item) => item.name).join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="resume__section" aria-labelledby="r-projects">
          <h3 id="r-projects">Featured projects</h3>
          {resumeProjectSlugs.map((slug) => {
            const project = getProject(slug);
            return (
              <div key={slug} className="resume__entry">
                <div className="resume__entry-head">
                  <h4>{project.title}</h4>
                  <span>{project.type}</span>
                </div>
                <p>{project.summary}</p>
                <p className="resume__tech">
                  <strong>Technologies:</strong> {project.stack.join(", ")}
                </p>
              </div>
            );
          })}
        </section>

        <section className="resume__section" aria-labelledby="r-education">
          <h3 id="r-education">Education</h3>
          <div className="resume__entry">
            <div className="resume__entry-head">
              <h4>{profile.education.degree}</h4>
              <span>{profile.education.period}</span>
            </div>
            <p>
              {profile.education.institution}. {profile.education.note}.
            </p>
          </div>
        </section>
      </article>
    </div>
  );
}
