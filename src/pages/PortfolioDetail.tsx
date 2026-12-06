import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { usePortfolioItem } from "@/hooks/usePortfolio";
import { FadeUp } from "@/components/ui/scroll-animation";
import PageHero from "@/components/ui/PageHero";
import { clients } from "@/data/clients";

const PortfolioDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: project, isLoading, error } = usePortfolioItem(slug || "");
  const local = clients.find((c) => c.slug === slug);

  if (isLoading) {
    return <Layout><div className="container py-20"><div className="animate-pulse space-y-8"><div className="h-8 w-32 rounded bg-muted" /><div className="h-12 w-2/3 rounded bg-muted" /><div className="h-72 rounded-3xl bg-muted" /></div></div></Layout>;
  }

  if (error || !project) {
    if (!local) {
      return (
        <Layout>
          <div className="container py-20"><div className="mx-auto max-w-xl text-center"><h1 className="mb-4 text-4xl font-semibold">Client not found</h1><p className="mb-8 text-muted-foreground">This client story may have moved.</p><Link to="/portfolio" className="btn-pill-outline"><ArrowLeft className="h-4 w-4" /> Back to our work</Link></div></div>
        </Layout>
      );
    }

    return (
      <Layout hasHero>
        <PageHero eyebrow={local.services[0] || "Our Work"} title={local.name} description={local.industry}>
          <Link to="/contact" className="btn-pill">Grow your business <ArrowUpRight className="h-4 w-4" /></Link>
        </PageHero>

        <section className="theme-cream py-24 md:py-32">
          <div className="container">
            <FadeUp>
              <div className="portfolio-visual relative flex h-[340px] items-center justify-center overflow-hidden rounded-4xl p-12 md:h-[480px]" data-tone={0}>
                <img src={local.image} alt={`${local.name} project`} className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-ink/40" />
                {local.logo ? <img src={local.logo} alt={`${local.name} logo`} className="relative max-h-40 max-w-[75%] object-contain drop-shadow-2xl" /> : <span className="display-type relative max-w-[90%] text-center text-6xl leading-[0.9] text-primary-foreground md:text-8xl">{local.name}</span>}
              </div>
              <div className="mt-16 grid gap-10 border-t border-border pt-12 lg:grid-cols-[0.7fr_1.3fr]">
                <div>
                  <p className="section-kicker text-primary">Our work together</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Services">
                    {local.services.map((service) => <li key={service} className="rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground">{service}</li>)}
                  </ul>
                  <Link to="/portfolio" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-muted-foreground transition-colors hover:text-primary"><ArrowLeft className="h-4 w-4" /> Back to our work</Link>
                </div>
                <div>
                  <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">Digital marketing built around growth</h2>
                  <p className="mt-6 text-lg leading-relaxed text-muted-foreground">Hash Media helps {local.name} grow through connected digital strategy, search, websites and campaigns — with a focus on qualified leads and measurable outcomes.</p>
                </div>
              </div>
            </FadeUp>
          </div>
        </section>
      </Layout>
    );
  }

  const plainDescription = project.description?.replace(/<[^>]*>/g, "") || "";

  return (
    <Layout hasHero>
      <PageHero eyebrow={project.category || "Our Work"} title={project.title} description={plainDescription}>
        <Link to="/contact" className="btn-pill">Grow your business <ArrowUpRight className="h-4 w-4" /></Link>
      </PageHero>

      <section className="theme-cream py-24 md:py-32">
        <div className="container">
          <FadeUp>
            <div className="portfolio-visual relative flex h-[340px] items-center justify-center overflow-hidden rounded-4xl p-12 md:h-[480px]" data-tone={0}>
              {project.preview_image_2 && <img src={project.preview_image_2} alt={`${project.title} project`} className="absolute inset-0 h-full w-full object-cover" />}
              {project.preview_image_2 && <div className="absolute inset-0 bg-ink/40" />}
              {project.preview_image_1 ? <img src={project.preview_image_1} alt={`${project.title} logo`} className="relative max-h-40 max-w-[75%] object-contain drop-shadow-2xl" /> : <span className="display-type relative text-center text-6xl text-primary-foreground md:text-8xl">{project.title}</span>}
            </div>
            <div className="mt-16 grid gap-10 border-t border-border pt-12 lg:grid-cols-[0.7fr_1.3fr]">
              <div>
                <p className="section-kicker text-primary">Our work together</p>
                <Link to="/portfolio" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-muted-foreground transition-colors hover:text-primary"><ArrowLeft className="h-4 w-4" /> Back to our work</Link>
              </div>
              <div>
                <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">Digital marketing built around growth</h2>
                <p className="mt-6 text-lg leading-relaxed text-muted-foreground">Hash Media helps businesses like {project.title} grow through connected digital strategy, search, websites and campaigns — with a focus on qualified leads and measurable outcomes.</p>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>
    </Layout>
  );
};

export default PortfolioDetail;
