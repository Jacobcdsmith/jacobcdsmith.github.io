import SEO from '../components/SEO.jsx'
import Section from '../components/Section.jsx'
import CVDownload from '../components/CVDownload.jsx'
import profile from '../data/profile.js'
import { breadcrumbSchema } from '../lib/structured-data.js'

const items = [
  {
    title: 'Owner — Chandlar\'s Enterprises',
    org: 'Chandlar\'s Enterprises',
    period: 'October 2026 — present',
    location: 'Buckhannon, WV (remote, worldwide)',
    bullets: [
      'Local practice offering flat-rate repair work — diagnostics, virus cleanup, SSD and RAM installs, and data recovery — alongside IT support, fixed-price websites, and small-business analytics.',
      'Data Analyst and Developer at Readyfuels (September 2025 — July 2026): built an internal operations and compliance application with QR-driven capture, browser geolocation validation, and a Power Automate pipeline into Excel, plus companion workbooks for field safety scoring and KPIs (105 formulas).',
      'Local-first AI/agent infrastructure: JCLAW (SQLite-backed agentic runtime) and kairos (provenance-first local knowledge tool).',
      'Operational analytics engagements: SQL, Python, BI dashboards, forecasts, and decision systems for ops leaders and small teams.',
      'Pro bono digital infrastructure: regional hospitality client (ecommerce platform pivot evaluation) and Spark / sparkwv.org (zero-downtime email infrastructure migration to Google Workspace).',
    ],
  },
  {
    title: 'Data & Software Projects — CONSIM, GitHub Language Analysis Platform',
    org: 'Independent / NewForce capstone work',
    period: '2024 — present',
    location: 'Remote',
    bullets: [
      'CONSIM: a signal-processing framework for real-time pattern detection in high-dimensional time-series data, with phase-coherence tracking and spectral-analysis modules for streaming anomaly detection.',
      'GitHub Language Analysis Platform: a six-notebook data-analysis pipeline (ANOVA-backed language comparison, correlation analysis, 3D visualization) across 1,200+ repositories, feeding an interactive React/Plotly dashboard.',
      'Enterprise Predictive Analytics Platform: classification engine over 200k+ records, served via a REST API and a TypeScript executive dashboard.',
      'Traffic Safety & Infrastructure Optimization: spatio-temporal analysis of 218,319 municipal traffic-accident records, analyzed by time, location, and collision type.',
    ],
  },
  {
    title: 'Account Manager',
    org: 'FleetPride',
    period: 'September 2022 — June 2024',
    location: 'Buckhannon, WV',
    bullets: [
      'Managed B2B customer accounts; client-facing account management and follow-through.',
      'Automated CRM reporting via SQL to flag churn risk.',
      'Built demand-forecasting views in Power BI for inventory planning.',
    ],
  },
  {
    title: 'Outside Sales Representative',
    org: 'Cole Truck Parts',
    period: '2021 — 2022',
    location: 'Jane Lew, WV',
    bullets: [
      'Outside sales and account work with commercial customers.',
    ],
  },
  {
    title: 'NewForce Cohort 11 — Data Analytics Program Graduate',
    org: 'NewForce / Mountwest Community & Technical College',
    period: 'July — December 2025',
    location: 'Remote / WV',
    bullets: [
      'Intensive data analytics program: SQL window functions, Python statistical computing, dashboard architecture.',
      'DataCamp Certified: AI Engineer for Data Scientists Associate, Python Data Associate; plus Data Literacy and AI Fundamentals certifications.',
    ],
  },
  {
    title: 'Data Analyst Program',
    org: 'Mountwest Community & Technical College',
    period: '',
    location: 'Remote',
    bullets: [
      'Completed a data analyst training program covering data collection, analysis, and reporting fundamentals.',
    ],
  },
  {
    title: 'Community / Networking — Bridging Innovations Morgantown',
    org: 'Bridging Innovations',
    period: '2025 — present',
    location: 'Morgantown, WV',
    bullets: [
      'Active participant in the Morgantown technology community as a networking and collaboration anchor.',
    ],
  },
]

export default function Experience() {
  return (
    <>
      <SEO
        title="Experience"
        description="IT consultant in Buckhannon, WV: Chandlar's Enterprises, internal operations application for Readyfuels, NewForce Cohort 11, enterprise sales background at FleetPride and Cole Truck Parts."
        path="/experience"
        jsonLd={[
          breadcrumbSchema([
            { name: 'Home', url: profile.siteUrl },
            { name: 'Experience', url: `${profile.siteUrl}/experience` },
          ]),
        ]}
      />

      <header className="page-intro">
        <div className="container">
          <p className="page-eyebrow">Experience</p>
          <h1 className="page-title">Selected work.</h1>
          <p className="page-lead">
            A short version. For the long version, download the résumé or email for references on
            specific engagements.
          </p>
          <aside className="answer-box">
            <p className="answer-box-label">TL;DR</p>
            <p>
              <strong>{profile.name}</strong> spent seven years in enterprise sales and account
              management (FleetPride, Cole Truck Parts) before completing the NewForce Cohort 11
              data analytics program. He now runs Chandlar's Enterprises — IT support, websites,
              data and spreadsheets, and practical automation — and built an internal operations
              and compliance application for{' '}
              <a href="https://readyfuels.com" target="_blank" rel="noopener noreferrer">Readyfuels</a>.
              Available for IT consulting engagements.
            </p>
          </aside>
          <div className="hero-actions">
            <CVDownload variant="primary" size="md" />
          </div>
        </div>
      </header>

      <Section>
        <div className="timeline">
          {items.map(item => (
            <article key={item.title} className="timeline-item">
              <h3>{item.title}</h3>
              <div className="timeline-meta">
                <span>{item.org}</span>
                {item.period && (
                  <>
                    <span>·</span>
                    <span>{item.period}</span>
                  </>
                )}
                <span>·</span>
                <span>{item.location}</span>
              </div>
              <ul>
                {item.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>
    </>
  )
}
