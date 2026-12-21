import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import PageHeader from "../components/ui/PageHeader";
import TagList from "../components/ui/TagList";
import { caseStudies } from "../data/caseStudies";
import { getProject } from "../data/projects";
import "./case-studies.css";

export default function CaseStudies() {
  return (
    <div className="container page">
      <PageHeader
        eyebrow="Case studies"
        title="Engineering case studies"
        lead="Five write-ups on problems I have worked on in mobile development. Each follows the same structure: problem, my contribution, challenges, approach, and what I learned."
      />

      <p className="callout reveal">
        These case studies describe general techniques with generic sample data. They
        do not include client source code, private endpoints, patient data, or
        confidential findings.
      </p>

      <ul className="grid grid--2">
        {caseStudies.map((study, index) => {
          const project = getProject(study.project);
          return (
            <li key={study.slug} className="card case-card reveal">
              <p className="case-card__index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </p>
              <TagList items={study.tags} label="Topics" variant="accent" />
              <h2 className="case-card__title">
                <Link to={`/case-studies/${study.slug}`}>{study.title}</Link>
              </h2>
              <p>{study.summary}</p>
              <p className="muted">Context: {project ? project.title : "Mobile engineering"}</p>
              <Link to={`/case-studies/${study.slug}`} className="text-link">
                Read case study <FiArrowRight aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
