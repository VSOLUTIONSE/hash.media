import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, Play, VolumeX } from "lucide-react";
import { videoTestimonials } from "@/data/brand";
import { SectionHeader } from "@/components/ui/scroll-animation";
import { cn } from "@/lib/utils";

type Video = (typeof videoTestimonials)[number];

const formatDuration = (seconds: number) => {
  if (!Number.isFinite(seconds) || seconds <= 0) return "0:00";
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
};

type VideoCardProps = {
  item: Video;
  index: number;
  active: number | null;
  soundOn: boolean;
  canHover: boolean;
  onPlay: (index: number, withSound: boolean) => void;
  onStop: (index: number) => void;
  register: (index: number, el: HTMLVideoElement | null) => void;
};

const VideoCard = ({
  item,
  index,
  active,
  soundOn,
  canHover,
  onPlay,
  onStop,
  register,
}: VideoCardProps) => {
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const isPlaying = active === index;
  const isMutedPreview = isPlaying && !soundOn;

  return (
    <figure className="group/clip h-full">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[1.5rem] border border-border bg-foreground/5 transition-transform duration-500 group-hover/clip:-translate-y-1">
        <video
          ref={(el) => register(index, el)}
          src={`${item.src}#t=0.1`}
          preload="metadata"
          playsInline
          muted={isMutedPreview}
          onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 0)}
          onTimeUpdate={(event) => {
            const video = event.currentTarget;
            setProgress(video.duration ? (video.currentTime / video.duration) * 100 : 0);
          }}
          onEnded={() => {
            setProgress(0);
            onStop(index);
          }}
          className="h-full w-full object-cover"
        />

        <button
          type="button"
          aria-label={`${isPlaying && soundOn ? "Pause" : "Play"} testimonial from ${item.name}, ${item.company}`}
          onClick={() => (isPlaying && soundOn ? onStop(index) : onPlay(index, true))}
          onMouseEnter={() => {
            if (canHover && !isPlaying) onPlay(index, false);
          }}
          onMouseLeave={() => {
            if (canHover && isMutedPreview) onStop(index);
          }}
          className="absolute inset-0 grid place-items-center bg-gradient-to-t from-foreground/60 via-transparent to-transparent"
        >
          <span
            className={cn(
              "grid h-14 w-14 place-items-center rounded-full border border-primary-foreground/50 bg-primary-foreground/20 backdrop-blur-md transition-all duration-300",
              isPlaying ? "scale-50 opacity-0" : "group-hover/clip:scale-110"
            )}
          >
            <Play className="h-5 w-5 fill-primary-foreground text-primary-foreground" />
          </span>
        </button>

        <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-foreground/50 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-primary-foreground backdrop-blur-md">
          {formatDuration(duration)}
        </span>

        {isMutedPreview && (
          <span className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-foreground/50 px-2.5 py-1 text-[11px] font-semibold text-primary-foreground backdrop-blur-md">
            <VolumeX className="h-3 w-3" /> Click for sound
          </span>
        )}

        {isPlaying && (
          <span className="pointer-events-none absolute inset-x-3 bottom-3 h-0.5 overflow-hidden rounded-full bg-primary-foreground/30">
            <span
              className="block h-full rounded-full bg-primary-foreground transition-[width] duration-200"
              style={{ width: `${progress}%` }}
            />
          </span>
        )}
      </div>

      <figcaption className="mt-4 px-1">
        <p className="text-sm font-bold leading-tight md:text-base">{item.company}</p>
        <p className="mt-1 text-xs text-muted-foreground md:text-sm">{item.name}</p>
      </figcaption>
    </figure>
  );
};

const VideoTestimonials = () => {
  const players = useRef(new Map<number, HTMLVideoElement>());
  const activeIndex = useRef<number | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [selected, setSelected] = useState(0);
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, align: "start", containScroll: false, skipSnaps: false });
  const [canHover] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );

  const register = useCallback((index: number, el: HTMLVideoElement | null) => {
    if (el) players.current.set(index, el);
    else players.current.delete(index);
  }, []);

  const play = useCallback((index: number, withSound: boolean) => {
    const previous = activeIndex.current;
    if (previous !== null && previous !== index) players.current.get(previous)?.pause();
    activeIndex.current = index;
    setActive(index);
    setSoundOn(withSound);

    const video = players.current.get(index);
    if (!video) return;
    video.muted = !withSound;
    void video.play().catch(() => undefined);
  }, []);

  const stop = useCallback((index: number) => {
    players.current.get(index)?.pause();
    if (activeIndex.current === index) {
      activeIndex.current = null;
      setActive(null);
    }
  }, []);

  const onSelect = useCallback(() => {
    if (!embla) return;
    setSelected(embla.selectedScrollSnap());
  }, [embla]);

  useEffect(() => {
    if (!embla) return;
    onSelect();
    embla.on("select", onSelect).on("reInit", onSelect);
    return () => {
      embla.off("select", onSelect).off("reInit", onSelect);
    };
  }, [embla, onSelect]);

  return (
    <section aria-labelledby="client-video-stories-title" className="relative overflow-hidden border-t border-border py-14 md:py-20">
      <div className="pointer-events-none absolute -right-40 top-0 h-[26rem] w-[26rem] rounded-full bg-accent/10 blur-[120px]" />
      <div className="container relative">
        <div className="grid items-end gap-7 lg:grid-cols-[1fr_auto]">
          <SectionHeader>
            <p className="section-kicker text-primary">Client Video Testimonials</p>
            <h2 id="client-video-stories-title" data-no-reveal className="display-type mt-5 max-w-none text-[clamp(0.85rem,4.3vw,3.5rem)] leading-[1.04]">
              <span className="block whitespace-nowrap text-foreground">We could tell you how good we are,</span>
              <span className="text-spectrum mt-1 inline-block whitespace-nowrap">but it's better coming from them.</span>
            </h2>
          </SectionHeader>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => embla?.scrollPrev()}
              aria-label="Previous video testimonials"
              className="grid h-12 w-12 place-items-center rounded-full border border-border bg-card transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => embla?.scrollNext()}
              aria-label="Next video testimonials"
              className="grid h-12 w-12 place-items-center rounded-full bg-foreground text-background transition-transform hover:scale-105"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="container relative mt-8 md:mt-10">
        <div
          className="overflow-hidden"
          ref={emblaRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client video testimonials"
        >
          <div className="-mx-2 flex touch-pan-y">
            {videoTestimonials.map((item, index) => (
              <div
                key={item.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${videoTestimonials.length}`}
                className="min-w-0 shrink-0 grow-0 basis-[82%] px-2 sm:basis-[48%] lg:basis-[31.5%]"
              >
                <VideoCard
                  item={item}
                  index={index}
                  active={active}
                  soundOn={soundOn}
                  canHover={canHover}
                  onPlay={play}
                  onStop={stop}
                  register={register}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-7 flex items-center justify-between gap-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Swipe or drag to explore</p>
          <div className="flex items-center gap-2" aria-label="Choose a video testimonial">
            {videoTestimonials.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Show ${item.company} testimonial`}
                aria-current={index === selected ? "true" : undefined}
                onClick={() => embla?.scrollTo(index)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  index === selected ? "w-10 bg-primary" : "w-2.5 bg-border hover:bg-primary/40"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoTestimonials;
