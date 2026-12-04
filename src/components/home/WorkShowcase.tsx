import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { clients } from "@/data/clients";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";

const WorkShowcase = () => {
  return (
    <section id="work" className="relative overflow-hidden bg-white py-16 md:py-24">
      <div className="hm-container">
        <FadeUp className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="hm-eyebrow text-[#F4007E]">
              <span className="h-px w-7 bg-[#F4007E]/60" />
              Selected Work
            </p>
            <h2 className="hm-display mt-5 max-w-4xl text-[clamp(2.6rem,6vw,5.6rem)]">
              <span className="hm-spectrum-text">Our portfolio</span>
              <br />
              <span className="hm-spectrum-text">of success.</span>
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-[#0B1E4D]/20 px-6 py-3 text-sm font-semibold text-[#0B1E4D] transition-colors hover:border-[#0B1E4D] hover:bg-[#0B1E4D] hover:text-white"
          >
            View all work
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </FadeUp>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {clients.map((client, index) => (
            <StaggerItem key={client.slug}>
              <Link
                to="/portfolio"
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(11,30,77,0.45)]"
              >
                <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#123E86] [background-image:linear-gradient(145deg,#123E86_0%,#2E6FD0_58%,#6E5BFF_100%)]">
                  <div className="absolute inset-0 opacity-60 [background:radial-gradient(circle_at_78%_18%,rgba(244,0,126,0.55),transparent_55%),radial-gradient(circle_at_12%_92%,rgba(0,180,255,0.5),transparent_55%)]" />
                  {client.logo ? (
                    <img
                      src={client.logo}
                      alt={client.name}
                      loading="lazy"
                      className="relative z-10 max-h-16 w-auto max-w-[62%] object-contain transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <span className="relative z-10 text-center text-xl font-semibold uppercase tracking-[0.16em] text-white">
                      {client.name}
                    </span>
                  )}
                  <span className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/30 text-white opacity-0 transition-all duration-300 group-hover:rotate-45 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-3 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5B6478]">{client.industry}</p>
                      <h3 className="mt-1.5 text-lg font-semibold leading-snug text-[#0B1E4D]">{client.name}</h3>
                    </div>
                    <span className="text-xs font-semibold text-[#0B1E4D]/30">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="mt-auto flex flex-wrap gap-1.5">
                    {client.services.slice(0, 2).map((service) => (
                      <span key={service} className="rounded-full bg-[#F1F1F3] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide text-[#5B6478]">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
};

export default WorkShowcase;
