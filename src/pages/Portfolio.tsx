import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { usePortfolioList } from "@/hooks/usePortfolio";
import PortfolioCard from "@/components/portfolio/PortfolioCard";
import LoadingSkeleton from "@/components/ui/loading-skeleton";
import { StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";
import TestimonialsSection from "@/components/testimonials/TestimonialsSection";
import VideoTestimonials from "@/components/testimonials/VideoTestimonials";
import ClientLogoStrip from "@/components/ClientLogoStrip";
import PageHero from "@/components/ui/PageHero";
import { clients } from "@/data/clients";

const Portfolio = () => {
  const { data: portfolio, isLoading, error } = usePortfolioList();

  return (
    <Layout hasHero>
      <PageHero eyebrow="Our Work" title={<>Real clients.<br /><span className="text-spectrum">Real growth.</span></>} description="Real Australian businesses. Real digital strategy, SEO, website design and social media work." />
      <ClientLogoStrip />

      <section className="theme-cream py-24 md:py-32">
        <div className="container">
          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">{[...Array(6)].map((_, index) => <LoadingSkeleton key={index} variant="card" />)}</div>
          ) : error ? (
            <div className="py-20 text-center text-destructive"><p>Unable to load client work. Please try again later.</p></div>
          ) : portfolio && portfolio.length > 0 ? (
            <StaggerContainer className="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {portfolio.map((project, index) => <StaggerItem key={project.id} className="h-full"><PortfolioCard project={project} index={index} /></StaggerItem>)}
            </StaggerContainer>
          ) : (
            <StaggerContainer className="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {clients.map((client, index) => (
                <StaggerItem key={client.slug} className="h-full">
                  <Link data-cursor="View" to={`/portfolio/${client.slug}`} className="group block h-full">
                    <div data-tone={index % 3} className="portfolio-visual relative flex h-[290px] items-center justify-center overflow-hidden rounded-3xl p-10 md:h-[340px]">
                      <span className="absolute left-5 top-5 z-10 text-xs font-bold tracking-[0.2em] text-primary-foreground/70">{String(index + 1).padStart(2, "0")}</span>
                      <img src={client.image} alt={`${client.name} project`} className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110" loading="lazy" />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
                      {client.logo ? (
                        <img src={client.logo} alt="" aria-hidden="true" className="absolute bottom-5 left-5 z-10 h-8 w-auto max-w-[150px] object-contain brightness-0 invert md:h-10" />
                      ) : (
                        <span className="absolute bottom-5 left-5 z-10 text-sm font-bold uppercase tracking-[0.16em] text-white">{client.name}</span>
                      )}
                      <div className="absolute bottom-5 right-5 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-primary-foreground text-primary transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">
                        <ArrowUpRight className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="pt-6">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-2xl font-semibold leading-tight text-foreground md:text-3xl">{client.name}</h3>
                        <span className="mt-2 shrink-0 text-[10px] font-bold uppercase tracking-[0.16em] text-primary">{client.services[0]}</span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{client.industry}</p>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerContainer>
          )}
        </div>
      </section>

      <VideoTestimonials />
      <TestimonialsSection />
    </Layout>
  );
};

export default Portfolio;
