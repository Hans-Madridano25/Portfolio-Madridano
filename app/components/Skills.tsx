import Link from "next/link";

const skillGroups = [
  {
    title: "Languages",
    skills: ["JavaScript", "Python", "TypeScript", "Kotlin · basics", "C++", "Swift · basics"],
  },
  {
    title: "Frameworks & application",
    skills: [
      "React.js",
      "Django",
      "Node.js",
      "Next.js",
      "React Native",
      "Jetpack Compose · basics",
      "NestJS",
    ],
  },
  {
    title: "Databases & persistence",
    skills: ["MySQL", "Supabase · basics", "PostgreSQL · basics", "TypeORM"],
  },
  {
    title: "Tools & platforms",
    skills: [
      "Figma",
      "Git / GitHub",
      "Canva",
      "VS Code",
      "Android Studio",
      "Xcode",
      "Spyder",
      "Dev-C++",
      "Postman",
      "Microsoft Office",
      "Google Workspace",
      "Thunder Client",
      "DBeaver",
      "Laragon",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="content-section" aria-labelledby="skills-title">
      <div className="content-wrap">
        <header className="section-heading" data-reveal>
          <span className="section-kicker">05 / Toolkit</span>
          <h2 id="skills-title">A toolkit across web, mobile, and systems.</h2>
          <p>Languages, frameworks, databases, and tools listed in my resume.</p>
        </header>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <section
              className="skills-panel glass-panel"
              key={group.title}
              aria-label={group.title}
              data-reveal
            >
              <h3 className="skills-label">{group.title}</h3>
              <ul className="skill-list">
                {group.skills.map((skill) => (
                  <li className="skill-chip" key={skill}>{skill}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="credentials-cta" data-reveal>
          <div>
            <span className="credentials-kicker">Also in my toolkit</span>
            <h3>Certificates &amp; credentials</h3>
            <p>Explore the courses, workshops, and credentials in my resume.</p>
          </div>
          <Link className="button-quiet" href="/certificates">
            Open credentials archive <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
