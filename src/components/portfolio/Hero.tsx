import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, BarChart3, FileDown, Github, Linkedin, Sparkles } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { heroRoles, profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import type { SphereMode } from "./HeroScene";

const HeroScene = lazy(() => import("./HeroScene"));

const MODE_LABELS: { mode: SphereMode; label: string }[] = [
  { mode: 0, label: "Data Sphere" },
  { mode: 1, label: "Network Graph" },
  { mode: 2, label: "Neural Manifold" },
];

function detectWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function Hero() {
  const reduce = !!useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const [lite, setLite] = useState(false);
  const [active, setActive] = useState(true);
  const [roleIndex, setRoleIndex] = useState(0);
  const [sphereMode, setSphereMode] = useState<SphereMode>(0);

  useEffect(() => {
    setMounted(true);
    setWebgl(detectWebGL());

    const mq = window.matchMedia("(max-width: 900px)");
    const lowMem = ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4;
    const syncDevice = () => setLite(mq.matches || lowMem);
    syncDevice();
    mq.addEventListener("change", syncDevice);

    let visible = true;
    let inView = true;
    const syncActive = () => setActive(visible && inView);
    const io = new IntersectionObserver(([entry]) => {
      inView = !!entry?.isIntersecting;
      syncActive();
    });
    if (sectionRef.current) io.observe(sectionRef.current);

    const onVis = () => {
      visible = document.visibilityState === "visible";
      syncActive();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      mq.removeEventListener("change", syncDevice);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  // Cycle animated role labels & subtly morph 3D particle structure
  useEffect(() => {
    if (reduce) return;
    const roleTimer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % heroRoles.length);
    }, 2800);
    const modeTimer = window.setInterval(() => {
      setSphereMode((prev) => ((prev + 1) % 3) as SphereMode);
    }, 5200);
    return () => {
      window.clearInterval(roleTimer);
      window.clearInterval(modeTimer);
    };
  }, [reduce]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[96svh] items-center overflow-hidden bg-grid-subtle pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Subtle atmospheric glow */}
      <div className="glow-orb -left-32 top-24 size-[420px] bg-cyan" />
      <div className="glow-orb -right-24 bottom-10 size-[460px] bg-violet" />

      {/* 3D Particle Data Sphere with non-blocking WebGL fallback */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {mounted && webgl ? (
          <Suspense fallback={<FallbackDataOrb />}>
            <HeroScene active={active} lite={lite} reducedMotion={reduce} mode={sphereMode} />
          </Suspense>
        ) : (
          <FallbackDataOrb />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent lg:w-3/4" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          {/* Positioning badge */}
          <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full glass px-4 py-1.5 text-xs">
            <span className="size-2 animate-pulse-soft rounded-full bg-cyan" aria-hidden="true" />
            <span className="font-mono uppercase tracking-[0.2em] text-cyan">{profile.name}</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-muted-foreground">{profile.positioning}</span>
          </div>

          {/* Primary Headline — always visible even without WebGL */}
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.04] tracking-tight text-foreground sm:text-6xl lg:text-[4.15rem]">
            Turning Data into <span className="text-aurora">Insights.</span>
            <br />
            Building Intelligent <span className="text-chrome">Systems.</span>
          </h1>

          {/* Animated Role Ticker */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Focus:
            </span>
            <div className="relative inline-flex h-8 min-w-[240px] items-center overflow-hidden rounded-full border border-cyan/30 bg-surface/90 px-4">
              <Sparkles className="mr-2 size-3.5 shrink-0 text-cyan" aria-hidden="true" />
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={heroRoles[roleIndex]}
                  initial={reduce ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="whitespace-nowrap font-mono text-xs font-medium text-foreground"
                >
                  {heroRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Professional Summary */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.summary}
          </p>

          {/* Recruiter CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#analytics"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <BarChart3 className="size-4" aria-hidden="true" />
              <span>Explore Analytics</span>
              <ArrowDownRight className="size-4 transition group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-6 py-3 text-sm font-semibold text-foreground transition hover:border-cyan/50 hover:bg-surface-2"
            >
              View Projects
            </a>

            <Link
              to="/resume"
              className="inline-flex items-center gap-2 rounded-full border border-violet/40 bg-violet/10 px-5 py-3 text-sm font-semibold text-foreground transition hover:border-violet hover:bg-violet/20"
            >
              <FileDown className="size-4 text-violet" aria-hidden="true" />
              Download Resume
            </Link>

            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-4 py-3 text-sm font-medium text-muted-foreground transition hover:border-foreground/30 hover:text-foreground"
            >
              <Github className="size-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/70 px-4 py-3 text-sm font-medium text-muted-foreground transition hover:border-foreground/30 hover:text-foreground"
            >
              <Linkedin className="size-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>

          {/* Interactive 3D State Switcher */}
          <div className="mt-10 flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              3D Topology:
            </span>
            {MODE_LABELS.map((item) => (
              <button
                key={item.mode}
                type="button"
                onClick={() => setSphereMode(item.mode)}
                className={cn(
                  "rounded-full px-3 py-1 font-mono text-[11px] transition",
                  sphereMode === item.mode
                    ? "border border-cyan/50 bg-cyan/15 text-cyan"
                    : "border border-border bg-surface/70 text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FallbackDataOrb() {
  return (
    <div
      className="absolute right-[6%] top-[18%] size-[40vmin] rounded-full opacity-45 blur-[1px]"
      style={{
        background:
          "radial-gradient(circle at 35% 35%, rgba(0,217,255,0.45), rgba(139,92,246,0.28) 48%, transparent 74%)",
      }}
    />
  );
}
