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
    title: 'Manual Testing',
    blurb: 'The fundamentals that catch what others miss',
    skills: [
      { name: 'Test Case Design', level: 94, accent: '#34d399', icon: '✚' },
      { name: 'Regression Testing', level: 92, accent: '#38bdf8', icon: '⇄' },
      { name: 'UAT', level: 90, accent: '#f5b544', icon: '✓' },
      { name: 'Jira', level: 93, accent: '#2563eb', icon: '◧' },
    ],
  },
  {
    title: 'Web & Mobile',
    blurb: 'Coverage across every screen and device',
    skills: [
      { name: 'Web App Testing', level: 92, accent: '#38bdf8', icon: '▣' },
      { name: 'Android Testing', level: 88, accent: '#34d399', icon: '▤' },
      { name: 'Cross-Browser Testing', level: 90, accent: '#f5b544', icon: '⇆' },
      { name: 'Responsive Testing', level: 89, accent: '#f472b6', icon: '▭' },
    ],
  },
  {
    title: 'API & Security',
    blurb: 'Contract, auth, and access-control confidence',
    skills: [
      { name: 'Postman', level: 92, accent: '#ff5016', icon: '↗' },
      { name: 'REST APIs', level: 90, accent: '#38bdf8', icon: '⇅' },
      { name: 'OWASP Top 10', level: 88, accent: '#f97316', icon: '🛡' },
      { name: 'OWASP ZAP', level: 85, accent: '#f5b544', icon: '⌖' },
    ],
  },
  {
    title: 'Performance',
    blurb: 'Proving it holds under real load',
    skills: [
      { name: 'Apache JMeter', level: 85, accent: '#d97706', icon: '≋' },
      { name: 'Load & Stress Testing', level: 84, accent: '#f97316', icon: '↑' },
      { name: 'Response Time Analysis', level: 86, accent: '#38bdf8', icon: '⏱' },
    ],
  },
  {
    title: 'Database',
    blurb: 'Verifying what the app claims',
    skills: [
      { name: 'PostgreSQL', level: 86, accent: '#336791', icon: 'DB' },
      { name: 'MySQL', level: 84, accent: '#00758f', icon: 'DB' },
      { name: 'SQL', level: 88, accent: '#f5b544', icon: '⌘' },
    ],
  },
  {
    title: 'Automation & AI',
    blurb: 'Keeping model output honest',
    skills: [
      { name: 'Selenium (Basics)', level: 75, accent: '#43b02a', icon: '⚙' },
      { name: 'Prompt Testing', level: 90, accent: '#8a63ff', icon: '❯' },
      { name: 'LLM Output Validation', level: 88, accent: '#ff50a0', icon: '❋' },
      { name: 'Hallucination Detection', level: 86, accent: '#34d399', icon: '✕' },
    ],
  },
]
