// ------------------------------------------------------------------
// EXPERIENCE TIMELINE DATA
// Complements the Journey story with metric-driven roles. Each entry
// renders a node on the vertical timeline.
// ------------------------------------------------------------------
export interface Experience {
  period: string
  role: string
  company: string
  location: string
  description: string
  stack: string[]
  highlights: string[]
}

export const experiences: Experience[] = [
  {
    period: 'Nov 2025 — Present',
    role: 'QA Engineer',
    company: 'Quality Engineering',
    location: 'Pune, India',
    description:
      'Full-time ownership of modules and the defect lifecycle, now spanning AI/LLM testing, OWASP security passes, API validation, and performance testing.',
    stack: ['AI Testing', 'OWASP', 'Postman', 'JMeter'],
    highlights: [
      'Zero critical bug escapes across 3 consecutive UAT cycles.',
      'Own end-to-end defect lifecycle in Jira for multiple modules.',
      'Run performance models with JMeter on key user journeys.',
    ],
  },
  {
    period: 'Apr 2025 — Nov 2025',
    role: 'QA Intern → QA Engineer',
    company: 'Internship',
    location: 'Pune, India',
    description:
      'Started on the fundamentals — test cases and bug tracking — then grew into API, regression, and security basics across multiple modules before converting to full-time.',
    stack: ['Test Design', 'Regression', 'Postman', 'Security Basics'],
    highlights: [
      'Contributed to testing and shipping multiple modules.',
      'Built a strong foundation in real-world QA processes.',
      'Stepped up to take ownership of module quality and defect lifecycle.',
    ],
  },
]