import Image from "next/image";

const menuItems = [
  { number: "01", label: "Selected work", detail: "Projects & collaborations", href: "#projects" },
  { number: "02", label: "About me", detail: "Background & approach", href: "#about" },
  { number: "03", label: "My toolkit", detail: "Skills & technologies", href: "#skills" },
];

export default function Hero() {
  return (
    <section id="home" className="hero-section" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div className="hero-copy hero-enter">
          <span className="eyebrow"><span className="live-dot" /> Portfolio · 2026</span>
          <h1 className="hero-title" id="hero-title">
            <span>Zedy Hans</span>
            <span className="hero-title-accent">Madridano.</span>
          </h1>
          <p className="hero-role">Web &amp; App Developer</p>
          <p className="hero-description">
            Information Technology student crafting thoughtful digital
            experiences for the web and mobile.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              Explore selected work <span aria-hidden="true">↗</span>
            </a>
            <a className="button-quiet" href="#contact">
              Get in touch <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="scroll-hint"><span className="scroll-line" /> Scroll to explore</div>
        </div>

        <div className="profile-card glass-panel hero-enter hero-enter-delayed">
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
            <span className="profile-index">PROFILE / ZH-01</span>
            <div className="profile-label">
              <small>Information Technology · 4th year</small>
              <strong>Zedy Hans V. Madridano</strong>
            </div>
          </div>
        </div>

        <aside className="hero-menu-column hero-enter hero-enter-later" aria-label="Portfolio shortcuts">
          <div className="menu-card glass-panel">
            <div className="menu-card-heading">
              <div>
                <h2>Explore</h2>
                <p>A few good places to start</p>
              </div>
              <span className="menu-chip">INDEX 01</span>
            </div>
            <div className="menu-options">
              {menuItems.map((item) => (
                <a className="menu-option" href={item.href} key={item.number}>
                  <span className="menu-number">{item.number}</span>
                  <span>
                    <strong>{item.label}</strong>
                    <small>{item.detail}</small>
                  </span>
                  <span className="menu-arrow" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
            <div className="menu-footer">
              <span>Make yourself at home</span>
              <span>Scroll / Select</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
