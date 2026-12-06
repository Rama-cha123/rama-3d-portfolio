import { Briefcase, Compass, Cpu, GraduationCap, MapPin, ShieldCheck } from "lucide-react";
import { education, experiences, profile } from "@/data/profile";
import { Reveal, Section, SectionHeading, sheenMove } from "./primitives";

export function About() {
  const btech = education[0];
  const currentRole = experiences[0];

  return (
    <Section id="about">
      <SectionHeading
        index="01"
        eyebrow="About & Recruiter Snapshot"
        title={
          <>
            Analytical rigor meets{" "}
            <span className="font-serif font-normal italic text-aurora">
              applied AI engineering.
            </span>
          </>
        }
        lead="Designed for engineering leaders and data hiring managers to evaluate technical foundation, analytical workflow, and production readiness in under 30 seconds."
      />

      {/* Bento Grid */}
      <div className="mt-12 grid gap-4 sm:gap-5 md:grid-cols-6">
        {/* Main Introduction */}
        <Reveal className="md:col-span-4">
          <div
            onPointerMove={sheenMove}
            className="card-sheen glass flex h-full flex-col justify-between rounded-3xl p-7 sm:p-8"
          >
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="eyebrow text-cyan">Professional Introduction</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2/80 px-3 py-1 font-mono text-[11px] text-muted-foreground">
                  <MapPin className="size-3 text-cyan" aria-hidden="true" />
                  {profile.location}
                </span>
              </div>
              <p className="mt-5 text-base leading-relaxed text-foreground sm:text-lg">
                {profile.summary}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                My work spans structured data exploration (Python, SQL, Pandas), machine learning
                and explainable diagnostics (LSTM autoencoders, CNNs, TF-IDF, SHAP), and Generative
                AI application engineering with Gemini APIs and REST workflows.
              </p>
            </div>
            <div className="relative z-10 mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
              {profile.languages.map((lang) => (
                <span
                  key={lang.name}
                  className="rounded-full border border-border bg-surface/90 px-3 py-1 text-xs text-muted-foreground"
                >
                  <strong className="font-medium text-foreground">{lang.name}</strong> ·{" "}
                  {lang.level}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Education & CGPA */}
        <Reveal delay={0.06} className="md:col-span-2">
          <div
            onPointerMove={sheenMove}
            className="card-sheen glass flex h-full flex-col justify-between rounded-3xl p-7"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <GraduationCap className="size-5 text-cyan" aria-hidden="true" />
                <span className="font-mono text-xs text-muted-foreground">{btech?.period}</span>
              </div>
              <p className="mt-5 eyebrow">Education</p>
              <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-foreground">
                {btech?.degree}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{btech?.school}</p>
            </div>
            <div className="relative z-10 mt-6 rounded-2xl border border-cyan/25 bg-cyan/10 px-4 py-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan">
                Academic Standing
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-foreground">{btech?.score}</p>
            </div>
          </div>
        </Reveal>

        {/* Internship Information */}
        <Reveal delay={0.1} className="md:col-span-2">
          <div
            onPointerMove={sheenMove}
            className="card-sheen glass flex h-full flex-col justify-between rounded-3xl p-7"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <Briefcase className="size-5 text-violet" aria-hidden="true" />
                <span className="inline-flex items-center gap-1.5 rounded-full border border-violet/40 bg-violet/15 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-violet">
                  <span className="size-1.5 animate-pulse-soft rounded-full bg-violet" />
                  Current
                </span>
              </div>
              <p className="mt-5 eyebrow">Internship</p>
              <h3 className="mt-2 font-display text-xl font-bold text-foreground">
                {currentRole?.role}
              </h3>
              <p className="text-sm font-medium text-cyan">{currentRole?.company}</p>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                {currentRole?.period} · {currentRole?.mode}
              </p>
            </div>
            <p className="relative z-10 mt-5 text-xs leading-relaxed text-muted-foreground">
              Gemini API integration, prompt engineering, API-driven workflows, and multi-venture
              digital infrastructure.
            </p>
          </div>
        </Reveal>

        {/* Technical Domains */}
        <Reveal delay={0.14} className="md:col-span-2">
          <div
            onPointerMove={sheenMove}
            className="card-sheen glass flex h-full flex-col justify-between rounded-3xl p-7"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <Cpu className="size-5 text-cyan" aria-hidden="true" />
                <span className="font-mono text-xs text-muted-foreground">04 Domains</span>
              </div>
              <p className="mt-5 eyebrow">Technical Domains</p>
              <ul className="mt-4 space-y-2.5">
                {profile.technicalDomains.map((domain) => (
                  <li key={domain} className="flex items-start gap-2.5 text-sm text-foreground">
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden="true" />
                    <span>{domain}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Professional Interests */}
        <Reveal delay={0.18} className="md:col-span-2">
          <div
            onPointerMove={sheenMove}
            className="card-sheen glass flex h-full flex-col justify-between rounded-3xl p-7"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <Compass className="size-5 text-violet" aria-hidden="true" />
                <span className="font-mono text-xs text-muted-foreground">Focus</span>
              </div>
              <p className="mt-5 eyebrow">Professional Interests</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.interests.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-full border border-border bg-surface-2/80 px-3 py-1.5 text-xs text-muted-foreground"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
