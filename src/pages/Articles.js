import React, { useState } from "react";
import { FiExternalLink } from "react-icons/fi";
import PageHeader from "../components/ui/PageHeader";
import ActionLink from "../components/ui/ActionLink";
import ArticleCard from "../components/ArticleCard";
import {
  articles,
  ARTICLE_CATEGORIES,
  plannedArticleTopics,
} from "../data/articles";
import { profile } from "../data/profile";
import "./articles.css";

const categories = ARTICLE_CATEGORIES.filter((name) =>
  articles.some((article) => article.categories.includes(name))
);

export default function Articles() {
  const [category, setCategory] = useState(null);
  const visible = category
    ? articles.filter((article) => article.categories.includes(category))
    : articles;

  return (
    <div className="container page">
      <PageHeader
        eyebrow="Articles"
        title="Technical writing"
        lead={`${articles.length} articles on React Native, offline-first architecture, animation, notifications, and testing, published on Medium.`}
      >
        <div className="page-actions">
          <ActionLink
            href={profile.social.medium.url}
            variant="ghost"
            iconAfter={<FiExternalLink aria-hidden="true" />}
          >
            Follow on Medium
          </ActionLink>
        </div>
      </PageHeader>

      <div className="filter-bar reveal" role="group" aria-label="Filter articles by category">
        <button
          type="button"
          className="chip"
          aria-pressed={category === null}
          onClick={() => setCategory(null)}
        >
          All
        </button>
        {categories.map((name) => (
          <button
            key={name}
            type="button"
            className="chip"
            aria-pressed={category === name}
            onClick={() => setCategory(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {visible.length} article{visible.length === 1 ? "" : "s"} shown
      </p>

      <div className="grid grid--2">
        {visible.map((article) => (
          <div key={article.id} className="reveal">
            <ArticleCard article={article} headingLevel={2} />
          </div>
        ))}
      </div>

      <section className="planned reveal" aria-labelledby="planned-title">
        <h2 id="planned-title">Planned topics</h2>
        <p className="muted">
          Topics I intend to write about. These are not published yet.
        </p>
        <ul className="planned__list">
          {plannedArticleTopics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
