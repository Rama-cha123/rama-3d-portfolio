import { Grid } from "lucide-react";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { skillGroups } from "@/data/skills";
import { cn } from "@/lib/utils";
import { Reveal, Section, SectionHeading } from "./primitives";
import type { SkillNodePoint } from "./SkillsConstellationCanvas";

const SkillsConstellationCanvas = lazy(() => import("./SkillsConstellationCanvas"));

function buildConstellation(): SkillNodePoint[] {
  const nodes: SkillNodePoint[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  const flat: { label: string; groupId: string; groupName: string; color: string }[] = [];
  for (const g of skillGroups) {
    for (const s of g.skills) {
      flat.push({
        label: s,
        groupId: g.id,
        groupName: g.name,
        color: g.accent === "cyan" ? "#00D9FF" : "#8B5CF6",
      });
    }
  }
  const n = flat.length;
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / Math.max(1, n - 1)) * 2;
    const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const radius = 2.15;
    nodes.push({
      ...flat[i]!,
      position: [Math.cos(theta) * rAtY * radius, y * radius, Math.sin(theta) * rAtY * radius],
    });
  }
  return nodes;
}

export function SkillsSection() {
  const [viewMode, setViewMode] = useState<"constellation" | "grid">("constellation");
  const [selectedGroup, setSelectedGroup] = useState<string>("all");
  const [mounted, setMounted] = useState(false);
  const [webgl, setWebgl] = useState(false);

  const nodes = useMemo(() => buildConstellation(), []);

  useEffect(() => {
    setMounted(true);
    try {
      const c = document.createElement("canvas");
      setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setWebgl(false);
    }
  }, []);

  const visibleGroups =
    selectedGroup === "all" ? skillGroups : skillGroups.filter((g) => g.id === selectedGroup);

  return (
    <Section id="skills" className="overflow-hidden">
      <div className="glow-orb right-0 top-1/3 size-[460px] bg-violet" />

      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          index="05"
          eyebrow="Technical Skills"
          title={
            <>
              Structured capability{" "}
              <span className="font-serif font-normal italic text-aurora">constellation.</span>
            </>
          }
          lead="Organized across Data Analytics, Artificial Intelligence, Application Engineering, Cloud, and Security Fundamentals — without fabricated proficiency ratings."
        />

        <Reveal>
          <div className="inline-flex rounded-full border border-border bg-surface p-1">
            <button
              type="button"
              onClick={() => setViewMode("constellation")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition",
                viewMode === "constellation"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <OrbitlesIcon />
              3D Constellation
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition",
                viewMode === "grid"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <Grid className="size-3.5" aria-hidden="true" />
              Grid View
            </button>
          </div>
        </Reveal>
      </div>

      <div
        className="mt-10 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Skill discipline filter"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedGroup === "all"}
          onClick={() => setSelectedGroup("all")}
          className={cn(
            "rounded-full px-4 py-2 text-xs font-medium transition",
            selectedGroup === "all"
              ? "border border-cyan/50 bg-cyan/15 text-cyan"
              : "border border-border bg-surface text-muted-foreground hover:text-foreground",
          )}
        >
          All Disciplines ({nodes.length})
        </button>
        {skillGroups.map((g) => (
          <button
            key={g.id}
            type="button"
            role="tab"
            aria-selected={selectedGroup === g.id}
            onClick={() => setSelectedGroup(g.id)}
            className={cn(
              "rounded-full px-4 py-2 text-xs font-medium transition",
              selectedGroup === g.id
                ? "border border-cyan/50 bg-cyan/15 text-cyan"
                : "border border-border bg-surface text-muted-foreground hover:text-foreground",
            )}
          >
            {g.name} ({g.skills.length})
          </button>
        ))}
      </div>

      {viewMode === "constellation" ? (
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="glass relative h-[360px] overflow-hidden rounded-3xl lg:col-span-5 lg:h-auto lg:min-h-[420px]">
            {mounted && webgl ? (
              <Suspense
                fallback={
                  <div className="grid h-full place-items-center text-xs text-muted-foreground">
                    Loading 3D constellation...
                  </div>
                }
              >
                <SkillsConstellationCanvas nodes={nodes} selectedGroup={selectedGroup} />
              </Suspense>
            ) : (
              <div className="grid h-full place-items-center p-6 text-center text-xs text-muted-foreground">
                WebGL unavailable — inspect full structured skills in the adjacent panel or switch
                to Grid View.
              </div>
            )}
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-[10px] text-muted-foreground">
              <span>Cyan: Analytics · Eng · Security</span>
              <span>Violet: AI · Cloud</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {visibleGroups.map((g) => (
              <SkillGroupCard key={g.id} group={g} />
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((g) => (
            <SkillGroupCard key={g.id} group={g} />
          ))}
        </div>
      )}
    </Section>
  );
}

function SkillGroupCard({ group }: { group: (typeof skillGroups)[number] }) {
  return (
    <div className="glass flex flex-col justify-between rounded-3xl p-6">
      <div>
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-foreground">{group.name}</h3>
          <span
            className={cn(
              "font-mono text-xs",
              group.accent === "cyan" ? "text-cyan" : "text-violet",
            )}
          >
            {group.skills.length} skills
          </span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{group.description}</p>
      </div>
      <ul className="mt-5 flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <li
            key={skill}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium",
              group.accent === "cyan"
                ? "border-cyan/25 bg-cyan/10 text-foreground"
                : "border-violet/25 bg-violet/10 text-foreground",
            )}
          >
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}

function OrbitlesIcon() {
  return <span className="inline-block size-2 rounded-full bg-current" aria-hidden="true" />;
}
