// Fill in the three empty fields on each project to publish its debugging story and repository.
export type Project = {
  kind: string;
  title: string;
  blurb: string;
  problem?: string;
  part?: string;
  tools?: string;
  href?: string;
  broke: string;
  fixed: string;
  github: string;
};

export const projects: Project[] = [
  {
    kind: 'UI/UX design', title: 'Software Buyers Guide',
    blurb: 'An editorial-style guide for software buyers: issue-format breakdowns of B2B SaaS companies and go-to-market trends. Designed and built the site as a UI/UX project.',
    href: 'https://software-buyer-guide.vercel.app/',
    broke: '',
    fixed: '',
    github: '',
  },
  {
    kind: 'Workflow automation', title: 'LinkedIn Job Scraper',
    blurb: 'Python and Playwright tool that collects job listings and exports structured data to CSV.',
    problem: 'Repetitive manual job search.', part: 'Developed the tool end to end.',
    tools: 'Python · Playwright · CSV',
    broke: '',
    fixed: '',
    github: '',
  },
  {
    kind: 'Lead research tool', title: 'Intent Catcher',
    blurb: 'Extended a lead research workflow with LinkedIn scraping for post content and author profile details.',
    problem: 'Leads lacked context.', part: 'Extended the workflow with scraping.',
    broke: '',
    fixed: '',
    github: '',
  },
  {
    kind: 'Lead research tool', title: 'Studio Tracker',
    blurb: 'Scrapes web pages and their articles, then turns them into leads for studios we might have missed.',
    problem: 'Find studios that might have been missed.', part: 'Scrapes web pages and their articles for studio leads.',
    broke: '',
    fixed: '',
    github: '',
  },
  {
    kind: 'Research dashboard', title: 'AI News Discovery Engine',
    blurb: 'Collects about 50 articles per scraping run from multiple sources, consolidating AI, tech and industry updates.',
    problem: 'Too many sources to track.', part: 'Built the dashboard and structured the data.',
    href: 'https://news-engine-ji0f.onrender.com',
    broke: '',
    fixed: '',
    github: '',
  },
  {
    kind: 'Website', title: 'Thenga Labs',
    blurb: 'The Thenga Labs company website, designed and built from scratch.',
    href: 'https://thengalabs.xyz',
    broke: '',
    fixed: '',
    github: '',
  },
];
export const experience = {
  company: 'Thenga Labs',
  role: 'AI Product Management Intern',
  dates: 'Jun – Sep 2026',
  detail: 'I used team feedback to find where everyday work slowed down. I helped prioritise features and build tools that made task completion 3× faster. I also studied competitors and recommended what to build next.',
  skills: ['User research', 'Product development', 'Market research', 'Workflow automation'],
};
export const notes = [
  { id: 'n1', text: 'Interested in AI and emerging technologies', tone: 'yellow', rot: -3 },
  { id: 'n2', text: 'Exploring and analysing new products', tone: 'pink', rot: 2 },
  { id: 'n3', text: 'Understanding user behaviour and solving problems', tone: 'yellow', rot: 3 },
  { id: 'n4', text: "Building things that make people's lives easier", tone: 'white', rot: -2 },
];

