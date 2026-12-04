import { trustStripLogos } from "@/data/clients";

const ClientLogoStrip = () => {
  const row = [...trustStripLogos, ...trustStripLogos];

  return (
    <section className="overflow-hidden border-y border-border bg-background py-8" aria-label="Our clients">
      <div className="container mb-6 flex items-center gap-5">
        <p className="shrink-0 text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground">Our Portfolio of Success</p>
        <div className="h-px flex-1 bg-border" />
      </div>
      <div className="relative">
        <div data-marquee className="marquee-track flex w-max items-center gap-12 pr-12 md:gap-16 md:pr-16">
          {row.map((client, index) => (
            <img key={`${client.name}-${index}`} src={client.logo} alt={client.name} loading="lazy" className="h-8 w-auto max-w-[150px] object-contain opacity-60 brightness-0 transition-all duration-300 hover:opacity-100 md:h-9" />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
      </div>
    </section>
  );
};

export default ClientLogoStrip;
