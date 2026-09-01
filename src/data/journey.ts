// ------------------------------------------------------------------
// JOURNEY DATA
// The story of Sanket's growth as a QA professional, rendered as an
// animated vertical timeline. Each phase carries an `icon` key that
// maps to an SVG in the Journey component (kept as a string so this
// remains a plain .ts data file).
// ------------------------------------------------------------------
export interface JourneyPhase {
  period: string
  title: string
  tag: string // phase tag shown on the timeline node
  icon: string // sprite key resolved in the Journey component
  points: string[]
}

export const journey: JourneyPhase[] = [
  {
    period: 'April 2025',
    title: 'The First Step',
    tag: 'QA Intern',
    icon: 'home',
    points: [
      'Joined as a QA Intern.',
      'Mastered testing fundamentals — test cases, test plans, and bug tracking.',
      'Learned how a real quality process runs, end to end.',
    ],
  },
  {
    period: 'Internship Phase',
    title: 'Learning in the Trenches',
    tag: 'Intern to Real Work',
    icon: 'search',
    points: [
      'Practiced real-world testing across multiple modules.',
      'Worked hands-on with API testing, regression testing, and security basics.',
      'Contributed to shipping stable releases as a team.',
    ],
  },
  {
    period: 'November 2025',
    title: 'Taking Ownership',
    tag: 'Full-Time QA Engineer',
    icon: 'check',
    points: [
      'Converted to a full-time QA Engineer.',
      'Took ownership of modules and the defect lifecycle.',
      'Began working on AI testing and advanced output validation.',
    ],
  },
  {
    period: 'Present',
    title: 'Raising the Bar',
    tag: 'QA Engineer',
    icon: 'shield',
    points: [
      'Handling AI/LLM testing to keep model output honest.',
      'Running security testing focused on the OWASP Top 10.',
      'Owning API validation, performance testing, and release quality.',
      'Zero critical bug escapes across 3 consecutive UAT cycles.',
    ],
  },
]