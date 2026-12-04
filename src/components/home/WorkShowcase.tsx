import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { clients } from "@/data/clients";
import { FadeUp } from "@/components/ui/scroll-animation";
import WorkCarousel from "@/components/home/WorkCarousel";

const WorkShowcase = () => {
  return (
    <section id="work" className="theme-cream overflow-hidden border-y border-border py-14 md:py-20">
      <div className="container">
        <FadeUp className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="section-kicker text-primary">Selected Work</p>
            <h2 className="display-type mt-5 max-w-4xl text-[clamp(2.75rem,6vw,6rem)]">
              Our portfolio of success.
            </h2>
          </div>
          <Link to="/portfolio" className="btn-pill-outline shrink-0">
            View all work
            <ArrowRight className="h-4 w-4" />
          </Link>
        </FadeUp>
      </div>

      <WorkCarousel clients={clients} />
    </section>
  );
};

export default WorkShowcase;
