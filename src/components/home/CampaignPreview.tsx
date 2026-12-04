import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Handshake, MessagesSquare, Repeat, Search, UserCheck } from "lucide-react";
import { campaignStages, outreachResults } from "@/data/brand";
import { FadeUp } from "@/components/ui/scroll-animation";

const ease = [0.22, 1, 0.36, 1] as const;
const stageIcons = [Search, UserCheck, MessagesSquare, Repeat, Handshake];

const CampaignPreview = () => {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const stage = campaignStages[active];

  return (
    <section aria-labelledby="campaign-preview-title" className="relative z-20 -mt-6 pb-14 md:-mt-8 md:pb-20">
      <div className="container">
        <FadeUp>
          <div className="overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-[var(--shadow-electric)] md:rounded-[2rem]">
            <div className="flex flex-col gap-4 border-b border-border px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-8">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-primary">Targeted outreach</p>
                <h2 id="campaign-preview-title" className="mt-1 text-xl font-bold tracking-tight md:text-2xl">The Right Connections. Measurable Results.</h2>
              </div>
              <span className="inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-secondary-foreground">
                <span className="h-2 w-2 rounded-full bg-accent" /> Real Opportunities
              </span>
            </div>

            <div className="grid grid-cols-5 border-b border-border" role="tablist" aria-label="Outreach stages">
              {campaignStages.map((item, index) => (
                <button
                  key={item.id}
                  id={`campaign-tab-${item.id}`}
                  role="tab"
                  aria-selected={active === index}
                  aria-controls={`campaign-panel-${item.id}`}
                  onClick={() => setActive(index)}
                  className={`relative flex items-center justify-center gap-2 px-2 py-4 text-xs font-bold transition-colors sm:text-sm md:py-5 ${active === index ? "text-primary" : "text-muted-foreground hover:text-foreground"}`}
                >
                  <span className={`grid h-6 w-6 place-items-center rounded-full text-[10px] ${active === index ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>0{index + 1}</span>
                  <span className="hidden lg:inline">{item.nav}</span>
                  {active === index && <motion.span layoutId="campaign-tab-underline" className="absolute inset-x-4 bottom-0 h-0.5 bg-primary" />}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-[0.72fr_1.28fr]">
              <div className="flex flex-col justify-center p-6 md:p-9 lg:p-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={stage.id}
                    id={`campaign-panel-${stage.id}`}
                    role="tabpanel"
                    aria-labelledby={`campaign-tab-${stage.id}`}
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease }}
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">Step {active + 1} of {campaignStages.length}</p>
                    <h3 className="mt-4 text-3xl font-bold leading-[1.05] tracking-[-0.04em] md:text-4xl">{stage.title}</h3>
                    <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">{stage.description}</p>
                    <ul className="mt-6 space-y-3">
                      {stage.tasks.map((task) => (
                        <li key={task} className="flex items-center gap-3 text-sm font-medium">
                          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-primary/10 text-primary"><Check className="h-3 w-3" /></span>
                          {task}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
                <Link to="/contact" className="btn-pill mt-8 w-fit whitespace-nowrap !px-4">Get A Free Quote <ArrowUpRight className="h-4 w-4" /></Link>
              </div>

              <div className="spectrum-band m-3 mt-0 rounded-[1.5rem] p-4 md:m-5 md:ml-0 md:mt-0 md:p-7">
                <div className="spectrum-grain absolute inset-0" aria-hidden="true" />
                <div className="relative flex h-full flex-col justify-between rounded-[1.25rem] border border-primary-foreground/35 bg-card/95 p-4 text-card-foreground shadow-2xl backdrop-blur-md sm:p-6">
                  <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Real Campaigns</p>
                      <p className="mt-1 text-sm font-bold">Real Opportunities</p>
                    </div>
                    <span className="hidden rounded-full bg-secondary px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-secondary-foreground sm:block">Hash Media</span>
                  </div>

                  <div className="relative mt-6 grid grid-cols-5 gap-1 sm:gap-3">
                    <div className="absolute left-[10%] right-[10%] top-5 h-px bg-border" aria-hidden="true" />
                    <motion.div className="absolute left-[10%] top-5 h-px origin-left bg-primary" animate={{ width: `${active * 20}%` }} transition={{ duration: reduce ? 0 : 0.5, ease }} aria-hidden="true" />
                    {campaignStages.map((item, index) => {
                      const Icon = stageIcons[index];
                      const on = index === active;
                      return (
                        <button key={item.id} onClick={() => setActive(index)} aria-label={`Show ${item.nav} stage`} className="relative z-10 text-center">
                          <motion.span animate={{ scale: on && !reduce ? 1.08 : 1 }} className={`mx-auto grid h-10 w-10 place-items-center rounded-full border transition-colors ${index <= active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground"}`}>
                            <Icon className="h-4 w-4" />
                          </motion.span>
                          <span className={`mt-3 block text-[8px] font-bold uppercase leading-tight tracking-wider sm:text-[10px] ${on ? "text-primary" : "text-muted-foreground"}`}>{item.nav}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-7 border-t border-border pt-5">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">Campaign results</p>
                      <span className="text-[10px] text-muted-foreground">3 Month Campaign</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 sm:gap-3">
                      {outreachResults.map((item, index) => (
                        <motion.div key={item.id} animate={{ y: (active === campaignStages.length - 1 || active === index) && !reduce ? -4 : 0 }} className={`rounded-xl border p-2.5 transition-colors sm:p-3 ${active === index || active === campaignStages.length - 1 ? "border-primary bg-primary/5" : "border-border bg-background"}`}>
                          <p className="font-display text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">{item.result.split(" ")[0]}</p>
                          <p className="mt-1 text-[9px] font-bold uppercase leading-snug tracking-wider text-primary sm:text-[10px]">Hot leads</p>
                          <p className="mt-2 hidden text-[10px] leading-snug text-muted-foreground sm:block">{item.label}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button onClick={() => setActive((active + 1) % campaignStages.length)} className="flex w-full items-center justify-center gap-2 border-t border-border py-4 text-xs font-bold text-muted-foreground transition-colors hover:text-primary md:hidden">
              Next stage <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </FadeUp>
      </div>
    </section>
  );
};

export default CampaignPreview;
