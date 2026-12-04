import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { brand } from "@/data/brand";
import logo from "@/assets/hash-media-logo.webp";

const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/portfolio", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/blog", label: "Journal" },
];

const Wordmark = ({ onClick }: { onClick?: () => void }) => (
  <Link to="/" onClick={onClick} className="group flex items-center gap-3" aria-label="Hash Media home">
    <img src={logo} alt="Hash Media" className="site-logo h-8 w-auto brightness-0 invert md:h-9" width={109} height={36} />
  </Link>
);

const Header = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  const isHome = location.pathname === "/";
  const solid = isScrolled || !isHome;

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > window.innerHeight * 0.7);
      if (y > 200 && y > last + 2) setHidden(true);
      else if (y < last - 2 || y <= 200) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hidden && !isMenuOpen ? "-translate-y-full" : "translate-y-0"
        } ${solid ? "nav-cream" : "nav-on-hero bg-transparent"}`}
      >
        <div className="hm-container flex h-20 items-center justify-between">
          <Wordmark />

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {navLinks.map((link) => {
              const active = link.href.startsWith("/#")
                ? false
                : location.pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`group relative py-2 text-sm font-semibold transition-opacity ${active ? "opacity-100" : "opacity-70 hover:opacity-100"}`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 bottom-0 h-px origin-left bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <a href={brand.phoneHref} className="hidden text-sm font-semibold xl:inline-flex">
              {brand.phoneDisplay}
            </a>
            <Link to="/contact" className="btn-pill hidden !px-6 !py-3 sm:inline-flex">
              Get a quote
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              onClick={() => setIsMenuOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-current/25 px-4 py-2.5 text-xs font-bold uppercase tracking-wider lg:hidden"
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              <Menu className="h-4 w-4" /> Menu
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            className="spectrum-hero fixed inset-0 z-[100] overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="spectrum-grain absolute inset-0" />
            <div className="relative z-10 flex h-full flex-col">
              <div className="hm-container flex h-20 items-center justify-between">
                <Wordmark onClick={() => setIsMenuOpen(false)} />
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground"
                  aria-label="Close menu"
                >
                  Close <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="hm-container flex flex-1 items-center" aria-label="Menu">
                <ul className="w-full">
                  {[{ href: "/", label: "Home" }, ...navLinks, { href: "/contact", label: "Contact" }].map((link, index) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + index * 0.07, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="border-b border-primary-foreground/20"
                    >
                      <Link
                        to={link.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="group flex items-center justify-between py-2.5 text-primary-foreground"
                      >
                        <span className="hm-display text-[clamp(2.4rem,9vw,4.8rem)] transition-transform duration-300 group-hover:translate-x-3">
                          {link.label}
                        </span>
                        <ArrowUpRight className="h-6 w-6 transition-transform duration-300 group-hover:rotate-45" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="hm-container flex flex-col gap-4 pb-8 sm:flex-row sm:items-center sm:justify-between">
                <a href={`mailto:${brand.email}`} className="text-sm text-primary-foreground/70 hover:text-primary-foreground">
                  {brand.email}
                </a>
                <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="btn-pill">
                  Get a quote <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
