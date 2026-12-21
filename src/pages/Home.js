import React from "react";
import { Link } from "react-router-dom";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiDownload,
  FiArrowRight,
  FiMapPin,
} from "react-icons/fi";
import ActionLink from "../components/ui/ActionLink";
import SectionHeading from "../components/ui/SectionHeading";
import StatGrid from "../components/ui/StatGrid";
import TagList from "../components/ui/TagList";
import ArticleCard from "../components/ArticleCard";
import ProjectThumb from "../components/ProjectThumb";
import { profile, RESUME_PDF_PATH } from "../data/profile";
import { heroStats, verifiedMetrics } from "../data/achievements";
import { telemedix } from "../data/telemedix";
import { getProject } from "../data/projects";
import { caseStudies } from "../data/caseStudies";
import { articles } from "../data/articles";
import { skillGroups } from "../data/skills";
import { experience } from "../data/experience";
import { labEntries } from "../data/lab";
import portrait from "../Assets/People/aakash-portrait-small.webp";
import "./home.css";

const telemedixProject = getProject("telemedix");
const currentEmployer = experience.find((employer) => employer.current);
const currentRole = currentEmployer.roles.find((role) => role.current);
const featuredCaseStudies = caseStudies.slice(0, 3);
// Articles are ordered with the most technical first.
const latestArticles = articles.slice(0, 3);
const coreSkills = skillGroups
  .map((group) => ({
    ...group,
    items: group.items.filter((item) => item.level === "core"),
  }))
  .filter((group) => group.items.length > 0);

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="hero__badge">
              <span className="hero__dot" aria-hidden="true" />
              {profile.availability}
            </p>
            <h1 id="hero-title" className="hero__name">
              {profile.name}
            </h1>
            <p className="hero__role">{profile.title}</p>
            <p className="hero__intro">{profile.heroLead}</p>

            <div className="hero__actions">
              <ActionLink
                to="/projects"
                variant="primary"
                iconAfter={<FiArrowRight aria-hidden="true" />}
              >
                Explore My Work
              </ActionLink>
              <ActionLink
                href={RESUME_PDF_PATH}
                download
                variant="ghost"
                icon={<FiDownload aria-hidden="true" />}
              >
                Download Resume
              </ActionLink>
            </div>

            <ul className="hero__social" aria-label="Contact and profiles">
              <li>
                <Link to="/contact">
                  <FiMail aria-hidden="true" />
                  <span>Contact Me</span>
                </Link>
              </li>
              <li>
                <a
                  href={profile.social.github.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiGithub aria-hidden="true" />
                  <span>GitHub</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.social.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiLinkedin aria-hidden="true" />
                  <span>LinkedIn</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>

          <aside className="snapshot" aria-label="Current role">
            <img
              src={portrait}
              alt="Portrait of Aakash Srinivasan"
              width="88"
              height="88"
              className="snapshot__photo"
            />
            <div className="snapshot__text">
              <p className="snapshot__label">Currently</p>
              <p className="snapshot__role">
                {currentRole.title}, {currentEmployer.company.name}
              </p>
              <p className="snapshot__meta">
                <FiMapPin aria-hidden="true" /> {currentRole.location}, since May 2025
              </p>
            </div>
          </aside>
        </div>

        <div className="container">
          <StatGrid
            stats={[
              ...heroStats,
              ...verifiedMetrics.map((metric) => ({
                id: metric.id,
                value: metric.value,
                label: metric.title,
              })),
            ]}
            className="hero__stats"
          />
        </div>
      </section>

      <section className="section" aria-labelledby="flagship-title">
        <div className="container">
          <SectionHeading
            eyebrow="Flagship enterprise project"
            title="TeleMedix"
            id="flagship-title"
          />
          <article className="flagship card reveal">
            <div className="flagship__media">
              <ProjectThumb project={telemedixProject} />
            </div>
            <div className="flagship__body">
              <p className="project-card__type">{telemedix.type}</p>
              <h3 className="flagship__title">{telemedix.subtitle}</h3>
              <p>{telemedix.overview}</p>
              <p className="flagship__role">
                <strong>My role: </strong>
                {telemedix.role} at {telemedix.organization}, contributing as part of
                the mobile development team.
              </p>
              <TagList
                items={telemedix.functionalAreas.slice(0, 6).map((area) => area.title)}
                label="TeleMedix areas I contributed to"
                variant="accent"
              />
              <div className="flagship__actions">
                <ActionLink
                  to="/projects/telemedix"
                  variant="primary"
                  iconAfter={<FiArrowRight aria-hidden="true" />}
                >
                  Read the TeleMedix case study
                </ActionLink>
                <ActionLink href={telemedix.website} variant="ghost">
                  Visit website
                </ActionLink>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section" aria-labelledby="cases-title">
        <div className="container">
          <SectionHeading
            eyebrow="Case studies"
            title="Engineering problem-solving"
            lead="Practical write-ups on AI interfaces, mobile security, native payments, build automation, and healthcare data."
            id="cases-title"
            action={
              <Link to="/case-studies" className="text-link">
                All case studies <FiArrowRight aria-hidden="true" />
              </Link>
            }
          />
          <div className="grid grid--3">
            {featuredCaseStudies.map((study) => (
              <article key={study.slug} className="card link-card reveal">
                <TagList items={study.tags} label="Topics" variant="accent" />
                <h3>
                  <Link to={`/case-studies/${study.slug}`}>{study.title}</Link>
                </h3>
                <p>{study.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="expertise-title">
        <div className="container">
          <SectionHeading
            eyebrow="Technical expertise"
            title="Core tools and practices"
            id="expertise-title"
            action={
              <Link to="/about#expertise" className="text-link">
                Full expertise <FiArrowRight aria-hidden="true" />
              </Link>
            }
          />
          <div className="expertise-preview">
            {coreSkills.map((group) => (
              <div key={group.id} className="expertise-preview__group reveal">
                <h3>{group.title}</h3>
                <TagList
                  items={group.items.map((item) => item.name)}
                  label={`${group.title}, core skills`}
                  variant="accent"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="lab-title">
        <div className="container">
          <SectionHeading
            eyebrow="Engineering Lab"
            title="Try the techniques in your browser"
            lead="Interactive, conceptual demonstrations of mobile engineering ideas, using generic sample data."
            id="lab-title"
            action={
              <Link to="/engineering-lab" className="text-link">
                Open the lab <FiArrowRight aria-hidden="true" />
              </Link>
            }
          />
          <ul className="grid grid--4 lab-teaser">
            {labEntries.map((entry) => (
              <li key={entry.id} className="card reveal">
                <h3>{entry.title}</h3>
                <p>{entry.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="writing-title">
        <div className="container">
          <SectionHeading
            eyebrow="Writing"
            title="Recent articles"
            id="writing-title"
            action={
              <Link to="/articles" className="text-link">
                All articles <FiArrowRight aria-hidden="true" />
              </Link>
            }
          />
          <div className="grid grid--3 home-articles">
            {latestArticles.map((article) => (
              <div key={article.id} className="reveal">
                <ArticleCard article={article} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="cta-title">
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <h2 id="cta-title">Open to new opportunities</h2>
              <p>
                I am available for roles building enterprise and cross-platform mobile
                applications. The quickest way to reach me is by email.
              </p>
            </div>
            <div className="cta-band__actions">
              <ActionLink to="/contact" variant="primary">
                Get in touch
              </ActionLink>
              <ActionLink to="/resume" variant="ghost">
                View resume
              </ActionLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
