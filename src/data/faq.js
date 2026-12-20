export const homeFaq = [
  {
    q: 'Who is Jacob C. Smith?',
    a: 'Jacob C. Smith is an IT consultant based in Buckhannon, West Virginia. He runs Chandlar\'s Enterprises: computer and network support, websites, data and spreadsheets, and practical automation for community lenders, nonprofits, and small businesses. Before that: seven years of enterprise sales and account management (FleetPride, Cole Truck Parts), the NewForce Cohort 11 data analytics program, and data/IT work including an internal operations and compliance application for Readyfuels.',
  },
  {
    q: 'What is Jacob looking for?',
    a: 'IT consulting work for small businesses, nonprofits, and community lenders: computer and network support, websites, data and spreadsheets, and practical automation — see the Services page.',
  },
  {
    q: 'What is Jacob currently working on?',
    a: 'CONSIM, a signal-processing framework; the GitHub Language Analysis Platform, a data-analysis capstone across 1,200+ repositories; an internal operations and compliance application and a 105-formula safety + KPI Excel workbook for Readyfuels; and JCLAW / kairos on the local-first AI infrastructure side.',
  },
  {
    q: 'What is CONSIM?',
    a: 'CONSIM is a framework for real-time pattern detection in high-dimensional time-series data, built with PyTorch and JAX. It includes phase-coherence tracking and spectral-analysis modules for streaming anomaly detection.',
  },
  {
    q: 'What is JCLAW?',
    a: 'JCLAW is a SQLite-backed agentic runtime that treats the LLM API as a programmable execution environment. It supports persistent sessions, multi-provider routing (Anthropic, OpenAI, Groq, Gemini, Ollama, LM Studio, OpenRouter), conversation branching, response diffing, agentic loops, evals, and MCP dual-mode operation.',
  },
  {
    q: 'How do I get in touch with Jacob?',
    a: 'Start by emailing jacobcsmithd@gmail.com with a one-paragraph description of the role or problem. For consulting engagements, most start with a free 30-minute discovery call to confirm fit before any scoping work.',
  },
]

export const servicesFaq = [
  {
    q: 'How much do engagements cost?',
    a: 'Engagement cost depends on scope. Discovery calls are free. A typical 2-week analytics pilot lands in the low five figures; AI red-team reviews scale with surface area; local-first AI builds are quoted after a hardware and architecture assessment.',
  },
  {
    q: 'Do you work with companies outside the US?',
    a: 'Yes. Most work happens asynchronously over Slack, Linear, or email, with weekly video syncs. Time-zone overlap of at least 3 hours per business day is preferred but not required.',
  },
  {
    q: 'Can you sign an NDA before scoping?',
    a: 'Yes. I will sign your NDA or provide a mutual NDA before any sensitive details are shared.',
  },
  {
    q: 'Do you offer ongoing retainers?',
    a: 'Yes. After a successful initial engagement, many clients move into a monthly retainer for iteration, on-call analysis, and training.',
  },
  {
    q: 'Why local-first AI?',
    a: 'Local-first AI keeps data, prompts, and conversations on your infrastructure. It eliminates telemetry leakage, supports air-gapped environments, and gives you full reproducibility. For sensitive work it is often the only defensible architecture.',
  },
  {
    q: 'Why both analytics and AI?',
    a: 'Both are systems work. A dashboard a leadership team uses every Monday and a three-subagent stack with a persistent identity layer share more than they look like — both are exercises in modeling a workflow, instrumenting it, and shipping something that survives contact with reality. Working across both keeps each grounded in the other.',
  },
]

export default { homeFaq, servicesFaq }
