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
    blurb: 'Developed a job discovery tool that pulls role-specific listings and complete job descriptions based on selected filters, consolidating opportunities into an easy-to-review CSV.',
    problem: 'Finding relevant job opportunities meant repeatedly searching LinkedIn, scrolling through listings and manually collecting information.',
    broke: '',
    fixed: '',
    github: 'https://github.com/Geeta0521/thenga-job-scrapper',
  },
  {
    kind: 'Finding opportunities in conversations', title: 'Intent Catcher',
    blurb: 'Built a lead discovery tool that turns targeted Google queries into a structured collection of potential B2B leads, making intent-based prospect research less manual.',
    problem: 'Potential B2B leads weren\'t always actively looking for agencies through traditional channels. Some were already expressing their needs through public social media conversations.',
    broke: '',
    fixed: '',
    github: 'https://github.com/Geeta0521/buyer-intent',
  },
  {
    kind: 'Finding what\'s missing from the map', title: 'Studio Tracker',
    blurb: 'Developed a news-driven discovery tool that scans gaming publications, identifies studios mentioned in articles and flags those missing from the existing database.',
    problem: 'Existing studio databases relied heavily on platforms like LinkedIn, leaving out studios that surfaced only through industry news. Finding these gaps manually meant hours of repetitive research.',
    broke: '',
    fixed: '',
    github: 'https://github.com/Geeta0521/Studio-Tracker',
  },
  {
    kind: 'Research dashboard', title: 'AI News Discovery Engine',
    blurb: 'Built a centralized news discovery platform that aggregates 50+ articles from multiple sources, organizes them by category and brings scattered industry updates into one place.',
    problem: 'Keeping up with AI and tech developments meant switching between multiple publications every day, making relevant updates harder to discover and track.',
    href: 'https://news-engine-ji0f.onrender.com',
    broke: '',
    fixed: '',
    github: 'https://github.com/Geeta0521/News-Engine',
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
  detail: 'Collaborated with cross-functional teams to identify workflow gaps and product opportunities. Built internal tools that reduced task completion time by 3×, supported data enrichment and lead discovery, and conducted market and competitor research for product development and feature prioritisation.',
  skills: ['User research', 'Product development', 'Market research', 'Workflow automation'],
};
export const notes = [
  { id: 'n1', text: 'Interested in AI and emerging technologies', tone: 'yellow', rot: -3 },
  { id: 'n2', text: 'Exploring and analysing new products', tone: 'pink', rot: 2 },
  { id: 'n3', text: 'Understanding user behaviour and solving problems', tone: 'yellow', rot: 3 },
  { id: 'n4', text: "Building things that make people's lives easier", tone: 'white', rot: -2 },
];

