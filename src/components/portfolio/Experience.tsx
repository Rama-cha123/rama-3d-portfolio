import { motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { useRef } from "react";
import { education, experiences } from "@/data/profile";
import { cn } from "@/lib/utils";
import { Reveal, Section, SectionHeading } from "./primitives";

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const primaryRole = experiences[0]!;
  const earlierInternships = experiences.slice(1);

  return (
    <Section id="experience" className="overflow-hidden">
      <div className="glow-orb -left-44 top-32 size-[460px] bg-cyan" />

      <SectionHeading
        index="04"
        eyebrow="Experience & Academic Timeline"
        title={
          <>
            Engineering delivery &amp;{" "}
            <span className="font-serif font-normal italic text-aurora">academic progression.</span>
          </>
        }
        lead="Applied Generative AI internship responsibilities paired with a 2022–2026 Computer Science (AI & ML) foundation."
      />

      <div ref={timelineRef} className="relative mt-14 grid gap-10 lg:grid-cols-12">
        {/* Left: Primary Current Role Card */}
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-28">
            <div className="glass relative overflow-hidden rounded-3xl p-7 sm:p-8 shadow-glow">
              <div className="flex items-center justify-between">
                <div className="grid size-11 place-items-center rounded-2xl border border-cyan/30 bg-cyan/10">
                  <Briefcase className="size-5 text-cyan" aria-hidden="true" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/40 bg-cyan/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-cyan">
                  <span className="size-1.5 animate-pulse-soft rounded-full bg-cyan" />
                  Current Role
                </span>
              </div>

              <p className="mt-6 font-mono text-xs text-muted-foreground">{primaryRole.period}</p>
              <h3 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
                {primaryRole.role}
              </h3>
              <p className="mt-1 text-lg font-medium text-aurora">{primaryRole.company}</p>

              <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                <MapPin className="size-3.5 text-cyan" aria-hidden="true" />
                {primaryRole.mode} · {primaryRole.sourceLabel}
              </p>

              <div className="hairline my-6" />

              <p className="text-sm leading-relaxed text-muted-foreground">{primaryRole.summary}</p>

              {primaryRole.ecosystem && (
                <div className="mt-6">
                  <p className="eyebrow">Multi-Venture Support</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {primaryRole.ecosystem.map((v) => (
                      <span
                        key={v}
                        className="rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-[11px] text-muted-foreground"
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Reveal>
        </div>

        {/* Right: Animated Responsibility & Education Timeline */}
        <div className="relative pl-8 sm:pl-12 lg:col-span-7">
          <div
            className="absolute bottom-2 left-3 top-2 w-px bg-border sm:left-4"
            aria-hidden="true"
          />
          <motion.div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-px origin-top bg-gradient-to-b from-cyan to-violet sm:left-4"
            style={{ scaleY: progress }}
          />

          {/* Supported Responsibilities at SZ Ventures */}
          <div className="space-y-4">
            <p className="eyebrow text-cyan">SZ Ventures — Key Engineering Responsibilities</p>
            {primaryRole.responsibilities.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.04}>
                <div className="relative rounded-2xl border border-border bg-surface/75 p-5 transition hover:border-cyan/40">
                  <span
                    className={cn(
                      "absolute -left-[29px] top-6 grid size-6 place-items-center rounded-full border border-cyan/50 bg-background font-mono text-[10px] text-cyan sm:-left-[41px]",
                    )}
                  >
                    {idx + 1}
                  </span>
                  <h4 className="font-display text-base font-semibold text-foreground sm:text-lg">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm text-muted-foreground">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Earlier 2024 Verified Internships */}
          <div className="mt-10 space-y-4">
            <p className="eyebrow text-violet">Prior Internships (2024 · GitHub Resume)</p>
            {earlierInternships.map((exp) => (
              <Reveal key={exp.id}>
                <div className="relative rounded-2xl border border-border bg-surface/60 p-5">
                  <span className="absolute -left-[29px] top-6 grid size-6 place-items-center rounded-full border border-violet/50 bg-background sm:-left-[41px]">
                    <Briefcase className="size-3 text-violet" aria-hidden="true" />
                  </span>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-foreground">
                      {exp.role} — <span className="text-violet">{exp.company}</span>
                    </h4>
                    <span className="font-mono text-xs text-muted-foreground">{exp.period}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-muted-foreground">{exp.summary}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Educational Timeline 2022–2026 */}
          <div className="mt-10 space-y-4">
            <p className="eyebrow text-cyan">Educational Timeline (2019 – 2026)</p>
            {education.map((edu) => (
              <Reveal key={edu.degree}>
                <div className="relative rounded-2xl border border-border bg-surface/75 p-5">
                  <span className="absolute -left-[29px] top-6 grid size-6 place-items-center rounded-full border border-cyan/50 bg-background sm:-left-[41px]">
                    <GraduationCap className="size-3 text-cyan" aria-hidden="true" />
                  </span>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-display text-base font-semibold text-foreground sm:text-lg">
                        {edu.degree}
                      </h4>
                      <p className="text-sm text-muted-foreground">{edu.school}</p>
                    </div>
                    <div className="text-right">
                      <span className="block font-mono text-xs text-muted-foreground">
                        {edu.period}
                      </span>
                      <span className="mt-0.5 inline-block font-mono text-xs font-semibold text-cyan">
                        {edu.score}
                      </span>
                    </div>
                  </div>
                  {edu.highlights && (
                    <ul className="mt-3 space-y-1 text-xs leading-relaxed text-muted-foreground">
                      {edu.highlights.map((h) => (
                        <li key={h}>• {h}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
