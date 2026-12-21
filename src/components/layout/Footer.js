import React from "react";
import { Link } from "react-router-dom";
import { FiGithub, FiLinkedin, FiMail, FiInstagram } from "react-icons/fi";
import { SiMedium } from "react-icons/si";
import { profile } from "../../data/profile";

const footerLinks = [
  { to: "/experience", label: "Experience" },
  { to: "/projects", label: "Projects" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/engineering-lab", label: "Engineering Lab" },
  { to: "/articles", label: "Articles" },
  { to: "/resume", label: "Resume" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const { social } = profile;

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__about">
          <p className="site-footer__name">{profile.name}</p>
          <p className="site-footer__role">{profile.title}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="site-footer__links">
            {footerLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="social-list" aria-label="Social links">
          <li>
            <a href={social.github.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FiGithub aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={social.linkedin.url} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FiLinkedin aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={social.medium.url} target="_blank" rel="noopener noreferrer" aria-label="Medium">
              <SiMedium aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={social.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <FiInstagram aria-hidden="true" />
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <FiMail aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
      <div className="container">
        <p className="site-footer__legal">
          &copy; {year} {profile.name}. Designed and developed by {profile.name}.
        </p>
      </div>
    </footer>
  );
}
