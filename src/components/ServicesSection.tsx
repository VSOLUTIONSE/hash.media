import { useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { services, type Service } from "@/data/brand";

const ease = [0.22, 1, 0.36, 1] as const;

const ServiceVisual = ({ service }: { service: Service }) => (
  <div className="relative min-h-[250px] overflow-hidden rounded-3xl bg-secondary p-5 sm:p-7">
    <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-accent/20 blur-3xl" />
    <div className="relative flex items-center justify-between gap-4 border-b border-border pb-4">
      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-primary">Hash Media</p>
      <p className="text-right text-[10px] font-semibold text-muted-foreground">Turning Clicks into Customers</p>
    </div>
    <div className="relative mt-4 space-y-3">
      {service.highlights.map((item, index) => (
        <motion.div key={item} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.08, duration: 0.45, ease }} className="flex items-center gap-3 rounded-2xl border border-border bg-card/90 p-4">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/10 text-primary"><Check className="h-3.5 w-3.5" /></span>
          <span className="text-xs font-semibold leading-relaxed sm:text-sm">{item}</span>
        </motion.div>
      ))}
    </div>
  </div>
);

const ServicesSection = () => {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const service = services[active];
  const panelId = "services-panel";

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % services.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + services.length) % services.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = services.length - 1;
    else return;

    event.preventDefault();
    setActive(next);
    document.getElementById(`service-tab-${next}`)?.focus();
  };

  return (
    <section id="services" className="scroll-mt-20 py-14 md:py-20">
      <div className="container">
        <div className="max-w-5xl pb-8 md:pb-10">
          <p className="section-kicker text-accent">Our Australian Digital Marketing Services</p>
          <h2 className="display-type mt-5 text-[clamp(2.5rem,5.5vw,5.5rem)]">Helping grow our clients' business <span className="text-spectrum">is our business.</span></h2>
        </div>

        <div className="overflow-hidden rounded-[1.75rem] border border-border bg-card md:grid md:grid-cols-[0.38fr_0.62fr]">
          <div className="border-b border-border md:border-b-0 md:border-r" role="tablist" aria-label="Hash Media services" aria-orientation="vertical">
            {services.map((item, index) => {
              const on = index === active;
              return (
                <button
                  key={item.title}
                  id={`service-tab-${index}`}
                  role="tab"
                  aria-selected={on}
                  aria-controls={panelId}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                  className={`group relative flex w-full items-center gap-4 border-b border-border px-5 py-5 text-left last:border-b-0 transition-colors md:px-7 ${on ? "bg-secondary" : "bg-card hover:bg-muted/50"}`}
                >
                  {on && <motion.span layoutId="service-active" className="absolute inset-y-0 left-0 w-1 bg-primary" />}
                  <span className={`text-[10px] font-bold tracking-[0.18em] ${on ? "text-primary" : "text-muted-foreground"}`}>0{index + 1}</span>
                  <span className={`flex-1 text-base font-bold leading-snug tracking-tight md:text-lg ${on ? "text-foreground" : "text-muted-foreground"}`}>{item.title}</span>
                  <ChevronRight className={`h-4 w-4 shrink-0 transition-transform ${on ? "translate-x-1 text-primary" : "text-muted-foreground"}`} />
                </button>
              );
            })}
          </div>

          <div className="p-5 md:p-8 lg:p-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={service.title}
                id={panelId}
                role="tabpanel"
                aria-labelledby={`service-tab-${active}`}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease }}
              >
                <h3 className="text-2xl font-bold leading-tight tracking-tight md:text-3xl">{service.title}</h3>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                <a href={service.sourceUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-electric">Explore service <ArrowUpRight className="h-4 w-4" /></a>
                <div className="mt-7"><ServiceVisual service={service} /></div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
