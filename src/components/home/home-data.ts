const dir = "/images/primepart/home";

export const heroImage = `${dir}/hero-cylinder.webp`;
export const rodImage = `${dir}/piston-rod.webp`;

/** Parts visible in the hero photo; positions are % of the photo itself. */
export const callouts = [
  { label: "Fittings", x: 24.5, y: 47, dx: -7, dy: -15 },
  { label: "Hoses", x: 47, y: 30, dx: 6, dy: -11 },
  { label: "Cylinders", x: 76, y: 56, dx: 5, dy: -12 },
];

/** Phones see only the left third of the photo. */
export const phoneCallouts = [
  { label: "Fittings", x: 24.5, y: 47, dx: 3, dy: -13 },
  { label: "Hoses", x: 33, y: 50, dx: -5, dy: 10 },
];

export const services = [
  {
    id: "service-supply",
    title: "Supply",
    href: "/components",
    text: "We stock a wide range of hydraulic components, organized so that common replacement parts can be dispatched quickly, reducing costly downtime on your production line.",
    points: ["Pumps & motors", "Cylinders & valves", "Hoses, fittings & filters"],
    image: `${dir}/service-supply.webp`,
    alt: "Hydraulic hose coupling fitted to a valve block",
  },
  {
    id: "service-manufacturing",
    title: "Manufacturing",
    href: "/power-packs",
    text: "When standard components do not meet your requirements, we machine, assemble, and test custom hydraulic parts, assemblies, and power packs to your specifications.",
    points: ["Custom power packs", "Manifolds", "Pipe assemblies"],
    image: `${dir}/service-manufacturing.webp`,
    alt: "Milling machine cutting a metal part",
  },
  {
    id: "service-engineering",
    title: "Engineering",
    href: "/engineering",
    text: "Our engineers design complete hydraulic circuits and power units, balancing performance, energy consumption, and long-term reliability.",
    points: ["System design", "Component selection", "Retrofits & upgrades"],
    image: `${dir}/service-engineering.webp`,
    alt: "Pencil resting on a technical drawing",
  },
  {
    id: "service-maintenance",
    title: "Maintenance",
    href: "/service",
    text: "Proactive care keeps hydraulic systems running smoothly, with schedules tailored to your equipment and on-site support when you need it.",
    points: ["Preventive maintenance", "Hose assembly & crimping", "Fluid analysis & diagnostics"],
    image: `${dir}/service-maintenance.webp`,
    alt: "Technician tightening a machine part with a spanner",
  },
];

export const parts = [
  {
    title: "Pumps & motors",
    href: "/components#pumps-motors",
    text: "Gear, vane, piston, and variable-displacement pumps, and hydraulic motors, with pressure ratings and flow outputs matched to your system's duty cycle.",
    image: `${dir}/part-pump-motor.webp`,
  },
  {
    title: "Valves",
    href: "/components#valves",
    text: "Directional, pressure, flow, solenoid-operated, and cartridge valves for motion control, circuit protection, and compact manifold designs.",
    image: `${dir}/part-valve-set.webp`,
  },
  {
    title: "Hose & fittings",
    href: "/components#hose-fittings",
    text: "Hoses, fittings, quick-release couplings, adapters, clamps, and connectors, rated for pressure, temperature, and fluid type.",
    image: `${dir}/part-hoses.webp`,
  },
  {
    title: "Filtration",
    href: "/components#filtration",
    text: "Filters, elements, oil coolers, accumulators, and reservoirs that keep fluid clean, cool, and at stable pressure.",
    image: `${dir}/part-filter-unit.webp`,
  },
  {
    title: "Instruments",
    href: "/components#instruments",
    text: "Pressure gauges, switches, transmitters, level indicators, and temperature instruments for accurate monitoring and diagnostics.",
    image: `${dir}/part-instruments.webp`,
  },
];

export const industries = [
  {
    title: "Manufacturing",
    text: "Components and power packs for presses and production lines, matched to working pressure, flow, and duty cycle.",
    image: `${dir}/industry-manufacturing.webp`,
  },
  {
    title: "Mining",
    text: "Hydraulics selected for mobile machines operating in harsh field conditions.",
    image: `${dir}/industry-mining.webp`,
  },
  {
    title: "Agriculture",
    text: "Pumps, valves, hoses, and fittings for hydraulic equipment working out in the field.",
    image: `${dir}/industry-agriculture.webp`,
  },
  {
    title: "Material handling",
    text: "Supply, repair, and maintenance support for the hydraulic systems behind lifting and handling equipment.",
    image: `${dir}/industry-material-handling.webp`,
  },
  {
    title: "Engineering",
    text: "Circuit design, custom assemblies, and component selection for machine builders and specialized test rigs.",
    image: `${dir}/industry-engineering.webp`,
  },
];

export const brandRows = [
  ["Polyhose", "Super Hoze", "HYLOC", "Gates", "Dowty", "Yuken", "Hydromatik", "Bosch Rexroth", "Polyhydron"],
  ["HAWE Hydraulik", "Hydroline Products", "STAUFF", "HYDAC", "WIKA", "FILTREC", "MP Filtri", "OLAER"],
];
