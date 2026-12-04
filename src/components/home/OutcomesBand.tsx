import { Link } from "react-router-dom";
import { ArrowRight, TrendingUp } from "lucide-react";
import { outreachResults, stats } from "@/data/brand";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";

const OutcomesBand = () => {
  return (
    <section className="relative overflow-hidden bg-[#0A0E28] py-16 text-white md:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-70 [background:radial-gradient(60%_80%_at_88%_0%,rgba(244,0,126,0.28),transparent_60%),radial-gradient(50%_70%_at_4%_100%,rgba(0,180,255,0.22),transparent_60%)]" />
      <div className="hm-container relative z-10">
        <FadeUp className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="hm-eyebrow text-[#FF6A00]">
              <span className="h-px w-7 bg-[#FF6A00]/60" />
              Real Campaigns
            </p>
            <h2 className="hm-display mt-5 max-w-3xl text-[clamp(2.4rem,5.4vw,4.8rem)]">
              Outreach that puts your offer in front of the right people.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70">
              You tell us who your ideal client is, and we go out and find them. Here is what that looks like over a
              three-month campaign.
            </p>
          </div>
          <Link
            to="/contact"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-[#0A0E28]"
          >
            Start a campaign
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </FadeUp>

        <StaggerContainer className="mt-12 grid gap-4 md:grid-cols-3">
          {outreachResults.map((result) => (
            <StaggerItem key={result.id}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/12 bg-white/[0.04] p-6 transition-colors duration-500 hover:border-white/30 hover:bg-white/[0.07]">
                <div className="flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-[#00B4FF]">
                    <TrendingUp className="h-4 w-4" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">{result.timeframe}</span>
                </div>
                <p className="mt-8 font-display text-[clamp(3.4rem,7vw,4.6rem)] leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.85)]">
                  {result.result.match(/\d+/)?.[0] ?? ""}
                </p>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-white/90">Hot leads generated</p>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{result.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <FadeUp className="mt-12 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-4">
              <span className="font-display text-4xl leading-none text-white md:text-5xl">{stat.value}</span>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/55">{stat.label}</span>
            </div>
          ))}
        </FadeUp>
      </div>
    </section>
  );
};

export default OutcomesBand;
