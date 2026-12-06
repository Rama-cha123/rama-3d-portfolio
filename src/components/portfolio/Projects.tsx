import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Cpu, FileText, Github, Network, Workflow } from "lucide-react";
import { projects, type ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";
import { Reveal, Section, SectionHeading } from "./primitives";
import { SmartSatVisual } from "./SmartSatVisual";

function statusClass(status: ProjectItem["status"]) {
  switch (status) {
    case "Completed":
      return "border-emerald-400/35 bg-emerald-400/10 text-emerald-300";
    case "Active Internship":
      return "border-cyan/40 bg-cyan/10 text-cyan";
    case "In Development / Architecture & Prototype":
      return "border-violet/40 bg-violet/15 text-violet";
    case "Experimental Research":
      return "border-amber-400/35 bg-amber-400/10 text-amber-300";
  }
}

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const secondary = projects.filter((p) => !p.featured);

  return (
    <Section id="projects" className="overflow-hidden">
      <div className="glow-orb -left-40 top-20 size-[480px] bg-violet" />

      <SectionHeading
        index="03"
        eyebrow="AI / ML Engineering"
        title={
          <>
            Intelligent systems &amp;{" "}
            <span className="font-serif font-normal italic text-aurora">
              applied architectures.
            </span>
          </>
        }
        lead="Production-oriented Generative AI workflows, document-parsing NLP pipelines, deep learning vision prototypes, and spacecraft health monitoring architecture."
      />

      <div className="mt-14 space-y-8">
        {featured.map((project, idx) => (
          <Reveal key={project.slug} delay={idx * 0.06}>
            <article className="glass overflow-hidden rounded-3xl p-6 sm:p-8 shadow-deep">
              <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 lg:flex-row lg:items-start">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs text-cyan">{project.code}</span>
                    <span className="eyebrow">{project.category}</span>
                    <span
                      className={cn(
                        "rounded-full border px-3 py-0.5 font-mono text-[11px]",
                        statusClass(project.status),
                      )}
                    >
                      {project.status}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-foreground sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-violet">{project.subtitle}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {project.summary}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2.5">
                  <Link
                    to="/projects/$slug"
                    params={{ slug: project.slug }}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
                  >
                    <span>Project Details</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 text-xs font-medium text-foreground transition hover:border-cyan/50"
                    >
                      <Github className="size-3.5" aria-hidden="true" />
                      <span>Repository</span>
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {/* Project-specific Interactive / Architecture Visual */}
              <div className="mt-6">
                {project.visualType === "smartsat" && <SmartSatVisual compact />}
                {project.visualType === "nlp-pipeline" && (
                  <ArchitectureRibbon steps={project.architecture} icon={FileText} accent="cyan" />
                )}
                {project.visualType === "sz-infra" && (
                  <ArchitectureRibbon steps={project.architecture} icon={Network} accent="violet" />
                )}
              </div>

              <div className="mt-6 flex flex-col justify-between gap-4 border-t border-border pt-5 sm:flex-row sm:items-center">
                <ul className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-[11px] text-muted-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-muted-foreground">{project.verifiedNotes}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Additional Verified Engineering Repositories */}
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {secondary.map((project, idx) => (
          <Reveal key={project.slug} delay={idx * 0.06}>
            <article className="glass flex h-full flex-col justify-between rounded-3xl p-6 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Cpu className="size-4 text-cyan" aria-hidden="true" />
                    <span className="font-mono text-xs text-cyan">{project.code}</span>
                    <span className="eyebrow">{project.category}</span>
                  </div>
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 font-mono text-[10px]",
                      statusClass(project.status),
                    )}
                  >
                    {project.status}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-foreground">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-violet">{project.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>
              </div>

              <div className="mt-6 space-y-4 border-t border-border pt-4">
                <ul className="flex flex-wrap gap-1.5">
                  {project.techStack.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-border bg-background/70 px-2.5 py-1 font-mono text-[10px] text-muted-foreground"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Link
                    to="/projects/$slug"
                    params={{ slug: project.slug }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan hover:underline"
                  >
                    Inspect Architecture <ArrowRight className="size-3.5" />
                  </Link>
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
                    >
                      <Github className="size-3.5" /> GitHub <ArrowUpRight className="size-3" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ArchitectureRibbon({
  steps,
  icon: Icon,
  accent,
}: {
  steps: ProjectItem["architecture"];
  icon: typeof Workflow;
  accent: "cyan" | "violet";
}) {
  return (
    <div className="rounded-2xl border border-border bg-background/70 p-4 sm:p-5">
      <p
        className={cn(
          "mb-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider",
          accent === "cyan" ? "text-cyan" : "text-violet",
        )}
      >
        <Icon className="size-3.5" aria-hidden="true" />
        System Processing Architecture
      </p>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {steps.map((step, idx) => (
          <div
            key={step.label}
            className="relative flex flex-col justify-between rounded-xl border border-border bg-surface/80 p-3.5"
          >
            <span
              className={cn(
                "font-mono text-[10px]",
                accent === "cyan" ? "text-cyan" : "text-violet",
              )}
            >
              STEP {String(idx + 1).padStart(2, "0")}
            </span>
            <p className="mt-1.5 font-display text-sm font-semibold text-foreground">
              {step.label}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">{step.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
