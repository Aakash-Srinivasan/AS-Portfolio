import React from "react";
import { Link } from "react-router-dom";
import { FiGithub, FiExternalLink, FiPlay, FiArrowRight, FiBookOpen } from "react-icons/fi";
import { FaGooglePlay } from "react-icons/fa";
import ActionLink from "./ui/ActionLink";
import TagList from "./ui/TagList";
import ProjectThumb from "./ProjectThumb";
import { CONFIDENTIAL_NOTE } from "../data/projects";

const MAX_TAGS = 5;

export default function ProjectCard({ project, onPlay, featured = false }) {
  const {
    slug,
    title,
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
  } = project;

  const detailPath = project.detailPath || `/projects/${slug}`;
  const visibleStack = stack.slice(0, MAX_TAGS);
  const hiddenCount = stack.length - visibleStack.length;
  const showConfidential = confidential && !links.github;

  return (
    <article
      className={`card project-card${featured ? " project-card--featured" : ""}`}
    >
      <ProjectThumb project={project} />

      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="project-card__type">{type}</span>
          {badge && <span className="badge">{badge}</span>}
        </div>

        <h3 className="project-card__title">
          <Link to={detailPath}>{title}</Link>
        </h3>

        {organization && (
          <p className="project-card__org">
            {organization.name}, {organization.city}
            {viaOrganization ? ` (via ${viaOrganization.name})` : ""}
          </p>
        )}

        <p className="project-card__summary">{summary}</p>

        {contribution && (
          <p className="project-card__contribution">
            <strong>My contribution: </strong>
            {contribution}
          </p>
        )}

        <TagList
          items={[...visibleStack, ...(hiddenCount > 0 ? [`+${hiddenCount} more`] : [])]}
          label={`${title} technology stack`}
        />

        {status && <p className="project-card__status">{status}</p>}
        {credit && <p className="project-card__note">{credit}</p>}
        {showConfidential && (
          <p className="project-card__note">{CONFIDENTIAL_NOTE}</p>
        )}

        <div className="project-card__actions">
          <ActionLink
            to={detailPath}
            variant="primary"
            iconAfter={<FiArrowRight aria-hidden="true" />}
            aria-label={`View details for ${title}`}
          >
            Details
          </ActionLink>
          {links.github && (
            <ActionLink
              href={links.github}
              variant="ghost"
              icon={<FiGithub aria-hidden="true" />}
            >
              GitHub
            </ActionLink>
          )}
          {links.website && (
            <ActionLink
              href={links.website}
              variant="ghost"
              icon={<FiExternalLink aria-hidden="true" />}
            >
              Website
            </ActionLink>
          )}
          {links.article && (
            <ActionLink
              href={links.article}
              variant="ghost"
              icon={<FiBookOpen aria-hidden="true" />}
            >
              Article
            </ActionLink>
          )}
          {links.playStore && (
            <ActionLink
              href={links.playStore}
              variant="ghost"
              icon={<FaGooglePlay aria-hidden="true" />}
            >
              Google Play
            </ActionLink>
          )}
          {media.video && onPlay && (
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() =>
                onPlay({ title: `${title} demo`, src: media.video })
              }
            >
              <FiPlay aria-hidden="true" />
              <span>Demo video</span>
            </button>
          )}
          {media.testVideo && onPlay && (
            <button
              type="button"
              className="btn btn--ghost"
              onClick={() =>
                onPlay({ title: `${title} automated testing demo`, src: media.testVideo })
              }
            >
              <FiPlay aria-hidden="true" />
              <span>Test demo</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
