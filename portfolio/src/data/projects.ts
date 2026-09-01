// ------------------------------------------------------------------
// PROJECTS DATA
// ---------------
// Each project defines a gradient + accent used to render a unique,
// abstract "cover" in pure CSS (no image assets), plus an `outcome`
// line surfacing the metric-driven result of the QA work.
// The `featured` flag renders a project larger, centered & highlighted.
// ------------------------------------------------------------------
export interface Project {
  title: string
  category: string
  year: string
  description: string
  gradient: string // css background for the cover tile
  accent: string
  stack: string[]
  outcome: string // headline result of the QA engagement
  url: string
  // seed drives deterministic pseudo-random tile geometry
  seed: number
  // renders the larger, centered, glowing "currently building" card
  featured?: boolean
  badge?: string // optional small status badge (e.g. "Currently Building")
}

export const projects: Project[] = [
  {
    title: 'Matrix Chat Platform',
    category: 'SECURITY · API QA',
    year: '2025',
    description:
      'Security testing across the full API surface of a real-time chat platform — mapping endpoints, breaking access-control assumptions, and proving every flaw before launch.',
    gradient: 'linear-gradient(135deg, #38bdf8 0%, #f472b6 100%)',
    accent: '#38bdf8',
    stack: ['OWASP ZAP', 'Postman', 'REST', 'Jira'],
    outcome: 'IDOR & access-control vulnerabilities found & fixed pre-launch',
    url: '#',
    seed: 3,
  },
  {
    title: 'Hotel365 (AI Platform)',
    category: 'AI · LLM QA',
    year: '2025',
    description:
      'Prompt testing and output validation for an AI-powered hospitality platform: verifying AI-generated insights, catching hallucinations and edge cases, and validating backend data with SQL.',
    gradient: 'linear-gradient(135deg, #34d399 0%, #8a63ff 100%)',
    accent: '#34d399',
    stack: ['Prompt Testing', 'PostgreSQL', 'SQL', 'Postman'],
    outcome: 'Hallucinations & edge cases caught before reaching users',
    url: '#',
    seed: 7,
  },
  {
    title: 'Wardyn',
    category: 'SECURITY · PLATFORM · SCANNER QA',
    year: '2026',
    description:
      'A security testing platform with 30+ automated scanners designed to detect vulnerabilities across applications before production.',
    gradient: 'linear-gradient(135deg, #f5b544 0%, #8a63ff 100%)',
    accent: '#f5b544',
    stack: ['Security Testing', 'OWASP', 'API Testing', 'Automation'],
    outcome: '30+ scanners detecting vulnerabilities early',
    url: '#',
    seed: 13,
    featured: true,
    badge: 'Currently Building',
  },
]