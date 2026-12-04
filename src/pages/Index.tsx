import Layout from "@/components/layout/Layout";
import HeroSplit from "@/components/home/HeroSplit";
import LogoMarquee from "@/components/home/LogoMarquee";
import WorkShowcase from "@/components/home/WorkShowcase";
import OutcomesBand from "@/components/home/OutcomesBand";
import ServicesList from "@/components/home/ServicesList";
import AboutBand from "@/components/home/AboutBand";
import VideoRail from "@/components/home/VideoRail";
import ReviewsSection from "@/components/home/ReviewsSection";
import CtaBand from "@/components/home/CtaBand";

const Index = () => {
  return (
    <Layout hasHero>
      <HeroSplit />
      <LogoMarquee />
      <WorkShowcase />
      <OutcomesBand />
      <ServicesList />
      <AboutBand />
      <VideoRail />
      <ReviewsSection />
      <CtaBand />
    </Layout>
  );
};

export default Index;
