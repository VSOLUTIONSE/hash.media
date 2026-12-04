import { useState } from "react";
import { Star } from "lucide-react";
import { googleReviews } from "@/data/brand";
import { useTestimonials } from "@/hooks/useTestimonials";
import { FadeUp, SectionHeader } from "@/components/ui/scroll-animation";
import type { Tables } from "@/integrations/supabase/types";

/* Official multi-colour Google "G" mark — brand logo colours are intentional. */
const GoogleG = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

const Stars = ({ n = 5, size = "h-4 w-4" }: { n?: number; size?: string }) => (
  <div className="flex gap-0.5" aria-label={`${n} out of 5 stars`}>
    {[...Array(5)].map((_, i) => <Star key={i} className={`${size} ${i < n ? "fill-warm text-warm" : "text-muted-foreground/40"}`} />)}
  </div>
);

const ReviewCard = ({ t }: { t: Tables<"testimonials"> }) => {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <figure className="spectrum-border mx-2 flex w-[320px] shrink-0 flex-col p-5 md:w-[380px]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {t.avatar_url && !avatarFailed ? (
            <img
              src={t.avatar_url}
              alt=""
              className="h-11 w-11 shrink-0 rounded-full object-cover"
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setAvatarFailed(true)}
            />
          ) : (
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary to-accent text-base font-bold text-primary-foreground">{t.name.charAt(0).toUpperCase()}</div>
          )}
          <div>
            <figcaption className="font-semibold leading-tight">{t.name}</figcaption>
            <span className="text-xs text-muted-foreground">{t.role_or_company || "Google review"}</span>
          </div>
        </div>
        <GoogleG className="h-6 w-6 shrink-0" />
      </div>
      <div className="mt-4 flex items-center gap-2"><Stars n={t.rating || 5} /><span className="text-xs text-muted-foreground">Verified on Google</span></div>
      <blockquote className="mt-3 line-clamp-5 text-sm leading-relaxed text-foreground/85">{t.testimonial_text}</blockquote>
    </figure>
  );
};

const TestimonialsSection = () => {
  const { data: testimonials, isLoading } = useTestimonials();
  const list = testimonials ?? [];
  const half = Math.ceil(list.length / 2);
  const rows = [list, [...list.slice(half), ...list.slice(0, half)]];

  return (
    <section className="relative overflow-hidden border-t border-border py-14 md:py-20">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[140px]" />
      <div className="container relative">
        <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <SectionHeader>
            <p className="section-kicker text-primary">Spreading The Love</p>
            <h2 className="display-type mt-5 text-[clamp(2.35rem,4.5vw,4.5rem)]">Google <span className="text-spectrum inline-block">Reviews.</span></h2>
          </SectionHeader>
          <FadeUp delay={0.1}>
            <a
              href={googleReviews.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="spectrum-border flex items-center gap-5 p-5 transition-transform duration-300 hover:-translate-y-1"
              aria-label={`Read all ${googleReviews.reviewCount} Hash Media reviews on Google`}
            >
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-foreground"><GoogleG className="h-8 w-8" /></div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Google Reviews</p>
                <div className="mt-1 flex items-center gap-3">
                  <span className="font-display text-4xl font-bold tracking-tight">{googleReviews.rating.toFixed(1)}</span>
                  <Stars n={googleReviews.rating} size="h-5 w-5" />
                </div>
                <p className="mt-1 text-xs text-muted-foreground underline decoration-primary/30 underline-offset-4">{googleReviews.reviewCount} reviews on Google</p>
              </div>
            </a>
          </FadeUp>
        </div>

      </div>

      <div className="relative mt-10 space-y-4 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        {isLoading ? <div className="container"><div className="h-60 animate-pulse rounded-3xl bg-muted" /></div> : rows.map((row, r) => (
          <div key={r} className="flex w-max hover:[animation-play-state:paused]" style={{ animation: `${r ? "review-scroll-rev" : "review-scroll"} ${row.length * 9}s linear infinite` }}>
            {[...row, ...row].map((t, i) => <ReviewCard key={`${t.id}-${i}`} t={t} />)}
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;
