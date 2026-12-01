import Image from "next/image";
import Link from "next/link";
import { education } from "@/app/lib/education";

export default function Education() {
  return (
    <section id="education" className="content-section" aria-labelledby="education-title">
      <div className="content-wrap">
        <header className="section-heading" data-reveal>
          <span className="section-kicker">06 / Education</span>
          <h2 id="education-title">The foundations behind the work.</h2>
          <p>Experiences that continue to influence how I analyze, communicate, and build.</p>
        </header>

        <div className="education-grid">
          {education.map((school) => (
            <Link
              className="school-card school-card-link"
              href={`/education/${school.slug}`}
              key={school.slug}
              data-reveal
              aria-label={`Read more about ${school.title}`}
            >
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
                <span className="school-card-action">
                  Education details <span aria-hidden="true">↗</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
