import React, { Suspense, lazy, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiGithub, FiExternalLink, FiPlay, FiBookOpen } from "react-icons/fi";
import { FaGooglePlay } from "react-icons/fa";
import ActionLink from "../components/ui/ActionLink";
import TagList from "../components/ui/TagList";
import ProjectThumb from "../components/ProjectThumb";
import NotFound from "./NotFound";
import { getProject, projects, CONFIDENTIAL_NOTE } from "../data/projects";
import "./projects.css";

const VideoDialog = lazy(() => import("../components/VideoDialog"));

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  const [video, setVideo] = useState(null);

  if (!project) return <NotFound />;

  const {
    title,
    subtitle,
    type,
    badge,
    summary,
    contribution,
    stack,
    status,
    links = {},
    media = {},
    credit,
    confidential,
    organization,
    viaOrganization,
    categories,
  } = project;

  const related = projects
    .filter((item) => item.slug !== slug)
    .sort((a, b) => Number(b.group === project.group) - Number(a.group === project.group))
    .slice(0, 3);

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
          <div className="project-card__meta">
            <span className="project-card__type">{type}</span>
            {badge && <span className="badge">{badge}</span>}
          </div>
          <h1 className="page-header__title">{title}</h1>
          <p className="lead">{subtitle}</p>
          <TagList items={categories} label="Categories" variant="accent" />
        </div>
      </header>

      <div className="detail-layout">
        <div className="detail-main">
          <section aria-labelledby="overview-title">
            <h2 id="overview-title">Overview</h2>
            <p>{summary}</p>
          </section>

          {contribution && (
            <section aria-labelledby="contribution-title">
              <h2 id="contribution-title">My contribution</h2>
              <p>{contribution}</p>
            </section>
          )}

          <section aria-labelledby="stack-title">
            <h2 id="stack-title">Technology</h2>
            <TagList items={stack} label={`${title} technology stack`} />
          </section>

          {confidential && !links.github && (
            <p className="callout">{CONFIDENTIAL_NOTE}</p>
          )}
          {credit && <p className="callout">{credit}</p>}
        </div>

        <aside className="detail-side card" aria-label="Project facts">
          <dl className="facts">
            {organization && (
              <div>
                <dt>Organization</dt>
                <dd>
                  {organization.name}, {organization.city}
                  {viaOrganization ? ` (via ${viaOrganization.name})` : ""}
                </dd>
              </div>
            )}
            <div>
              <dt>Type</dt>
              <dd>{type}</dd>
            </div>
            {status && (
              <div>
                <dt>Status</dt>
                <dd>{status}</dd>
              </div>
            )}
          </dl>

          <div className="detail-side__actions">
            {links.website && (
              <ActionLink
                href={links.website}
                variant="primary"
                icon={<FiExternalLink aria-hidden="true" />}
              >
                Website
              </ActionLink>
            )}
            {links.playStore && (
              <ActionLink
                href={links.playStore}
                variant="primary"
                icon={<FaGooglePlay aria-hidden="true" />}
              >
                Google Play
              </ActionLink>
            )}
            {links.github && (
              <ActionLink
                href={links.github}
                variant="ghost"
                icon={<FiGithub aria-hidden="true" />}
              >
                GitHub
              </ActionLink>
            )}
            {links.article && (
              <ActionLink
                href={links.article}
                variant="ghost"
                icon={<FiBookOpen aria-hidden="true" />}
              >
                Read the article
              </ActionLink>
            )}
            {media.video && (
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setVideo({ title: `${title} demo`, src: media.video })}
              >
                <FiPlay aria-hidden="true" />
                <span>Demo video</span>
              </button>
            )}
            {media.testVideo && (
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() =>
                  setVideo({ title: `${title} automated testing demo`, src: media.testVideo })
                }
              >
                <FiPlay aria-hidden="true" />
                <span>Test demo</span>
              </button>
            )}
          </div>
        </aside>
      </div>

      <section aria-labelledby="more-title" className="project-group">
        <h2 id="more-title" className="group-title">
          More projects
        </h2>
        <ul className="chip-links">
          {related.map((item) => (
            <li key={item.slug}>
              <Link to={item.detailPath || `/projects/${item.slug}`}>{item.title}</Link>
            </li>
          ))}
        </ul>
      </section>

      <Suspense fallback={null}>
        {video && <VideoDialog video={video} onClose={() => setVideo(null)} />}
      </Suspense>
    </div>
  );
}
