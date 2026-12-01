"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/app/lib/nav";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleSection) {
          setActiveSection(visibleSection.target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.1, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="topbar-wrap">
      <nav className="topbar glass-panel" aria-label="Main navigation">
        <a className="brand-lockup" href="#home" aria-label="Zedy Hans, home">
          <span className="brand-mark" aria-hidden="true">ZH</span>
          <span>
            <span className="brand-name">Zedy Hans</span>
            <span className="brand-caption">Web &amp; App Developer</span>
          </span>
        </a>

        <ul className="nav-list">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? "location" : undefined}
                className={`nav-link ${activeSection === item.id ? "nav-link-active" : ""}`}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
