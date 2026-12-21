import React, { Suspense, lazy, useMemo, useState } from "react";
import PageHeader from "../components/ui/PageHeader";
import ProjectCard from "../components/ProjectCard";
import {
  projects,
  PROJECT_GROUPS,
  PROJECT_FILTERS,
} from "../data/projects";
import { stats } from "../data/achievements";
import "./projects.css";

const VideoDialog = lazy(() => import("../components/VideoDialog"));

const featured = projects.filter((project) => project.featured);

export default function Projects() {
  const [filter, setFilter] = useState(null);
  const [video, setVideo] = useState(null);

  const filtered = useMemo(
    () =>
      filter
        ? projects.filter((project) => project.categories.includes(filter))
        : null,
    [filter]
  );

  const availableFilters = PROJECT_FILTERS.filter((name) =>
    projects.some((project) => project.categories.includes(name))
  );

  return (
    <div className="container page">
      <PageHeader
        eyebrow="Projects"
        title="Selected work"
        lead={`${stats.clientProjects} client projects and ${stats.personalProjects} personal projects across healthcare, communication, e-commerce, workflow, document processing, and animation.`}
      />

      <div className="filter-bar reveal" role="group" aria-label="Filter projects by category">
        <button
          type="button"
          className="chip"
          aria-pressed={filter === null}
          onClick={() => setFilter(null)}
        >
          All
        </button>
        {availableFilters.map((name) => (
          <button
            key={name}
            type="button"
            className="chip"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {filtered
          ? `${filtered.length} project${filtered.length === 1 ? "" : "s"} in ${filter}`
          : "Showing all projects"}
      </p>

      {filtered ? (
        <section aria-labelledby="filtered-title">
          <h2 id="filtered-title" className="group-title">
            {filter}
            <span className="group-title__count">{filtered.length}</span>
          </h2>
          <div className="grid grid--cards">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} onPlay={setVideo} />
            ))}
          </div>
        </section>
      ) : (
        <>
          <section aria-labelledby="featured-title" className="project-group">
            <h2 id="featured-title" className="group-title">
              Featured Projects
            </h2>
            <div className="grid grid--2">
              {featured.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  onPlay={setVideo}
                  featured
                />
              ))}
            </div>
          </section>

          {PROJECT_GROUPS.map((group) => {
            const items = projects.filter(
              (project) => project.group === group.id && !project.featured
            );
            if (items.length === 0) return null;
            return (
              <section
                key={group.id}
                aria-labelledby={`group-${group.id}`}
                className="project-group"
              >
                <h2 id={`group-${group.id}`} className="group-title">
                  {group.label}
                  <span className="group-title__count">{items.length}</span>
                </h2>
                <div className="grid grid--cards">
                  {items.map((project) => (
                    <ProjectCard key={project.slug} project={project} onPlay={setVideo} />
                  ))}
                </div>
              </section>
            );
          })}
        </>
      )}

      <Suspense fallback={null}>
        {video && <VideoDialog video={video} onClose={() => setVideo(null)} />}
      </Suspense>
    </div>
  );
}
