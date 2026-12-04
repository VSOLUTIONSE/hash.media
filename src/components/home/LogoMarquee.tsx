import { trustStripLogos } from "@/data/clients";

const LogoMarquee = () => {
  const row = [...trustStripLogos, ...trustStripLogos];

  return (
    <section aria-label="Brands we work with" className="relative overflow-hidden border-y border-[#E6EAF3] bg-white py-8">
      <p className="hm-eyebrow mx-auto mb-6 flex w-fit items-center gap-3 text-[#5B6478]">
        <span className="h-px w-6 bg-[#C7CEDA]" />
        Trusted by 100+ Australian businesses
        <span className="h-px w-6 bg-[#C7CEDA]" />
      </p>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent md:w-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent md:w-40" />
        <div className="flex w-max">
          <div className="hm-marquee-track flex w-max items-center gap-14 pr-14 md:gap-20 md:pr-20">
            {row.map((logo, index) => (
              <div key={`${logo.name}-${index}`} className="flex h-10 shrink-0 items-center">
                <img
                  src={logo.logo}
                  alt={logo.name}
                  loading="lazy"
                  className="h-7 w-auto max-w-[160px] object-contain opacity-55 grayscale transition-all duration-300 hover:opacity-100 md:h-8"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LogoMarquee;
