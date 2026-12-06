import { trustStripLogos } from "@/data/clients";

const LogoMarquee = () => {
  return (
    <section
      aria-label="Brands we work with"
      className="relative overflow-hidden border-y border-[#E8EBF2] bg-[#FAFAFC] py-10 md:py-12"
    >
      <div className="hm-container">
        <p className="mb-8 text-center text-[11px] font-semibold uppercase tracking-[0.28em] text-[#7A8499]">
          Trusted by 100+ Australian businesses
        </p>
      </div>

      <div className="group relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#FAFAFC] via-[#FAFAFC]/85 to-transparent md:w-36" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#FAFAFC] via-[#FAFAFC]/85 to-transparent md:w-36" />

        <div className="flex overflow-hidden">
          <div className="hm-marquee-slow flex w-max items-center motion-reduce:animate-none group-hover:[animation-play-state:paused]">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className="flex shrink-0 items-center gap-14 pr-14 md:gap-20 md:pr-20"
              >
                {trustStripLogos.map((logo) => (
                  <div
                    key={`${copy}-${logo.name}`}
                    className="flex h-9 shrink-0 items-center justify-center md:h-10"
                  >
                    <img
                      src={logo.logo}
                      alt={copy === 0 ? logo.name : ""}
                      loading="lazy"
                      draggable={false}
                      className="h-7 w-auto max-w-[148px] object-contain opacity-40 brightness-0 grayscale transition-[opacity,filter] duration-500 ease-out hover:opacity-75 md:h-8 md:max-w-[168px]"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoMarquee;
