// Single source of truth for CV content rendered on the site.
// Dates confirmed by Thomas, Sep 2026. Edit here — every section reads from this file.

export interface Role {
  title: string;
  org: string;
  from: string;
  to: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export const ROLES: Role[] = [
  {
    title: "Threat & Vulnerability Specialist",
    org: "University of Glasgow",
    from: "2025",
    to: "Present",
    current: true,
    summary:
      "Identify and remediate vulnerabilities across the university's digital estate, and automate the security processes around them.",
    highlights: [
      "Run vulnerability management across the estate with Rapid7, Tenable and Nmap",
      "Automate security workflows in Python, PowerShell and Bash to cut manual effort",
      "Maintain secure servers and services underpinning the team's tooling",
      "Promoted into the role within months of joining as a Systems Analyst",
    ],
    stack: ["Rapid7", "Tenable", "Nmap", "Defender", "Python", "PowerShell", "Bash"],
  },
  {
    title: "Systems Analyst",
    org: "University of Glasgow",
    from: "2024",
    to: "2025",
    summary:
      "Led process improvement for the team while supporting estate-wide endpoint and identity projects.",
    highlights: [
      "Became the top ticket closer within weeks of joining",
      "Authored the team knowledge base and led on process improvement",
      "Supported the university-wide migration to Windows 11",
      "Recognised in numerous research papers for contributions in IT",
    ],
    stack: ["Intune", "Active Directory", "SCCM", "JAMF", "Defender", "Windows", "Linux", "macOS"],
  },
  {
    title: "NOC Network Analyst",
    org: "Sword Ping Network Solutions",
    from: "2023",
    to: "2024",
    summary:
      "First IT role. Monitored and troubleshot multi-vendor client networks, and automated the repetitive parts of the job.",
    highlights: [
      "Ranked among the top three analysts in ticket closures within the first year",
      "Built automation tooling in Python and authored the team knowledge base",
      "Trusted with major incident management for a client-focused, calm approach",
    ],
    stack: ["SolarWinds", "Cisco", "Juniper", "Fortinet", "Meraki", "Palo Alto", "Python"],
  },
  {
    title: "Sales & Team Lead",
    org: "Currys PC World",
    from: "2019",
    to: "2023",
    summary:
      "Worked through university, translating complex technical concepts into plain, customer-focused advice.",
    highlights: [
      "Colleague of the Year within the first six months",
      "One of the top salespeople nationwide",
      "Trained new staff and took on team lead duties, including running the store in the absence of senior staff",
    ],
    stack: [],
  },
];

export interface SkillGroup {
  label: string;
  items: string[];
  /** Tools used daily. Every entry here is a claim to defend in a room. */
  core?: string[];
}

export const SKILLS: SkillGroup[] = [
  {
    label: "Threat & Vulnerability",
    items: [
      "Tenable", "Nmap", "MS Defender / Sentinel", "Kali Linux", "Nuclei",
      "ELK / Elastic Kibana", "Shodan", "Rapid7", "Penetration testing",
      "Vulnerability assessment",
    ],
    core: [
      "Tenable", "Nmap", "MS Defender / Sentinel", "Kali Linux", "Nuclei",
      "ELK / Elastic Kibana",
    ],
  },
  {
    label: "Endpoint & Identity",
    items: [
      "Intune", "Active Directory", "SCCM", "JAMF", "Windows 11 migration",
      "Azure Roles", "Azure Groups", "Snow",
    ],
    core: [
      "Azure Roles", "Azure Groups",
    ],
  },
  {
    label: "Networking",
    items: [
      "ELK / Elastic Kibana", "Cisco", "Cisco FTD", "Palo Alto", "SolarWinds",
      "Meraki", "DNS", "DHCP", "VPN",
    ],
    core: [
      "ELK / Elastic Kibana",
    ],
  },
  {
    label: "Automation & Code",
    items: [
      "Python", "PowerShell", "Bash", "JavaScript", "SQL", "PostgreSQL", "Java",
      "Power Automate", "n8n", "Cron", "Power BI",
    ],
    core: [
      "Python", "PowerShell", "Bash", "PostgreSQL", "Power Automate", "Cron",
      "Power BI",
    ],
  },
  {
    label: "Platforms",
    items: [
      "Linux (Ubuntu, RedHat, Oracle, Kali)", "Windows Server", "macOS", "Docker",
      "Nginx", "Azure", "Microsoft 365",
    ],
    core: [
      "Linux (Ubuntu, RedHat, Oracle, Kali)", "Windows Server", "Docker",
      "Microsoft 365",
    ],
  },
  {
    label: "Practice",
    items: [
      "ITIL 4", "Major incident management", "Process improvement",
      "Knowledge base authoring", "Customer service", "Management",
    ],
    core: [
      "ITIL 4", "Major incident management", "Process improvement",
      "Knowledge base authoring",
    ],
  },
];

export interface Credential {
  title: string;
  org: string;
  year: string;
  detail?: string;
}

export const EDUCATION: Credential[] = [
  {
    title: "BSc Cyber Security and Networks",
    org: "Glasgow Caledonian University",
    year: "2023",
    detail:
      "Ethical hacking, network security, digital forensics, penetration testing and vulnerability assessment, alongside programming in Java, SQL, Python and JavaScript.",
  },
];

export const CERTIFICATIONS: Credential[] = [
  { title: "ITIL 4 Foundation", org: "PeopleCert", year: "2025" },
];

// Headline facts used by the hero.
export const CURRENT_ROLE = "Threat & Vulnerability Specialist";
export const CURRENT_ORG = "University of Glasgow";
export const LOCATION = "Glasgow, Scotland";
export const EMAIL = "me@tommyl22.com";
export const LINKEDIN = "https://www.linkedin.com/in/thomaslind22/";
export const GITHUB = "https://github.com/TommyL22";
