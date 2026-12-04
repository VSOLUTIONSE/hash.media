import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { stats } from "@/data/brand";

const storyLines = [
  "We're Hash Media,",
  "Digital Storytellers,",
  "Stories of Creation,",
  "Stories of Vision,",
  "Stories of Growth",
  "Stories of Happiness",
];

const Line = ({ text, i, total, progress }: { text: string; i: number; total: number; progress: MotionValue<number> }) => {
  const span = 1 / total;
  const start = i * span * 0.85;
  const opacity = useTransform(progress, [start, start + span], [0.12, 1]);
  return <motion.span style={{ opacity }} className="block">{text}</motion.span>;
};

const Manifesto = () => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });

  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="pointer-events-none absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-primary/20 blur-[120px]" />
      <div className="container relative grid gap-10 lg:grid-cols-[14rem_1fr]">
        <div className="flex flex-col justify-between gap-6">
          <p className="section-kicker text-primary">About us</p>
          <Link to="/contact" className="btn-pill hidden w-fit lg:inline-flex">
            Book a free strategy call <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div ref={ref}>
          <h2 data-no-reveal className="font-display text-[clamp(2.25rem,6vw,5.5rem)] font-medium leading-[1.12] tracking-tight text-foreground">
            {storyLines.map((l, i) => reduce ? <span key={l} className="block">{l}</span> : <Line key={l} text={l} i={i} total={storyLines.length} progress={scrollYProgress} />)}
          </h2>
        </div>
      </div>

      <div className="container relative mt-14 md:mt-20">
        <div className="grid divide-y divide-border border-y border-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {stats.map((s, i) => (
            <div key={s.label} className="group relative overflow-hidden px-2 py-6 md:px-8 md:py-8">
              <div className="absolute inset-0 translate-y-full bg-[image:var(--gradient-spectrum)] opacity-90 transition-transform duration-700 ease-editorial group-hover:translate-y-0" />
              <div className="relative flex items-end justify-between gap-4">
                <span className="display-type text-[clamp(4rem,8vw,7.5rem)] leading-none">{s.value}</span>
                <span className="mb-3 text-right text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground group-hover:text-primary-foreground">0{i + 1}<br />{s.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Manifesto;
