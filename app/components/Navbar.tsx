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
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.1, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="orbit-nav" aria-label="Portfolio sections">
      <a className="orbit-brand" href="#home" aria-label="Zedy Hans, home">
        <span className="orbit-ring orbit-ring-one" />
        <span className="orbit-ring orbit-ring-two" />
        <span className="orbit-core">ZH</span>
      </a>
      <span className="orbit-nav-label">Navigate</span>
      <ul className="orbit-nav-list">
        {navItems.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-label={item.name}
              aria-current={activeSection === item.id ? "location" : undefined}
              className={`orbit-nav-link ${activeSection === item.id ? "is-active" : ""}`}
            >
              <span className="orbit-nav-index">0{index + 1}</span>
              <span className="orbit-nav-name">{item.name}</span>
              <span className="orbit-nav-dot" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <span className="orbit-nav-footer">Scroll to explore</span>
    </nav>
  );
}
