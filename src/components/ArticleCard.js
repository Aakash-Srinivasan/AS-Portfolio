import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import ActionLink from "./ui/ActionLink";
import TagList from "./ui/TagList";

export default function ArticleCard({ article, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  return (
    <article className="card article-card">
      <div className="thumb thumb--cover">
        <img
          src={article.image}
          alt={`Cover artwork: ${article.title}`}
          width="640"
          height="360"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="article-card__body">
        <div className="article-card__meta">
          {article.featured && <span className="badge">Technical deep dive</span>}
        </div>
        <TagList items={article.categories} label="Article categories" variant="accent" />
        <Heading className="article-card__title">{article.title}</Heading>
        <p className="article-card__summary">{article.summary}</p>
        <div className="article-card__actions">
          <ActionLink
            href={article.url}
            variant="ghost"
            iconAfter={<FiArrowUpRight aria-hidden="true" />}
            aria-label={`Read article: ${article.title}`}
          >
            Read Article
          </ActionLink>
        </div>
      </div>
    </article>
  );
}
