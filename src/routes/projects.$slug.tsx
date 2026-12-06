import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Github, Layers, ShieldAlert } from "lucide-react";
import { SmartSatVisual } from "@/components/portfolio/SmartSatVisual";
import { projects } from "@/data/projects";

export const Route = createFileRoute("/projects/$slug")({
  component: ProjectDetailPage,
});

function ProjectDetailPage() {
  const { slug } = Route.useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-5">
        <div className="glass max-w-md rounded-3xl p-8 text-center">
          <h1 className="font-display text-2xl font-bold">Project not found</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            The requested project view does not exist.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            <ArrowLeft className="size-4" />
            Return to Portfolio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background bg-grid-subtle px-5 py-10 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/"
          hash="projects"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-muted-foreground transition hover:border-cyan/50 hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Back to AI/ML Projects
        </Link>

        <header className="mt-8 glass rounded-3xl p-7 sm:p-10 shadow-deep">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs text-cyan">{project.code}</span>
            <span className="eyebrow">{project.category}</span>
            <span className="rounded-full border border-cyan/35 bg-cyan/10 px-3 py-0.5 font-mono text-[11px] text-cyan">
              {project.status}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 font-mono text-xs text-violet sm:text-sm">{project.subtitle}</p>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground">
            {project.summary}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
              >
                <Github className="size-4" />
                View Verified Repository
                <ArrowUpRight className="size-3.5" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-xs font-semibold text-foreground"
              >
                Live Preview
                <ArrowUpRight className="size-3.5" />
              </a>
            )}
          </div>
        </header>

        {project.visualType === "smartsat" && (
          <section className="mt-8 glass rounded-3xl p-6 sm:p-8">
            <h2 className="mb-4 font-display text-xl font-bold">
              Interactive 3D Satellite &amp; Conceptual Telemetry Monitor
            </h2>
            <SmartSatVisual />
          </section>
        )}

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <section className="glass rounded-3xl p-6 sm:p-8">
            <p className="eyebrow text-cyan">Problem Statement</p>
            <p className="mt-3 text-sm leading-relaxed text-foreground sm:text-base">
              {project.problem}
            </p>
          </section>

          <section className="glass rounded-3xl p-6 sm:p-8">
            <p className="eyebrow text-violet">Methodology &amp; Engineering Approach</p>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-muted-foreground">
              {project.methodology.map((step) => (
                <li key={step} className="flex gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-8 glass rounded-3xl p-6 sm:p-8">
          <p className="flex items-center gap-2 eyebrow text-cyan">
            <Layers className="size-4" aria-hidden="true" />
            Technical Architecture Flow
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {project.architecture.map((stage, idx) => (
              <div
                key={stage.label}
                className="rounded-2xl border border-border bg-background/80 p-4"
              >
                <span className="font-mono text-[10px] text-cyan">
                  STAGE {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-1.5 font-display text-sm font-semibold text-foreground">
                  {stage.label}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 glass rounded-3xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="eyebrow">Technology Stack</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-xs text-foreground"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="max-w-md rounded-2xl border border-border bg-background/70 p-4 text-xs leading-relaxed text-muted-foreground">
              <p className="mb-1 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cyan">
                <ShieldAlert className="size-3.5" aria-hidden="true" />
                Verification &amp; Scope Note
              </p>
              {project.verifiedNotes}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
