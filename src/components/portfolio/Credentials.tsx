import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  ExternalLink,
  Eye,
  FileText,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  certificationCategories,
  certifications,
  type CertificationCategory,
  type CertificationItem,
} from "@/data/certifications";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { Reveal, Section, SectionHeading } from "./primitives";

export function Credentials() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | CertificationCategory>("All");
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const filtered =
    selectedCategory === "All"
      ? certifications
      : certifications.filter((c) => c.category === selectedCategory);

  useEffect(() => {
    if (!previewCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewCert(null);
    };
    document.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => closeBtnRef.current?.focus(), 40);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [previewCert]);

  return (
    <Section id="certifications">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          index="06"
          eyebrow="Certification Vault"
          title={
            <>
              Verified learning &amp;{" "}
              <span className="font-serif font-normal italic text-aurora">credentials.</span>
            </>
          }
          lead="Resume-listed and portfolio-verified credentials across Data Analytics, Generative AI, Cloud Computing, and Machine Learning. Missing credential IDs or verification URLs are omitted rather than fabricated."
        />
        <Reveal>
          <a
            href={profile.socials.linkedinCertifications}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 text-xs font-medium text-muted-foreground transition hover:border-cyan/50 hover:text-foreground"
          >
            LinkedIn Certifications <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </Reveal>
      </div>

      {/* Category Filter Pills */}
      <div
        className="mt-10 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter certifications by category"
      >
        {certificationCategories.map((cat) => {
          const count =
            cat === "All"
              ? certifications.length
              : certifications.filter((c) => c.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-medium transition",
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-surface text-muted-foreground hover:text-foreground",
              )}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Certification Cards Grid */}
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((cert, idx) => (
          <Reveal key={cert.id} delay={(idx % 6) * 0.04}>
            <article
              className={cn(
                "glass flex h-full flex-col justify-between rounded-3xl p-6 transition hover:border-cyan/40",
                cert.featured && "border-cyan/35 shadow-glow",
              )}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-2 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan">
                    <Award className="size-3" aria-hidden="true" />
                    {cert.category}
                  </span>
                  {cert.isSimulation ? (
                    <span className="rounded-full border border-violet/40 bg-violet/15 px-2.5 py-0.5 font-mono text-[10px] text-violet">
                      Job Simulation
                    </span>
                  ) : cert.featured ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-cyan/35 bg-cyan/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan">
                      <Sparkles className="size-2.5" aria-hidden="true" />
                      Featured
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-foreground">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">{cert.issuer}</p>

                {cert.notes && (
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{cert.notes}</p>
                )}

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {cert.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-border bg-background/70 px-2.5 py-0.5 text-[11px] text-muted-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-3 border-t border-border pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1 font-mono">
                    <CheckCircle2 className="size-3 text-cyan" aria-hidden="true" />
                    {cert.verificationStatus}
                  </span>
                  {cert.issueDate && <span className="font-mono">{cert.issueDate}</span>}
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewCert(cert)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-2 text-xs font-medium text-foreground transition hover:border-cyan/50"
                  >
                    <Eye className="size-3.5 text-cyan" aria-hidden="true" />
                    Inspect Details
                  </button>
                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90"
                    >
                      Verify <ExternalLink className="size-3" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Full-Screen Certificate Preview Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={previewCert.title}
            className="fixed inset-0 z-[85] flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              aria-label="Close certificate preview"
              className="absolute inset-0 bg-background/85 backdrop-blur-xl"
              onClick={() => setPreviewCert(null)}
              tabIndex={-1}
            />
            <motion.div
              initial={{ scale: 0.96, y: 16, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.97, y: 12, opacity: 0 }}
              className="glass-strong relative z-10 w-full max-w-2xl rounded-3xl p-6 sm:p-8 shadow-deep"
            >
              <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
                <div>
                  <p className="eyebrow text-cyan">{previewCert.category}</p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-foreground">
                    {previewCert.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">{previewCert.issuer}</p>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close certificate preview"
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-border bg-surface text-foreground transition hover:border-cyan"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="mt-5 space-y-4">
                {previewCert.certificateImage ? (
                  <img
                    src={previewCert.certificateImage}
                    alt={`${previewCert.title} certificate`}
                    className="max-h-[45vh] w-full rounded-2xl border border-border object-contain bg-background"
                  />
                ) : (
                  <div className="rounded-2xl border border-dashed border-border bg-background/60 p-6 text-center">
                    <ShieldCheck className="mx-auto size-8 text-cyan" aria-hidden="true" />
                    <p className="mt-2 font-display text-sm font-semibold text-foreground">
                      Metadata Verified via {previewCert.source}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      No certificate image or PDF file has been attached yet in
                      `src/data/certifications.ts`.
                    </p>
                  </div>
                )}

                <dl className="grid gap-3 rounded-2xl border border-border bg-background/70 p-4 text-xs sm:grid-cols-2">
                  <div>
                    <dt className="font-mono uppercase tracking-wider text-muted-foreground">
                      Source
                    </dt>
                    <dd className="mt-1 font-medium text-foreground">{previewCert.source}</dd>
                  </div>
                  <div>
                    <dt className="font-mono uppercase tracking-wider text-muted-foreground">
                      Status
                    </dt>
                    <dd className="mt-1 font-medium text-cyan">{previewCert.verificationStatus}</dd>
                  </div>
                  {previewCert.issueDate && (
                    <div>
                      <dt className="font-mono uppercase tracking-wider text-muted-foreground">
                        Issue Date
                      </dt>
                      <dd className="mt-1 font-medium text-foreground">{previewCert.issueDate}</dd>
                    </div>
                  )}
                  {previewCert.credentialId && (
                    <div>
                      <dt className="font-mono uppercase tracking-wider text-muted-foreground">
                        Credential ID
                      </dt>
                      <dd className="mt-1 font-mono text-foreground">{previewCert.credentialId}</dd>
                    </div>
                  )}
                </dl>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  {previewCert.certificatePdf && (
                    <a
                      href={previewCert.certificatePdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground hover:border-cyan"
                    >
                      <FileText className="size-3.5" /> Open Certificate PDF
                    </a>
                  )}
                  {previewCert.verificationUrl && (
                    <a
                      href={previewCert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground"
                    >
                      Official Credential Verification <ExternalLink className="size-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
