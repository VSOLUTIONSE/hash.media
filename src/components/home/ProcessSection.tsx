import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Handshake, MessagesSquare, Repeat, Search, UserCheck } from "lucide-react";
import { campaignStages } from "@/data/brand";
import { FadeUp, SectionHeader, StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";

const icons = [Search, UserCheck, MessagesSquare, Repeat, Handshake];

const ProcessSection = () => (
  <section className="theme-cream border-y border-border py-14 md:py-20" aria-labelledby="process-title">
    <div className="container">
      <SectionHeader className="mx-auto max-w-[90rem] text-center">
        <p className="section-kicker text-primary">Done for You Prospecting</p>
        <h2 id="process-title" data-no-reveal className="display-type mt-4 text-[clamp(1.3rem,4.55vw,4.5rem)] leading-[1.02]">
          <span className="block whitespace-nowrap">The Right Prospects.</span>
          <span className="block whitespace-nowrap">Meaningful Conversations.</span>
          <span className="text-spectrum block whitespace-nowrap pb-1">More Opportunities.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-4xl whitespace-nowrap text-[clamp(0.38rem,1.92vw,1rem)] leading-relaxed text-muted-foreground">Our team handles prospect identification, research, initial outreach and follow-ups.</p>
      </SectionHeader>

      <StaggerContainer className="relative mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
        <div className="absolute left-[16%] right-[16%] top-10 hidden h-px bg-border lg:block" aria-hidden="true" />
        {campaignStages.map((stage, index) => {
          const Icon = icons[index];
          return (
            <StaggerItem key={stage.id} className="relative">
              <article className="group h-full rounded-3xl border border-border bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 lg:p-5">
                <div className="flex items-center justify-between">
                  <span className="relative z-10 grid h-12 w-12 place-items-center rounded-2xl bg-foreground text-background transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground"><Icon className="h-5 w-5" /></span>
                  <span className="font-display text-4xl font-extrabold tracking-tight text-muted">0{index + 1}</span>
                </div>
                <h3 className="mt-6 text-xl font-bold leading-tight tracking-tight">{stage.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{stage.description}</p>
                <ul className="mt-6 space-y-2 border-t border-border pt-5">
                  {stage.tasks.map((task) => <li key={task} className="flex items-start gap-2 text-xs font-semibold leading-relaxed text-foreground/75"><ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />{task}</li>)}
                </ul>
              </article>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      <FadeUp className="mt-9 text-center">
        <Link to="/contact" className="btn-pill">Ready to Grow? <ArrowUpRight className="h-4 w-4" /></Link>
      </FadeUp>
    </div>
  </section>
);

export default ProcessSection;
