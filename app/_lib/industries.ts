/* Industry pages (/industries/[slug]): one entry per market served. The footer's Industries
   column, the sitemap and each page's "Other Industries We Serve" row all read from here. */

export type Industry = {
  slug: string;
  /** Short label for the hero pill and the card eyebrow. */
  category: string;
  /** Page heading and card title. */
  name: string;
  lede: string;
  image: string;
  imageAlt: string;
  /** What we design around: four points. */
  points: string[];
  /** Meta description for search results. */
  description: string;
};

export const INDUSTRIES: Industry[] = [
  {
    slug: "data-centers",
    category: "Mission-Critical",
    name: "Data Centers",
    lede: "Efficiency at partial load, honest redundancy and rack densities that keep climbing.",
    image: "/images/verticals/datacenter-v2.webp",
    imageAlt: "Data center campus, rooftop chillers, fan coil walls and a server hall",
    points: [
      "Energy efficiency at partial load, since most halls rarely run at design capacity",
      "N+1 or 2N redundancy on cooling, matched honestly to the electrical redundancy already committed to",
      "Rising rack density from AI and high-performance computing loads outpacing the original cooling design",
      "Operational cost reduction, PUE improvements that hold up in summer design conditions, not just shoulder-season weather",
    ],
    description: "Data center cooling from AMZ Energy Systems: part-load efficiency, honest N+1 and 2N redundancy and PUE improvements for rising rack densities.",
  },
  {
    slug: "healthcare",
    category: "Healthcare",
    name: "Hospitals",
    lede: "Pressure control, filtration and infection control on floors that can’t shut down.",
    image: "/images/verticals/hospital-v2.webp",
    imageAlt: "Hospital entrance, an air handler lifted by crane, rooftop ductwork and a nurses\u2019 station",
    points: [
      "Positive and negative pressure rooms maintained through equipment staging and phased replacement",
      "Air-change rates and filtration sized to the specific space class, not a single building-wide standard",
      "Pathogen and infection control designed into the air-side, not bolted on afterwards",
      "Zero-downtime phasing, since a hospital floor is rarely a candidate for a shutdown window",
    ],
    description: "Hospital HVAC from AMZ Energy Systems: pressure-controlled rooms, filtration sized to each space class and zero-downtime phased replacement.",
  },
  {
    slug: "high-rise-residential",
    category: "Commercial",
    name: "High-Rise Office & Residential",
    lede: "Central chiller plant, tenant churn, and no tolerance for downtime on occupied floors. Staged replacement without emptying the building.",
    image: "/images/verticals/office-skyline.webp",
    imageAlt: "Philadelphia high-rises at dusk, rooftop mechanical plant, drawings on site and an office floor",
    points: [
      "Heat pump technologies sized for all-electric or hybrid operation as gas-free targets phase in",
      "Radiant heating and cooling panels where duct space or floor-to-floor height won’t allow ductwork",
      "Passive house and high-performance envelope coordination on new construction and deep retrofits",
      "Condenser water system upgrades that keep serving occupied units through a staged replacement",
    ],
    description: "High-rise office and residential HVAC from AMZ Energy Systems: heat pumps, radiant panels and staged plant replacement on occupied floors.",
  },
  {
    slug: "education",
    category: "Education",
    name: "Schools",
    lede: "Healthy air, quiet classrooms and a hard summer-shutdown window.",
    image: "/images/verticals/schools-v2.webp",
    imageAlt: "School campus from above, a rooftop cooling tower, a plant room and a classroom",
    points: [
      "Indoor air quality and ventilation rates tied to measurable student health and academic performance",
      "Noise floors low enough that a unit swap doesn’t become the thing a teacher has to talk over",
      "A hard summer-shutdown window, with every trade sequenced to be done before the first day of school",
      "Public procurement timelines, where COSTARS membership shortens the path from approval to installed",
    ],
    description: "School HVAC from AMZ Energy Systems: healthy ventilation, quiet classrooms, summer-window installs and COSTARS procurement.",
  },
  {
    slug: "industrial-manufacturing",
    category: "Industrial",
    name: "Industrial & Manufacturing",
    lede: "Electrification, high-bay heating and heat recovery, planned around production schedules.",
    image: "/images/verticals/industrial-v2.webp",
    imageAlt: "Manufacturing plant exterior, rooftop air handling, a water-cooled chiller and a production floor",
    points: [
      "Heat pump technology applied to process or space heating where the economics support electrification",
      "Radiant heating solutions for high-bay spaces where forced air wastes energy heating the roof, not the floor",
      "Heat recovery from process exhaust rather than rejecting it and buying the equivalent energy back as heat",
      "Carbon-reduction upgrades phased around production schedules, not around a convenient shutdown that doesn’t exist",
    ],
    description: "Industrial and manufacturing HVAC from AMZ Energy Systems: electrification, radiant high-bay heating and process heat recovery.",
  },
];

export const industryHref = (slug: string) => `/industries/${slug}`;
