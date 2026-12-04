import Layout from "@/components/layout/Layout";
import { usePortfolioList } from "@/hooks/usePortfolio";
import PortfolioCard from "@/components/portfolio/PortfolioCard";
import LoadingSkeleton from "@/components/ui/loading-skeleton";
import { StaggerContainer, StaggerItem } from "@/components/ui/scroll-animation";
import TestimonialsSection from "@/components/testimonials/TestimonialsSection";
import VideoTestimonials from "@/components/testimonials/VideoTestimonials";
import ClientLogoStrip from "@/components/ClientLogoStrip";
import PageHero from "@/components/ui/PageHero";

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
          ) : <p className="py-20 text-center text-muted-foreground">Client work is being loaded.</p>}
        </div>
      </section>

      <VideoTestimonials />
      <TestimonialsSection />
    </Layout>
  );
};

export default Portfolio;
