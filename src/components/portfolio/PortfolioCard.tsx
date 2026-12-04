import { MouseEvent } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

interface PortfolioCardProps {
  project: Tables<"portfolio">;
  index?: number;
}

const PortfolioCard = ({ project, index = 0 }: PortfolioCardProps) => {
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 180, damping: 22 });
  const springY = useSpring(pointerY, { stiffness: 180, damping: 22 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5]);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <Link data-cursor="View" to={`/portfolio/${project.slug}`} className="group block h-full">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1100 }}
        className="h-full"
      >
        <div data-tone={index % 3} className="portfolio-visual relative flex h-[290px] items-center justify-center overflow-hidden rounded-3xl p-10 md:h-[340px]">
          <span className="absolute left-5 top-5 z-10 text-xs font-bold tracking-[0.2em] text-primary-foreground/70">{String(index + 1).padStart(2, "0")}</span>
          {project.preview_image_2 ? (
            <>
              <img src={project.preview_image_2} alt={`${project.title} project`} className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            </>
          ) : (
            <span className="text-center text-4xl font-bold tracking-[-0.05em] text-primary-foreground">{project.title}</span>
          )}
          <div className="absolute bottom-5 right-5 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-primary-foreground text-primary transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">
            <ArrowUpRight className="h-5 w-5" />
          </div>
        </div>

        <div className="pt-6">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-2xl font-semibold leading-tight text-foreground md:text-3xl">{project.title}</h3>
            <span className="mt-2 shrink-0 text-[10px] font-bold uppercase tracking-[0.16em] text-primary">{project.category}</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description?.replace(/<[^>]*>/g, "")}</p>
        </div>
      </motion.div>
    </Link>
  );
};

export default PortfolioCard;
