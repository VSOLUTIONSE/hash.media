// Real Hash Media clients and their real logos, from hashmedia.agency.

const UPLOADS = "https://hashmedia.agency/wp-content/uploads/2025/02";

export interface Client {
  name: string;
  slug: string;
  industry: string;
  services: string[];
  logo: string; // empty string = typographic card
  image: string; // real project screenshot
}

export const clients: Client[] = [
  {
    name: "Meredith Lawyers",
    slug: "meredith-lawyers",
    industry: "Family Lawyers in Sydney",
    services: ["Search Engine Optimisation", "Website Design"],
    logo: `${UPLOADS}/output-onlinepngtools.png`,
    image: "https://hashmedia.agency/wp-content/uploads/2023/10/3.png",
  },
  {
    name: "Ventis Ventilation",
    slug: "ventis-ventilation",
    industry: "Residential Ventilation Company in Sydney",
    services: ["Digital Strategy", "Search Engine Optimisation"],
    logo: `${UPLOADS}/output-onlinepngtools-1.png`,
    image: "https://hashmedia.agency/wp-content/uploads/2023/10/4-1.png",
  },
  {
    name: "Family Home Designers & Builders",
    slug: "family-home-designers-builders",
    industry: "Residential Designers & Builders",
    services: ["Digital Strategy", "Search Engine Optimisation"],
    logo: `${UPLOADS}/output-onlinepngtools-2.png`,
    image: "https://hashmedia.agency/wp-content/uploads/2023/10/4.png",
  },
  {
    name: "FaceGraph",
    slug: "facegraph",
    industry: "Next Generation of Attendance Tracking",
    services: ["Digital Strategy", "Website Design"],
    logo: "",
    image: "https://hashmedia.agency/wp-content/uploads/2023/10/5.png",
  },
  {
    name: "The Franchise Accountant",
    slug: "the-franchise-accountant",
    industry: "Specialist Franchise Accountants",
    services: ["Digital Strategy", "Search Engine Optimisation", "Website Design"],
    logo: `${UPLOADS}/output-onlinepngtools-3.png`,
    image: "https://hashmedia.agency/wp-content/uploads/2023/10/6.png",
  },
  {
    name: "Northbridge Golf Club",
    slug: "northbridge-golf-club",
    industry: "One of the best golf clubs in Sydney",
    services: ["Search Engine Optimisation", "Social Media", "Website Design"],
    logo: `${UPLOADS}/NBGC-White-3.svg`,
    image: "https://hashmedia.agency/wp-content/uploads/2023/10/1.png",
  },
  {
    name: "Pest2Kill",
    slug: "pest2kill",
    industry: "Multi-Award Winning Pest Control Company",
    services: ["Digital Strategy", "Search Engine Optimisation"],
    logo: "",
    image: "https://hashmedia.agency/wp-content/uploads/2023/10/P2K.png",
  },
  {
    name: "LivFit",
    slug: "livfit",
    industry: "Leading Nutritionist in India",
    services: ["Digital Strategy", "Search Engine Optimisation", "Website Design"],
    logo: `${UPLOADS}/livfit-logo-1-1.png`,
    image: "https://hashmedia.agency/wp-content/uploads/2024/05/7.png",
  },
  {
    name: "Freshwater Financial Services",
    slug: "freshwater-financial-services",
    industry: "Mortgage Broker in Sydney",
    services: ["Search Engine Optimisation"],
    logo: `${UPLOADS}/freshwaterfs-logo_white.svg`,
    image: "https://hashmedia.agency/wp-content/uploads/2024/05/9.png",
  },
];

// Additional real client logos shown in the trust strip.
export const extraClientLogos = [
  { name: "Prime Kitchens & Bathrooms", logo: `${UPLOADS}/pkb-logo-white-1.png` },
  { name: "DX Gutter Guard", logo: `${UPLOADS}/untitled-drawing-13-.png` },
  { name: "JET Plumbing", logo: `${UPLOADS}/output-onlinepngtools-8.png` },
  { name: "Artemis Finance", logo: `${UPLOADS}/variationwhitejpg.png` },
  { name: "Spine & Health", logo: `${UPLOADS}/output-onlinepngtools-4.png` },
  { name: "HMD", logo: `${UPLOADS}/output-onlinepngtools-6.png` },
];

export const trustStripLogos = [
  ...clients.filter((c) => c.logo).map((c) => ({ name: c.name, logo: c.logo })),
  ...extraClientLogos,
];
