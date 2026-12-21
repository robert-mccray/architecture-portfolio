export type Project = { id:string; title:string; category:string; date:string; status:string; summary:string; stack:string[]; flow:string[]; design:string; evidence:string; tradeoff:string; repo?:string; legacy?:string; image?:string };

export const projects: Project[] = [
  {
    "id": "mom-treasures",
    "title": "Mom’s Secret Treasures",
    "category": "Full-stack",
    "date": "Dec 2026",
    "status": "Application",
    "summary": "React storefront with an edge-native inventory and payment lifecycle.",
    "stack": [
      "React",
      "Vite",
      "Cloudflare Workers",
      "D1",
      "Stripe"
    ],
    "flow": [
      "Storefront",
      "Worker API",
      "D1 inventory",
      "Stripe checkout",
      "Signed webhook"
    ],
    "design": "A public catalog and private administration workflow separate browsing from stock management. Drafts, publishing, holds, and sold states map to checkout availability.",
    "evidence": "Payment events update stock; retries use idempotency keys. Sandbox checkout is intentionally separated from live payments.",
    "tradeoff": "One-of-a-kind inventory requires careful coordination across database and payment provider; retries must preserve sold state."
  },
  {
    "id": "conecta-studio",
    "title": "Conecta Studio",
    "category": "Full-stack",
    "date": "Dec 2026",
    "status": "Application",
    "summary": "A bilingual digital studio site with interactive work, insights, and project intake.",
    "stack": [
      "Next.js",
      "React",
      "Framer Motion",
      "Cloudflare Pages"
    ],
    "flow": [
      "Localized pages",
      "Project brief builder",
      "Browser draft",
      "Email handoff"
    ],
    "design": "Bilingual routes, accessible portfolio carousel, component-driven project detail pages, static export, service agreements and an interactive brief builder.",
    "evidence": "The brief stays browser-side until the visitor chooses email, copy or download; deployment supports localized metadata.",
    "tradeoff": "Static delivery lowers operational cost; a persistent client portal would require a server-side service."
  },
  {
    "id": "agent-world",
    "title": "Agent World / Chief Workbench",
    "category": "AI & automation",
    "date": "Sep 2026",
    "status": "Prototype",
    "summary": "A local-model agent workspace with approval gates, a code editor and real-time coordination.",
    "stack": [
      "Next.js",
      "Go",
      "Python",
      "Ollama",
      "PostgreSQL",
      "MCP"
    ],
    "flow": [
      "React workspace",
      "Go gateway",
      "Approval state machine",
      "Python agents",
      "Local models"
    ],
    "design": "The repository separates cognitive services, an orchestration gateway and web UI. It contains project, editor, diff, execution graph, and human-in-the-loop components.",
    "evidence": "MCP discovery, filesystem and terminal tools, streaming event handlers, task routing and state-machine tests.",
    "tradeoff": "Local inference reduces reliance on hosted models; resource scheduling and explicit human approvals are essential for tool execution."
  },
  {
    "id": "fiftytwo-labs",
    "title": "FiftyTwoLabs",
    "category": "AI & automation",
    "date": "Jul 2026",
    "status": "Prototype",
    "summary": "An AI platform combining a web experience, compute orchestration and isolated agent execution.",
    "stack": [
      "React",
      "TypeScript",
      "Docker",
      "Supabase",
      "Terraform"
    ],
    "flow": [
      "Web workspace",
      "Orchestrator",
      "Isolated sandbox",
      "Compute nodes",
      "Telemetry"
    ],
    "design": "Front-end and backend repositories separate the visual workspace from compute routing, sandbox management, compliance and FinOps agents.",
    "evidence": "Repository includes telemetry, security logs, webhook surfaces, compute and ingestion endpoints, and infrastructure code.",
    "tradeoff": "Distributed nodes introduce coordination and security complexity; the design separates execution boundaries from the public UI."
  },
  {
    "id": "chief-ai",
    "title": "Chief AI Runtime",
    "category": "AI & automation",
    "date": "Jul 2026",
    "status": "Prototype",
    "summary": "A modular orchestration runtime for local AI workloads.",
    "stack": [
      "Go",
      "Python",
      "Kubernetes",
      "Redis",
      "PostgreSQL",
      "Ollama"
    ],
    "flow": [
      "Task request",
      "Go orchestrator",
      "Redis queue",
      "Kubernetes runner",
      "Model provider"
    ],
    "design": "The runtime uses a Go orchestration core with adapters for Redis, Postgres, Vault, Kubernetes and Ollama.",
    "evidence": "The public repository includes a Python AI service, worker Dockerfile, local runtime manifests, and provider interfaces.",
    "tradeoff": "Adapters make runtime providers replaceable while adding orchestration and state-management responsibilities.",
    "repo": "chief-ai"
  },
  {
    "id": "canva-research",
    "title": "Canva Marketing Research Engine",
    "category": "AI & automation",
    "date": "Nov 2026",
    "status": "Application",
    "summary": "Local-first reference research, asset organization and approved Canva handoff.",
    "stack": [
      "Python",
      "FastAPI",
      "SQLite",
      "Canva Connect"
    ],
    "flow": [
      "Public reference",
      "Metadata collector",
      "Local library",
      "Project moodboard",
      "Canva handoff"
    ],
    "design": "Collects permitted public references, palette and layout metadata, builds workspaces and exports research manifests and ZIP packages.",
    "evidence": "Optional Canva integration uploads selected assets and creates folders or blank designs; it does not generate finished creative.",
    "tradeoff": "Human designers retain control over composition; the integration deliberately respects API and source boundaries."
  },
  {
    "id": "glowforge-flow",
    "title": "Glowforge Flow",
    "category": "Full-stack",
    "date": "Nov 2026",
    "status": "Application",
    "summary": "A mobile-friendly workshop companion for projects, cut files, materials and machine-side queues.",
    "stack": [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Vercel"
    ],
    "flow": [
      "Project workspace",
      "Material presets",
      "Cut queue",
      "Supabase DB",
      "Private file storage"
    ],
    "design": "Project templates, SVG and preview uploads, tested material settings, stock tracking and mobile cut queue with undo.",
    "evidence": "Database migrations model project-specific settings and reusable templates. Private storage and authenticated RLS are deployment considerations.",
    "tradeoff": "Machine-side usability takes priority over exposing every admin feature; storage access needs authenticated policies before broader use."
  },
  {
    "id": "routine-engine",
    "title": "Rally Routine",
    "category": "Full-stack",
    "date": "Nov 2026",
    "status": "Personal prototype",
    "summary": "A touch-friendly routine dashboard with shared progress and spoken transitions.",
    "stack": [
      "Supabase",
      "PostgreSQL",
      "Responsive UI",
      "Web speech"
    ],
    "flow": [
      "Planning view",
      "Visual routine",
      "Shared state",
      "Progress & rewards"
    ],
    "design": "Adult planning and simplified kid-facing views support routine completion, reward tracking and optional spoken transitions.",
    "evidence": "Repository documents shared Supabase state, database migrations and browser backup. The demo is designed for a private household.",
    "tradeoff": "Shared-link access simplifies use; authenticated and scoped access would be needed before a broader deployment."
  },
  {
    "id": "creative-portfolio",
    "title": "Creative Portfolio",
    "category": "Full-stack",
    "date": "Jun 2026",
    "status": "Application",
    "summary": "A visually driven creative portfolio with project and case-study navigation.",
    "stack": [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind"
    ],
    "flow": [
      "Home gallery",
      "Masonry layout",
      "Project routes",
      "Case studies"
    ],
    "design": "A React portfolio with animated page transitions, responsive masonry grid, visual project data and project detail views.",
    "evidence": "The public source includes separate project and case-study data modules and reusable navigation and animation components.",
    "tradeoff": "Image-heavy storytelling requires attention to media sizing and loading performance.",
    "repo": "gabby-portfolio"
  },
  {
    "id": "ai-lineage",
    "title": "AI Lineage Ledger",
    "category": "Data & healthcare",
    "date": "Jul 2026",
    "status": "Prototype",
    "summary": "A data-provenance engineering project for auditable AI ingestion.",
    "stack": [
      "Python",
      "Hashing",
      "Data lineage"
    ],
    "flow": [
      "Input artifact",
      "Hashing",
      "Ledger",
      "Verification"
    ],
    "design": "An extension of the existing portfolio’s AI data lineage work, emphasizing provenance records and verification.",
    "evidence": "Repository activity continued in July 2026; see the earlier lineage case study for the documented architecture.",
    "tradeoff": "Integrity checks establish whether records changed, not whether the underlying content is correct.",
    "legacy": "/case-studies/data-lineage",
    "image": "/images/architecture/ai-guardrails/Linear-arc.png"
  },
  {
    "id": "sovereign-health",
    "title": "Sovereign Health Evidence Platform",
    "category": "Data & healthcare",
    "date": "Apr 2026",
    "status": "Reference architecture",
    "summary": "Multi-cloud clinical evidence management design with governed ingestion.",
    "stack": [
      "Azure",
      "AWS",
      "Terraform",
      "FastAPI",
      "OpenTelemetry"
    ],
    "flow": [
      "Clinical input",
      "Validation",
      "Azure compute",
      "AWS evidence storage",
      "Telemetry"
    ],
    "design": "Reference architecture separates primary clinical processing from immutable disaster recovery and audit storage.",
    "evidence": "Public repository documents workload identity federation, medallion refinement, S3 Object Lock and local simulation.",
    "tradeoff": "Multi-cloud improves exit options but introduces operational complexity. Compliance is a design objective, not a certification.",
    "repo": "sovereign-health-platform"
  },
  {
    "id": "decision-evidence",
    "title": "Decision Evidence Layer + AKS",
    "category": "Data & healthcare",
    "date": "Jan 2026",
    "status": "Reference implementation",
    "summary": "Governed evidence contracts and a gated AKS delivery platform for decision auditability.",
    "stack": [
      "Azure",
      "Terraform",
      "AKS",
      "FastAPI",
      "SQL",
      "Power BI"
    ],
    "flow": [
      "Decision event",
      "Bronze",
      "Silver / rejects",
      "Gold facts",
      "Audit views"
    ],
    "design": "Separates the decision from its evidence using event contracts, rejection reason codes, curated data and SQL governance.",
    "evidence": "Reference implementation includes Terraform, Helm, local evidence generation and validation, Checkov/Infracost gates and KQL monitoring patterns.",
    "tradeoff": "Persisting evidence and rejects adds storage but makes data quality and decision history reviewable."
  },
  {
    "id": "mhd-platform",
    "title": "My Health Data Platform",
    "category": "Data & healthcare",
    "date": "Jan 2026",
    "status": "Reference architecture",
    "summary": "Identity-first multi-tenant health data ingestion, sharing and analytics.",
    "stack": [
      "FastAPI",
      "Azure",
      "MongoDB",
      "OCR/NLP",
      "RBAC"
    ],
    "flow": [
      "Health records",
      "Ingestion",
      "Tenant boundary",
      "Data stores",
      "Audit"
    ],
    "design": "Architecture for secure records, structured health history, tenant-scoped access and controlled sharing.",
    "evidence": "Original case study contains architecture and security evidence; cloud production mapping is distinguished from the application prototype.",
    "tradeoff": "Tenant isolation and auditability introduce design constraints that must be validated before handling regulated data.",
    "legacy": "/case-studies/mhd-platform",
    "image": "/images/architecture/healthcare/mhd-arc.png"
  },
  {
    "id": "living-care",
    "title": "Living Care / Grooming Platform",
    "category": "Data & healthcare",
    "date": "Jan 2026",
    "status": "Reference architecture",
    "summary": "A role-based service booking and approval system with analytics-ready operations.",
    "stack": [
      "Azure SQL",
      "Container Apps",
      "ADF",
      "Power BI"
    ],
    "flow": [
      "Resident request",
      "Staff approval",
      "Appointment",
      "SQL",
      "Analytics"
    ],
    "design": "Defines scoped facility operations, service approval and event-driven audit records.",
    "evidence": "The existing case study covers the operating data model and Azure architecture.",
    "tradeoff": "A minimal stack reduces complexity while still requiring tenant-scoped access checks.",
    "legacy": "/case-studies/living-care",
    "image": "/images/architecture/healthcare/grooming-arc.png"
  },
  {
    "id": "communitylife",
    "title": "CommunityLife Concierge",
    "category": "Full-stack",
    "date": "2026",
    "status": "Reference architecture",
    "summary": "Multi-tenant residential community and concierge operations.",
    "stack": [
      "Identity",
      "RBAC",
      "SaaS",
      "Data modeling"
    ],
    "flow": [
      "Resident portal",
      "Tenant context",
      "Requests / booking",
      "Admin workflows"
    ],
    "design": "Architecture for resident access, community events, concierge requests and facility administration.",
    "evidence": "Documented as a platform design in the public GitHub profile and earlier portfolio.",
    "tradeoff": "Tenant boundaries and approval workflows must be enforced at the service and data layers."
  },
  {
    "id": "palm-and-oaks",
    "title": "Palm & Oaks",
    "category": "Full-stack",
    "date": "Mar 2026",
    "status": "Application",
    "summary": "Experiential rental website delivered as an edge-oriented React experience.",
    "stack": [
      "React",
      "Vite",
      "Tailwind",
      "Cloudflare"
    ],
    "flow": [
      "Visitor",
      "React UI",
      "Static build",
      "Edge delivery"
    ],
    "design": "Responsive rental and experiences browsing, including expanded experiences and reviews.",
    "evidence": "Existing portfolio and repository document the React site and edge architecture.",
    "tradeoff": "Static content minimizes runtime complexity but dynamic booking requires a separate integration."
  },
  {
    "id": "sentinel-risk",
    "title": "Sentinel Risk Engine",
    "category": "Data & healthcare",
    "date": "Mar 2026",
    "status": "Prototype",
    "summary": "Asynchronous market-data and sentiment analytics with local AI inference.",
    "stack": [
      "Next.js",
      "FastAPI",
      "Kafka",
      "Redis",
      "Ollama",
      "Grafana"
    ],
    "flow": [
      "Request",
      "Kafka",
      "Data worker",
      "Local inference",
      "Redis state"
    ],
    "design": "API accepts jobs asynchronously, workers build bronze/silver/gold intelligence records and a UI polls cached results.",
    "evidence": "The documented stack separates ingestion, inference and observability. This is a technical project, not evidence of investment performance.",
    "tradeoff": "Queued inference avoids blocking request paths but requires eventual-consistency handling."
  },
  {
    "id": "quant-trading",
    "title": "Sentinel Trading System",
    "category": "Cloud & platform",
    "date": "Mar 2026",
    "status": "Prototype",
    "summary": "An event-driven quantitative research and time-series processing architecture.",
    "stack": [
      "FastAPI",
      "Redis",
      "TimescaleDB",
      "Docker"
    ],
    "flow": [
      "Market events",
      "Redis queue",
      "Worker",
      "TimescaleDB",
      "Analysis"
    ],
    "design": "Decouples incoming WebSocket events from database writers and model-based analysis.",
    "evidence": "Original case study documents the architectural pattern; later desktop work is not independently verified in GitHub.",
    "tradeoff": "Queueing reduces synchronous write bottlenecks but requires monitoring, recovery, and explicit risk controls.",
    "legacy": "/case-studies/quant-trading"
  },
  {
    "id": "sentinel-idp",
    "title": "Sentinel Developer Platform",
    "category": "Cloud & platform",
    "date": "Mar 2026",
    "status": "Reference implementation",
    "summary": "Self-service infrastructure workflows and policy-as-code controls.",
    "stack": [
      "Backstage",
      "Terraform",
      "OPA",
      "CI/CD"
    ],
    "flow": [
      "Developer request",
      "Template",
      "Policy gate",
      "IaC plan",
      "Approval"
    ],
    "design": "Developer portal templates and policy library support governed provisioning with pre-deployment checks.",
    "evidence": "Existing case study and public OPA library provide architecture and policy examples.",
    "tradeoff": "Self-service reduces manual work but demands strong guardrails and maintenance.",
    "repo": "sentinel-opa-library",
    "legacy": "/case-studies/sentinel-idp",
    "image": "/images/architecture/ai-guardrails/Sentinel-arc.png"
  },
  {
    "id": "finops-router",
    "title": "Predictive Runtime Router",
    "category": "Cloud & platform",
    "date": "Apr 2026",
    "status": "Prototype",
    "summary": "Cost-aware multi-cloud request routing that considers latency alongside pricing.",
    "stack": [
      "Azure",
      "AWS",
      "API gateway",
      "FinOps"
    ],
    "flow": [
      "Request",
      "Price / latency",
      "Routing decision",
      "Cloud region"
    ],
    "design": "Evaluates routing alternatives using cost and performance inputs.",
    "evidence": "Public runtime router repository and existing portfolio case study document the approach.",
    "tradeoff": "Cheapest infrastructure is not always the best user experience.",
    "repo": "runtime-finops-router",
    "legacy": "/case-studies/finops-router",
    "image": "/images/architecture/ai-guardrails/Finops-arc.png"
  },
  {
    "id": "finops-proxy",
    "title": "LLM FinOps Circuit Breaker",
    "category": "AI & automation",
    "date": "Mar 2026",
    "status": "Prototype",
    "summary": "Token-aware cost guardrails for model requests.",
    "stack": [
      "FastAPI",
      "Redis",
      "LLM",
      "FinOps"
    ],
    "flow": [
      "Prompt",
      "Token estimate",
      "Budget check",
      "Allow / block"
    ],
    "design": "Evaluates estimated request cost against limits before forwarding model calls.",
    "evidence": "Existing case study describes the circuit breaker and Redis-backed state.",
    "tradeoff": "Budget gating adds overhead but helps contain uncontrolled spend.",
    "repo": "FinOps-Oracle",
    "legacy": "/case-studies/finops-proxy",
    "image": "/images/architecture/ai-guardrails/ROI-arc.png"
  },
  {
    "id": "aegis-engine",
    "title": "Aegis Remediation Engine",
    "category": "Cloud & platform",
    "date": "Apr 2026",
    "status": "Prototype",
    "summary": "Kubernetes egress governance and remediation for unauthorized AI endpoints.",
    "stack": [
      "Kubernetes",
      "CoreDNS",
      "NetworkPolicy",
      "Python"
    ],
    "flow": [
      "DNS signal",
      "Policy evaluation",
      "Quarantine",
      "Audit"
    ],
    "design": "Explores detection and policy-driven isolation of suspicious workload egress.",
    "evidence": "Public source and existing case study show the remediation architecture.",
    "tradeoff": "Automated containment must account for false positives and operational recovery.",
    "repo": "aegis-remediation-engine",
    "legacy": "/case-studies/aegis-engine",
    "image": "/images/architecture/core-infra/Aegis-arc.png"
  },
  {
    "id": "identity-mesh",
    "title": "Behavioral Identity Mesh",
    "category": "Cloud & platform",
    "date": "Apr 2026",
    "status": "Prototype",
    "summary": "Context-aware authorization and revocation for zero-trust access.",
    "stack": [
      "Identity",
      "Zero trust",
      "Policy",
      "Telemetry"
    ],
    "flow": [
      "Request",
      "Identity context",
      "Policy",
      "Allow / revoke"
    ],
    "design": "Evaluates access using identity context rather than a static network perimeter.",
    "evidence": "Public code and existing case study document the design.",
    "tradeoff": "Dynamic evaluation trades added latency for more context-sensitive access decisions.",
    "repo": "zero-trust-identity-mesh",
    "legacy": "/case-studies/identity-mesh",
    "image": "/images/architecture/core-infra/Identity-arc.png"
  },
  {
    "id": "sre-bot",
    "title": "Autonomous SRE Assistant",
    "category": "Cloud & platform",
    "date": "Mar 2026",
    "status": "Prototype",
    "summary": "Local LLM-assisted Kubernetes incident triage.",
    "stack": [
      "Kubernetes",
      "Falco",
      "Ollama",
      "Python"
    ],
    "flow": [
      "Runtime signal",
      "Triage",
      "Local inference",
      "Suggested remediation"
    ],
    "design": "Translates runtime and cluster events into incident context and suggested remediation.",
    "evidence": "Existing case study and SRE project repository describe event triage.",
    "tradeoff": "Human verification is important before executing remediation against real workloads.",
    "legacy": "/case-studies/sre-bot",
    "image": "/images/architecture/core-infra/SRE-arc.png"
  },
  {
    "id": "agentic-governance",
    "title": "Enterprise AI Governance Suite",
    "category": "AI & automation",
    "date": "May 2026",
    "status": "Prototype",
    "summary": "Three complementary controls for agent identity, machine access and data provenance.",
    "stack": [
      "OIDC",
      "FastAPI",
      "IAM",
      "SHA-256",
      "RAG"
    ],
    "flow": [
      "Agent request",
      "Intent check",
      "Identity policy",
      "Evidence ledger"
    ],
    "design": "Combines agentic API broker, identity dark matter detection and cryptographic RAG ledger.",
    "evidence": "All three components have public repositories connected through the original AI governance overview.",
    "tradeoff": "Policy evaluation and integrity checks complement, rather than replace, operational security review.",
    "repo": "zero-trust-agentic-broker",
    "legacy": "/ai-guardrails",
    "image": "/images/ai-guardrails/agentic-broker-series.PNG"
  },
  {
    "id": "jarvis",
    "title": "JARVIS Local Assistant",
    "category": "AI & automation",
    "date": "Apr 2026",
    "status": "Prototype",
    "summary": "Local model chat and tooling with streaming, file attachments and voice input.",
    "stack": [
      "Node.js",
      "Express",
      "Ollama",
      "JavaScript"
    ],
    "flow": [
      "Chat UI",
      "Express API",
      "Local model",
      "Streaming response"
    ],
    "design": "Local model inference, optional search, browser-stored history and model selection.",
    "evidence": "README documents offline-capable chat and separate backend/search utilities.",
    "tradeoff": "Local inference protects the model execution boundary, but optional web search and browser voice features may use network services."
  },
  {
    "id": "platform-experiments",
    "title": "Infrastructure Experiments",
    "category": "Cloud & platform",
    "date": "May–Jun 2026",
    "status": "Early-stage research",
    "summary": "Exploratory repositories for isolated CI/CD, kernel-level security and regulated gateway patterns.",
    "stack": [
      "Firecracker",
      "eBPF",
      "CI/CD",
      "Zero trust"
    ],
    "flow": [
      "Research question",
      "Threat model",
      "Prototype structure",
      "Validation plan"
    ],
    "design": "Firecracker CI/CD mesh, eBPF immune system and FedRAMP gateway repositories are early-stage explorations.",
    "evidence": "Recent commits indicate initial structure or initial commit rather than verified implementation.",
    "tradeoff": "These are research directions, not claims of deployed infrastructure or compliance."
  }
];
