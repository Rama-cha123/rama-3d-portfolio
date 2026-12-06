const items = [
  "Data Analytics",
  "Python & SQL",
  "Machine Learning",
  "Generative AI",
  "Gemini APIs",
  "RAG Workflows",
  "SHAP Explainability",
  "Business Intelligence",
  "REST APIs",
  "Creative AI Studio",
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <div
      className="relative overflow-hidden border-y border-border bg-surface/40 py-5"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee gap-10 motion-reduce:animate-none">
        {row.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-display text-xl font-semibold text-muted-foreground/70 sm:text-2xl"
          >
            {t}
            <span className="size-1.5 rounded-full bg-aurora" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}
