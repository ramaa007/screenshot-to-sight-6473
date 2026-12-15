export type Service = {
  id: string;
  number: string;
  title: string;
  description: string;
  capabilities: ReadonlyArray<string>;
};

export const SERVICES: ReadonlyArray<Service> = [
  {
    id: "web",
    number: "01",
    title: "Website Design & Development",
    description:
      "We create responsive, high-performance websites that communicate business value, build credibility and support customer enquiries.",
    capabilities: [
      "Business Websites",
      "Corporate Websites",
      "Landing Pages",
      "Custom Development",
      "Responsive Experiences",
      "Performance Optimisation",
    ],
  },
  {
    id: "brand",
    number: "02",
    title: "Branding & Visual Identity",
    description:
      "We develop distinctive brand identities and creative assets that bring consistency, character and clarity to your business.",
    capabilities: [
      "Logo Design",
      "Brand Identity",
      "Brand Guidelines",
      "Marketing Creative",
      "Digital Brand Assets",
    ],
  },
  {
    id: "marketing",
    number: "03",
    title: "Digital Marketing",
    description:
      "We develop connected marketing strategies and campaigns designed to reach relevant audiences, encourage engagement and support meaningful business enquiries.",
    capabilities: [
      "Digital Strategy",
      "Lead Generation",
      "Marketing Campaigns",
      "Conversion Funnels",
      "Performance Analysis",
    ],
  },
  {
    id: "social",
    number: "04",
    title: "Social Media Management",
    description:
      "We help businesses maintain a consistent social presence through thoughtful content, creative communication and campaign planning.",
    capabilities: [
      "Content Strategy",
      "Social Media Creative",
      "Campaign Content",
      "Content Planning",
      "Performance Monitoring",
    ],
  },
  {
    id: "seo",
    number: "05",
    title: "SEO & Local SEO",
    description:
      "We improve technical foundations, content relevance and local search presence to help customers discover your business.",
    capabilities: [
      "Technical SEO",
      "On-Page SEO",
      "Local SEO",
      "Google Business Profile",
      "Website Audits",
    ],
  },
  {
    id: "ux",
    number: "06",
    title: "UX/UI Design",
    description:
      "We create intuitive websites and application interfaces that balance visual quality, usability and clear user journeys.",
    capabilities: [
      "Website UI",
      "Mobile App UI",
      "User Experience",
      "Wireframing",
      "Prototyping",
      "Design Systems",
    ],
  },
  {
    id: "software",
    number: "07",
    title: "Custom Software Development",
    description:
      "We develop custom applications, management platforms and connected software solutions designed around real business requirements.",
    capabilities: [
      "Business Applications",
      "Employee Management",
      "Operational Dashboards",
      "Customer Portals",
      "API Integrations",
    ],
  },
  {
    id: "automation",
    number: "08",
    title: "Business Automation",
    description:
      "We develop automation workflows that connect systems, simplify processes and reduce repetitive administrative work.",
    capabilities: [
      "Workflow Automation",
      "SMS Integration",
      "WhatsApp Integration",
      "Automated Invoicing",
      "Customer Follow-Ups",
    ],
  },
];
