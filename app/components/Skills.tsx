const skillGroups = [
  {
    title: "Web",
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Application",
    skills: ["Expo"],
  },
  {
    title: "Tools & platforms",
    skills: ["Figma", "Supabase", "Django", "Framer Motion"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="content-section" aria-labelledby="skills-title">
      <div className="content-wrap">
        <header className="section-heading">
          <span className="section-kicker">03 / Toolkit</span>
          <h2 id="skills-title">The tools I use to bring ideas to life.</h2>
          <p>A growing set of technologies for building thoughtful web and mobile applications.</p>
        </header>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <section className="skills-panel glass-panel" key={group.title} aria-label={group.title}>
              <h3 className="skills-label">{group.title}</h3>
              <ul className="skill-list">
                {group.skills.map((skill) => (
                  <li className="skill-chip" key={skill}>{skill}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
