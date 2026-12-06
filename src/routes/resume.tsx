import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink, Printer } from "lucide-react";
import { certifications } from "@/data/certifications";
import { education, experiences, profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

export const Route = createFileRoute("/resume")({
  component: ResumePage,
});

function ResumePage() {
  return (
    <div className="min-h-screen bg-background px-4 py-8 sm:px-8 sm:py-12">
      <div className="no-print mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-muted-foreground transition hover:border-cyan/50 hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          Back to Portfolio
        </Link>
        <div className="flex flex-wrap gap-2">
          <a
            href={profile.resumeRepoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground hover:border-cyan/50"
          >
            GitHub Resume Repo <ExternalLink className="size-3.5" />
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <Printer className="size-3.5" />
            Save / Print as PDF
          </button>
        </div>
      </div>

      <article className="mx-auto max-w-4xl rounded-3xl border border-border bg-surface p-7 sm:p-12 print:border-none print:bg-white print:p-0 print:text-black">
        <header className="border-b border-border pb-6 print:border-slate-300">
          <h1 className="font-display text-3xl font-bold text-foreground print:text-black">
            {profile.name}
          </h1>
          <p className="mt-1 font-mono text-xs uppercase tracking-wider text-cyan print:text-slate-700">
            {profile.positioning}
          </p>
          <p className="mt-3 text-xs text-muted-foreground print:text-slate-700">
            {profile.location} · {profile.email} ·{" "}
            <a href={profile.socials.linkedin} className="underline">
              LinkedIn
            </a>{" "}
            ·{" "}
            <a href={profile.socials.github} className="underline">
              GitHub
            </a>
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground print:text-slate-800">
            {profile.summary}
          </p>
        </header>

        <section className="mt-6">
          <h2 className="font-mono text-xs uppercase tracking-widest text-cyan print:text-slate-700">
            Experience
          </h2>
          <div className="mt-3 space-y-4">
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-foreground print:text-black">
                    {exp.role} — {exp.company}
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground print:text-slate-600">
                    {exp.period} ({exp.mode})
                  </span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs leading-relaxed text-muted-foreground print:text-slate-800">
                  {exp.responsibilities.map((r) => (
                    <li key={r.title}>
                      <strong className="text-foreground print:text-black">{r.title}:</strong>{" "}
                      {r.body}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs uppercase tracking-widest text-cyan print:text-slate-700">
            Education
          </h2>
          <div className="mt-3 space-y-2.5">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="flex flex-wrap items-baseline justify-between gap-2 text-xs"
              >
                <div>
                  <p className="font-display text-sm font-semibold text-foreground print:text-black">
                    {edu.degree}
                  </p>
                  <p className="text-muted-foreground print:text-slate-700">{edu.school}</p>
                </div>
                <div className="text-right font-mono">
                  <p className="text-muted-foreground print:text-slate-600">{edu.period}</p>
                  <p className="font-semibold text-cyan print:text-black">{edu.score}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs uppercase tracking-widest text-cyan print:text-slate-700">
            Selected Projects
          </h2>
          <div className="mt-3 space-y-2.5">
            {projects.map((p) => (
              <div key={p.slug} className="text-xs">
                <p className="font-display text-sm font-semibold text-foreground print:text-black">
                  {p.title}{" "}
                  <span className="font-mono text-[11px] font-normal text-muted-foreground print:text-slate-600">
                    [{p.status}]
                  </span>
                </p>
                <p className="mt-0.5 text-muted-foreground print:text-slate-800">{p.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs uppercase tracking-widest text-cyan print:text-slate-700">
            Technical Skills
          </h2>
          <div className="mt-3 space-y-1.5 text-xs">
            {skillGroups.map((g) => (
              <p key={g.id} className="text-muted-foreground print:text-slate-800">
                <strong className="text-foreground print:text-black">{g.name}:</strong>{" "}
                {g.skills.join(", ")}
              </p>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="font-mono text-xs uppercase tracking-widest text-cyan print:text-slate-700">
            Certifications
          </h2>
          <ul className="mt-2 grid gap-1.5 text-xs sm:grid-cols-2">
            {certifications.map((c) => (
              <li key={c.id} className="text-muted-foreground print:text-slate-800">
                • <strong className="text-foreground print:text-black">{c.title}</strong> —{" "}
                {c.issuer}
              </li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
