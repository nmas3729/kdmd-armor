const whatsappNumber = "27744033929";

export const company = {
  name: "KDMD ARMOR",
  legalName: "KDMD ARMOR (Pty) Ltd",
  siteUrl: "https://www.kdmdarmor.online-web.co.za",
  registration: "5143508",
  tagline: "Your safety is our priority.",
  values: ["Integrity", "Professionalism", "Reliability", "Vigilance"],
  phones: [
    { display: "+27 60 992 4151", href: "tel:+27609924151" },
    { display: "074 403 3929", href: "tel:+27744033929" },
  ],
  whatsappNumber,
  whatsappHref: `https://wa.me/${whatsappNumber}?text=Hello%20KDMD%20ARMOR%2C%20I%27d%20like%20to%20enquire%20about%20your%20security%20services.`,
  emails: [
    { display: "info@kdmdamor.co.za", href: "mailto:info@kdmdamor.co.za" },
    { display: "danielmolausi.kdmd@gmail.com", href: "mailto:danielmolausi.kdmd@gmail.com" },
  ],
  addresses: [
    "4 M'c Gregor Street, Ngema Properties, Westonaria, 1779",
    "Plot 38 Ventersdorp Road, Brandvlei, Randfontein, 1759",
  ],
  areas: ["Randfontein", "Tarlton", "Krugersdorp", "Brandvlei", "Roodepoort", "Magaliesburg"],
} as const;

export const primaryServices = [
  {
    title: "Commercial & Business Security",
    description: "Professional security for shopping malls, offices and industrial facilities.",
  },
  {
    title: "Educational Institution Security",
    description: "Safe, well-managed environments for schools and educational campuses.",
  },
  {
    title: "Residential & Estate Security",
    description: "Security support for complexes, gated communities and residential estates.",
  },
  {
    title: "Agricultural & Farm Protection",
    description: "Specialised security for farms, agricultural operations and rural properties.",
  },
] as const;

export const additionalServices = [
  {
    title: "Static & Manned Guarding",
    description: "Professional guarding for offices, complexes, residential and commercial properties.",
  },
  {
    title: "Mobile Patrols",
    description: "Visible patrols to deter crime and ensure quick response to incidents.",
  },
  {
    title: "Alarm Response & Keyholding",
    description: "Response to alarm activations by trained response teams.",
  },
  {
    title: "Access Control",
    description: "Managing and monitoring entry points so only authorised people get in.",
  },
  {
    title: "Camera & Alarm Installation",
    description: "Electric fencing, CCTV and alarm systems installed and maintained.",
  },
  {
    title: "Event Security",
    description: "Safety and order at events, functions and gatherings.",
  },
  {
    title: "Risk Assessment",
    description: "Identify, analyse, evaluate, control and monitor potential threats.",
  },
  {
    title: "VIP Protection",
    description: "Discreet protection for individuals, executives and high-profile clients.",
  },
] as const;
