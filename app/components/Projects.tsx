import Link from "next/link";
import { portfolioWork } from "@/app/lib/work";

export default function Projects() {
  return (
    <section id="projects" className="content-section" aria-labelledby="projects-title">
      <div className="content-wrap">
        <header className="section-heading" data-reveal>
          <span className="section-kicker">02 / Selected work</span>
          <h2 id="projects-title">A few things I’ve helped bring to life.</h2>
          <p>From a university capstone to work in practice. Confidential details stay private.</p>
        </header>

        <div className="projects-grid">
          {portfolioWork.map((project, index) => (
            <article className={`project-card project-card-${index + 1}`} key={project.name}>
              <Link
                className="project-card-link"
                href={`/work/${project.slug}`}
                aria-label={`Read more about ${project.name}`}
                data-reveal
                data-reveal-delay={index % 2 === 0 ? "0" : "1"}
              >
                <div className="project-art" aria-hidden="true">
                  <span className="project-index">0{index + 1} / PROJECT</span>
                  <span className="project-monogram">{project.mark}</span>
                  <span className="project-orbit" />
                </div>
                <div className="project-copy">
                  <div>
                    <span className="project-type">{project.type}</span>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                  </div>
                  <span className="project-card-action">
                    <span>{project.status}</span>
                    <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
