import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Layout from "@/components/layout/Layout";
import AnimatedMesh from "@/components/ui/AnimatedMesh";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout hasHero>
      <section className="relative flex min-h-[80vh] items-center overflow-hidden">
        <AnimatedMesh />
        <div className="container relative z-10 py-32 text-center text-primary-foreground">
          <p className="section-kicker">Wrong turn</p>
          <h1 className="display-type mt-8 text-[clamp(7rem,24vw,20rem)]">404</h1>
          <p className="mx-auto mt-6 max-w-md text-lg text-primary-foreground/75">This page has moved on. Let's get you back to something useful.</p>
          <Link to="/" className="btn-pill mt-9"><ArrowLeft className="h-4 w-4" /> Return home</Link>
        </div>
      </section>
    </Layout>
  );
};

export default NotFound;
