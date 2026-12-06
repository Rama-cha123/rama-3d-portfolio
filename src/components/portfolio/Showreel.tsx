import { motion } from "framer-motion";
import { ExternalLink, Film, Play } from "lucide-react";
import { DRIVE_FOLDER_URL, videoLabel, videoThumb, videos } from "@/data/videos";
import { cn } from "@/lib/utils";
import { useMediaModal } from "./MediaModal";
import { Reveal, Section, SectionHeading, toMedia } from "./primitives";

/**
 * Creative AI Studio (Secondary section preserving existing Google Drive showreel assets).
 * Supports both 16:9 landscape and 9:16 portrait videos, lazy-loaded thumbnails,
 * and on-demand modal playback (no simultaneous autoplay).
 */

export function Showreel() {
  const { open } = useMediaModal();
  const featuredIndex = Math.max(
    0,
    videos.findIndex((v) => v.featured),
  );
  const featured = videos[featuredIndex];
  const rest = videos.map((v, i) => ({ v, i })).filter(({ i }) => i !== featuredIndex);

  return (
    <Section id="studio" className="overflow-hidden">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <SectionHeading
          index="07"
          eyebrow="Creative AI Studio"
          title={
            <>
              AI filmmaking &amp;{" "}
              <span className="font-serif font-normal italic text-aurora">
                visual storytelling.
              </span>
            </>
          }
          lead="Alongside data analytics and AI/ML engineering, I produce generative AI films and short-form vertical/widescreen visual pieces. Select any thumbnail to play on demand."
        />
        <Reveal>
          <a
            href={DRIVE_FOLDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-3 text-xs font-medium text-muted-foreground transition hover:border-cyan/50 hover:text-foreground"
          >
            <Film className="size-4 text-cyan" aria-hidden="true" />
            Full Archive on Google Drive
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </Reveal>
      </div>

      {featured && (
        <Reveal className="mt-12">
          <button
            type="button"
            onClick={() => open(toMedia(featured, featuredIndex))}
            className="group relative block w-full overflow-hidden rounded-3xl border border-border text-left shadow-deep"
            aria-label={`Play ${videoLabel(featured, featuredIndex)}`}
          >
            <div className="aspect-[16/9] sm:aspect-[21/9]">
              <img
                src={videoThumb(featured)}
                alt={`Frame from ${videoLabel(featured, featuredIndex)}`}
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="relative grid size-16 place-items-center rounded-full glass-strong transition duration-300 group-hover:scale-110 sm:size-20">
                <Play className="relative size-6 fill-current text-cyan sm:size-7" />
              </span>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 sm:p-8">
              <div>
                <p className="eyebrow text-cyan">Featured AI Film · 16:9</p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-foreground sm:text-3xl">
                  {videoLabel(featured, featuredIndex)}
                </h3>
              </div>
              <span className="font-mono text-xs text-muted-foreground">{featured.fileName}</span>
            </div>
          </button>
        </Reveal>
      )}

      <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
        {rest.map(({ v, i }, k) => (
          <Reveal
            key={v.driveId}
            delay={(k % 4) * 0.05}
            className={cn(v.orientation === "portrait" && "row-span-2")}
          >
            <motion.button
              type="button"
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              onClick={() => open(toMedia(v, i))}
              className="group relative block size-full overflow-hidden rounded-2xl border border-border bg-surface text-left"
              aria-label={`Play ${videoLabel(v, i)}`}
            >
              <div
                className={cn(
                  "h-full",
                  v.orientation === "portrait" ? "aspect-[9/16]" : "aspect-video",
                )}
              >
                <img
                  src={videoThumb(v)}
                  alt={`Frame from ${videoLabel(v, i)}`}
                  loading="lazy"
                  className="size-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-85" />
              <span className="absolute right-3 top-3 grid size-8 place-items-center rounded-full glass-strong opacity-0 transition group-hover:opacity-100">
                <Play className="size-3.5 fill-current text-cyan" />
              </span>
              <div className="absolute inset-x-0 bottom-0 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-semibold text-foreground">
                    {videoLabel(v, i)}
                  </p>
                  <span className="rounded-full border border-border bg-background/70 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {v.orientation === "portrait" ? "9:16" : "16:9"}
                  </span>
                </div>
                <p className="mt-0.5 truncate font-mono text-[10px] text-muted-foreground">
                  {v.fileName}
                </p>
              </div>
            </motion.button>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
