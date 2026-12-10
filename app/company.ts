export const email = "info@rafiki.africa";

export const phones = [
  { label: "+263 242 257 156", href: "tel:+263242257156" },
  { label: "+263 242 257 157", href: "tel:+263242257157" },
] as const;

export const services = [
  {
    id: "personal-finance",
    icon: "wallet",
    title: "Personal finance solutions",
    description: "Financing for education, healthcare, housing and other personal needs.",
    detail: "Talk to us about an immediate expense or a longer-term goal and the financing options available to you.",
  },
  {
    id: "business-growth",
    icon: "growth",
    title: "Business growth loans",
    description: "Working capital and asset financing to help your business expand and operate day to day.",
    detail: "Financing can support expansion, investment in assets and increases in operating capacity.",
  },
  {
    id: "micro-enterprise",
    icon: "plant",
    title: "Micro-enterprise capital",
    description: "Funding for micro-enterprises looking to take their next step.",
    detail: "Tell us what you’re working toward and what kind of capital would help your enterprise move forward.",
  },
  {
    id: "group-banking",
    icon: "people",
    title: "Group banking & village savings",
    description: "Community-based savings and finance for people working toward shared goals.",
    detail: "Our community-based models help groups collaborate and make progress together.",
  },
  {
    id: "savings-planning",
    icon: "planning",
    title: "Savings & financial planning",
    description: "Practical guidance for building savings and planning for future expenses.",
    detail: "We help clients build financial resilience through savings and practical planning for the future.",
  },
] as const;

export const clients = [
  {
    id: "individuals",
    icon: "person",
    image: { src: "/rafiki-individuals.webp", alt: "A woman seated with a laptop and a cup of coffee" },
    label: "Individuals",
    title: "Finance for life’s next step",
    description: "We support individuals at different stages of financial growth, from managing immediate needs to building long-term security. That can include education, healthcare, housing and personal development.",
    solutions: [services[0], services[4]],
  },
  {
    id: "civil-servants",
    icon: "briefcase",
    image: { src: "/rafiki-civil-servants.webp", alt: "Two people discussing something on a laptop" },
    label: "Civil servants",
    title: "Plan around a regular income",
    description: "We tailor financial solutions to the regular incomes and long-term responsibilities of civil servants. Our goal is to help you plan ahead, invest in your priorities and make financial decisions with confidence.",
    solutions: [services[0], services[4]],
  },
  {
    id: "small-businesses",
    icon: "growth",
    image: { src: "/rafiki-businesses.webp", alt: "Two people meeting at a table in a bright office" },
    label: "Small & medium enterprises",
    title: "Build capacity and grow your business",
    description: "We support small and medium enterprises with working capital, asset financing and funding for expansion. Our aim is to help businesses grow, improve productivity and create jobs.",
    solutions: [services[1], services[2]],
  },
] as const;

export const values = [
  { title: "Client first", detail: "Our clients guide every decision. Their success is our success." },
  { title: "Excellence", detail: "We deliver high-quality service and keep improving outcomes for our clients." },
  { title: "Integrity", detail: "We work with honesty, transparency and fairness. Trust underpins our relationships." },
  { title: "Accessibility", detail: "We simplify access to financial services so more people can pursue opportunities." },
  { title: "Partnership", detail: "We build lasting relationships, supporting clients through challenges and celebrating their successes." },
] as const;

export const principles = [
  { title: "Client-centred solutions", detail: "We tailor solutions to each client’s needs and financial goals." },
  { title: "Empowerment", detail: "We provide knowledge, tools and support so clients can make informed financial decisions." },
  { title: "Partnership", detail: "We work alongside clients as they put their plans into practice." },
  { title: "Integrity", detail: "We communicate openly and honestly at every step." },
] as const;

export function enquiryEmail(topic: string) {
  return `mailto:${email}?subject=${encodeURIComponent(topic)}`;
}
