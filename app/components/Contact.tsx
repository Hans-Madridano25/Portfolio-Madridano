import { site } from "@/app/lib/site";
import EmailActions from "./EmailActions";

export default function Contact() {
  return (
    <section id="contact" className="content-section contact-section" aria-labelledby="contact-title">
      <div className="content-wrap">
        <div className="contact-card" data-reveal>
          <div className="contact-copy">
            <span className="section-kicker">07 / Contact</span>
            <h2 id="contact-title">Let’s make something useful.</h2>
            <p>
              For a project, a collaboration, or just a good conversation about
              building for the web, I’d be glad to hear from you.
            </p>
          </div>
          <div className="contact-action">
            <a className="button-primary" href={`mailto:${site.email}?subject=Portfolio%20inquiry`}>
              Email me <span aria-hidden="true">↗</span>
            </a>
            <p>
              Opens your email app. This site does not collect or store messages.
            </p>
            <EmailActions email={site.email} />
            <div className="profile-links" aria-label="Public profiles">
              {site.profileLinks.map((profile) => (
                <a
                  href={profile.url}
                  key={profile.name}
                  rel="noreferrer"
                  target="_blank"
                >
                  {profile.name} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
