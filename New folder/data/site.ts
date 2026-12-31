// ─────────────────────────────────────────────────────────────
// EDIT YOUR SITE HERE. Change the words between the quotes,
// save, and redeploy. You do not need to touch any other file.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Joseph Lanji Simbeye',
  shortName: 'Joseph Simbeye',
  otherNames: ['Joseph Simbeye'], // other names people may search
  role: 'Founder and software developer',
  location: 'Zambia',
  hometown: 'Mufulira, Copperbelt, Zambia',
  companyStarted: '2024',
  email: '',        // e.g. 'joseph@yourdomain.com'. Left empty = no email link is shown.
  phone: '',        // e.g. '+260 97 0000000'. Left empty = hidden.
  cv: '',           // put cv.pdf in the "public" folder, then write '/cv.pdf'
  url: '',          // your live address, e.g. 'https://yoursite.netlify.app'
  github: 'https://github.com/josephlanjisimbeye',
  linkedin: 'https://www.linkedin.com/in/joseph-mutah-simbeye-806208445/',
};

// Your biography, one paragraph per line.
export const bio = [
  'I’m Joseph Lanji Simbeye, a founder and software developer. I grew up in Mufulira on Zambia’s Copperbelt, and I still live there.',
  'I am currently studying for a Bachelor of Science in Information Systems and Business Analytics, and I hold certificates in Information Systems and Project Management.',
  'In 2024 I started Alpha Blink Technologies. My projects include accounting information systems, the Sentinel security app and database design work.',
  'I enjoy turning ideas into practical digital products and building systems with people in mind.',
];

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
  { name: 'Accounting Information Systems', type: 'Business software', status: '', description: 'Systems for organising financial information, such as accounts, ledgers, transactions and reports.', tags: ['Accounting', 'Information systems'], link: '' },
  { name: 'Sentinel', type: 'Security application', status: '', description: 'A security app that works like antivirus software, built to help protect devices from viruses and other malicious programs.', tags: ['Security', 'Antivirus'], link: '' },
  { name: 'Database design systems', type: 'Data', status: '', description: 'Database design work that structures information so it can be stored and used reliably.', tags: ['Databases', 'System design'], link: '' },
];

// Add the school or provider in "place" and the years in "period" when you like.
export const education: { title: string; place: string; period: string; detail: string }[] = [
  { title: 'Bachelor of Science in Information Systems and Business Analytics', place: '', period: 'Currently studying', detail: '' },
  { title: 'Certificate in Information Systems', place: '', period: '', detail: '' },
  { title: 'Certificate in Project Management', place: '', period: '', detail: '' },
];
// This section stays hidden until you add a job.
export const experience: { title: string; place: string; period: string; detail: string }[] = [];

export const faqs = [
  { q: 'What kind of work can I contact you about?', a: 'Software projects, websites, automation ideas, collaborations and professional opportunities.' },
  { q: 'What should I include in my message?', a: 'What you want to build or solve, who will use it, and any date you are working towards.' },
  { q: 'Do you only work with people in Zambia?', a: 'I am based in Zambia. Send a message wherever you are and we can discuss whether remote work suits the project.' },
];
