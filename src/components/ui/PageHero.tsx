import { ReactNode } from "react";
import { HeroContent, HeroItem } from "@/components/ui/scroll-animation";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
}

const PageHero = ({ eyebrow, title, description, children }: PageHeroProps) => {
  return (
    <section className="p-2 md:p-3">
     <div className="spectrum-hero relative flex min-h-[60vh] items-end overflow-hidden rounded-[2rem] md:rounded-[2.75rem]">
      <div className="spectrum-blob spectrum-blob-warm" />
      <div className="spectrum-blob spectrum-blob-cyan" />
      <div className="spectrum-grain absolute inset-0" />
      <div className="container relative z-10 pb-14 pt-24 md:pb-20 md:pt-32">
        <HeroContent>
          <HeroItem>
            <div className="mb-8 flex items-center justify-between gap-6 border-b border-primary-foreground/25 pb-5">
              <p className="section-kicker text-primary-foreground/80">{eyebrow}</p>
              <span className="hidden text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/60 sm:block">Sydney · Australia</span>
            </div>
          </HeroItem>
          <HeroItem>
            <h1 className="display-type max-w-6xl text-[clamp(3.4rem,9vw,8.5rem)] text-primary-foreground [&_.text-spectrum]:![-webkit-text-fill-color:hsl(var(--primary-foreground))] [&_.text-spectrum]:!animate-none [&_.text-spectrum]:![background:none] [&_.text-spectrum]:opacity-80">{title}</h1>
          </HeroItem>
          <HeroItem>
            <div className="mt-10 grid gap-8 md:grid-cols-2 md:items-end">
              <p className="max-w-xl text-base leading-relaxed text-primary-foreground/75 md:text-lg">{description}</p>
              {children && <div className="md:justify-self-end">{children}</div>}
            </div>
          </HeroItem>
        </HeroContent>
      </div>
     </div>
    </section>
  );
};

export default PageHero;
