import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="hero-section" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-copy hero-enter">
          <span className="eyebrow"><span className="live-dot" /> Portfolio / 2026</span>
          <h1 className="hero-title" id="hero-title">
            <span>Thoughtful</span>
            <span className="hero-title-accent">systems.</span>
            <span>Human-first</span>
            <span>experiences.</span>
          </h1>
          <p className="hero-role">Zedy Hans Madridano <span>·</span> System Developer</p>
          <p className="hero-description">
            I build useful systems and full-stack web experiences—currently as
            the sole IT department at Cotta Realty &amp; Development Corporation.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              View selected work <span aria-hidden="true">↗</span>
            </a>
            <a className="button-quiet" href="#contact">
              Let’s talk <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="hero-meta">
            <span><span className="live-dot" /> Working at CRDC</span>
            <span>Based in the Philippines</span>
          </div>
        </div>

        <div className="profile-card hero-enter hero-enter-delayed">
          <div className="profile-photo">
            <Image
              src="/meyan.jpg"
              alt="Portrait of Zedy Hans Madridano"
              fill
              priority
              loading="eager"
              sizes="(max-width: 720px) 42vw, (max-width: 1020px) 34vw, 26vw"
              className="profile-image"
            />
            <div className="profile-label">
              <small>Full-stack web developer</small>
              <strong>Zedy Hans V. Madridano</strong>
            </div>
          </div>
          <div className="profile-caption">
            <span>Building practical things, with care.</span>
            <span>01 — 07</span>
          </div>
        </div>
      </div>
      <a className="hero-scroll" href="#projects"><span /> Scroll to explore</a>
    </section>
  );
}
