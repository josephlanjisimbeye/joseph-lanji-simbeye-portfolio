import { ArrowDown, ArrowUpRight, BrainCircuit, Code2, Cpu, Github, Linkedin, Mail, Menu, Sparkles, Workflow } from 'lucide-react';

const skills = [
  { icon: BrainCircuit, title: 'Artificial Intelligence', detail: 'Exploring intelligent applications and practical AI-powered solutions.' },
  { icon: Workflow, title: 'Automation', detail: 'Designing streamlined digital workflows that reduce repetitive work.' },
  { icon: Code2, title: 'Software Engineering', detail: 'Building structured, maintainable and user-focused software.' },
  { icon: Cpu, title: 'Web Development', detail: 'Creating responsive digital experiences for modern users.' },
];

const technologies = ['JavaScript', 'TypeScript', 'PHP', 'Python', 'C++', 'HTML & CSS', 'React', 'Next.js', 'MySQL', 'Git & GitHub'];

const projects = [
  { number: '01', name: 'Accounting Management System', type: 'Business software', description: 'A planned modular accounting platform covering accounts, ledgers, transactions and reporting.', tags: ['PHP', 'MySQL', 'Business systems'] },
  { number: '02', name: 'AI & Automation Concepts', type: 'Research and development', description: 'Exploring ways intelligent tools and automation can improve everyday digital processes.', tags: ['AI', 'Automation', 'Innovation'] },
  { number: '03', name: 'Web Application Projects', type: 'Web development', description: 'A growing collection of web development work focused on practical problems and accessible experiences.', tags: ['Web', 'UI', 'Development'] },
];

export default function Home() {
  return (
    <main>
      <header className="nav-wrap">
        <nav className="nav container">
          <a className="brand" href="#home" aria-label="Joseph Simbeye home">J<span>L</span>S<span className="brand-dot">.</span></a>
          <div className="nav-links">
            <a href="#about">About</a><a href="#expertise">Expertise</a><a href="#projects">Projects</a><a href="#company">Company</a><a className="nav-contact" href="#contact">Let’s talk <ArrowUpRight size={15}/></a>
          </div>
          <a className="mobile-contact" href="#contact">Contact <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-glow" />
        <div className="container hero-inner">
          <div className="eyebrow"><span className="status-dot"/> INDEPENDENT DEVELOPER & TECHNOLOGY FOUNDER <span className="eyebrow-line"/></div>
          <h1>Ideas into <em>intelligent</em><br/>digital experiences.</h1>
          <p className="hero-name">JOSEPH MUTAH SIMBEYE</p>
          <p className="hero-copy">Founder and software developer focused on building useful technology, thoughtful software and solutions for a connected future.</p>
          <div className="hero-actions"><a className="button button-gold" href="#projects">Explore my work <ArrowUpRight size={17}/></a><a className="text-link" href="#about">Discover my story <ArrowDown size={15}/></a></div>
          <div className="hero-foot"><span>BASED IN ZAMBIA</span><span>SOFTWARE · AI · AUTOMATION</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
      </section>

      <section className="intro section" id="about">
        <div className="container two-col">
          <div><p className="kicker">01 / ABOUT</p><h2>Curiosity drives.<br/><span>Technology delivers.</span></h2></div>
          <div className="intro-text"><p className="lead">I’m Joseph Laji Simbeye, a founder and software developer from Zambia with an interest in using technology to solve meaningful problems.</p><p>My focus spans software engineering, artificial intelligence, automation and web development. I enjoy turning ideas into practical digital products, learning new technologies and building systems with people in mind.</p><p>This portfolio is a home for my professional journey, selected work and the ideas I’m developing.</p><a className="under-link" href="#contact">Connect with me <ArrowUpRight size={15}/></a></div>
        </div>
      </section>

      <section className="expertise section" id="expertise">
        <div className="container"><div className="section-head"><div><p className="kicker">02 / WHAT I DO</p><h2>Areas of <span>expertise.</span></h2></div><p className="section-note">A multidisciplinary approach to building useful, future-ready digital solutions.</p></div>
          <div className="skill-grid">{skills.map((item) => { const Icon = item.icon; return <article className="skill-card" key={item.title}><div className="skill-icon"><Icon size={22}/></div><h3>{item.title}</h3><p>{item.detail}</p><span className="card-arrow"><ArrowUpRight size={17}/></span></article>; })}</div>
        </div>
      </section>

      <section className="tech section">
        <div className="container tech-layout"><div><p className="kicker">03 / TOOLKIT</p><h2>Tools for<br/><span>making things work.</span></h2><p className="tech-copy">A growing toolkit across programming, application development and data.</p></div><div className="tech-list">{technologies.map((tech, i) => <div className="tech-item" key={tech}><span>0{i + 1}</span>{tech}<ArrowUpRight size={14}/></div>)}</div></div>
      </section>

      <section className="projects section" id="projects">
        <div className="container"><div className="section-head"><div><p className="kicker">04 / SELECTED WORK</p><h2>Building with <span>purpose.</span></h2></div><p className="section-note">A starting selection of areas and projects. More completed work and case studies can be added as they are ready to publish.</p></div>
          <div className="project-list">{projects.map((project) => <article className="project-row" key={project.number}><div className="project-no">{project.number}</div><div className="project-main"><p className="project-type">{project.type}</p><h3>{project.name}</h3><p>{project.description}</p><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div><span className="project-mark"><ArrowUpRight size={22}/></span></article>)}</div>
        </div>
      </section>

      <section className="company section" id="company"><div className="container company-panel"><div><p className="kicker">05 / VENTURE</p><p className="company-label">FOUNDER · ZAMBIA</p><h2>Alpha Blink<br/><span>Technologies.</span></h2><p className="company-copy">A technology venture connected to a bigger ambition: creating innovative digital solutions and contributing to the future of technology.</p></div><div className="company-symbol"><Sparkles size={48}/><span>ABT</span></div></div></section>

      <section className="contact section" id="contact"><div className="container contact-inner"><p className="kicker">06 / GET IN TOUCH</p><h2>Have an idea?<br/><em>Let’s build what’s next.</em></h2><p className="contact-copy">For professional opportunities, collaborations, software projects and technology conversations.</p><a className="button button-gold" href="mailto:YOUR_EMAIL@example.com">Start a conversation <ArrowUpRight size={17}/></a><div className="socials"><a href="https://github.com/josephlanjisimbeye" target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a><a href="https://www.linkedin.com/in/joseph-mutah-simbeye-806208445/" target="_blank" rel="noreferrer" aria-label="Joseph Laji Simbeye on LinkedIn"><Linkedin size={17}/> LinkedIn</a><a href="mailto:YOUR_EMAIL@example.com"><Mail size={17}/> Email</a></div><p className="email-note">Connect with me on LinkedIn or use my professional email for enquiries.</p></div></section>

      <footer className="footer"><div className="container footer-inner"><a className="brand" href="#home">J<span>L</span>S<span className="brand-dot">.</span></a><p>© {new Date().getFullYear()} Joseph Laji Simbeye. All rights reserved.</p><a href="#home">BACK TO TOP ↑</a></div></footer>
    </main>
  );
}
