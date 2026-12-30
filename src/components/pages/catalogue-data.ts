const dir = "/images/primepart/home";

/** Component ranges, as described in the brochure. */
export const catalogue = [
  {
    id: "pumps-motors",
    title: "Pumps & motors",
    image: `${dir}/part-pump-motor.webp`,
    types: ["Gear pumps", "Vane pumps", "Piston pumps", "Variable-displacement pumps", "Hydraulic motors"],
    points: [
      "Fixed and variable displacement options to suit steady or fluctuating loads",
      "Pressure ratings and flow outputs matched to your system's duty cycle",
      "Guidance on pump selection for noise, efficiency, and contamination tolerance",
    ],
  },
  {
    id: "valves",
    title: "Valves",
    image: `${dir}/part-valve-set.webp`,
    types: ["Directional valves", "Pressure valves", "Flow valves", "Solenoid-operated valves", "Cartridge valves"],
    points: [
      "Directional control for actuator sequencing and motion control",
      "Pressure relief and reducing valves for protecting circuits",
      "Cartridge valves for compact manifold designs and easier maintenance",
    ],
  },
  {
    id: "hose-fittings",
    title: "Hose & fittings",
    image: `${dir}/part-hoses.webp`,
    types: ["Hoses", "Fittings", "Quick-release couplings", "Adapters", "Clamps", "Connectors"],
    points: [
      "Hose assemblies rated for pressure, temperature, and fluid type",
      "Fittings and adapters for common thread standards and port types",
      "Quick-release couplings for fast changeover and service access",
    ],
  },
  {
    id: "filtration",
    title: "Filtration",
    image: `${dir}/part-filter-unit.webp`,
    types: ["Filters", "Filter elements", "Oil coolers", "Accumulators", "Reservoirs"],
    points: [
      "Filter elements selected for the contamination level your system requires",
      "Oil coolers to manage fluid temperature under continuous operation",
      "Accumulators and reservoirs to support stable pressure and fluid storage",
    ],
  },
  {
    id: "instruments",
    title: "Instruments",
    image: `${dir}/part-instruments.webp`,
    types: ["Pressure gauges", "Pressure switches", "Transmitters", "Level indicators", "Temperature instruments"],
    points: [
      "Pressure gauges and transmitters for accurate monitoring and diagnostics",
      "Pressure switches for alarm and interlock functions",
      "Level and temperature instruments to support preventive maintenance",
    ],
  },
];
