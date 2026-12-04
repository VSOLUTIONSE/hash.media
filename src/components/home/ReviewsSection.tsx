import { ArrowUpRight, Star } from "lucide-react";
import { fallbackReviews, googleReviews } from "@/data/brand";
import { FadeUp } from "@/components/ui/scroll-animation";

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

/* Official multi-colour Google "G" mark. */
const GoogleG = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

const ReviewsSection = () => {
  return (
    <section id="reviews" className="relative bg-white py-16 md:py-24">
      <div className="hm-container">
        <FadeUp className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="hm-eyebrow text-[#F4007E]">
              <span className="h-px w-7 bg-[#F4007E]/60" />
              Spreading The Love
            </p>
            <h2 className="hm-display mt-5 max-w-3xl text-[clamp(2.6rem,5.6vw,5.2rem)] text-[#0B1E4D]">
              Loved by Sydney
              <br />
              <span className="hm-spectrum-text">businesses.</span>
            </h2>
          </div>

          <a
            href={googleReviews.profileUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex w-fit items-center gap-4 rounded-2xl border border-[#E1E6EF] bg-[#F6F7FA] px-5 py-4 transition-colors hover:border-[#0B1E4D]"
          >
            <span className="font-display text-5xl leading-none text-[#0B1E4D]">{googleReviews.rating.toFixed(1)}</span>
            <span className="flex flex-col">
              <span className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-[#F4007E] text-[#F4007E]" />
                ))}
              </span>
              <span className="mt-1 text-xs font-medium text-[#5B6478]">
                {googleReviews.reviewCount} reviews on Google
              </span>
            </span>
            <ArrowUpRight className="h-5 w-5 text-[#0B1E4D] transition-transform duration-300 group-hover:rotate-45" />
          </a>
        </FadeUp>

        <div className="relative mt-12 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
          <div
            className="flex w-max hover:[animation-play-state:paused]"
            style={{ animation: "review-scroll 70s linear infinite" }}
          >
            {[...fallbackReviews, ...fallbackReviews].map((review, index) => (
              <figure
                key={`${review.id}-${index}`}
                className="mx-3 flex w-[320px] shrink-0 flex-col rounded-2xl border border-[#E1E6EF] bg-[#F6F7FA] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#0B1E4D]/20 hover:bg-white hover:shadow-[0_26px_50px_-30px_rgba(11,30,77,0.35)] md:w-[380px]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: review.rating }).map((_, starIndex) => (
                      <Star key={starIndex} className="h-3.5 w-3.5 fill-[#F4007E] text-[#F4007E]" />
                    ))}
                  </div>
                  <GoogleG className="h-5 w-5 shrink-0" />
                </div>
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-[#3A4358]">“{review.text}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-[#E1E6EF] pt-5">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[#0B1E4D] text-xs font-semibold text-white">
                    {initials(review.name)}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-[#0B1E4D]">{review.name}</span>
                    <span className="block text-xs text-[#5B6478]">{review.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
