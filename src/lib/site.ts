export const site = {
  name: "Alexander Bollenbacher Lawn Care",
  shortName: "Bollenbacher Lawn Care",
  phone: "(260) 555-0100", // TODO: real phone number needed — none found on Facebook page or web search
  phoneHref: "tel:+12605550100", // TODO: real phone number needed
  email: "info@bollenbacherlawncare.com", // placeholder — confirm with client
  address: "Fort Wayne, IN", // mobile lawn care, no storefront/street address
  mapsHref: "https://maps.google.com/?q=Fort+Wayne,+IN",
  hours: "Call or text ahead to confirm today's schedule",
  tagline: "Fort Wayne's reliable mow — first cut of the week, every week.",
  serving: "Mowing, edging, trimming & seasonal cleanup across Fort Wayne, IN",
  city: "Fort Wayne",
  region: "Allen County", // broader service region, used in narrative copy
  license: "", // leave blank if not applicable, shows nowhere if empty

  // ── Logo ──────────────────────────────────────────────────────────────
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Reliable Lawn Care · Free Quotes",
  },

  // ── Header green strip ───────────────────────────────────────────────
  headerTag: "First mow of the week — call or text for a free quote",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "Alexander Bollenbacher Lawn Care keeps Fort Wayne yards looking sharp — mowing, edging, trimming and seasonal cleanup for homeowners across the city. Free quotes, no contracts required.",
  footerVisitLine: "Free quotes by call or text",
  footerAreaSuffix: "and surrounding Allen County, Indiana communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Ready for a sharp-looking lawn?",
  ctaHeadingAccent: "Get a free quote today.",
  ctaSub:
    "Call or text and tell us about your yard — we'll get back to you fast with a straightforward price, no obligation.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "wrench" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 👋 Welcome to Alexander Bollenbacher Lawn Care. What can we help with?",
    quick: [
      { key: "quote", label: "🌱 Get a free quote" },
      { key: "schedule", label: "📅 Schedule a mow" },
      { key: "services", label: "✂️ What services do you offer?" },
      { key: "areas", label: "📍 Do you serve my area?" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      quote: "Free quote request",
      schedule: "Schedule a mow",
      services: "Service question",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. What's your address or neighborhood, and how big is the yard?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Alexander Bollenbacher Lawn Care | Mowing & Lawn Service in Fort Wayne, IN",
      description:
        "Alexander Bollenbacher Lawn Care mows, edges, trims and cleans up yards across Fort Wayne, IN. Free quotes, reliable weekly service, no contracts. Call or text today.",
      keywords: [
        "lawn care Fort Wayne IN",
        "lawn mowing Fort Wayne",
        "yard maintenance Fort Wayne Indiana",
        "weekly mowing service Fort Wayne",
        "lawn edging and trimming Fort Wayne",
        "seasonal cleanup Fort Wayne IN",
        "free lawn care quote Fort Wayne",
        "Allen County lawn service",
      ],
    },
    services: {
      title: "Services | Alexander Bollenbacher Lawn Care — Fort Wayne, IN",
      description:
        "Weekly mowing, edging, trimming, seasonal cleanup and fertilization for Fort Wayne, IN yards. Reliable service, free quotes, no contracts.",
    },
    contact: {
      title: "Contact | Alexander Bollenbacher Lawn Care — Fort Wayne, IN",
      description:
        "Call or text Alexander Bollenbacher Lawn Care for a free quote on mowing, edging, trimming and seasonal cleanup in Fort Wayne, IN.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/100081441550781", icon: "facebook" },
  { label: "Google", href: "https://maps.google.com/?q=Fort+Wayne,+IN", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Weekly Mowing",
  "Edging & Trimming",
  "Seasonal Cleanup",
  "Fertilization",
  "One-Time Mow",
  "Something Else",
];
export const contactFormButtonLabel = "Get My Free Quote";

// Green icon strip directly under the hero
export const serviceStrip = [
  { label: "Weekly Mowing", icon: "wrench" },
  { label: "Edging & Trimming", icon: "gauge" },
  { label: "Seasonal Cleanup", icon: "showerhead" },
  { label: "Fertilization", icon: "droplets" },
];

// "Tired of…" pain points
export const painPoints = [
  "A lawn guy who no-shows without a text",
  "Prices that change once the truck's already there",
  "Mowers that scalp the grass or skip the edges",
  "Leaves piling up for weeks every fall",
  "Chasing three different companies for a quote",
  "A yard that looks fine everywhere except yours",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "wrench",
    title: "Reliable, Every Week",
    desc: "Same schedule, same quality cut — we show up when we say we will, week after week.",
  },
  {
    icon: "handshake",
    title: "Free, Honest Quotes",
    desc: "Tell us about your yard and we'll give you a straightforward price — no pressure, no contracts.",
  },
  {
    icon: "store",
    title: "Careful, Detailed Work",
    desc: "Clean lines on the edges, trimmed beds, and clippings cleared — not just a quick pass with the mower.",
  },
  {
    icon: "warehouse",
    title: "Local & Dependable",
    desc: "A Fort Wayne lawn care operation that treats your yard like it's the only one on the route.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "Free quote before any work begins",
  "Consistent weekly mowing on a set schedule",
  "Clean edging and trimming every visit",
  "Seasonal cleanup so your yard never falls behind",
  "Residential lawns of every size, done right",
];

// Honest trust strip
export const trustBadges = [
  "Free Quotes",
  "No Contracts Required",
  "Reliable Weekly Service",
  "Careful, Detailed Work",
  "Residential Lawns",
  "Local & Dependable",
];

// What We Do (image cards)
export const services = [
  {
    title: "Weekly Lawn Mowing",
    desc: "Consistent, on-schedule mowing that keeps your yard looking sharp all season — clippings cleared, no shortcuts.",
    img: "/images/pipes.jpg",
  },
  {
    title: "Edging & Trimming",
    desc: "Crisp edges along driveways and walkways, plus trimming around beds, fences and trees for a finished look.",
    img: "/images/fittings.jpg",
  },
  {
    title: "Seasonal Cleanup",
    desc: "Spring and fall cleanup — leaves cleared, beds tidied, and your yard reset for the season ahead.",
    img: "/images/tools.jpg",
  },
  {
    title: "Fertilization & Lawn Health",
    desc: "Seasonal feeding programs to keep your grass thick, green and better able to crowd out weeds.",
    img: "/images/fixtures.jpg",
  },
  {
    title: "Hedge & Shrub Trimming",
    desc: "Clean, even trims that keep your hedges and shrubs shaped up and looking intentional, not overgrown.",
    img: "/images/repair-plumber.jpg",
  },
  {
    title: "One-Time & Seasonal Mows",
    desc: "Need a single mow before a get-together or listing photos? We handle one-off jobs too, not just weekly routes.",
    img: "/images/faucet.jpg",
  },
];

export const reasons = [
  {
    title: "We Actually Show Up",
    desc: "A set schedule you can count on — no guessing when your lawn's finally getting mowed.",
  },
  {
    title: "Free Quote, No Pressure",
    desc: "Tell us about your yard and get a straightforward price — no contracts, no obligation.",
  },
  {
    title: "Detail-First Mowing",
    desc: "Clean edges, trimmed beds, and cleared clippings — every visit, not just the first one.",
  },
  {
    title: "Local to Fort Wayne",
    desc: "A hometown lawn care operation that knows the neighborhoods and treats every yard with care.",
  },
];

export const steps = [
  {
    title: "Call or Text for a Quote",
    desc: "Tell us your address and a bit about your yard — size, current condition, what you need.",
  },
  {
    title: "We Give You a Straightforward Price",
    desc: "No contracts, no hidden fees — just an honest quote for weekly mowing or a one-time job.",
  },
  {
    title: "We Get You on the Schedule",
    desc: "Pick a day that works and we'll lock in a consistent weekly (or as-needed) visit.",
  },
  {
    title: "Your Lawn Gets the Detail Work",
    desc: "Mowing, edging, trimming and cleanup — done carefully, every single visit.",
  },
  {
    title: "A Yard You're Proud Of",
    desc: "Consistent care that keeps your lawn looking sharp all season long.",
  },
];

// Placeholder testimonials — confirm real reviews with client before publishing
export const testimonials = [
  {
    name: "Megan T.",
    area: "Fort Wayne, IN",
    text: "Placeholder review — confirm with client. Alexander shows up like clockwork every week and the edges always look razor sharp.",
  },
  {
    name: "Derek P.",
    area: "New Haven, IN",
    text: "Placeholder review — confirm with client. Got a fast quote by text and he was out mowing within a few days. Fair price, great work.",
  },
  {
    name: "Ashley W.",
    area: "Huntertown, IN",
    text: "Placeholder review — confirm with client. Our yard was overgrown after a long trip and he had it back in shape in one visit.",
  },
];

export const areas = [
  "Fort Wayne",
  "New Haven",
  "Huntertown",
  "Leo-Cedarville",
  "Grabill",
  "Woodburn",
  "Zanesville",
  "Harlan",
  "Monroeville",
  "Yoder",
  "Hoagland",
  "Arcola",
];

export const faqs = [
  {
    q: "Do you offer free quotes?",
    a: "Yes — call or text us with your address and a bit about your yard, and we'll get back to you with a straightforward price. No obligation.",
  },
  {
    q: "Do I need to sign a contract?",
    a: "No. We work with homeowners on a simple weekly or as-needed basis — no long-term contracts required.",
  },
  {
    q: "What areas do you serve?",
    a: "We serve Fort Wayne, IN and the surrounding Allen County communities. If you're not sure we cover your area, just ask.",
  },
  {
    q: "What's included in a standard mow?",
    a: "Mowing, edging along driveways and walkways, and trimming around beds, fences and trees — clippings cleared when we're done.",
  },
  {
    q: "Do you handle fall and spring cleanup?",
    a: "Yes — seasonal cleanup including leaf removal and bed tidying is available, in addition to regular weekly mowing.",
  },
  {
    q: "How do I get on your weekly schedule?",
    a: "Call or text us, tell us about your yard, and we'll set you up on a consistent weekly visit that fits your schedule.",
  },
  {
    q: "Do you offer fertilization?",
    a: "Yes — seasonal fertilization programs are available to help keep your lawn thick, green and healthier through the season.",
  },
  {
    q: "Can I book a one-time mow instead of weekly service?",
    a: "Absolutely. Whether it's a single cleanup mow or ongoing weekly service, just let us know what you need.",
  },
];

export const gallery = [
  { img: "/images/pipes.jpg", title: "Weekly mowing" },
  { img: "/images/fittings.jpg", title: "Edging & trimming" },
  { img: "/images/tools.jpg", title: "Seasonal cleanup" },
  { img: "/images/fixtures.jpg", title: "Garden bed care" },
  { img: "/images/repair-plumber.jpg", title: "Hedge & shrub trimming" },
  { img: "/images/faucet.jpg", title: "Detail mowing" },
  { img: "/images/commercial.jpg", title: "Landscaped yards" },
  { img: "/images/home.jpg", title: "Every lawn, done right" },
];
