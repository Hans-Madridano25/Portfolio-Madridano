import { site } from "@/app/lib/site";

export default function Contact() {
  return (
    <section id="contact" className="content-section" aria-labelledby="contact-title">
      <div className="content-wrap">
        <div className="contact-card glass-panel">
          <div className="contact-copy">
            <span className="section-kicker">05 / Contact</span>
            <h2 id="contact-title">Have something in mind?</h2>
            <p>
              I’m open to thoughtful projects, collaborations, and conversations
              about web and app development.
            </p>
          </div>
          <div className="contact-action">
            <a className="button-primary" href={`mailto:${site.email}?subject=Portfolio%20inquiry`}>
              Email me <span aria-hidden="true">↗</span>
            </a>
            <p>
              Opens your email app. This site does not collect or store messages.
            </p>
            <a className="contact-address" href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
