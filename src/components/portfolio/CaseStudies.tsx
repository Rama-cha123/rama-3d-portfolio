import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ChevronDown,
  Code2,
  ExternalLink,
  FileSpreadsheet,
  Lightbulb,
  Target,
} from "lucide-react";
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { caseStudies, type CaseStudyStatus } from "@/data/caseStudies";
import { cn } from "@/lib/utils";
import { Reveal, Section, SectionHeading } from "./primitives";

function statusTone(status: CaseStudyStatus) {
  switch (status) {
    case "Portfolio Demonstration":
      return "border-cyan/40 bg-cyan/10 text-cyan";
    case "In Development":
      return "border-violet/40 bg-violet/15 text-violet";
    case "Planned Template":
      return "border-border bg-surface-2 text-muted-foreground";
  }
}

export function CaseStudies() {
  const [openId, setOpenId] = useState<string>(caseStudies[0]?.id ?? "");

  return (
    <Section id="case-studies" className="pt-8 sm:pt-12">
      <SectionHeading
        index="02B"
        eyebrow="Analytics Case Studies"
        title={
          <>
            Structured problem framing &amp;{" "}
            <span className="font-serif font-normal italic text-aurora">analytical rigor.</span>
          </>
        }
        lead="Expandable analytical templates covering problem definition, data cleaning, SQL/Python methodology, limitations, and recommendations. Demonstration and planned templates are explicitly marked."
      />

      <div className="mt-10 space-y-4">
        {caseStudies.map((cs, idx) => {
          const isOpen = openId === cs.id;
          return (
            <Reveal key={cs.id} delay={idx * 0.05}>
              <article className="glass overflow-hidden rounded-3xl transition-colors hover:border-cyan/30">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : cs.id)}
                  aria-expanded={isOpen}
                  className="flex w-full flex-col justify-between gap-4 p-6 text-left sm:flex-row sm:items-center sm:p-7"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs text-muted-foreground">CS—0{idx + 1}</span>
                      <span
                        className={cn(
                          "rounded-full border px-3 py-0.5 font-mono text-[11px]",
                          statusTone(cs.status),
                        )}
                      >
                        {cs.status}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                        {cs.domain}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                      {cs.title}
                    </h3>
                    <p className="max-w-3xl text-sm text-muted-foreground">{cs.businessProblem}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
                    <span className="font-mono text-xs text-cyan">
                      {isOpen ? "Collapse" : "Inspect Study"}
                    </span>
                    <ChevronDown
                      className={cn(
                        "size-5 text-cyan transition-transform duration-300",
                        isOpen && "rotate-180",
                      )}
                      aria-hidden="true"
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden border-t border-border"
                    >
                      <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-12">
                        {/* Left Column: Context, Cleaning, Questions */}
                        <div className="space-y-5 lg:col-span-7">
                          <div className="rounded-2xl border border-border bg-background/70 p-4">
                            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan">
                              <FileSpreadsheet className="size-3.5" aria-hidden="true" />
                              Dataset Source
                            </p>
                            <p className="mt-1.5 text-sm text-foreground">{cs.datasetSource}</p>
                          </div>

                          <div className="grid gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl border border-border bg-background/70 p-4">
                              <p className="font-mono text-xs uppercase tracking-wider text-violet">
                                Data Cleaning Process
                              </p>
                              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-muted-foreground">
                                {cs.dataCleaningProcess.map((step) => (
                                  <li key={step} className="flex gap-2">
                                    <span className="text-violet">•</span>
                                    <span>{step}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            <div className="rounded-2xl border border-border bg-background/70 p-4">
                              <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-cyan">
                                <Target className="size-3.5" aria-hidden="true" />
                                Analytical Questions
                              </p>
                              <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-muted-foreground">
                                {cs.analyticalQuestions.map((q) => (
                                  <li key={q} className="flex gap-2">
                                    <span className="text-cyan">?</span>
                                    <span>{q}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {/* Code Methodology */}
                          <div className="rounded-2xl border border-border bg-background/90 p-4">
                            <div className="mb-2 flex items-center justify-between">
                              <span className="flex items-center gap-2 font-mono text-xs text-cyan">
                                <Code2 className="size-3.5" aria-hidden="true" />
                                {cs.methodologyLanguage} Methodology
                              </span>
                              {cs.sourceCodeUrl && (
                                <a
                                  href={cs.sourceCodeUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-mono text-xs text-cyan hover:underline"
                                >
                                  Source Code <ExternalLink className="size-3" />
                                </a>
                              )}
                            </div>
                            <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-silver">
                              <code>{cs.methodologyCode}</code>
                            </pre>
                          </div>
                        </div>

                        {/* Right Column: Chart, Insights, Recommendations, Limitations */}
                        <div className="space-y-4 lg:col-span-5">
                          <div className="rounded-2xl border border-border bg-background/70 p-4">
                            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                              {cs.previewChartTitle}
                            </p>
                            <div className="mt-3 h-44 w-full">
                              <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={cs.previewData}>
                                  <CartesianGrid stroke="rgba(148,163,184,0.1)" vertical={false} />
                                  <XAxis dataKey="label" stroke="#94A3B8" fontSize={11} />
                                  <YAxis stroke="#94A3B8" fontSize={11} />
                                  <Tooltip
                                    contentStyle={{
                                      backgroundColor: "#0B1224",
                                      border: "1px solid rgba(0,217,255,0.3)",
                                      borderRadius: "10px",
                                      color: "#F1F5F9",
                                      fontSize: "12px",
                                    }}
                                  />
                                  <Bar
                                    dataKey="value"
                                    fill="#00D9FF"
                                    radius={[6, 6, 0, 0]}
                                    isAnimationActive={false}
                                  />
                                </BarChart>
                              </ResponsiveContainer>
                            </div>
                          </div>

                          <div className="rounded-2xl border border-cyan/25 bg-cyan/5 p-4">
                            <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-cyan">
                              <Lightbulb className="size-3.5" aria-hidden="true" />
                              Key Insights &amp; Recommendations
                            </p>
                            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-foreground">
                              {cs.keyInsights.map((i) => (
                                <li key={i}>• {i}</li>
                              ))}
                            </ul>
                            <ul className="mt-3 space-y-1.5 border-t border-border/60 pt-2.5 text-xs leading-relaxed text-muted-foreground">
                              {cs.recommendations.map((r) => (
                                <li key={r}>→ {r}</li>
                              ))}
                            </ul>
                          </div>

                          <div className="rounded-2xl border border-border bg-surface/80 p-4">
                            <p className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                              <AlertCircle className="size-3.5" aria-hidden="true" />
                              Scope &amp; Limitations
                            </p>
                            <ul className="mt-1.5 space-y-1 text-xs leading-relaxed text-muted-foreground">
                              {cs.limitations.map((lim) => (
                                <li key={lim}>{lim}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
