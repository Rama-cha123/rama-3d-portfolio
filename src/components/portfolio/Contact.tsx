import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Info,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { profile } from "@/data/profile";
import { Reveal, Section } from "./primitives";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters)."),
  email: z.string().trim().email("Please enter a valid email address."),
  subject: z.string().trim().min(3, "Please enter a brief subject."),
  message: z.string().trim().min(10, "Please enter at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const socials = [
  { label: "LinkedIn", href: profile.socials.linkedin, icon: Linkedin },
  { label: "GitHub", href: profile.socials.github, icon: Github },
  { label: "Instagram (Creative AI)", href: profile.socials.instagram, icon: Instagram },
];

export function Contact() {
  const [handoffNotice, setHandoffNotice] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = (values: ContactFormValues) => {
    const body = `Name: ${values.name}\nReply-To: ${values.email}\n\n${values.message}`;
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      `[Portfolio Inquiry] ${values.subject}`,
    )}&body=${encodeURIComponent(body)}`;

    // Explicitly email-client handoff (no fake server submission success message)
    window.location.href = mailtoUrl;
    setHandoffNotice(
      `Prepared draft in your email client addressed to ${profile.email}. If no email app opened, copy the email address directly.`,
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <>
      <Section id="contact" className="overflow-hidden">
        <div className="glow-orb left-1/2 top-1/3 size-[620px] -translate-x-1/2 bg-cyan" />

        <Reveal className="relative">
          <div className="mb-6 flex items-center gap-4">
            <span className="font-mono text-xs text-cyan">08</span>
            <span className="h-px w-10 bg-border" />
            <span className="eyebrow">Contact &amp; Resume</span>
          </div>
          <h2 className="font-display text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">
            <span className="text-chrome">Open to Data Analytics &amp;</span>{" "}
            <span className="font-serif font-normal italic text-aurora">AI/ML opportunities.</span>
          </h2>
        </Reveal>

        <div className="relative mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels & Resume */}
          <Reveal className="space-y-4 lg:col-span-5">
            <div className="glass rounded-3xl p-6 sm:p-7">
              <p className="eyebrow text-cyan">Direct Contact</p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-border bg-background/70 p-4 transition hover:border-cyan/50"
              >
                <div className="min-w-0">
                  <span className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
                    <Mail className="size-3.5 text-cyan" aria-hidden="true" /> Email
                  </span>
                  <span className="mt-1 block truncate font-display text-base font-semibold text-foreground">
                    {profile.email}
                  </span>
                </div>
                <ArrowUpRight className="size-5 shrink-0 text-cyan" aria-hidden="true" />
              </a>

              <div className="mt-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground transition hover:border-cyan/50"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="size-3.5 text-emerald-400" /> Copied Email
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5 text-cyan" /> Copy Email
                    </>
                  )}
                </button>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <MapPin className="size-3.5 text-cyan" aria-hidden="true" />
                  {profile.location}
                </span>
              </div>

              <div className="hairline my-6" />

              <div className="flex flex-col gap-2.5">
                <Link
                  to="/resume"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                >
                  <FileDown className="size-4" aria-hidden="true" />
                  Open &amp; Download Resume
                </Link>
                <a
                  href={profile.resumeRepoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-xs font-medium text-muted-foreground transition hover:border-cyan/40 hover:text-foreground"
                >
                  Resume Source on GitHub <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>

            <div className="grid gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass group flex items-center justify-between rounded-2xl px-5 py-4 transition hover:border-cyan/40"
                >
                  <span className="flex items-center gap-3">
                    <s.icon className="size-4 text-cyan" aria-hidden="true" />
                    <span className="font-display text-sm font-semibold text-foreground">
                      {s.label}
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 text-muted-foreground transition group-hover:text-foreground" />
                </a>
              ))}
            </div>
          </Reveal>

          {/* Right: Validated Email-Handoff Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="glass rounded-3xl p-6 sm:p-8 shadow-deep"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                <div>
                  <p className="eyebrow text-violet">Send Inquiry</p>
                  <h3 className="mt-1 font-display text-xl font-bold text-foreground">
                    Message via Email Handoff
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[10px] text-muted-foreground">
                  <Info className="size-3 text-cyan" aria-hidden="true" />
                  Opens email client (no server backend)
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs text-muted-foreground"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    {...register("name")}
                    placeholder="Recruiter or Hiring Manager"
                    className="mt-1.5 w-full rounded-xl border border-border bg-background/80 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-cyan focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs text-muted-foreground"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    {...register("email")}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-xl border border-border bg-background/80 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-cyan focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs text-muted-foreground"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  {...register("subject")}
                  placeholder="Data Analyst / AI-ML Engineer Role"
                  className="mt-1.5 w-full rounded-xl border border-border bg-background/80 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-cyan focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-destructive">{errors.subject.message}</p>
                )}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-muted-foreground"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  {...register("message")}
                  placeholder="Share role details, project scope, or interview scheduling..."
                  className="mt-1.5 w-full rounded-xl border border-border bg-background/80 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-cyan focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>
                )}
              </div>

              {handoffNotice && (
                <div
                  role="status"
                  className="mt-4 rounded-xl border border-cyan/35 bg-cyan/10 p-3.5 text-xs leading-relaxed text-foreground"
                >
                  {handoffNotice}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[11px] text-muted-foreground">
                  Personal phone number omitted for privacy; direct email preferred.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                >
                  <Send className="size-4" aria-hidden="true" />
                  Compose Email
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </Section>

      <footer className="no-print border-t border-border px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} {profile.name} · {profile.positioning}
          </p>
          <a href="#top" className="font-mono uppercase tracking-[0.22em] hover:text-foreground">
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}
