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
    role: 'Software QA Engineer',
    company: 'IQ Innovation Hub LLP',
    location: 'Pune, India',
    description:
      'Full-time QA ownership across web, mobile, and desktop products — covering test planning, API and database validation, performance, security, and AI/LLM output testing.',
    stack: ['Manual Testing', 'Postman', 'PostgreSQL', 'JMeter', 'OWASP ZAP', 'Jira'],
    highlights: [
      'Prepared test plans and 100+ test cases across 5+ modules, achieving zero critical bug escapes over 3 UAT cycles.',
      'Validated REST APIs and PostgreSQL backends, including authentication, CRUD operations, ETL pipelines, and data integrity.',
      'Ran performance, load, stress, and security testing with JMeter for 500+ concurrent users, plus OWASP-based checks.',
      'Managed 15+ high-priority defects end-to-end in Jira and supported Android, cross-browser, and CI/CD release validation.',
    ],
  },
  {
    period: 'Apr 2025 — Oct 2025',
    role: 'Software Testing Intern',
    company: 'IQ Innovation Hub LLP',
    location: 'Pune, India',
    description:
      'Built QA fundamentals across web and Android applications — manual testing, test case design, API checks in Postman, and defect tracking in Jira.',
    stack: ['Manual Testing', 'Test Design', 'Postman', 'Jira'],
    highlights: [
      'Performed Functional, UI, Smoke, Sanity, and Regression testing on web and Android applications.',
      'Prepared and executed test cases, tracked defects in Jira, and retested fixes with developers.',
      'Covered positive, negative, and edge cases while maintaining test execution records.',
    ],
  },
]
