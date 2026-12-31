// ─────────────────────────────────────────────────────────────
// EDIT YOUR SITE HERE. Change the words between the quotes,
// save, and redeploy. You do not need to touch any other file.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Joseph Laji Simbeye',
  shortName: 'Joseph Simbeye',
  otherNames: ['Joseph Simbeye', 'Joseph Mutah Simbeye'], // other names people may search
  role: 'Founder and software developer',
  location: 'Zambia',
  email: '',        // e.g. 'joseph@yourdomain.com'. Left empty = no email link is shown.
  phone: '',        // e.g. '+260 97 0000000'. Left empty = hidden.
  cv: '',           // put cv.pdf in the "public" folder, then write '/cv.pdf'
  url: '',          // your live address, e.g. 'https://yoursite.netlify.app'
  github: 'https://github.com/josephlanjisimbeye',
  linkedin: 'https://www.linkedin.com/in/joseph-mutah-simbeye-806208445/',
};

export const services = [
  { title: 'Web development', detail: 'Responsive websites and web applications that work well on phones, tablets and computers.', points: ['Business and personal websites', 'Web applications', 'Database-backed systems'] },
  { title: 'Software engineering', detail: 'Structured, maintainable software designed around the people who will use it.', points: ['Planning and system design', 'Business software', 'Testing and improvement'] },
  { title: 'Automation', detail: 'Digital workflows that cut down repetitive manual work.', points: ['Mapping the current process', 'Automating routine steps', 'Simple reporting'] },
  { title: 'Artificial intelligence', detail: 'Exploring where intelligent tools can solve a practical problem.', points: ['Idea exploration', 'Prototypes', 'Adding AI features to apps'] },
];

export const process = [
  { title: 'Understand', detail: 'We talk about the problem, who it affects and what a good result looks like.' },
  { title: 'Plan', detail: 'I set out the features, the tools and what gets built first.' },
  { title: 'Build', detail: 'The work is built in stages, so you can see it and give feedback early.' },
  { title: 'Launch and improve', detail: 'We test it, put it online and fix what real use reveals.' },
];

export const toolkit = [
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'PHP', 'Python', 'C++'] },
  { group: 'Web', items: ['HTML and CSS', 'React', 'Next.js'] },
  { group: 'Data and workflow', items: ['MySQL', 'Git and GitHub'] },
];

export const projects = [
  { name: 'Accounting Management System', type: 'Business software', status: 'Planned', description: 'A modular accounting platform covering accounts, ledgers, transactions and reporting.', tags: ['PHP', 'MySQL'], link: '' },
  { name: 'AI and automation concepts', type: 'Research and development', status: 'Exploring', description: 'Ways intelligent tools and automation can improve everyday digital processes.', tags: ['AI', 'Automation'], link: '' },
  { name: 'Web application projects', type: 'Web development', status: 'Ongoing', description: 'A growing collection of web work focused on practical problems and accessible experiences.', tags: ['Web', 'Interface design'], link: '' },
];

// These two sections stay hidden until you add something real.
// Example: { title: 'BSc Computer Science', place: 'University name', period: '2023 to 2026', detail: '' }
export const education: { title: string; place: string; period: string; detail: string }[] = [];
export const experience: { title: string; place: string; period: string; detail: string }[] = [];

export const faqs = [
  { q: 'What kind of work can I contact you about?', a: 'Software projects, websites, automation ideas, collaborations and professional opportunities.' },
  { q: 'What should I include in my message?', a: 'What you want to build or solve, who will use it, and any date you are working towards.' },
  { q: 'Do you only work with people in Zambia?', a: 'I am based in Zambia. Send a message wherever you are and we can discuss whether remote work suits the project.' },
];
