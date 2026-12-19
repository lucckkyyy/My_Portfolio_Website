export const heroCommand = '> git commit -m "hello!"';
export const heroGreeting = "Welcome to my Portfolio!";

export const skillGroups = [
  { title: "Languages", items: ["Python", "SQL (MySQL)", "JavaScript", "Bash", "HTML5 & CSS3", "Dart"] },
  { title: "Cloud & DevOps", items: ["AWS", "Terraform", "Docker", "Kubernetes", "GCP", "Git"] },
  { title: "Identity & Endpoint", items: ["Active Directory", "Microsoft Entra ID", "Intune", "Imprivata", "Microsoft 365", "VMware"] },
  { title: "Networking & Security", items: ["Cisco Packet Tracer", "Wireshark", "Scapy", "tcpdump", "VLANs & ACLs", "Syslog"] },
  { title: "Industrial Automation", items: ["Rockwell RSLogix", "Siemens TIA Portal", "S7-PLCSIM", "Ladder Logic", "Batch Process Control", "Lead/Lag Control"] },
  { title: "Data, AI & Operations", items: ["Power BI", "Excel", "LangChain", "RAG", "Root-Cause Analysis", "Change Control"] },
];

export const education = {
  school: "The University of Toledo",
  degree: "B.S. in Computer Science & Engineering",
  date: "Anticipated Grad: May 2027",
  courses: [
    "Object Oriented Programming",
    "Software Engineering & Human Interface",
    "Database Driven Websites",
    "Client-Server Computing",
    "Computer Networks & Data Communication",
    "Digital Logic Design",
    "Financial Analysis",
    "Scientific & Technical Report Writing",
  ],
  highlights: [
    "Built a strong foundation in software engineering and IT through hands-on work with industry-standard tools.",
    "Went deep on Software Design, Web Server Administration, Operating Systems, and Client-Server Computing.",
    "Grew my leadership and teamwork through the AIML and ACM clubs on campus.",
  ],
};

export type DetailImg = { src: string; alt: string; width: number; height: number; caption?: string; fit?: "cover" | "contain" };

export type Job = { slug: string; title: string; org?: string; orgUrl?: string; date: string; points: string[]; image?: DetailImg; story?: string };
export const experience: Job[] = [
  {
    slug: "utmc-analyst-2",
    title: "IT Systems and Infrastructure Analyst - Level 2",
    org: "University of Toledo Medical Campus",
    orgUrl: "https://health.utoledo.edu/",
    date: "Aug 2025 - Present",
    points: [
      "Engineered Imprivata RBAC/SSO workflows across **500+** shared clinical workstations, mirroring operator-console and HMI security from OT settings.",
      "Hardened and patched **500+** endpoints under strict change control, with Tier-2/3 break-fix support and root-cause analysis across Epic EHR, Microsoft 365, and the network.",
      "Enforced HIPAA/NIST-aligned compliance through vulnerability audits, privilege reviews, and NIST SP 800-88 asset decommissioning.",
    ],
    image: {
      src: "/images/utmc-desk.webp",
      alt: "Dual-monitor analyst workstation with an Imprivata badge reader and a Cisco desk phone",
      width: 2000,
      height: 1009,
    },
    story: "I work Tier-2 and Tier-3 escalations at the University of Toledo Medical Campus, where the goal is to keep shared clinical workstations secure and available for care teams. I engineered Imprivata role-based access and single sign-on workflows across 500+ shared workstations, borrowing operator-console and HMI security ideas from OT settings. I hardened and patched 500+ endpoints under strict change control and traced root causes across Epic EHR, Microsoft 365, and the network. I also enforced HIPAA/NIST-aligned compliance through vulnerability audits, privilege reviews, and NIST SP 800-88 asset decommissioning, so access stays both secure and compliant.",
  },
  {
    slug: "utmc-analyst-1",
    title: "IT Systems and Infrastructure Analyst - Level 1",
    org: "University of Toledo Medical Campus",
    orgUrl: "https://health.utoledo.edu/",
    date: "Dec 2024 - Aug 2025",
    points: [
      "Diagnosed and resolved **15+** software, hardware, and network incidents a week, configuring and imaging machines and managing access with Intune and Active Directory.",
      "Cut login-related escalations by **80%** by troubleshooting Imprivata single sign-on on shared clinical workstations.",
      "Built Power BI dashboards of ticket volume and resolution trends that gave Tier-2 and leadership visibility into recurring issues, while supporting Epic EHR, VMware, BitLocker, and Cisco Finesse.",
    ],
    image: {
      src: "/images/utmc-workstations.webp",
      alt: "Row of clinical workstations lined up at a staging bench",
      width: 2000,
      height: 1298,
    },
    story: "In my first role on the medical campus IT team, my goal was to get clinical staff back to work fast when a computer, login, or network connection failed. I diagnosed and resolved 15+ software, hardware, and network incidents a week, imaged and configured machines, and managed access with Intune and Active Directory. By troubleshooting Imprivata single sign-on on shared clinical workstations, I cut login-related escalations by 80%. I also built Power BI dashboards of ticket volume and resolution trends that gave Tier-2 and leadership visibility into recurring issues, while supporting Epic EHR, VMware, BitLocker, and Cisco Finesse.",
  },
  {
    slug: "math-instructor",
    title: "Mathematics Instructor",
    org: "Self-employed · Part-time",
    date: "May 2025 - Jul 2025",
    points: [
        "Taught **10+** students arithmetic, algebra, geometry, and statistics over a **3-month** term, running one-on-one and small-group sessions on Zoom and Google Classroom.",
        "Built a personalized lesson plan for each of the **10+** students and tracked progress with regular assessments to pinpoint and close individual learning gaps.",
        "Raised student grades and academic confidence by adapting my teaching to each learner's gaps, turning struggling topics into strengths.",
    ],
    image: {
      src: "/images/math-instructor.webp",
      alt: "Aryan teaching at a whiteboard filled with calculus and differential equations",
      width: 1456,
      height: 819,
    },
    story: "Over a three-month term I taught 10+ students arithmetic, algebra, geometry, and statistics through one-on-one and small-group sessions on Zoom and Google Classroom. I wrote a personalized lesson plan for each student and used regular assessments to find and close their individual learning gaps. By adapting my teaching to each learner, I helped turn struggling topics into strengths and raised their grades and academic confidence.",
  },
];

export type Project = { slug: string; category: string; title: string; url: string; hook: string; points: string[]; tags: string[]; image?: DetailImg; story?: string };
export const projects: Project[] = [
  {
    category: "AI & Cloud",
    slug: "amazon-recommender",
    title: "Amazon Product Recommender Chatbot",
    url: "https://github.com/lucckkyyy/Amazon_Product_Recommender_Chatbot",
    hook: "Natural-language product search powered by RAG, across more than 500K listings.",
    points: [
      "Built a context-aware RAG chatbot with LangChain, Groq LLM, and HuggingFace embeddings, reaching **90%** retrieval accuracy.",
      "Stored vectors in Astra DB and shipped the whole pipeline containerized on Kubernetes (GCP).",
      "Monitored it live with Prometheus and Grafana dashboards for latency, throughput, and container health.",
    ],
    tags: ["Python", "LangChain", "RAG", "Astra DB", "Docker", "Kubernetes", "Prometheus", "Grafana"],
    image: {
      src: "/images/amazon-recommender.webp",
      alt: "UI concept for the Amazon Product Recommender chatbot: a plain-English search box with three matching headphone results",
      width: 1800,
      height: 1125,
    },
    story: "I built this chatbot so clients can ask for a product in plain English and get accurate answers drawn from 500K+ listings. It is a context-aware RAG pipeline using LangChain, a Groq LLM, and HuggingFace embeddings, with vectors stored in Astra DB, and it reached 90% retrieval accuracy. I containerized the pipeline and deployed it on Kubernetes on GCP, with Prometheus and Grafana dashboards tracking latency, throughput, and container health.",
  },
  {
    category: "Networking & Security",
    slug: "healthnet",
    title: "HealthNet - Segmented Clinical Network",
    url: "https://github.com/lucckkyyy/careguard-network",
    hook: "Hospital network design with six segmented VLANs ensuring security and reliability.",
    points: [
      "Segmented **6 VLANs** behind least-privilege ACLs, passing **20/20** allow/deny tests.",
      "Hardened access with SSH-only management, role-based AAA, port security, and a blackhole native VLAN, mapped to **8** NIST 800-53 controls.",
      "Diagnosed **4** injected faults (trunk, DHCP, ACL order, gateway), with a root-cause analysis for each.",
    ],
    tags: ["Cisco Packet Tracer", "VLANs", "ACLs", "AAA", "Syslog"],
    image: {
      src: "/images/healthnet-topology.webp",
      alt: "HealthNet network topology in Cisco Packet Tracer: an edge router and core switch connecting clinical, admin, server, and guest segments",
      width: 1512,
      height: 812,
      fit: "contain",
    },
    story: "Working at the University of Toledo Medical Campus showed me how much a hospital depends on its network being both secure and available, so I designed HealthNet to model that environment. In Cisco Packet Tracer I segmented the network into 6 VLANs behind least-privilege ACLs, so every zone can reach only what it needs, and verified the design with 20/20 allow/deny tests. I hardened access with SSH-only management, role-based AAA, port security, and a blackhole native VLAN, mapped to 8 NIST 800-53 controls. I then diagnosed 4 injected faults (trunk, DHCP, ACL order, and gateway) and documented a root-cause analysis for each.",
  },
  {
    category: "Industrial Automation",
    slug: "plc-pump-controller",
    title: "PLC Pump Controller - Three-Pump Batching Station",
    url: "https://github.com/lucckkyyy/plc-pump-controller",
    hook: "Pump station automation that keeps running through a pump failure, reducing the risk of downtime.",
    points: [
      "Automated a three-pump tank batching process in Rockwell RSLogix, passing **5/5** test scenarios.",
      "Built fail detection, lead/lag rotation, and latched alarms for automatic standby switchover in **100%** of failure tests.",
      "Ported the ladder logic to Siemens TIA Portal and verified it in S7-PLCSIM, with **3/3** core functions behaving identically.",
    ],
    tags: ["Rockwell RSLogix", "Siemens TIA Portal", "S7-PLCSIM", "Ladder Logic"],
    image: {
      src: "/images/plc-hmi.webp",
      alt: "Operator screen for the three-pump batching station showing the tank level, three pumps with one running as lead, alarms, and the ladder logic rung that runs the lead pump",
      width: 2400,
      height: 1500,
    },
    story: "I designed this pump station model to reduce downtime in industrial settings, where a single pump failure can halt an entire process. I automated a three-pump tank batching process in Rockwell RSLogix, with fail detection, lead/lag rotation, and latched alarms that switched to a standby pump in 100% of failure tests, and passed 5/5 test scenarios. I then ported the ladder logic to Siemens TIA Portal and verified it in S7-PLCSIM, where 3/3 core functions behaved identically, showing the design can carry over between platforms and be applied in industry.",
  },
];

export const certifications = [
  { name: "AWS Solutions Architecture", href: "/docs/aws-solutions-architecture.pdf" },
  { name: "Prompt Engineering for ChatGPT", href: "/docs/prompt-engineering-chatgpt.pdf" },
  { name: "Introduction to Generative AI", href: "/docs/intro-generative-ai.pdf" },
  { name: "Introduction to Front-End Development", href: "/docs/intro-front-end-development.pdf" },
];
export const awards = ["Dean's List", "Rocket Award Scholarship"];

export const contact = {
  email: "aryanrajguru.2016@gmail.com",
  phone: "(937) 243-5219",
  phoneHref: "tel:9372435219",
  linkedin: "https://linkedin.com/in/aryanrajguru",
  github: "https://github.com/lucckkyyy",
  formspree: "https://formspree.io/f/mkgbebko",
};

export const findProject = (slug: string) => projects.find((p) => p.slug === slug);
export const findJob = (slug: string) => experience.find((j) => j.slug === slug);
