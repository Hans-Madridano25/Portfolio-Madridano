const mapSearchHref =
  "https://www.google.com/maps/search/?api=1&query=One+Food+Group+Philippines";

export default function Career() {
  return (
    <section id="career" className="content-section career-section" aria-labelledby="career-title">
      <div className="content-wrap">
        <header className="section-heading" data-reveal>
          <span className="section-kicker">03 / Career path</span>
          <h2 id="career-title">From first placement to building in-house.</h2>
          <p>From development and support internships to building in-house at CRDC.</p>
        </header>

        <div className="career-list">
          <article className="career-card career-card-current" data-reveal>
            <div className="career-mark crdc-mark" aria-hidden="true">CRDC</div>
            <div className="career-copy">
              <div className="career-meta">
                <span>Current role</span>
                <span>Real estate &amp; development</span>
              </div>
              <h3>Cotta Realty &amp; Development Corporation</h3>
              <p className="career-role">System Developer <span>·</span> Full-Stack Web Developer</p>
              <p className="career-description">
                Working as the company’s sole IT department, building and
                supporting digital systems that help the business run.
              </p>
            </div>
            <span className="career-current-tag"><span /> Now</span>
          </article>

          <article className="career-card career-card-training" data-reveal data-reveal-delay="1">
            <div className="career-map-art" aria-label="Illustrated map marker for One Food Group">
              <span className="map-grid" />
              <span className="map-route map-route-one" />
              <span className="map-route map-route-two" />
              <span className="map-pin"><span /></span>
              <span className="map-label">PHILIPPINES</span>
              <span className="ofg-wordmark">ONE<br />FOOD<br />GROUP</span>
            </div>
            <div className="career-copy">
              <div className="career-meta">
                <span>Earlier experience</span>
                <span>Two internships · 2026</span>
              </div>
              <h3>One Food Group Inc.</h3>
              <div className="career-experience-list">
                <article className="career-experience-item">
                  <div className="career-experience-heading">
                    <h4>Front-End &amp; Back-End Developer Intern</h4>
                    <span>Jan — Jun 2026</span>
                  </div>
                  <p className="career-experience-project">Fusion Inclusion Project</p>
                  <p className="career-experience-description">
                    Helped centralize employee creation, transfers, updates, and
                    deactivation across store branches.
                  </p>
                </article>
                <article className="career-experience-item">
                  <div className="career-experience-heading">
                    <h4>IT Support Intern</h4>
                    <span>Jan — Jun 2026</span>
                  </div>
                  <ul className="career-responsibilities">
                    <li>Re-imaged desktops and configured TeamViewer for remote support.</li>
                    <li>Crimped Ethernet cables and organized SSD inventory records.</li>
                  </ul>
                </article>
              </div>
              <a
                className="career-map-link"
                href={mapSearchHref}
                target="_blank"
                rel="noreferrer"
              >
                Find One Food Group on Maps <span aria-hidden="true">↗</span>
              </a>
            </div>
          </article>
        </div>
        <p className="career-note">
          Map link opens a location search so you can confirm the correct One Food Group branch.
        </p>
      </div>
    </section>
  );
}
