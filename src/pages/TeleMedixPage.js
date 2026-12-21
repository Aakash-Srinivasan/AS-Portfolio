import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowLeft,
  FiExternalLink,
  FiVideo,
  FiCpu,
  FiMessageSquare,
  FiDatabase,
  FiFileText,
  FiCreditCard,
  FiShield,
  FiRadio,
  FiTool,
  FiCheckSquare,
} from "react-icons/fi";
import ActionLink from "../components/ui/ActionLink";
import TagList from "../components/ui/TagList";
import ProjectThumb from "../components/ProjectThumb";
import ArchitectureDiagram from "../components/ArchitectureDiagram";
import { telemedix } from "../data/telemedix";
import { caseStudies } from "../data/caseStudies";
import { getProject } from "../data/projects";
import "./telemedix.css";

const areaIcons = {
  telehealth: FiVideo,
  cdss: FiCpu,
  "health-coach": FiMessageSquare,
  records: FiDatabase,
  documentation: FiFileText,
  payments: FiCreditCard,
  security: FiShield,
  realtime: FiRadio,
  devops: FiTool,
  qa: FiCheckSquare,
};

const contents = [
  ["overview", "Overview"],
  ["role", "My role"],
  ["modules", "Core modules"],
  ["challenges", "Challenges"],
  ["solutions", "Solutions"],
  ["stack", "Technology"],
  ["architecture", "Architecture"],
  ["quality", "QA and security"],
  ["outcomes", "Outcomes"],
  ["lessons", "Lessons"],
];

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length || !("IntersectionObserver" in window)) return undefined;
    const visible = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
        const first = elements.find((element) => visible.get(element.id));
        if (first) setActive(first.id);
      },
      // The band just under the fixed header and section bar.
      { rootMargin: "-130px 0px -60% 0px" }
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const sectionIds = contents.map(([id]) => id);

export default function TeleMedixPage() {
  const activeSection = useActiveSection(sectionIds);
  const project = getProject("telemedix");
  const relatedStudies = telemedix.caseStudies
    .map((slug) => caseStudies.find((study) => study.slug === slug))
    .filter(Boolean);

  return (
    <div className="container page">
      <p>
        <Link to="/projects" className="text-link">
          <FiArrowLeft aria-hidden="true" /> All projects
        </Link>
      </p>

      <header className="detail-header">
        <ProjectThumb project={project} className="detail-header__thumb" eager />
        <div>
          <p className="project-card__type">{telemedix.type}</p>
          <h1 className="page-header__title">{telemedix.title}</h1>
          <p className="lead">{telemedix.subtitle}</p>
          <dl className="facts facts--inline">
            <div>
              <dt>Organization</dt>
              <dd>{telemedix.organization}</dd>
            </div>
            <div>
              <dt>My role</dt>
              <dd>{telemedix.role}</dd>
            </div>
          </dl>
          <div className="detail-header__actions">
            <ActionLink
              href={telemedix.website}
              variant="ghost"
              icon={<FiExternalLink aria-hidden="true" />}
            >
              Visit website
            </ActionLink>
          </div>
        </div>
      </header>

      <p className="callout">{telemedix.scopeNote}</p>

      <section className="split card" aria-labelledby="split-title">
        <h2 id="split-title" className="sr-only">
          The platform and my contribution
        </h2>
        <div className="split__col">
          <p className="split__label">The platform (built by a team)</p>
          <ul className="check-list">
            {telemedix.platformCapabilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="split__col split__col--mine">
          <p className="split__label">My contribution (mobile team member)</p>
          <ul className="check-list">
            {telemedix.responsibilities.slice(0, 5).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <ul className="focus-grid" aria-label="Focus areas">
        {telemedix.focusAreas.map((area) => (
          <li key={area.id}>
            {area.to ? (
              <Link to={area.to} className="focus">
                <span className="focus__title">{area.title}</span>
                <span className="focus__detail">{area.detail}</span>
              </Link>
            ) : (
              <a href={area.href} className="focus">
                <span className="focus__title">{area.title}</span>
                <span className="focus__detail">{area.detail}</span>
              </a>
            )}
          </li>
        ))}
      </ul>

      <div className="doc-layout">
        <nav className="toc" aria-label="On this page">
          <p className="toc__title">On this page</p>
          <ul>
            {contents.map(([id, label], index) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={activeSection === id ? "true" : undefined}>
                  <span className="toc__num" aria-hidden="true">
                    {index + 1}
                  </span>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="doc-body">
      <section id="overview" className="doc-section" aria-labelledby="overview-title">
        <h2 id="overview-title">1. Project overview</h2>
        <p>{telemedix.overview}</p>
      </section>

      <section id="role" className="doc-section" aria-labelledby="role-title">
        <h2 id="role-title">2. My role and responsibilities</h2>
        <p>{telemedix.roleSummary}</p>
        <ul className="check-list check-list--columns">
          {telemedix.responsibilities.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section id="modules" className="doc-section" aria-labelledby="modules-title">
        <h2 id="modules-title">3. Core application modules</h2>
        <p className="muted">
          Areas of the mobile application I worked on. Each describes my contribution
          as part of the team, not the full capability of the platform.
        </p>
        <div className="grid grid--2">
          {telemedix.functionalAreas.map((area) => {
            const Icon = areaIcons[area.id];
            return (
              <article key={area.id} className="card area-card reveal">
                <h3 className="area-card__title">
                  {Icon && <Icon aria-hidden="true" />}
                  {area.title}
                </h3>
                <ul className="check-list">
                  {area.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section id="challenges" className="doc-section" aria-labelledby="challenges-title">
        <h2 id="challenges-title">4. Technical challenges</h2>
        <ol className="step-list">
          {telemedix.challenges.map((item) => (
            <li key={item.title} className="reveal">
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="solutions" className="doc-section" aria-labelledby="solutions-title">
        <h2 id="solutions-title">5. Technical solutions</h2>
        <p className="muted">
          General approaches applied to the challenges above, described conceptually.
        </p>
        <ol className="step-list">
          {telemedix.solutions.map((item) => (
            <li key={item.title} className="reveal">
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="stack" className="doc-section" aria-labelledby="stack-title">
        <h2 id="stack-title">6. Technology stack</h2>
        <div className="grid grid--2">
          {telemedix.stack.map((group) => (
            <div key={group.group} className="card reveal">
              <h3>{group.group}</h3>
              <TagList items={group.items} label={`${group.group} technologies`} />
            </div>
          ))}
        </div>
      </section>

      <section id="architecture" className="doc-section" aria-labelledby="architecture-title">
        <h2 id="architecture-title">7. Mobile application architecture</h2>
        <ArchitectureDiagram />
      </section>

      <section id="quality" className="doc-section" aria-labelledby="quality-title">
        <h2 id="quality-title">8. Quality assurance and security</h2>
        <ul className="check-list check-list--columns">
          {telemedix.qaAndSecurity.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section id="outcomes" className="doc-section" aria-labelledby="outcomes-title">
        <h2 id="outcomes-title">9. Verified outcomes</h2>
        <p className="muted">
          Work completed on my part of the product. No performance, user, or business
          metrics are claimed.
        </p>
        <ul className="check-list">
          {telemedix.outcomes.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section id="lessons" className="doc-section" aria-labelledby="lessons-title">
        <h2 id="lessons-title">10. Professional lessons learned</h2>
        <ul className="check-list">
          {telemedix.lessons.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

        </div>
      </div>

      <section className="doc-section" aria-labelledby="related-title">
        <h2 id="related-title">Related case studies</h2>
        <div className="grid grid--3">
          {relatedStudies.slice(0, 3).map((study) => (
            <article key={study.slug} className="card link-card reveal">
              <TagList items={study.tags} label="Topics" variant="accent" />
              <h3>
                <Link to={`/case-studies/${study.slug}`}>{study.title}</Link>
              </h3>
              <p>{study.summary}</p>
            </article>
          ))}
        </div>
        <p>
          <Link to="/case-studies" className="text-link">
            See all five case studies
          </Link>
        </p>
      </section>
    </div>
  );
}
