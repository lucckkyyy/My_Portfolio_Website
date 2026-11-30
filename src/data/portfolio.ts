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

export type StoryRow = { label: string; text: string };

export type DetailImg = { src: string; alt: string; width: number; height: number; caption?: string; fit?: "cover" | "contain" };

export type Job = { slug: string; title: string; org?: string; orgUrl?: string; date: string; points: string[]; image?: DetailImg; story?: StoryRow[] };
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
      caption: "My analyst workstation at the University of Toledo Medical Campus.",
    },
    story: [
      { label: "Goal", text: "Keep shared clinical workstations secure and available so care teams are never locked out of the systems they depend on." },
      { label: "What I did", text: "I took on Tier-2 and Tier-3 escalations, built Imprivata role-based access and single sign-on workflows, and patched and hardened endpoints under strict change control." },
      { label: "Result", text: "Secure, compliant access across 500+ workstations, backed by vulnerability audits, privilege reviews, and NIST SP 800-88 asset decommissioning." },
    ],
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
      caption: "The workstation staging area where I configured and imaged machines.",
    },
    story: [
      { label: "Goal", text: "Get clinical staff back to work fast when their computers, logins, or network connections failed." },
      { label: "What I did", text: "I resolved 15+ software, hardware, and network incidents a week, imaged and configured machines, managed access with Intune and Active Directory, and tracked down the cause of recurring Imprivata sign-in problems." },
      { label: "Result", text: "Login-related escalations dropped by 80%, and the Power BI ticket dashboards I built gave Tier-2 and leadership a clear view of recurring issues." },
    ],
  },
  {
    slug: "math-instructor",
    title: "Mathematics Instructor",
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
      caption: "Working through a problem at the whiteboard.",
    },
    story: [
      { label: "Goal", text: "Help students who were struggling with math build real confidence." },
      { label: "What I did", text: "Over a three-month term I taught 10+ students arithmetic, algebra, geometry, and statistics, and wrote each of them a personalized lesson plan with regular assessments to find their gaps." },
      { label: "Result", text: "Students' grades and confidence improved as weak topics became strengths." },
    ],
  },
];

export type Project = { slug: string; category: string; title: string; url: string; hook: string; points: string[]; tags: string[]; image?: DetailImg; story?: StoryRow[] };
export const projects: Project[] = [
  {
    category: "Networking & Security",
    slug: "healthnet",
    title: "HealthNet - Segmented Clinical Network",
    url: "https://github.com/lucckkyyy/careguard-network",
    hook: "A hospital-style network where every zone only talks to who it should.",
    points: [
      "Segmented **6 VLANs** behind least-privilege ACLs, passing **20/20** allow/deny tests.",
      "Hardened access with SSH-only management, role-based AAA, port security, and a blackhole native VLAN, mapped to **8** NIST 800-53 controls.",
      "Diagnosed **4** injected faults (trunk, DHCP, ACL order, gateway), with a root-cause analysis for each.",
    ],
    tags: ["Cisco Packet Tracer", "VLANs", "ACLs", "AAA", "Syslog"],
    image: {
      src: "/images/healthnet-topology.webp",
      alt: "HealthNet network topology in Cisco Packet Tracer: an edge router and core switch connecting clinical, admin, server and guest segments",
      width: 1080,
      height: 595,
      caption: "HealthNet topology, built and tested in Cisco Packet Tracer.",
      fit: "contain",
    },
    story: [
      { label: "Goal", text: "Build a hospital-style network where each zone can reach only what it needs." },
      { label: "What I did", text: "I segmented six VLANs behind least-privilege ACLs, hardened management access with SSH-only login, role-based AAA, and port security, and diagnosed four injected faults." },
      { label: "Result", text: "All 20 allow/deny tests passed, the controls map to 8 NIST 800-53 requirements, and each fault has a written root-cause analysis." },
    ],
  },
  {
    category: "AI & Cloud",
    slug: "amazon-recommender",
    title: "Amazon Product Recommender Chatbot",
    url: "https://github.com/lucckkyyy/Amazon_Product_Recommender_Chatbot",
    hook: "Ask for a product in plain English and get answers from 500K+ listings.",
    points: [
      "Built a context-aware RAG chatbot with LangChain, Groq LLM, and HuggingFace embeddings, reaching **90%** retrieval accuracy.",
      "Stored vectors in Astra DB and shipped the whole pipeline containerized on Kubernetes (GCP).",
      "Monitored it live with Prometheus and Grafana dashboards for latency, throughput, and container health.",
    ],
    tags: ["Python", "LangChain", "RAG", "Astra DB", "Docker", "Kubernetes", "Prometheus", "Grafana"],
    story: [
      { label: "Goal", text: "Let shoppers ask for a product in plain English and get relevant answers from over 500K listings." },
      { label: "What I did", text: "I built a context-aware RAG chatbot with LangChain, a Groq LLM, and HuggingFace embeddings, stored the vectors in Astra DB, and deployed it on Kubernetes on GCP with Prometheus and Grafana monitoring." },
      { label: "Result", text: "The chatbot reached 90% retrieval accuracy, with live dashboards for latency, throughput, and container health." },
    ],
  },
  {
    category: "Industrial Automation",
    slug: "plc-pump-controller",
    title: "PLC Pump Controller - Three-Pump Batching Station",
    url: "https://github.com/lucckkyyy/plc-pump-controller",
    hook: "A pump station that keeps running when a pump fails.",
    points: [
      "Automated a three-pump tank batching process in Rockwell RSLogix, passing **5/5** test scenarios.",
      "Built fail detection, lead/lag rotation, and latched alarms for automatic standby switchover in **100%** of failure tests.",
      "Ported the ladder logic to Siemens TIA Portal and verified it in S7-PLCSIM, with **3/3** core functions behaving identically.",
    ],
    tags: ["Rockwell RSLogix", "Siemens TIA Portal", "S7-PLCSIM", "Ladder Logic"],
    image: {
      src: "/images/plc-pump-controller.webp",
      alt: "Siemens TIA Portal ladder logic for the pump controller next to a hand-built panel of red, yellow, and green indicator lights",
      width: 2000,
      height: 1126,
      caption: "Ladder logic in TIA Portal beside the hand-built indicator panel.",
    },
    story: [
      { label: "Goal", text: "Design a pump station that keeps running when one pump fails." },
      { label: "What I did", text: "I wrote the control logic in Rockwell RSLogix with fail detection, lead/lag rotation, and latched alarms, then ported it to Siemens TIA Portal and verified it in S7-PLCSIM." },
      { label: "Result", text: "All 5 test scenarios passed, standby switchover worked in every failure test, and 3 of 3 core functions behaved identically on both platforms." },
    ],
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
