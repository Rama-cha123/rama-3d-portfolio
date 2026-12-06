import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { FileDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, profile } from "@/data/profile";
import { cn } from "@/lib/utils";

export function Nav() {
  const [active, setActive] = useState<string>("top");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );

    for (const l of navLinks) {
      const el = document.getElementById(l.id);
      if (el) io.observe(el);
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
      io.disconnect();
    };
  }, []);

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full px-3 py-2 transition-all duration-300",
          scrolled
            ? "glass-strong shadow-deep"
            : "border border-border/60 bg-background/60 backdrop-blur-md",
        )}
      >
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-2.5 pl-1.5 focus-visible:outline-2 focus-visible:outline-primary"
          aria-label={`${profile.name} — Home`}
        >
          <span className="relative grid size-9 place-items-center rounded-full border border-primary/40 bg-surface font-display text-xs font-bold tracking-wider">
            <span className="text-aurora">RC</span>
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-foreground sm:block">
            {profile.shortName}
          </span>
        </a>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {navLinks.map((l) => {
            const isActive = active === l.id;
            return (
              <li key={l.id}>
                <a
                  href={l.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-primary",
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full border border-primary/30 bg-surface-2/90"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative whitespace-nowrap">{l.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            to="/resume"
            className="hidden items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:inline-flex"
          >
            <FileDown className="size-3.5" aria-hidden="true" />
            <span>Download Resume</span>
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-border bg-surface/80 text-foreground transition hover:border-primary/50 xl:hidden"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            className="glass-strong mx-auto mt-2.5 max-w-7xl rounded-3xl p-4 xl:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <ul className="grid gap-1 sm:grid-cols-2">
              {navLinks.map((l, i) => {
                const isActive = active === l.id;
                return (
                  <li key={l.id}>
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex items-center justify-between rounded-2xl px-4 py-3 font-display text-base font-medium transition",
                        isActive
                          ? "border border-primary/30 bg-surface-2 text-primary"
                          : "text-foreground hover:bg-surface-2/70",
                      )}
                    >
                      <span>{l.label}</span>
                      <span className="font-mono text-xs text-muted-foreground">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 border-t border-border pt-3 sm:hidden">
              <Link
                to="/resume"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
              >
                <FileDown className="size-4" />
                Download Resume
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
