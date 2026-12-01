const highlights = [
  { title: "Today", detail: "System Developer & Full-Stack Web Developer at CRDC" },
  { title: "Strength", detail: "Turning day-to-day needs into practical digital tools" },
  { title: "Working style", detail: "Curious, collaborative, and attentive to the details" },
];

export default function About() {
  return (
    <section id="about" className="content-section" aria-labelledby="about-title">
      <div className="content-wrap">
        <header className="section-heading" data-reveal>
          <span className="section-kicker">04 / A little about me</span>
          <h2 id="about-title">A developer who likes making work feel simpler.</h2>
          <p>Good software should be useful, considered, and easy to live with.</p>
        </header>

        <div className="about-grid">
          <div className="about-copy" data-reveal>
            <p>
              I’m <strong>Zedy Hans V. Madridano</strong>, a fresh Information
              Technology graduate working in software development.
            </p>
            <p>
              At Cotta Realty &amp; Development Corporation, I work as a system
              developer and full-stack web developer within the company’s sole
              IT department. The role keeps me close to real operational needs:
              understand the problem, make a useful solution, and support it.
            </p>
            <p>
              My path also includes an on-the-job training placement at One Food
              Group. Across both settings, I’ve learned to value clear
              communication as much as clean code.
            </p>
          </div>

          <dl className="about-timeline">
            {highlights.map((item, index) => (
              <div className="info-card glass-panel" key={item.title} data-reveal>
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
