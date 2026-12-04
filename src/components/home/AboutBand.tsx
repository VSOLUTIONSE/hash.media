import { Check } from "lucide-react";
import { aboutPillars, brand, stats } from "@/data/brand";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";

const AboutBand = () => {
  return (
    <section id="about" className="relative overflow-hidden bg-[#F1F1F3] py-16 md:py-24">
      <div className="hm-container">
        <div className="grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <FadeUp>
            <p className="hm-eyebrow text-[#F4007E]">
              <span className="h-px w-7 bg-[#F4007E]/60" />
              About us
            </p>
            <h2 className="hm-display mt-5 text-[clamp(2.3rem,4.4vw,4rem)] text-[#0B1E4D]">
              A Sydney agency
              <br />
              built for <span className="hm-spectrum-text">growth.</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#5B6478]">{brand.description}</p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#5B6478]">
              We are a compact team of strategists, creatives and performance marketers. No layers, no account
              theatre — just people who care about the number that matters: your revenue.
            </p>

            <dl className="mt-8 grid max-w-md grid-cols-3 gap-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5B6478]">{stat.label}</dt>
                  <dd className="mt-1 font-display text-3xl leading-none text-[#0B1E4D] md:text-4xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </FadeUp>

          <StaggerContainer className="grid gap-4 sm:grid-cols-2">
            {aboutPillars.map((pillar) => (
              <StaggerItem key={pillar.title}>
                <div className="group h-full rounded-2xl border border-black/5 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_26px_50px_-30px_rgba(11,30,77,0.4)]">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[#0B1E4D] text-white transition-colors duration-300 group-hover:bg-[#F4007E]">
                    <Check className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold text-[#0B1E4D]">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5B6478]">{pillar.text}</p>
                </div>
              </StaggerItem>
            ))}

            <StaggerItem className="sm:col-span-2">
              <div className="relative overflow-hidden rounded-2xl bg-[#0B1E4D] p-6 text-white">
                <div className="pointer-events-none absolute inset-0 opacity-70 [background:radial-gradient(60%_90%_at_88%_8%,rgba(244,0,126,0.5),transparent_60%),radial-gradient(50%_80%_at_0%_100%,rgba(0,180,255,0.4),transparent_60%)]" />
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
                  <p className="max-w-sm text-sm leading-relaxed text-white/80">
                    Based in Sydney, working with Australian businesses and clients overseas.
                  </p>
                  <a href={brand.phoneHref} className="text-sm font-semibold text-white underline underline-offset-4">
                    {brand.phoneDisplay}
                  </a>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
};

export default AboutBand;
