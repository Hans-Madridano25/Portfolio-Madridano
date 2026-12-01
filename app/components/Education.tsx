import Image from "next/image";

const schools = [
  {
    id: "enverga",
    title: "Manuel S. Enverga University Foundation",
    subtitle: "BS Information Technology · Mobile Web & App Development",
    years: "2022 — Present",
    description:
      "Strengthening my technical foundation through web and application projects, problem-solving, and a steady development workflow.",
    image: "/enverga.jpg",
    logo: "/eulogo.png",
  },
  {
    id: "sja",
    title: "St. Joseph Academy of Sariaya, Quezon",
    subtitle: "Kindergarten · Elementary · Junior High · Senior High (HUMSS)",
    years: "2008 — 2022",
    description:
      "Built a foundation in communication, critical thinking, and understanding people—skills I bring to user-focused digital experiences.",
    image: "/sja.jpg",
    logo: "/sjalogo.png",
  },
];

export default function Education() {
  return (
    <section id="education" className="content-section" aria-labelledby="education-title">
      <div className="content-wrap">
        <header className="section-heading">
          <span className="section-kicker">04 / Education</span>
          <h2 id="education-title">The places that shaped how I think.</h2>
          <p>Experiences that continue to influence how I analyze, communicate, and build.</p>
        </header>

        <div className="education-grid">
          {schools.map((school) => (
            <article className="school-card glass-panel" key={school.id}>
              <div className="school-image">
                <Image
                  src={school.image}
                  alt=""
                  fill
                  sizes="(max-width: 720px) 100vw, 50vw"
                />
                <Image
                  src={school.logo}
                  alt=""
                  width={46}
                  height={46}
                  className="school-logo"
                />
                <span className="school-years">{school.years}</span>
              </div>
              <div className="school-copy">
                <h3>{school.title}</h3>
                <p className="school-subtitle">{school.subtitle}</p>
                <p>{school.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
