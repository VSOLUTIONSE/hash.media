// Verified facts from https://hashmedia.agency and the client-supplied HM-Outreach-Web.pdf.

export const brand = {
  name: "Hash Media",
  tagline: "Turning Clicks into Customers",
  positioning: "Digital Marketing Agency in Sydney",
  email: "hello@hashmedia.agency",
  phoneDisplay: "1300 388 344",
  phoneHref: "tel:1300388344",
  location: "3/478 George St, Sydney NSW 2000, Australia",
  logoSymbol: "https://hashmedia.agency/wp-content/uploads/2023/10/logo-symbol.svg",
  website: "https://hashmedia.agency",
  description:
    "Hash Media is a full digital marketing agency in Sydney. We help Australian businesses grow with expert digital marketing.",
};

export const rotatingWords = ["SEO.", "Ad Campaigns.", "Brand Outreach.", "Performance Marketing."];

// Verified from Hash Media's public Google listing on 20 November 2026.
export const googleReviews = {
  rating: 5,
  reviewCount: 22,
  profileUrl: "https://maps.google.com/?cid=833725440390592406",
};

// Outreach campaign copy from HM-Outreach-Web.pdf, pages 1–2.
export const outreachHero = {
  eyebrow: "Targeted Outreach · Lead Generation · Digital Marketing",
  headline: ["We find your", "next client."],
  description: "You tell us who your ideal client is, and we go out and find them for you!",
};

// Campaign names, results and timeframes from HM-Outreach-Web.pdf, pages 7–9.
export const outreachResults = [
  { id: "plumbing", label: "Commercial Plumbing Company", result: "35 Hot Leads Generated", timeframe: "3 Month Campaign" },
  { id: "roofing", label: "National Roof Inspection Company", result: "42 Hot Leads Generated", timeframe: "3 Month Campaign" },
  { id: "tiling", label: "Professional Pool Tiling Company", result: "28 Hot Leads Generated", timeframe: "3 Month Campaign" },
];

// Client video testimonials published on https://hashmedia.agency (July 2025 uploads).
export const videoTestimonials = [
  { id: "brett", name: "Brett Parker", company: "Northbridge Golf Club", seconds: 45, src: "https://hashmedia.agency/wp-content/uploads/2025/07/HM-Testimonial-Video-Brett.mp4" },
  { id: "rafal", name: "Rafal Bonar", company: "Prime Kitchens & Bathrooms", seconds: 27, src: "https://hashmedia.agency/wp-content/uploads/2025/07/HM-Testimonial-Video-Rafal.mp4" },
  { id: "jackson", name: "Jackson James", company: "Story Roar", seconds: 37, src: "https://hashmedia.agency/wp-content/uploads/2025/07/HM-Testimonial-Video-Jackson.mp4" },
  { id: "diego", name: "Diego", company: "DX Gutter Guard", seconds: 25, src: "https://hashmedia.agency/wp-content/uploads/2025/07/HM-Testimonial-Video-Diego.mp4" },
  { id: "rishi", name: "Rishi", company: "Invest Vise", seconds: 20, src: "https://hashmedia.agency/wp-content/uploads/2025/07/HM-Testimonial-Video-Rishi.mp4" },
];

export const quoteGoals = [
  "I need more revenue for my business",
  "I need more traffic for my website",
  "I need more leads",
  "I want more customers",
  "I need help with brand awareness",
];

export const stats = [
  { value: "100+", label: "Projects Delivered" },
  { value: "5X", label: "Increased Leads" },
  { value: "6X", label: "ROI" },
];

export interface Service {
  title: string;
  description: string;
  highlights: string[];
  sourceUrl: string;
}

// Service names, descriptions and highlights from the live Hash Media homepage.
export const services: Service[] = [
  {
    title: "Search Engine Optimisation",
    description:
      "Search Engine Optimisation is a long-term marketing strategy that aims to improve your website's visibility and organic search results on Google and other global search engines. At Hash Media, we have a team of experienced SEO professionals who can help you achieve better marketing results through organic search.",
    highlights: ["Improve your website's visibility and organic search results", "Google and other global search engines", "A team of experienced SEO professionals"],
    sourceUrl: "https://hashmedia.agency/services/seo-agency-sydney/",
  },
  {
    title: "Branding",
    description:
      "As a branding services agency in Sydney, we understand the importance of having a strong and recognisable brand. We also know that it takes more than just a great logo to build a successful brand. That's why we offer a complete range of branding services, from strategy and identity development to experience design and branding implementation. We work closely with our clients to understand their goals and create branding solutions that are unique, relevant, and impactful.",
    highlights: ["Strategy and identity development", "Experience design and branding implementation", "Branding solutions that are unique, relevant, and impactful"],
    sourceUrl: "https://hashmedia.agency/services/branding-and-advertising-agency-sydney/",
  },
  {
    title: "Digital Marketing",
    description:
      "We help businesses grow online through a combination of SEO, Google AdWords, Social Media Marketing, Content Marketing, Email Marketing and more. As an agency focused on growth, we also create and manage digital marketing campaigns and activities.",
    highlights: ["SEO and Google AdWords", "Social Media Marketing and Content Marketing", "Email Marketing and more"],
    sourceUrl: "https://hashmedia.agency/services/sydney-digital-marketing-agency/",
  },
  {
    title: "Web Design & Development",
    description:
      "Web design is an art that has taken on a whole new level of sophistication in recent years. We offer web design services that are tailored to your specific needs and goals. We'll work with you to create a website that is both visually appealing and easy to use. In addition, we can also help you to incorporate cutting-edge features and functionality into your site. Turn your website into a money making machine!",
    highlights: ["Tailored to your specific needs and goals", "Visually appealing and easy to use", "Cutting-edge features and functionality"],
    sourceUrl: "https://hashmedia.agency/services/web-design-and-development-services/",
  },
  {
    title: "Lead Generation Campaigns",
    description:
      "At Hash Media, we understand that a successful lead generation campaign is the cornerstone of any thriving business. Our proven strategies are designed to help you convert clicks into loyal customers, ensuring your marketing efforts deliver the results you need. Partner with us to run a successful lead generation campaign that drives qualified leads and boosts your bottom line.",
    highlights: ["Convert clicks into loyal customers", "Drives qualified leads", "Boosts your bottom line"],
    sourceUrl: "https://hashmedia.agency/services/lead-generation-services/",
  },
  {
    title: "Content Strategy",
    description:
      "In today's online environment, having a solid content marketing strategy is essential for any business looking to stand out and gain recognition. At Hash Media, we specialise in developing a content strategy that catches attention and gets results, helping you build a content-rich presence that engages and converts your audience. Our approach ensures that every piece of content is crafted with purpose, aligning with your marketing goals and driving measurable outcomes.",
    highlights: ["Catches attention and gets results", "Engages and converts your audience", "Aligning with your marketing goals and driving measurable outcomes"],
    sourceUrl: "https://hashmedia.agency/services/content-strategy/",
  },
];

// Outreach capabilities and process copy from HM-Outreach-Web.pdf, pages 3–5.
export const campaignStages = [
  {
    id: "clients",
    nav: "Ideal Clients",
    title: "We Find Your Ideal Clients",
    description: "Tell us who you want to work with, and we'll identify businesses and decision makers matching your criteria.",
    tasks: ["Highly Targeted Prospecting", "Target specific industries, locations, company sizes and job titles."],
  },
  {
    id: "decision-makers",
    nav: "Decision Makers",
    title: "Access to Decision Makers",
    description: "Our team handles prospect identification and research, so every conversation starts with the right person.",
    tasks: ["Prospect identification", "Research"],
  },
  {
    id: "outreach",
    nav: "Outreach",
    title: "Personalised Outreach",
    description: "We approach prospects with relevant, tailored messages rather than generic sales pitches.",
    tasks: ["We Start Conversations", "Done for You Prospecting"],
  },
  {
    id: "follow-ups",
    nav: "Follow-ups",
    title: "Follow-ups",
    description: "Our objective is to build rapport, generate interest and open doors to new business opportunities.",
    tasks: ["Initial outreach and follow-ups", "Meaningful Conversations"],
  },
  {
    id: "handover",
    nav: "Lead Handover",
    title: "Interested Lead Handover",
    description: "Once a prospect expresses genuine interest, we introduce them to your team to continue the conversation.",
    tasks: ["Consistent Business Development", "Scalable Campaigns", "Expand outreach into additional industries, locations and customer segments as your business grows."],
  },
] as const;

// Outreach copy from HM-Outreach-Web.pdf, pages 3–5.
export const aboutStatement =
  "The Right Prospects. Meaningful Conversations. More Opportunities. We approach prospects with relevant, tailored messages rather than generic sales pitches. Our team handles prospect identification, research, initial outreach and follow-ups. Once a prospect expresses genuine interest, we introduce them to your team to continue the conversation.";

export const faqs = [
  {
    question: "What does Hash Media do?",
    answer:
      "We're a full digital marketing agency in Sydney. Our services cover Search Engine Optimisation, branding, digital marketing, web design and development, lead generation campaigns and content strategy — all focused on turning clicks into customers.",
  },
  {
    question: "How do I get started?",
    answer:
      "Book a free strategy call or request a free quote. Tell us what you need — more revenue, more traffic, more leads, more customers or stronger brand awareness — and we'll come back with a plan. We also offer a free audit that outlines actionable steps to improve your website's performance.",
  },
  {
    question: "Is SEO a quick win?",
    answer:
      "Search Engine Optimisation is a long-term marketing strategy that improves your website's visibility and organic search results on Google and other search engines. That said, clients regularly tell us they see real traction within the first month of working together.",
  },
  {
    question: "Do you only work with Sydney businesses?",
    answer:
      "We're based in Sydney and work with Australian businesses across legal, trades, finance, health, hospitality and home building — as well as clients overseas, such as LivFit, a leading nutritionist in India.",
  },
  {
    question: "How do you measure results?",
    answer:
      "Against the numbers that matter to your business: qualified leads, revenue and return on investment. Our homepage stats — 100+ projects delivered, 5X increased leads and 6X ROI — come from that focus.",
  },
];

// Homepage social proof fallback (real Google reviews captured from the live site).
export const fallbackReviews = [
  {
    id: "rishi",
    name: "Rishi Bajaj",
    role: "Lead generation client",
    rating: 5,
    text: "We've been working together on lead generation, and the results have been awesome. Not only are we getting consistent, high-quality leads, they've really understood the niche we're in and tailored the strategy to suit.",
  },
  {
    id: "barry",
    name: "Barry O'Donoghue",
    role: "SEO & web client",
    rating: 5,
    text: "Hash Media is fantastic. I had tried other web and SEO companies and not had much luck until I found them. I had an ongoing issue with my Google business profile which Gaurav was able to fix in a week. Highly recommend.",
  },
  {
    id: "george",
    name: "George Young",
    role: "Digital marketing client",
    rating: 5,
    text: "Working with Hash Media has been a fantastic experience. Their expertise in digital marketing is evident, as they've helped us grow our audience and improve engagement significantly. The team is responsive, creative, and truly invested in our success.",
  },
  {
    id: "rachel",
    name: "Rachel Young",
    role: "SEO client",
    rating: 5,
    text: "Since engaging their services, my website has seen a significant uptick in organic traffic and keyword rankings. Gaurav and his team provided clear guidance and executed their strategies effectively, keeping me in the loop at every stage.",
  },
  {
    id: "zin",
    name: "Zin Min",
    role: "Website client",
    rating: 5,
    text: "Hash Media has done an outstanding job with our website. Thanks to their expertise, we consistently rank at the top, and it has made a significant impact on our business.",
  },
  {
    id: "glenn",
    name: "Glenn Hanna",
    role: "SEO client",
    rating: 5,
    text: "We have been working with Hash Media for the past 12 months. We could not be happier with the expertise, service and SEO outcomes achieved by Gaurav. Highly recommended.",
  },
] as const;

// The four brand story pillars shown in the About section.
export const aboutPillars = [
  { title: "Creation", text: "Ideas and campaigns built from a blank page around your goals." },
  { title: "Vision", text: "Strategy that sees where the market is moving before it gets there." },
  { title: "Growth", text: "Compounding organic and paid results measured against revenue." },
  { title: "Happiness", text: "A team that loves the work and celebrates the wins with you." },
] as const;
