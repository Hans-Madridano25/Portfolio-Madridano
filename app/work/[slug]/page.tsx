import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { portfolioWork } from "@/app/lib/work";
import { site } from "@/app/lib/site";

type WorkPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return portfolioWork.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioWork.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Work not found" };
  }

  return {
    title: project.name,
    description: `${project.name} — selected work by ${site.name}.`,
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = portfolioWork.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="detail-page" id="main-content">
      <div className="detail-wrap">
        <Link className="detail-back" href="/#projects">← Back to selected work</Link>
        <article className="detail-card">
          <div className={`detail-art project-card-${portfolioWork.indexOf(project) + 1}`}>
            <span className="project-index">PROJECT / {project.status.toUpperCase()}</span>
            {project.visual === "travel" && (
              <div className="project-preview travel-preview" aria-hidden="true">
                <span className="preview-label">TRAVELINK / REQUEST FLOW</span>
                <strong>Campus travel order</strong>
                <span className="preview-line preview-line-long" />
                <span className="preview-line preview-line-short" />
                <div className="preview-route"><i /><i /><i /></div>
                <span className="preview-pill">Request tracking</span>
              </div>
            )}
            {project.visual === "employees" && (
              <div className="project-preview employee-preview" aria-hidden="true">
                <span className="preview-label">FUSION INCLUSION / WORKFLOW</span>
                <strong>Employee record</strong>
                <div className="preview-employee-row"><i /> Employee details <span>Updated</span></div>
                <div className="preview-employee-row"><i /> Branch transfer <span>In progress</span></div>
                <div className="preview-employee-row"><i /> Account status <span>Active</span></div>
              </div>
            )}
            {project.visual === "private" && (
              <>
                <span className="project-monogram" aria-hidden="true">{project.mark}</span>
                <span className="project-orbit" aria-hidden="true" />
              </>
            )}
          </div>
          <div className="detail-copy">
            <span className="section-kicker">{project.type}</span>
            <h1>{project.name}</h1>
            <p>{project.detail}</p>
            {project.visual !== "private" && (
              <span className="detail-visual-note">
                Illustrative workflow, not a product screenshot.
              </span>
            )}
            {"highlights" in project && (
              <section className="detail-highlights" aria-label="Project contributions">
                <h2>{project.slug === "travilink" ? "Project work" : "My contributions"}</h2>
                <ul>
                  {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </section>
            )}
            <div className="detail-status">
              <span className="live-dot" />
              {project.visual === "private" ? "Further details private" : "Summary based on resume"}
            </div>
            <Link className="button-primary" href="/#contact">
              Ask me about this work <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </article>
        <div className="detail-next">
          <span>More selected work</span>
          <Link href="/#projects">Back to the portfolio <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </main>
  );
}
