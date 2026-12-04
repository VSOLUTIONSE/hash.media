# Project Rules

- Keep verified Hash Media brand facts and page copy in `src/data/brand.ts`; shared client names, industries and logo URLs live in `src/data/clients.ts`, so contact details and service claims stay consistent across pages.
- Portfolio, Journal and testimonial content is served from the Lovable Cloud tables through the existing hooks; preserve public read access and the existing contact-submission function when changing those flows.
- The visual system is light-first with semantic tokens in `src/index.css`; use the magenta primary and violet brand tokens and Poppins for both headings and body rather than introducing hardcoded component colours.
