import React from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import TagList from "../components/ui/TagList";
import FlowDiagram from "../components/ui/FlowDiagram";
import CodeBlock from "../components/ui/CodeBlock";
import NotFound from "./NotFound";
import { caseStudies, getCaseStudy } from "../data/caseStudies";
import { getProject } from "../data/projects";
import "./case-studies.css";

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const study = getCaseStudy(slug);

  if (!study) return <NotFound />;

  const index = caseStudies.findIndex((item) => item.slug === slug);
  const previous = caseStudies[index - 1];
  const next = caseStudies[index + 1];
  const project = getProject(study.project);

  return (
    <div className="container page">
      <p>
        <Link to="/case-studies" className="text-link">
          <FiArrowLeft aria-hidden="true" /> All case studies
        </Link>
      </p>

      <header className="page-header">
        <p className="eyebrow">Case study</p>
        <h1 className="page-header__title">{study.title}</h1>
        <p className="lead">{study.summary}</p>
        <TagList items={study.tags} label="Topics" variant="accent" />
        {project && (
          <p className="muted">
            Context:{" "}
            <Link to={project.detailPath || `/projects/${project.slug}`}>{project.title}</Link>
            . Describes my contribution as part of a team.
          </p>
        )}
      </header>

      <article className="prose">
        <section aria-labelledby="overview-title">
          <h2 id="overview-title">Overview</h2>
          <p>{study.overview}</p>
        </section>

        <section aria-labelledby="problem-title">
          <h2 id="problem-title">Problem statement</h2>
          <p>{study.problem}</p>
        </section>

        <section aria-labelledby="contribution-title">
          <h2 id="contribution-title">My contribution</h2>
          <ul className="check-list">
            {study.contribution.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="challenges-title">
          <h2 id="challenges-title">Technical challenges</h2>
          <ul className="check-list">
            {study.challenges.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="solution-title">
          <h2 id="solution-title">Solution approach</h2>
          <p>{study.solution.intro}</p>
          <ol className="numbered">
            {study.solution.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="muted">
            Described conceptually. It is the general technique, not a copy of
            proprietary implementation.
          </p>
        </section>

        <section aria-labelledby="diagram-title">
          <h2 id="diagram-title">Workflow diagram</h2>
          <FlowDiagram title={study.diagram.title} steps={study.diagram.steps} />
          <CodeBlock
            label={study.code.label}
            language={study.code.language}
            snippet={study.code.snippet}
          />
        </section>

        <section aria-labelledby="tech-title">
          <h2 id="tech-title">Technologies used</h2>
          <TagList items={study.technologies} label="Technologies" />
        </section>

        <section aria-labelledby="outcomes-title">
          <h2 id="outcomes-title">Verified outcomes</h2>
          <ul className="check-list">
            {study.outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="callout">
            <p className="callout__title">What this case study does not claim</p>
            <ul>
              {study.boundaries.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="lessons-title">
          <h2 id="lessons-title">Lessons learned</h2>
          <ul className="check-list">
            {study.lessons.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </article>

      <nav className="pager" aria-label="Case study navigation">
        {previous ? (
          <Link to={`/case-studies/${previous.slug}`} rel="prev">
            <span className="pager__label">
              <FiArrowLeft aria-hidden="true" /> Previous
            </span>
            <span>{previous.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/case-studies/${next.slug}`} rel="next" className="pager__next">
            <span className="pager__label">
              Next <FiArrowRight aria-hidden="true" />
            </span>
            <span>{next.title}</span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}
