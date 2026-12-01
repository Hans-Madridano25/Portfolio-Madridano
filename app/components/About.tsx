const highlights = [
  { title: "Focus", detail: "Web and mobile application development" },
  { title: "Approach", detail: "Clear design, structured code, practical solutions" },
  { title: "Currently", detail: "Fourth-year BS Information Technology student" },
];

export default function About() {
  return (
    <section id="about" className="content-section" aria-labelledby="about-title">
      <div className="content-wrap">
        <header className="section-heading">
          <span className="section-kicker">01 / About</span>
          <h2 id="about-title">Building with purpose. Learning with intent.</h2>
          <p>A little context behind the person, the process, and what I’m working toward.</p>
        </header>

        <div className="about-grid">
          <div className="about-copy">
            <p>
              I’m <strong>Zedy Hans V. Madridano</strong>, a fourth-year
              Information Technology student focused on web and app development.
            </p>
            <p>
              I enjoy turning ideas into clean, functional, and user-centered
              digital experiences. I value clarity in design, structure in code,
              and building systems that are practical and maintainable.
            </p>
            <p>
              I’m continuously learning through hands-on projects, exploring
              modern tools, and improving my workflow to better understand
              real-world development challenges.
            </p>
          </div>

          <dl className="about-timeline">
            {highlights.map((item, index) => (
              <div className="info-card glass-panel" key={item.title}>
                <dt>
                  <span>Profile / 0{index + 1}</span>
                  <strong>{item.title}</strong>
                </dt>
                <dd>{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
