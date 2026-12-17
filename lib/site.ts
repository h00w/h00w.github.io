export const site = {
  name: "Hendar Mawan, PhD",
  nickname: "h00w",
  location: "Stockholm, Sweden",
  headline: "Production AI & Secure Agentic AI Engineering Leader",
  tagline: "From prototype to governed production.",
  summary: "Production AI and Secure Agentic AI engineering leader combining hands-on architecture, evaluation, security, release engineering, observability and lifecycle governance to move AI systems from prototype into reliable production.",
  website: "https://hendarmawan.se",
  github: "https://github.com/h00w",
  linkedin: "https://www.linkedin.com/in/hender/",
  lifeai: "https://www.life-ai.se/",
  academy: "https://hendarmawan.se/agentic-ai/",
  advisory: "https://hendarmawan.se/advisory/",
  email: "hendar@hendarmawan.se"
};

export const capabilities = [
  { title: "AI Engineering", items: ["Generative AI", "LLM Engineering", "RAG", "Agentic AI", "AI Evaluation", "Prompt Engineering", "AI Security"] },
  { title: "Production AI", items: ["MLOps", "AI Lifecycle", "Observability", "Human-in-the-Loop", "AI Governance", "Model Deployment", "Rollback"] },
  { title: "AI Platforms", items: ["System Architecture", "APIs", "Workflow Automation", "Cloud Native", "Kubernetes", "Docker", "CI/CD"] },
  { title: "Edge & Security", items: ["Edge AI", "Embedded Linux", "Trusted Computing", "TPM/TEE", "RISC-V", "FPGA", "IoT Security"] },
  { title: "Leadership", items: ["AI Strategy", "R&D Leadership", "Technical Roadmaps", "Partner Management", "Research-to-Product", "Customer Engagement"] }
];

export const projects = [
  {
    title: "Svalry",
    eyebrow: "Private Knowledge Workspace",
    description: "A portable home for project notes, research and decisions, with Markdown and AI conversation imports, recoverable autosaves, independent backups and a self-hostable Docker edition.",
    role: "Product Design · Full-Stack Engineering · Data Portability · Self-Hosting",
    tags: ["Knowledge Management", "Markdown", "React", "SQLite", "Docker", "Privacy"],
    href: "/projects/svalry/",
    ctaLabel: "Explore Svalry",
    cover: "/svalry-cover.svg"
  },
  {
    title: "Fjordfall: The Dragon Hunt",
    ctaLabel: "View project →",
    eyebrow: "Uniplay Hackathon · Multiplayer Game",
    description: "An adventurous Viking multiplayer hunt for 1–10 players across five realms, with server-driven monsters, co-op revives, PvP duels, live scoring and a dragon finale.",
    role: "Game Design · TypeScript · Server-authoritative Multiplayer",
    tags: ["Multiplayer", "Game Design", "TypeScript", "Cloudflare Workers", "PvE / PvP"],
    href: "/projects/fjordfall/",
    demo: "https://fjordfall.hendar-rise.workers.dev/",
    demoLabel: "Play game ↗",
    repo: "https://github.com/h00w/fjordfall",
    cover: "https://raw.githubusercontent.com/h00w/fjordfall/main/assets/fjordfall-contest-cover.webp"
  },
  {
    title: "LIFE-AI",
    eyebrow: "Industrial AI Programme",
    description: "Lifecycle-first Edge AI for industrial fleets: optimization, governed deployment, monitoring, rollback and operational evidence.",
    role: "Project Lead · R&D Leadership · Multi-company AI programme",
    tags: ["Edge AI", "AI Lifecycle", "Industrial AI", "Governance"],
    href: "https://www.life-ai.se/",
    demo: "https://www.life-ai.se/login",
    cover: "https://raw.githubusercontent.com/h00w/h00w.github.io/refs/heads/main/public/lifeai.png"
  },
  {
    title: "Agentic AI Academy",
    eyebrow: "Agentic AI Engineering",
    description: "Engineering trustworthy AI agents from learning to production through a 14-module curriculum, live Hugging Face Playground, public evaluation and security benchmark, and Streamlit Engineering Lab for traces, regressions, release gates and operational evidence.",
    role: "Curriculum Architecture · Agentic AI · Evaluation · Security · Production AI",
    tags: ["Agentic AI", "AI Evaluation", "AI Security", "RAG", "AI Governance"],
    href: "/agentic-ai/",
    demo: "https://agentic-ai-engineering-lab.streamlit.app/",
    proof: "/agentic-ai/proof/",
    cover: "https://raw.githubusercontent.com/h00w/agentic-ai/refs/heads/main/assets/agenticai.png"
  },
  {
    title: "Autonomous Revenue Ops",
    eyebrow: "Production AI Automation · Agentic RevOps",
    description: "Governed revenue automation with multi-model agents, deterministic authorization, restart-safe workflow state, CRM/SaaS adapters, release gates, retained validation evidence and operational telemetry.",
    role: "Architecture · Agentic AI · Workflow Automation · Reliability · Release Engineering",
    tags: ["Agentic AI", "RevOps", "FastAPI", "n8n", "AI Governance", "Observability"],
    href: "/projects/autonomous-revenue-ops/",
    demo: "https://huggingface.co/spaces/h0000w/autonomous-revenue-ops",
    proof: "https://github.com/h00w/autonomous-revenue-ops/blob/main/docs/public-proof.md",
    cover: "https://raw.githubusercontent.com/h00w/autonomous-revenue-ops/refs/heads/main/autorevops-poster.png"
  },
  {
    title: "Human Intelligence Assurance Lab",
    eyebrow: "Human-Centered AI Assurance",
    description: "An independent reference architecture for measurable, safe, longitudinal, multimodal human-centered AI, with executable evaluation, privacy and relationship-safety checks, release evidence and public model-facing evaluation artifacts.",
    role: "Reference Architecture · AI Assurance · Safety Evaluation · Privacy · Longitudinal AI",
    tags: ["AI Assurance", "Human-Centered AI", "AI Safety", "Evaluation", "Privacy", "Multimodal AI"],
    href: "/projects/human-intelligence-assurance-lab/",
    demo: "https://huggingface.co/spaces/h0000w/Human-Intelligence-Assurance-Lab",
    cover: "https://raw.githubusercontent.com/h00w/h00w.github.io/refs/heads/main/public/hia-lab.png"
  },
  {
    title: "AI Model Release Control Center",
    eyebrow: "Post-Training · Research Engineering · Production AI",
    description: "Research-to-production control plane connecting post-training experiments to baseline/candidate evaluation, causal investigation, deterministic safety/correctness evidence, CI release gates, production traces and evidence-linked model promotion.",
    role: "Post-Training Evaluation · Research Engineering · Release Policy · CI Governance · Model Lifecycle",
    tags: ["Post-Training", "AI Evaluation", "Research Engineering", "Release Gating", "Production AI", "AI Safety"],
    href: "/projects/model-quality-release-gate/",
    demo: "https://huggingface.co/spaces/h0000w/model-quality-release-gate",
    cover: "https://raw.githubusercontent.com/h00w/h00w.github.io/refs/heads/main/public/AI-Model-Release-Control-Center.png"
  },
  {
    title: "Secure Edge AI Governance",
    eyebrow: "Governed AI Release Control",
    description: "Executable fail-closed governance for Edge AI releases with two-person approval, risk and drift gates, attestation evidence and MCP tooling.",
    role: "Architecture · Policy · Implementation",
    tags: ["AI Governance", "MCP", "Security", "Human Approval"],
    href: "https://github.com/h00w/secure-edge-ai-governance",
    demo: "https://secure-edge-ai-governance.streamlit.app/",
    cover: "https://raw.githubusercontent.com/h00w/h00w.github.io/refs/heads/main/public/secure-edge-ai-gov.png"
  },
  {
    title: "Production AI Automation",
    eyebrow: "AI Workflow Engineering",
    description: "Production-oriented workflow automation with typed contracts, tool boundaries, business-rule verification, human approval and auditable outcomes.",
    role: "Architecture · Implementation · Validation",
    tags: ["Production AI", "Automation", "Python", "CI/CD"],
    href: "https://github.com/h00w/production-ai-automation",
    demo: "https://pro-ai-automation.streamlit.app/",
    cover: "https://raw.githubusercontent.com/h00w/h00w.github.io/refs/heads/main/public/production-ai-automation.png"
  },
  {
    title: "PromptPulse",
    eyebrow: "Continuous LLM Evaluation & Release Gating",
    description: "Production-oriented LLM quality pipeline that turns chatbot behavior into repeatable release gates across relevance, groundedness, reference coverage and policy compliance, with live Hugging Face inference and optional DeepEval semantic judging.",
    role: "Architecture · LLM Evaluation · CI/CD · Production AI",
    tags: ["LLMOps", "AI Evaluation", "DeepEval", "GitHub Actions", "Hugging Face"],
    href: "https://github.com/h00w/PromptPulse",
    demo: "https://prompt-pulse.streamlit.app/",
    cover: "https://raw.githubusercontent.com/h00w/h00w.github.io/refs/heads/main/public/prompt-pulse.png"
  }
];

export const experience = [
  { date: "2024 — Present", role: "R&D Director & COO", org: "RIoT Secure AB", copy: "Lead AI/Edge AI strategy, R&D execution, platform architecture, technical productization, customer-facing innovation and industrial research programmes." },
  { date: "2024 — Present", role: "Researcher & Project Manager", org: "RISE Research Institutes of Sweden", copy: "Applied R&D across AI infrastructure, trusted computing, cybersecurity and industrial systems, translating research into deployable technology." },
  { date: "2026 — Present", role: "Research Engineer & Master's Thesis Supervisor", org: "KTH Royal Institute of Technology", copy: "Supervise graduate research in AI, cybersecurity, distributed systems, LLM security and secure digital infrastructure." },
  { date: "2024 — Present", role: "Co-founder & AI Software Lead", org: "AlpLab.ai", copy: "Lead Edge AI SDK architecture, embedded AI workflows, developer tooling and reproducible deployment infrastructure." },
  { date: "2021 — 2023", role: "Assistant Professor / Researcher", org: "Kumamoto University", copy: "Research and teaching in computer architecture, FPGA systems, heterogeneous computing and hardware/software co-design." }
];

export const leadership = [
  ["AI Strategy", "Translate business goals, technical constraints and risk into an executable AI roadmap."],
  ["Engineering Leadership", "Lead multidisciplinary teams from system architecture through implementation, validation and deployment."],
  ["Production Ownership", "Design for lifecycle operations: deployment, monitoring, governance, rollback and operational evidence."],
  ["Research-to-Product", "Turn advanced AI and systems research into capabilities that customers can deploy and operate."],
  ["Partner & Stakeholder Alignment", "Bridge engineering, customers, researchers, executives, funders and industrial partners."],
  ["Secure AI Governance", "Make policy, accountability, evidence and recovery part of the platform architecture itself."]
];

