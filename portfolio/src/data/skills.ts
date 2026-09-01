// ------------------------------------------------------------------
// SKILLS DATA
// Six categories matching Sanket's QA toolbelt. Each skill carries a
// level (1 - 100) and a custom accent hue for its progress bar.
// ------------------------------------------------------------------
export interface Skill {
  name: string
  level: number // 1 - 100
  accent?: string // css color used for the fill
  icon?: string // emoji / glyph visual anchor
}

export interface SkillCategory {
  title: string
  blurb: string
  skills: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'QA Testing',
    blurb: 'The fundamentals that catch what others miss',
    skills: [
      { name: 'Test Case Design', level: 94, accent: '#34d399', icon: '✚' },
      { name: 'Regression Testing', level: 92, accent: '#38bdf8', icon: '⇄' },
      { name: 'UAT', level: 90, accent: '#f5b544', icon: '✓' },
    ],
  },
  {
    title: 'AI Testing',
    blurb: 'Keeping LLM output honest',
    skills: [
      { name: 'Prompt Testing', level: 90, accent: '#8a63ff', icon: '❯' },
      { name: 'Output Validation', level: 88, accent: '#ff50a0', icon: '❋' },
      { name: 'Hallucination Detection', level: 86, accent: '#34d399', icon: '✕' },
    ],
  },
  {
    title: 'Security Testing',
    blurb: 'OWASP-driven, release after release',
    skills: [
      { name: 'OWASP Top 10', level: 88, accent: '#f97316', icon: '🛡' },
      { name: 'Auth / JWT Testing', level: 85, accent: '#f5b544', icon: '🔑' },
      { name: 'Input Validation', level: 90, accent: '#f472b6', icon: '±' },
    ],
  },
  {
    title: 'API Testing',
    blurb: 'End-to-end contract confidence',
    skills: [
      { name: 'Postman', level: 92, accent: '#ff5016', icon: '↗' },
      { name: 'REST APIs', level: 90, accent: '#38bdf8', icon: '⇅' },
    ],
  },
  {
    title: 'Tools',
    blurb: 'The daily drivers of a QA lifecycle',
    skills: [
      { name: 'Jira', level: 93, accent: '#2563eb', icon: '◧' },
      { name: 'JMeter', level: 85, accent: '#d97706', icon: '≋' },
    ],
  },
  {
    title: 'Database',
    blurb: 'Verifying what the app claims',
    skills: [
      { name: 'PostgreSQL', level: 86, accent: '#336791', icon: 'DB' },
      { name: 'SQL', level: 88, accent: '#f5b544', icon: '⌘' },
    ],
  },
]