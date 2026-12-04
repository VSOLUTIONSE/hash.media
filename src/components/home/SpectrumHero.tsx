import { useRef, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { brand, outreachHero } from "@/data/brand";

const ease = [0.22, 1, 0.36, 1] as const;

const SpectrumHero = () => {
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduce || event.pointerType === "touch" || !heroRef.current) return;
    const bounds = heroRef.current.getBoundingClientRect();
    heroRef.current.style.setProperty("--hero-pointer-x", `${event.clientX - bounds.left}px`);
    heroRef.current.style.setProperty("--hero-pointer-y", `${event.clientY - bounds.top}px`);
  };

  return (
    <section
      ref={heroRef}
      data-hero
      onPointerMove={handlePointerMove}
      className="hero-spectrum hero-premium relative flex min-h-[100svh] items-center overflow-hidden pb-12 pt-28 text-primary-foreground md:pb-16"
    >
      <div className="hero-pointer-light absolute inset-0" aria-hidden="true" />
      <div className="spectrum-grain absolute inset-0" aria-hidden="true" />

      <div className="container relative z-10 flex flex-col items-center text-center">
        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="rounded-full border border-primary-foreground/35 bg-primary-foreground/10 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-primary-foreground backdrop-blur-md sm:px-5 sm:text-[11px] sm:tracking-[0.22em]"
        >
          {outreachHero.eyebrow}
        </motion.p>

        <h1 className="display-type mt-7 text-[clamp(3rem,14.2vw,13.5rem)] leading-[0.88] tracking-[-0.065em] text-primary-foreground md:mt-8 md:text-[min(15.2vw,23vh)]">
          {outreachHero.headline.map((line, index) => (
            <span key={line} className="-mx-[0.08em] -mb-[0.09em] block overflow-hidden whitespace-nowrap px-[0.08em] pb-[0.12em]">
              <motion.span
                className="block"
                initial={reduce ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.95, delay: 0.08 + index * 0.1, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.36, ease }}
          className="hero-support-copy mt-6 max-w-sm text-sm font-medium leading-relaxed text-primary-foreground sm:text-base md:mt-7 md:text-lg"
        >
          {outreachHero.description}
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.46, ease }}
          className="mt-7 flex flex-col items-center gap-5 sm:flex-row md:mt-8"
        >
          <Link to="/contact" className="btn-pill hero-cta group shrink-0">
            Get A Free Quote
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <a
            href={brand.phoneHref}
            className="hero-support-copy whitespace-nowrap border-b border-primary-foreground/50 pb-1 text-sm font-semibold text-primary-foreground transition-colors hover:border-primary-foreground"
          >
            Call {brand.phoneDisplay}
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default SpectrumHero;
