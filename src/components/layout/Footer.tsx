import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { brand, googleReviews, services } from "@/data/brand";
import logo from "@/assets/hash-media-logo.webp";

const explore = [
  { href: "/portfolio", label: "Our Work" },
  { href: "/#services", label: "Services" },
  { href: "/#about", label: "About" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#0A0E28] text-white">
      <div className="pointer-events-none absolute inset-0 opacity-60 [background:radial-gradient(45%_60%_at_88%_0%,rgba(244,0,126,0.22),transparent_60%),radial-gradient(45%_60%_at_0%_100%,rgba(0,180,255,0.18),transparent_60%)]" />

      <div className="hm-container relative z-10 pt-16 md:pt-20">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1fr_1.1fr]">
          <div>
            <Link to="/" className="flex items-center gap-3" aria-label="Hash Media home">
              <img src={logo} alt="Hash Media" className="h-9 w-auto brightness-0 invert" width={109} height={36} loading="lazy" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">
              Turning clicks into customers through SEO, paid campaigns, brand outreach and performance marketing.
            </p>
            <Link
              to="/contact"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0A0E28] transition-transform duration-300 hover:-translate-y-0.5"
            >
              Start a conversation
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
            </Link>
            <a
              href={googleReviews.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex w-fit items-center gap-2 text-xs font-medium text-white/55 transition-colors hover:text-white"
            >
              {googleReviews.rating.toFixed(1)} rating · {googleReviews.reviewCount} Google reviews
            </a>
          </div>

          <div>
            <h2 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">Explore</h2>
            <nav className="flex flex-col items-start gap-3.5">
              {explore.map((item) => (
                <Link key={item.href} to={item.href} className="text-sm font-medium text-white/75 transition-colors hover:text-white">
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">Services</h2>
            <ul className="flex flex-col gap-3.5 text-sm text-white/70">
              {services.map((service) => (
                <li key={service.title}>
                  <a href={service.sourceUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/45">Connect</h2>
            <div className="flex flex-col gap-4 text-sm text-white/75">
              <a href={`mailto:${brand.email}`} className="flex items-center gap-3 transition-colors hover:text-white">
                <Mail className="h-4 w-4 shrink-0 text-[#00B4FF]" />
                {brand.email}
              </a>
              <a href={brand.phoneHref} className="flex items-center gap-3 transition-colors hover:text-white">
                <Phone className="h-4 w-4 shrink-0 text-[#00B4FF]" />
                {brand.phoneDisplay}
              </a>
              <span className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#00B4FF]" />
                {brand.location}
              </span>
            </div>
          </div>
        </div>

        <div
          className="hm-display select-none pt-10 text-[clamp(4.5rem,16vw,14rem)] leading-[0.8] tracking-[0.01em]"
          aria-hidden="true"
        >
          <span className="hm-footer-word inline-flex items-end">
            <span className="mr-[0.02em]">#</span>
            <span>media</span>
          </span>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/50 md:flex-row">
          <p>© {currentYear} Hash Media. All rights reserved.</p>
          <p className="uppercase tracking-[0.18em]">Turning clicks into customers.</p>
          <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
