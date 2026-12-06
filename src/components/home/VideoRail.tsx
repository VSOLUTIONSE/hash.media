import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, Pause } from "lucide-react";
import { videoTestimonials } from "@/data/brand";
import { FadeUp } from "@/components/ui/scroll-animation";

const formatDuration = (seconds: number) => {
  if (!Number.isFinite(seconds) || seconds <= 0) return "0:00";
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
};

const VideoRail = () => {
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const railRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState<number | null>(null);
  const [durations, setDurations] = useState<Record<number, number>>({});

  const scrollRail = (direction: number) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({ left: direction * rail.clientWidth * 0.8, behavior: "smooth" });
  };

  const preview = (index: number) => {
    if (playing !== null) return;
    const video = videoRefs.current[index];
    if (!video) return;
    video.muted = true;
    void video.play().catch(() => {});
  };

  const stopPreview = (index: number) => {
    if (playing === index) return;
    const video = videoRefs.current[index];
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  };

  const toggle = (index: number) => {
    videoRefs.current.forEach((video, videoIndex) => {
      if (!video) return;
      if (videoIndex !== index) {
        video.pause();
        video.currentTime = 0;
      }
    });

    const video = videoRefs.current[index];
    if (!video) return;

    if (playing === index) {
      video.pause();
      setPlaying(null);
      return;
    }

    video.muted = false;
    video.currentTime = 0;
    void video.play().catch(() => {});
    setPlaying(index);
  };

  return (
    <section id="videos" className="relative overflow-hidden bg-[#0B1E4D] py-16 text-white md:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-60 [background:radial-gradient(50%_70%_at_92%_0%,rgba(122,60,255,0.35),transparent_60%),radial-gradient(50%_70%_at_4%_100%,rgba(0,180,255,0.25),transparent_60%)]" />
      <div className="hm-container relative z-10">
        <FadeUp className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[#00B4FF]">
              Client Video Testimonials
            </p>
            <h2 className="hm-display mt-5 text-[clamp(2.6rem,5.6vw,5rem)]">
              Hear it from <span className="hm-spectrum-text">them.</span>
            </h2>
          </div>
          <div className="flex flex-col gap-4 md:items-end">
            <p className="max-w-sm text-sm leading-relaxed text-white/65">
              Real clients, in their own words. Hover to preview, tap to watch the full story.
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label="Previous video testimonial"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-white/10 text-white transition-colors duration-300 hover:bg-white hover:text-[#0B1E4D]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Next video testimonial"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-white/10 text-white transition-colors duration-300 hover:bg-white hover:text-[#0B1E4D]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </FadeUp>

        <FadeUp className="mt-10">
          <div ref={railRef} className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {videoTestimonials.map((testimonial, index) => (
              <article
                key={testimonial.id}
                className="group relative w-[78vw] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/12 bg-black/30 sm:w-[360px]"
                onMouseEnter={() => preview(index)}
                onMouseLeave={() => stopPreview(index)}
              >
                <div className="relative aspect-[9/12] overflow-hidden">
                  <video
                    ref={(element) => {
                      videoRefs.current[index] = element;
                    }}
                    src={`${testimonial.src}#t=0.1`}
                    playsInline
                    muted={playing !== index}
                    loop={playing !== index}
                    preload="metadata"
                    controls={playing === index}
                    onLoadedMetadata={(event) => {
                      const duration = event.currentTarget.duration;
                      setDurations((current) => ({
                        ...current,
                        [index]: Number.isFinite(duration) ? duration : 0,
                      }));
                    }}
                    onEnded={() => {
                      if (playing === index) setPlaying(null);
                    }}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05081c]/90 via-[#05081c]/10 to-transparent" />

                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    aria-label={playing === index ? `Pause ${testimonial.name} testimonial` : `Play ${testimonial.name} testimonial`}
                    className="absolute inset-0 grid place-items-center"
                  >
                    <span
                      className={`grid h-14 w-14 place-items-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 ${
                        playing === index ? "opacity-0 group-hover:opacity-0" : "opacity-100"
                      }`}
                    >
                      {playing === index ? <Pause className="h-5 w-5" /> : <Play className="ml-0.5 h-5 w-5" />}
                    </span>
                  </button>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-base font-semibold">{testimonial.name}</p>
                    <p className="text-xs uppercase tracking-[0.14em] text-white/60">{testimonial.company}</p>
                  </div>
                  <span className="absolute right-4 top-4 rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-white/80 backdrop-blur">
                    {formatDuration(durations[index] ?? 0)}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
};

export default VideoRail;
