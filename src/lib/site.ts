// Single source of truth for public-site facts, service copy and SEO.

// apex northflow.in 308-redirects here, so canonicals must use www.
export const SITE_URL = "https://www.northflow.in";
export const EMAIL = "northflow.work@gmail.com";

// TODO(ravi): add the business number for calls + WhatsApp, digits only with country code, e.g. "919876543210".
// While empty, every call/WhatsApp link and the JSON-LD telephone stay hidden.
export const PHONE = "";
export const phoneHref = PHONE ? `tel:+${PHONE}` : "";
export const whatsappHref = PHONE ? `https://wa.me/${PHONE}` : "";

// Dr. Namita Grover's permission to feature her site is pending. Set
// NEXT_PUBLIC_SHOW_GROVER_CASE_STUDY=true in Vercel only after she says yes.
export const SHOW_GROVER_CASE_STUDY = process.env.NEXT_PUBLIC_SHOW_GROVER_CASE_STUDY === "true";

export const AREAS = ["Chandigarh", "Mohali", "Panchkula"];

export type Service = {
  slug: string;
  short: string;
  name: string;
  accent: "lime" | "orange" | "ink";
  title: string;
  description: string;
  h1: string;
  intro: string;
  tags: string[];
  blocks: Array<{ title: string; items: string[] }>;
  fit: string[];
  faqs: Array<[string, string]>;
};

export const services: Service[] = [
  {
    slug: "web-development",
    short: "Websites & local SEO",
    name: "Website development and local SEO",
    accent: "lime",
    title: "Website Developer in Chandigarh | Websites & Local SEO",
    description:
      "NorthFlow designs and builds fast business websites in Chandigarh, Mohali and Panchkula, then sets up Google Business Profile, Search Console, GA4 and monthly local SEO.",
    h1: "Websites that load fast and get found locally.",
    intro:
      "We design, build and launch your business website, then do the search work most developers skip: Google Business Profile, Search Console, GA4 and ongoing local SEO for Chandigarh, Mohali, Panchkula and the rest of India.",
    tags: ["Business sites", "Google Business Profile", "Search Console & GA4", "Monthly SEO"],
    blocks: [
      { title: "Design & build", items: ["Custom design, no page-builder templates", "Mobile-first and fast on 4G", "Service, location and FAQ pages", "Enquiry, call and WhatsApp actions"] },
      { title: "Technical SEO", items: ["Clean titles, descriptions and headings", "Schema markup (JSON-LD)", "Sitemap, robots and canonical setup", "Core Web Vitals checks"] },
      { title: "Local visibility", items: ["Google Business Profile setup and clean-up", "Search Console and GA4 tracking", "Local keyword and page planning", "Monthly SEO and content updates"] },
    ],
    fit: ["Doctors, clinics and consultants", "Local service businesses", "Founders who need a credible first site", "Companies replacing a slow or outdated site"],
    faqs: [
      ["How long does a business website take?", "Most business websites go live in 2 to 4 weeks, depending on the number of pages and how quickly content and approvals come in."],
      ["Do you set up Google Business Profile?", "Yes. We create or clean up the profile, choose categories, add services and service areas, and connect it to your website."],
      ["Will I be able to edit the site myself?", "Yes, if you want to. We can add simple editing for text and images, or handle updates for you on a monthly plan."],
      ["Do you only work with businesses in Chandigarh?", "No. We are based in the Chandigarh tricity and work with clients across India and abroad, fully remotely when needed."],
      ["What does monthly SEO include?", "Search Console and GA4 review, fixes for technical issues, new or improved pages for the searches you want to win, and Google Business Profile updates."],
    ],
  },
  {
    slug: "app-development",
    short: "Custom web & mobile apps",
    name: "Custom web and mobile app development",
    accent: "orange",
    title: "App Development Company in Mohali | Custom Web & Mobile Apps",
    description:
      "Custom web and mobile apps from NorthFlow, serving Mohali, Chandigarh and India: backend, database, admin panels, booking systems, CRMs, dashboards, portals and automation.",
    h1: "Custom apps, built end to end.",
    intro:
      "Booking systems, CRMs, dashboards, client portals and full mobile apps, with the backend, database and admin panel included. We also automate the busywork around them: lead capture, follow-ups and reports.",
    tags: ["Backend & database", "Admin panels", "Booking systems", "Dashboards & portals"],
    blocks: [
      { title: "Product build", items: ["Web apps and cross-platform mobile apps", "Backend, APIs and database design", "Login, roles and admin panels", "Payments, bookings and notifications"] },
      { title: "CRM & dashboards", items: ["Lead pipelines and follow-up tracking", "Custom business dashboards", "Reports your team actually opens", "Data from your existing tools in one place"] },
      { title: "Automation", items: ["Lead capture to CRM, automatically", "Email and WhatsApp follow-ups", "Calendar and booking integrations", "Workflow automation between tools"] },
    ],
    fit: ["Clinics and service businesses with manual bookings", "Startups building a first version (MVP)", "Teams living in spreadsheets", "Companies that need an internal tool"],
    faqs: [
      ["Do you build both web and mobile apps?", "Yes. We build web apps and cross-platform mobile apps for Android and iOS, with a shared backend and admin panel."],
      ["Can you build a CRM or booking system for my business?", "Yes. Custom CRMs, booking flows and dashboards are a core part of what we build, shaped around how your team already works."],
      ["Who owns the code?", "You do. The code, database and accounts are handed over to you, and we can stay on for support if you want."],
      ["Can you connect the app to tools we already use?", "Usually, yes. Google Calendar, WhatsApp, email, payment gateways and most tools with an API can be connected."],
      ["How do you price app projects?", "After a short discovery call we send a fixed scope and quote. Larger products are split into milestones."],
    ],
  },
  {
    slug: "ai-solutions",
    short: "AI solutions",
    name: "AI chatbot and automation development",
    accent: "ink",
    title: "AI Chatbot Development India | Website & WhatsApp AI",
    description:
      "AI chatbot development in India for websites and WhatsApp, plus document and workflow automation and AI features added to your existing apps. Based in Chandigarh.",
    h1: "AI that answers, sorts and saves hours.",
    intro:
      "Chatbots for your website and WhatsApp that answer from your own information, document and workflow automation that removes copy-paste work, and AI features added to the apps you already run.",
    tags: ["Website chatbots", "WhatsApp AI", "Document automation", "AI in your app"],
    blocks: [
      { title: "AI chatbots", items: ["Website chat trained on your content", "WhatsApp assistants for enquiries and bookings", "Hand-off to a human when needed", "Lead capture straight into your CRM"] },
      { title: "Automation", items: ["Read and sort documents, forms and emails", "Generate reports, summaries and drafts", "Connect steps across your tools", "Clear logs of what the AI did"] },
      { title: "AI features", items: ["Search and Q&A over your data", "Smart forms and classification", "Summaries inside your dashboard", "Privacy and cost limits built in"] },
    ],
    fit: ["Businesses answering the same questions all day", "Teams buried in documents or data entry", "Products that need an AI feature", "Founders testing an AI idea quickly"],
    faqs: [
      ["Can you build a WhatsApp chatbot for my business?", "Yes. We build WhatsApp assistants that answer common questions, collect details and book appointments, with a hand-off to your team."],
      ["Will the chatbot make things up?", "We limit it to your approved information, test it on real questions and route anything it is unsure about to a person."],
      ["Can you add AI to an app we already have?", "Yes. We review your current stack and add features like search, summaries or classification without rebuilding the app."],
      ["Is our data safe?", "We keep data in your own accounts where possible, send only what the task needs to the AI provider, and agree on retention up front."],
      ["What does an AI project cost to run?", "Running costs depend on usage. We estimate them before building and add limits so there are no surprise bills."],
    ],
  },
  {
    slug: "hire-developer",
    short: "Dedicated developer",
    name: "Dedicated developer and project takeover",
    accent: "lime",
    title: "Hire a Dedicated Developer | Project Takeover & Code Audits",
    description:
      "Hire NorthFlow as your on-demand developer team: a monthly retainer, takeover of stuck projects, code audits, and speed and security fixes for websites and apps across India.",
    h1: "Your developer team, on demand.",
    intro:
      "Need steady development without hiring, or a project another team left half done? We join on a monthly retainer, audit the code, fix what is slow or unsafe, and get the product shipped.",
    tags: ["Monthly retainer", "Project takeover", "Code audits", "Speed & security"],
    blocks: [
      { title: "Monthly retainer", items: ["A set number of development hours each month", "One point of contact and weekly updates", "New features, fixes and maintenance", "Pause or change scope month to month"] },
      { title: "Project takeover", items: ["Pick up stuck or abandoned projects", "Get access, backups and hosting under control", "Finish the missing features", "Document what was found and fixed"] },
      { title: "Audit & fix", items: ["Code and architecture review", "Speed and Core Web Vitals fixes", "Security and dependency updates", "A written report with priorities"] },
    ],
    fit: ["Agencies needing extra hands", "Founders whose developer disappeared", "Teams with a slow or insecure app", "Businesses that need ongoing updates"],
    faqs: [
      ["Can you take over a project another developer started?", "Yes. We start with an audit to understand the code and its risks, then give you a clear plan to finish or fix it."],
      ["How does the monthly retainer work?", "You get a fixed block of development time each month, a shared task list and regular updates. Scope can change month to month."],
      ["What does a code audit include?", "A review of structure, security, performance and dependencies, with a written report that lists what to fix first."],
      ["Which technologies do you work with?", "Mainly JavaScript and TypeScript: React, Next.js, Node.js, Astro and common databases. Ask about anything else."],
      ["Do you work with agencies as a white-label team?", "Yes. We can work under your brand and process for your clients."],
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug)!;

export const homeFaqs: Array<[string, string]> = [
  ["What does NorthFlow do?", "We design, build and run websites, custom apps and AI tools for individuals and companies, and can act as your on-demand developer team."],
  ["Where are you based?", "In the Chandigarh tricity, serving Chandigarh, Mohali and Panchkula in person and clients across India and abroad remotely."],
  ["Can I start small?", "Yes. Many clients start with a website or one automation and add apps, dashboards or AI later."],
  ["Do you provide support after launch?", "Yes. Monthly plans cover updates, SEO, fixes and new features, or you can take full ownership of the code."],
  ["How do we get started?", "Book a free call. We will look at what you need, suggest the right first step and send a clear quote."],
];

export const faqSchema = (faqs: Array<[string, string]>) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#org`,
  name: "NorthFlow",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  image: `${SITE_URL}/opengraph-image`,
  description:
    "NorthFlow designs, builds and runs websites, custom web and mobile apps and AI tools for individuals and companies, and works as an on-demand developer team.",
  email: EMAIL,
  ...(PHONE ? { telephone: `+${PHONE}` } : {}),
  areaServed: [
    ...AREAS.map((name) => ({ "@type": "City", name })),
    { "@type": "Country", name: "India" },
  ],
  knowsAbout: ["Website development", "Local SEO", "Web app development", "Mobile app development", "AI chatbots", "Workflow automation"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "NorthFlow services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, url: `${SITE_URL}/${s.slug}` },
    })),
  },
};
