const dir = "/images/primepart/about";

export type Scene = {
  kicker: string;
  title: string[];
  /** Dark foreground with a transparent opening. */
  frame: string;
  /** What the visitor sees through the opening. */
  backdrop: string;
  /** object-position for the backdrop. */
  focus: string;
  cta: { label: string; href: string };
};

export const scenes: Scene[] = [
  {
    kicker: "Your trusted",
    title: ["Hydraulic", "Partner"],
    frame: `${dir}/frame-pipe-navy.webp`,
    backdrop: `${dir}/scene-hall-navy.webp`,
    focus: "50% 50%",
    cta: { label: "Our story", href: "#story" },
  },
  {
    kicker: "First, we",
    title: ["Understand"],
    frame: `${dir}/frame-port-navy.webp`,
    backdrop: `${dir}/scene-gauges-navy.webp`,
    focus: "50% 40%",
    cta: { label: "Our approach", href: "#approach" },
  },
  {
    kicker: "Then, we",
    title: ["Recommend"],
    frame: `${dir}/frame-pipeline-navy.webp`,
    backdrop: `${dir}/scene-machine-navy.webp`,
    focus: "50% 50%",
    cta: { label: "Our approach", href: "#approach" },
  },
  {
    kicker: "Always, we",
    title: ["Support"],
    frame: `${dir}/frame-coil-navy.webp`,
    backdrop: `${dir}/scene-workshop-navy.webp`,
    focus: "68% 50%",
    cta: { label: "Talk to us", href: "#talk" },
  },
];

export const story = [
  "PRIMEPART INDUSTRIES Pvt Ltd provides hydraulic products, engineering services, and maintenance support to manufacturing and engineering industries. Our work begins with a clear understanding of how hydraulic systems are used on your production floor, whether they power presses, material handling equipment, mobile machinery, or specialized test rigs.",
  "From sourcing individual components to manufacturing custom power packs, designing systems, and supporting repairs, we bring practical, application-oriented solutions together under one roof. Our team focuses on reducing downtime, improving system efficiency, and making sure every component we supply or build fits the real operating conditions of your application.",
  "Whether you need a single replacement valve, a complete hydraulic power unit for a new machine, or ongoing maintenance support for an existing installation, we approach each requirement with the same attention to detail.",
];

export const storyImages = {
  main: { src: `${dir}/story-technician.webp`, alt: "Technician in a hard hat checking hydraulic pipework" },
  top: { src: `${dir}/story-cylinders.webp`, alt: "Hydraulic cylinders stacked on a workshop shelf" },
  bottom: { src: `${dir}/story-pumps.webp`, alt: "Hydraulic pumps lined up on a workbench" },
};

export type Step = {
  title: string;
  lead: string;
  body?: string;
  points?: string[];
};

export const steps: Step[] = [
  {
    title: "Understand",
    lead: "Listen to customer requirements and assess the application, including operating pressure, flow rates, duty cycle, environmental conditions, and any space or mounting constraints that shape the final design.",
    body: "We ask the questions that matter early, so that the solution we recommend is right the first time.",
  },
  {
    title: "Recommend",
    lead: "Select suitable products and cost-effective engineering options, comparing standard components against custom solutions to find the best balance of performance, lead time, and total cost of ownership.",
    points: [
      "Standard catalog components for fast delivery",
      "Custom power packs and manifolds built to specification",
      "Retrofit and upgrade options for existing equipment",
    ],
  },
  {
    title: "Support",
    lead: "Source reliably, respond to technical needs, and build long-term relationships through consistent communication and responsive service.",
    body: "After installation, we remain available for troubleshooting, preventive maintenance planning, spare parts recommendations, and performance reviews to keep your hydraulic systems running at their best.",
  },
];

export const capabilities = [
  {
    title: "Supply",
    text: "Pumps, motors, cylinders, valves, hoses, fittings, filters, and reservoirs, with common replacement parts dispatched quickly.",
    image: `${dir}/cap-supply.webp`,
  },
  {
    title: "Manufacturing",
    text: "Custom hydraulic parts and assemblies, machined, assembled, and tested to match your specifications.",
    image: `${dir}/cap-manufacturing.webp`,
  },
  {
    title: "Engineering",
    text: "Complete hydraulic circuits and power units designed around your load profile, duty cycle, and efficiency targets.",
    image: `${dir}/cap-engineering.webp`,
  },
  {
    title: "Service",
    text: "Preventive maintenance, fluid analysis, hose and seal replacement, troubleshooting, and diagnostics.",
    image: `${dir}/cap-service.webp`,
  },
];

export const ctaImage = `${dir}/cta-team.webp`;
