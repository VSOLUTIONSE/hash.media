import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { faqs } from "@/data/brand";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FadeUp } from "@/components/ui/scroll-animation";

const FaqSection = () => {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative scroll-mt-24 border-t border-border bg-background py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 [background:radial-gradient(45%_60%_at_100%_0%,hsl(var(--primary)/0.10),transparent_65%),radial-gradient(40%_50%_at_0%_100%,hsl(var(--violet)/0.10),transparent_70%)]"
      />

      <div className="hm-container relative z-10 grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
        <FadeUp className="lg:sticky lg:top-28 lg:self-start">
          <p className="section-kicker text-primary">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-primary" />
            FAQ
          </p>
          <h2 id="faq-heading" className="hm-display mt-6 text-[clamp(2.8rem,5vw,4.6rem)]">
            Questions,
            <br />
            <span className="hm-spectrum-text">answered.</span>
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground md:text-base">
            The things clients ask before they start. If yours isn&rsquo;t here, the answer is one conversation away.
          </p>
          <Link
            to="/contact"
            className="group mt-8 inline-flex items-center gap-3 text-sm font-semibold text-foreground transition-colors duration-300 hover:text-primary"
          >
            Talk to us
            <span className="grid h-10 w-10 place-items-center rounded-full border border-border transition-all duration-500 group-hover:rotate-45 group-hover:border-primary group-hover:text-primary">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </FadeUp>

        <FadeUp delay={0.1}>
          <Accordion type="single" collapsible className="border-t border-border">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`item-${index}`}
                className="group relative border-b border-border"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-full w-[2px] origin-top scale-y-0 bg-[linear-gradient(180deg,#FF6A00,#F4007E_45%,#7A3CFF)] transition-transform duration-500 ease-editorial group-data-[state=open]:scale-y-100"
                />

                <AccordionTrigger className="items-start gap-5 py-6 text-left hover:no-underline md:py-7 [&>svg]:hidden">
                  <span className="hm-display mt-1 text-xs tracking-[0.08em] text-muted-foreground/70 transition-colors duration-300 group-hover:text-primary group-data-[state=open]:text-primary md:text-sm">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary group-data-[state=open]:text-foreground md:text-xl">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-foreground transition-all duration-300 group-hover:border-primary group-hover:text-primary group-data-[state=open]:border-primary group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground"
                  >
                    <span className="absolute h-[1.5px] w-3 rounded-full bg-current" />
                    <span className="absolute h-3 w-[1.5px] rounded-full bg-current transition-transform duration-300 group-data-[state=open]:scale-y-0" />
                  </span>
                </AccordionTrigger>

                <AccordionContent className="pb-7 text-sm leading-relaxed text-muted-foreground md:pl-10 md:pr-12 md:text-[15px]">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeUp>
      </div>
    </section>
  );
};

export default FaqSection;
