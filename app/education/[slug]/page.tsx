import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { education } from "@/app/lib/education";
import { site } from "@/app/lib/site";

type EducationPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return education.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: EducationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const school = education.find((item) => item.slug === slug);

  if (!school) {
    return { title: "Education not found" };
  }

  return {
    title: school.title,
    description: `${school.title} — education and highlights for ${site.name}.`,
  };
}

export default async function EducationPage({ params }: EducationPageProps) {
  const { slug } = await params;
  const school = education.find((item) => item.slug === slug);

  if (!school) {
    notFound();
  }

  return (
    <main className="detail-page education-detail-page" id="main-content">
      <div className="detail-wrap">
        <Link className="detail-back" href="/#education">← Back to education</Link>
        <article className="education-detail-card">
          <div className="education-detail-image">
            <Image src={school.image} alt={`${school.title} campus`} fill sizes="(max-width: 760px) 100vw, 40vw" priority />
            <Image src={school.logo} alt="" width={54} height={54} className="school-logo" />
          </div>
          <div className="education-detail-copy">
            <span className="section-kicker">Education / {school.years}</span>
            <h1>{school.title}</h1>
            <p className="education-detail-subtitle">{school.subtitle}</p>
            <p>{school.description}</p>
            <span className="education-location">{school.location}</span>
          </div>
        </article>
        {school.highlights.length > 0 && (
          <section className="education-highlights" aria-labelledby="education-highlights-title">
            <span className="section-kicker">Selected highlights</span>
            <h2 id="education-highlights-title">Learning, projects, and leadership.</h2>
            <div className="education-highlight-list">
              {school.highlights.map((highlight) => (
                <article className="education-highlight" key={highlight.title}>
                  <h3>{highlight.title}</h3>
                  <p>{highlight.detail}</p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
