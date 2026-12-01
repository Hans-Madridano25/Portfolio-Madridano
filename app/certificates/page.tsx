import type { Metadata } from "next";
import Link from "next/link";
import { certificates } from "@/app/lib/certificates";

export const metadata: Metadata = {
  title: "Certificates & Credentials",
  description: "A growing archive of Zedy Hans Madridano’s certificates and credentials.",
};

export default function CertificatesPage() {
  return (
    <main className="detail-page certificates-page" id="main-content">
      <div className="detail-wrap">
        <Link className="detail-back" href="/#skills">← Back to toolkit</Link>
        <article className="credentials-card">
          <span className="section-kicker">Credentials / Archive</span>
          <div className="credential-orbit" aria-hidden="true">
            <span className="credential-orbit-ring" />
            <span className="credential-orbit-core">ZH</span>
          </div>
          <h1>Certificates &amp; credentials</h1>
          <p>
            Courses and training listed on my resume. Open an entry for its
            provider and file status; certificate scans can be added later.
          </p>
        </article>
        <div className="certificate-grid">
          {certificates.map((certificate, index) => (
            <Link
              className="certificate-card"
              href={`/certificates/${certificate.slug}`}
              key={certificate.slug}
            >
              <span className="certificate-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="certificate-card-copy">
                <strong>{certificate.name}</strong>
                <span>{certificate.issuer}</span>
              </span>
              <span className="certificate-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
