import { Mail, Phone } from "lucide-react";
import { brand } from "@/data/brand";
import QuoteForm from "@/components/forms/QuoteForm";
import { FadeUp } from "@/components/ui/scroll-animation";

const CtaBand = () => {
  return (
    <section id="contact" className="hm-band relative overflow-hidden py-16 text-white md:py-24">
      <div className="hm-grain pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 opacity-60 [background:radial-gradient(50%_70%_at_90%_10%,rgba(255,255,255,0.28),transparent_55%),radial-gradient(45%_70%_at_0%_100%,rgba(0,180,255,0.4),transparent_60%)]" />

      <div className="hm-container relative z-10 grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
        <FadeUp>
          <p className="hm-eyebrow text-white/85">
            <span className="h-px w-7 bg-white/60" />
            Ready to grow
          </p>
          <h2 className="hm-display mt-5 text-[clamp(2.6rem,5.4vw,5rem)]">
            Let&rsquo;s turn clicks
            <br />
            into <span className="text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.92)]">customers.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/80">
            Book a free strategy call. Tell us where you want the business to go and we will show you the fastest
            route to get there.
          </p>

          <div className="mt-8 flex flex-col gap-3 text-sm font-medium sm:flex-row sm:items-center sm:gap-6">
            <a href={`mailto:${brand.email}`} className="inline-flex items-center gap-2 text-white/90 transition-colors hover:text-white">
              <Mail className="h-4 w-4" />
              {brand.email}
            </a>
            <a href={brand.phoneHref} className="inline-flex items-center gap-2 text-white/90 transition-colors hover:text-white">
              <Phone className="h-4 w-4" />
              {brand.phoneDisplay}
            </a>
          </div>
          <p className="mt-4 text-sm text-white/60">{brand.location}</p>
        </FadeUp>

        <FadeUp>
          <div className="rounded-[1.6rem] bg-white p-6 text-[#0B1E4D] shadow-[0_40px_80px_-30px_rgba(10,14,40,0.7)] md:p-7">
            <p className="hm-eyebrow text-[#F4007E]">Free strategy call</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">Tell us your goal</h3>
            <p className="mt-1 text-sm text-[#5B6478]">We reply within one business day. No obligation.</p>
            <QuoteForm className="mt-5" />
          </div>
        </FadeUp>
      </div>
    </section>
  );
};

export default CtaBand;
