import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import useEmblaCarousel from "embla-carousel-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

const ease = [0.22, 1, 0.36, 1] as const;

const splitDescription = (description: string | null) => {
  const text = description?.replace(/<[^>]*>/g, "").trim() || "";
  const [summary, rest] = text.split(/\s*Services:\s*/i);
  const items = rest ? rest.replace(/\.$/, "").split(/\s*(?:,|\band\b)\s*/).filter(Boolean) : [];
  return { summary, items };
};

/**
 * Split layout: one text column (single left edge) beside an image carousel.
 * On phones the image sits on top and the text below, both on the same container edge.
 */
const WorkCarousel = ({ projects }: { projects: Tables<"portfolio">[] }) => {
  const reduce = useReducedMotion();
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "start" });
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);

  const onSelect = useCallback(() => embla && setSelected(embla.selectedScrollSnap()), [embla]);
  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect).on("reInit", onSelect);
    return () => { embla.off("select", onSelect); };
  }, [embla, onSelect]);

  useEffect(() => {
    if (!embla || reduce || paused) return;
    const t = window.setInterval(() => embla.scrollNext(), 6000);
    return () => window.clearInterval(t);
  }, [embla, reduce, paused, selected]);

  const current = projects[selected];
  const { summary, items } = splitDescription(current?.description ?? null);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="container" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 lg:gap-14">
        {/* Image carousel */}
        <div className="md:order-2">
          <div className="overflow-hidden rounded-[1.75rem]" ref={emblaRef}>
            <div className="flex touch-pan-y">
              {projects.map((p, i) => (
                <div key={p.id} className="min-w-0 shrink-0 grow-0 basis-full">
                  <Link to={`/portfolio/${p.slug}`} aria-label={`View ${p.title}`} className="group relative block aspect-[4/3] overflow-hidden bg-muted md:aspect-[5/4]">
                    {p.preview_image_2 ? (
                      <img src={p.preview_image_2} alt={`${p.title} project`} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105" loading={i < 2 ? "eager" : "lazy"} />
                    ) : <div className="spectrum-hero absolute inset-0" />}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
                    {p.preview_image_1 && (
                      <img src={p.preview_image_1} alt="" aria-hidden="true" className="absolute bottom-5 left-5 h-8 w-auto max-w-[150px] object-contain brightness-0 invert md:bottom-6 md:left-6 md:h-10" />
                    )}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Text column — everything shares one left edge */}
        <div className="flex flex-col md:order-1 md:py-2">
          <div className="flex items-center gap-4 text-sm font-semibold tabular-nums text-muted-foreground">
            <span className="text-foreground">{pad(selected + 1)}</span>
            <span className="h-px w-10 bg-border" />
            <span>{pad(projects.length)}</span>
          </div>

          <div className="relative mt-6">
            <AnimatePresence mode="wait">
              {current && (
                <motion.div key={current.id} initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -10 }} transition={{ duration: 0.45, ease }}>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{current.category}</p>
                  <h3 className="mt-3 text-[clamp(2.25rem,4.2vw,3.75rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-foreground">{current.title}</h3>
                  {summary && <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">{summary}</p>}
                  {items.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Services">
                      {items.map((s) => <li key={s} className="rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground">{s}</li>)}
                    </ul>
                  )}
                  <Link to={`/portfolio/${current.slug}`} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-foreground underline-offset-4 hover:text-primary hover:underline">
                    View project <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-between gap-6 border-t border-border pt-6">
            <div className="flex gap-2" role="tablist" aria-label="Choose project">
              {projects.map((p, i) => (
                <button key={p.id} role="tab" aria-selected={i === selected} aria-label={p.title} onClick={() => embla?.scrollTo(i)} className="relative h-1.5 overflow-hidden rounded-full bg-border transition-all duration-500" style={{ width: i === selected ? 40 : 10 }}>
                  {i === selected && <motion.span key={`${selected}-${paused}`} className="absolute inset-y-0 left-0 bg-primary" initial={{ width: reduce || paused ? "100%" : "0%" }} animate={{ width: "100%" }} transition={{ duration: reduce || paused ? 0 : 6, ease: "linear" }} />}
                </button>
              ))}
            </div>
            <div className="flex shrink-0 gap-3">
              <button onClick={() => embla?.scrollPrev()} aria-label="Previous project" className="grid h-11 w-11 place-items-center rounded-full border border-border transition-colors hover:border-foreground"><ArrowLeft className="h-5 w-5" /></button>
              <button onClick={() => embla?.scrollNext()} aria-label="Next project" className="grid h-11 w-11 place-items-center rounded-full bg-ink text-primary-foreground transition-transform hover:scale-105"><ArrowRight className="h-5 w-5" /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkCarousel;
