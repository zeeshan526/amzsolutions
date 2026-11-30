/* Charities AMZ supports. The About page shows every one as a logo card; the Social Impact
   page lists the ones with a longer description. Organisations without a logo file show
   their initials instead. */

export type Organization = {
  name: string;
  cause: string;
  href: string;
  logo?: string;
  /** Logo width in px at 140px tall (only for organisations with a logo). */
  logoWidth?: number;
  initials?: string;
  /** What the team does with them, shown on the Social Impact page. */
  text?: string;
};

export const ORGANIZATIONS: Organization[] = [
  {
    name: "Stop Soldiers Suicide",
    cause: "Veteran Suicide Prevention",
    href: "https://stopsoldiersuicide.org/",
    initials: "SSS",
    text: "Veteran suicide prevention, funding and volunteer hours toward a cause with a direct line to the families of the tradespeople we work alongside.",
  },
  {
    name: "My Philly Parks",
    cause: "Parks and Green Space",
    href: "https://myphillypark.org/",
    logo: "/images/organizations/my-philly-parks.png",
    logoWidth: 140,
    text: "Restoration and clean-up days in the city’s public green spaces, the kind of infrastructure an HVAC company doesn’t usually touch but can still show up for.",
  },
  {
    name: "ACCT Philly",
    cause: "Animal Welfare",
    href: "https://acctphilly.org/",
    logo: "/images/organizations/acct-philly.png",
    logoWidth: 294,
    text: "Philadelphia’s animal care and control team: supply drives and shelter visits from the crew, not just a check.",
  },
  {
    name: "Caring for Friends",
    cause: "Food Security",
    href: "https://caringforfriends.org/",
    logo: "/images/organizations/caring-for-friends.png",
    logoWidth: 140,
    text: "Meal preparation and delivery support for homebound seniors across the region we already serve on the job.",
  },
  {
    name: "Habitat Philadelphia",
    cause: "Affordable Housing",
    href: "https://www.habitatphiladelphia.org/",
    initials: "HP",
    text: "Build days alongside Habitat for Humanity’s Philadelphia chapter: the same trades skills, pointed at a family’s first home instead of a plant room.",
  },
  {
    name: "Chester Eastside",
    cause: "Education and Opportunity",
    href: "https://chestereastside.org/",
    logo: "/images/organizations/chester-eastside.png",
    logoWidth: 140,
  },
];
