const projects = [
  {
    mark: "TL",
    name: "TraviLink",
    type: "Capstone project",
    status: "Academic",
    description: "Academic capstone project developed as part of my degree.",
  },
  {
    mark: "FI",
    name: "Fusion Inclusion",
    type: "On-the-job training",
    status: "OJT",
    description: "Project created as part of my on-the-job training experience.",
  },
  {
    mark: "CS",
    name: "CRDC Systems",
    type: "Current project",
    status: "Private",
    description: "Current project. Details are kept private.",
  },
  {
    mark: "CW",
    name: "CRDC Website",
    type: "Current project",
    status: "Private",
    description: "Current project. Details are kept private.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="content-section" aria-labelledby="projects-title">
      <div className="content-wrap">
        <header className="section-heading">
          <span className="section-kicker">Selected work</span>
          <h2 id="projects-title">Projects, practice, and collaboration.</h2>
          <p>A selection of academic, training, and current work. Private project details are intentionally limited.</p>
        </header>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className={`project-card glass-panel project-card-${index + 1}`} key={project.name}>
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
                <span className="project-status">{project.status}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
