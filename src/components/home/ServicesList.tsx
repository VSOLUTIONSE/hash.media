import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/brand";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";

const ServicesList = () => {
  return (
    <section id="services" className="relative bg-white py-16 md:py-24">
      <div className="hm-container">
        <FadeUp className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="hm-eyebrow text-[#F4007E]">
              <span className="h-px w-7 bg-[#F4007E]/60" />
              What we do
            </p>
            <h2 className="hm-display mt-5 text-[clamp(2.6rem,5.6vw,5.2rem)] text-[#0B1E4D]">
              Services built
              <br />
              to grow <span className="hm-spectrum-text">revenue.</span>
            </h2>
          </div>
          <p className="max-w-lg text-base leading-relaxed text-[#5B6478] lg:justify-self-end">
            One team across strategy, creative and performance. Pick a service or combine them into a full growth
            engine — every engagement is measured against qualified leads and revenue.
          </p>
        </FadeUp>

        <StaggerContainer className="mt-12 border-t border-[#E1E6EF]">
          {services.map((service, index) => (
            <StaggerItem key={service.title}>
              <a
                href={service.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="group grid grid-cols-[auto_1fr_auto] items-start gap-4 border-b border-[#E1E6EF] py-6 transition-colors duration-300 hover:bg-[#F6F7FA] md:items-center md:gap-8 md:px-2 md:py-7"
              >
                <span className="pt-1 font-display text-sm text-[#0B1E4D]/35 md:text-base">{String(index + 1).padStart(2, "0")}</span>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    <h3 className="text-xl font-semibold text-[#0B1E4D] transition-colors duration-300 group-hover:text-[#F4007E] md:text-2xl">
                      {service.title}
                    </h3>
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5B6478] line-clamp-2">{service.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {service.highlights.slice(0, 2).map((highlight) => (
                      <span key={highlight} className="rounded-full border border-[#E1E6EF] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-[#5B6478]">
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#0B1E4D]/15 text-[#0B1E4D] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#F4007E] group-hover:bg-[#F4007E] group-hover:text-white">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </a>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default ServicesList;
