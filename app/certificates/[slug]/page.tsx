import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { certificates } from "@/app/lib/certificates";
import { site } from "@/app/lib/site";

type CertificatePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return certificates.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CertificatePageProps): Promise<Metadata> {
  const { slug } = await params;
  const certificate = certificates.find((item) => item.slug === slug);

  if (!certificate) {
    return { title: "Credential not found" };
  }

  return {
    title: certificate.name,
    description: `${certificate.name} — credential listed by ${site.name}.`,
  };
}

export default async function CertificatePage({ params }: CertificatePageProps) {
  const { slug } = await params;
  const certificate = certificates.find((item) => item.slug === slug);

  if (!certificate) {
    notFound();
  }

  return (
    <main className="detail-page certificate-detail-page" id="main-content">
      <div className="detail-wrap">
        <Link className="detail-back" href="/certificates">← Back to credentials</Link>
        <article className="certificate-detail-card">
          <div className="certificate-seal" aria-hidden="true">ZH</div>
          <span className="section-kicker">Credential / Resume-listed</span>
          <h1>{certificate.name}</h1>
          <p className="certificate-issuer">{certificate.issuer}</p>
          <p>
            This credential is listed on my resume. The certificate file and
            issue date are not available to display yet.
          </p>
          <span className="coming-soon-tag">Digital copy forthcoming</span>
          <Link className="button-primary" href="/#contact">
            Ask me about this credential <span aria-hidden="true">↗</span>
          </Link>
        </article>
      </div>
    </main>
  );
}
