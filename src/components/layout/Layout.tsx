import { ReactNode, useEffect, useRef } from "react";
import { initPageMotion, initSmoothScroll, getLenis } from "@/lib/motion";
import PageLoader from "@/components/motion/PageLoader";
import { useLocation } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import Header from "./Header";
import Footer from "./Footer";
import FaqSection from "./FaqSection";
import { Agentation } from "agentation";

interface LayoutProps {
  children: ReactNode;
  hasHero?: boolean;
}

const Layout = ({ children, hasHero = false }: LayoutProps) => {
  const { hash, pathname } = useLocation();
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, mass: 0.25 });

  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const a = initSmoothScroll();
    return () => { a(); };
  }, []);
  useEffect(() => {
    if (!mainRef.current) return;
    let cleanup = () => {};
    const id = requestAnimationFrame(() => { if (mainRef.current) cleanup = initPageMotion(mainRef.current); });
    return () => { cancelAnimationFrame(id); cleanup(); };
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        const l = getLenis();
        if (l) l.scrollTo(element as HTMLElement, { offset: -80 });
        else element.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
        return;
      }
    }
    getLenis()?.scrollTo(0, { immediate: true });
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [hash, pathname, reduceMotion]);

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <motion.div className="scroll-progress fixed inset-x-0 top-0 z-[120] h-1" style={{ scaleX }} aria-hidden="true" />
      <PageLoader />
      <Header />
      <main ref={mainRef} className={`flex-1 ${hasHero ? "" : "pt-20 md:pt-24"}`}>{children}</main>
      {pathname !== "/contact" && <FaqSection />}
      <Footer />
      {import.meta.env.DEV && <Agentation />}
    </div>
  );
};

export default Layout;
