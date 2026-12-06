import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Phone, Star } from "lucide-react";
import { brand, googleReviews } from "@/data/brand";

const ease = [0.22, 1, 0.36, 1] as const;

const HeroSplit = () => {
  const reduce = useReducedMotion();
  const lightRef = useRef<HTMLDivElement>(null);

  const onMove = (event: React.MouseEvent<HTMLElement>) => {
    if (!lightRef.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    lightRef.current.style.opacity = "1";
    lightRef.current.style.setProperty(
      "--mx",
      `${event.clientX - rect.left}px`,
    );
    lightRef.current.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const onLeave = () => {
    if (lightRef.current) lightRef.current.style.opacity = "0";
  };

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
  };

  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 26 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
  };
  // wpmcp_7a3c9f8f3e5e433d66efa832d71c5dc5ee9f77558e42e775fef49dee330e9914
  return (
    <section
      id="top"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="hm-hero relative overflow-hidden text-white"
    >
      <div className="hm-grain pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="hm-float absolute -left-[12%] top-[6%] h-[46vw] w-[46vw] max-h-[620px] max-w-[620px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.35),rgba(255,255,255,0)_62%)] blur-2xl" />
        <div className="hm-float-slow absolute -right-[10%] bottom-[-14%] h-[42vw] w-[42vw] max-h-[560px] max-w-[560px] rounded-full bg-[radial-gradient(circle,rgba(0,180,255,0.4),rgba(0,180,255,0)_62%)] blur-2xl" />
      </div>
      <div
        ref={lightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(420px circle at var(--mx, 50%) var(--my, 40%), rgba(255,255,255,0.28), transparent 62%)",
        }}
      />

      <div className="hm-container relative z-10 flex min-h-[92vh] flex-col justify-center pb-16 pt-28 lg:pb-20 lg:pt-32">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >
          <motion.p variants={item} className=" text-white/85">
            Targeted Outreach · Lead Generation · Digital Marketing
          </motion.p>

          <motion.h1
            variants={item}
            className="hm-display mt-6 text-[clamp(3.2rem,9vw,7.6rem)]"
          >
            We find your
            <br />
            next client.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg"
          >
            You tell us who your ideal client is, and we go out and find them
            for you!
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#contact"
              className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-[#0A0E28] px-7 text-sm font-semibold text-white shadow-[0_18px_36px_-16px_rgba(10,14,40,0.85)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_44px_-16px_rgba(10,14,40,0.9)]"
            >
              Get A Free Quote
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
            </a>
            <a
              href={brand.phoneHref}
              className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-white/45 px-7 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-[#0B1E4D]"
            >
              <Phone className="h-4 w-4" />
              Call {brand.phoneDisplay}
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-white/85"
          >
            <span className="flex items-center gap-1.5">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-4 w-4 fill-white text-white" />
              ))}
            </span>
            <span className="font-semibold text-white">5.0 rated</span>
            <span className="h-4 w-px bg-white/30" />
            <span>{googleReviews.reviewCount} Google reviews</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSplit;
