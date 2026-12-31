import { ArrowUpRight, Github, Linkedin, Mail, Phone } from 'lucide-react';
import Header from '@/components/Header';
import ContactForm from '@/components/ContactForm';
import { site, services, process as steps, toolkit, projects, education, experience, faqs, bio } from '@/data/site';

function Timeline({ title, items }: { title: string; items: typeof education }) {
  if (!items.length) return null;
  return (
    <section className="section light">
      <div className="wrap split">
        <h2>{title}</h2>
        <ul className="rows">
          {items.map((i) => (
            <li key={i.title + i.period}><h3>{i.title}</h3>{(i.place || i.period) && <p>{[i.place, i.period].filter(Boolean).join(', ')}</p>}{i.detail && <p>{i.detail}</p>}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  const url = (site.url || process.env.URL || '').replace(/\/$/, '');
  // Tells search engines who this page is about.
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': 'Person',
      name: site.name,
      alternateName: site.otherNames,
      jobTitle: site.role,
      description: `${site.name} is a founder and software developer from Mufulira, Zambia, who started Alpha Blink Technologies in ${site.companyStarted}.`,
      url: url || undefined,
      image: url ? `${url}/joseph-lanji-simbeye.jpg` : undefined,
      address: { '@type': 'PostalAddress', addressLocality: 'Mufulira', addressRegion: 'Copperbelt', addressCountry: 'ZM' },
      worksFor: { '@type': 'Organization', name: 'Alpha Blink Technologies', foundingDate: site.companyStarted },
      knowsAbout: [...services.map((s) => s.title), 'Information systems', 'Business analytics', 'Project management'],
      sameAs: [site.linkedin, site.github].filter(Boolean),
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile).replace(/</g, '\\u003c') }} />
      <Header />
      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-text">
              <h1>{site.name}</h1>
              <p className="hero-role">{site.role} in {site.location}.</p>
              <p className="hero-copy">I build useful technology: websites, thoughtful software and automation that solves everyday problems.</p>
              <div className="actions">
                <a className="btn" href="#contact">Send me a message</a>
                <a className="btn ghost" href="#work">See my work</a>
                {site.cv && <a className="btn ghost" href={site.cv} download>Download CV</a>}
              </div>
              <div className="social">
                <a href={site.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
                <a href={site.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
              </div>
            </div>
            <picture className="portrait">
              <source srcSet="/joseph-lanji-simbeye.webp" type="image/webp" />
              <img src="/joseph-lanji-simbeye.jpg" alt={`Portrait of ${site.name} in a blue blazer`} width={809} height={1080} fetchPriority="high" />
            </picture>
          </div>
        </section>

        <section className="section light" id="about">
          <div className="wrap split">
            <h2>About me</h2>
            <div className="prose">
              {bio.map((text, n) => <p key={text} className={n === 0 ? 'lead' : undefined}>{text}</p>)}
              <dl className="facts">
                <div><dt>Based in</dt><dd>{site.hometown}</dd></div>
                <div><dt>Venture</dt><dd>Alpha Blink Technologies</dd></div>
                <div><dt>Focus</dt><dd>Software, information systems, business analytics</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="wrap">
            <h2>What I do</h2>
            <div className="services">
              {services.map((s) => (
                <article key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.detail}</p>
                  <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section navy">
          <div className="wrap">
            <h2>How a project runs</h2>
            <ol className="steps">
              {steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.detail}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="section light">
          <div className="wrap split">
            <h2>Toolkit</h2>
            <ul className="rows">
              {toolkit.map((t) => (
                <li key={t.group}><h3>{t.group}</h3><ul className="chips">{t.items.map((i) => <li key={i}>{i}</li>)}</ul></li>
              ))}
            </ul>
          </div>
        </section>

        <Timeline title="Experience" items={experience} />
        <Timeline title="Education" items={education} />

        <section className="section" id="work">
          <div className="wrap">
            <h2>Selected work</h2>
            <div className="work">
              {projects.map((p) => (
                <article key={p.name}>
                  <div><h3>{p.name}</h3><p className="meta">{p.type}</p></div>
                  <div>
                    <p>{p.description}</p>
                    <ul className="chips">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                    {p.link && <a className="more" href={p.link} target="_blank" rel="noreferrer">View project <ArrowUpRight size={16} /></a>}
                  </div>
                  {p.status && <span className="status">{p.status}</span>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section gold" id="company">
          <div className="wrap split">
            <h2>Alpha Blink Technologies</h2>
            <div className="prose">
              <p className="lead">I am the founder of Alpha Blink Technologies, a technology venture in Zambia that I started in {site.companyStarted}.</p>
              <p>It is connected to a bigger ambition: creating innovative digital solutions and contributing to the future of technology.</p>
              <a className="btn dark" href="#contact">Talk about a project</a>
            </div>
          </div>
        </section>

        <section className="section light">
          <div className="wrap split">
            <h2>Common questions</h2>
            <div>{faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="wrap split">
            <div>
              <h2>Let’s build something</h2>
              <p className="muted">Tell me about your project, opportunity or idea.</p>
              <div className="social stack">
                {site.email && <a href={`mailto:${site.email}`}><Mail size={18} /> {site.email}</a>}
                {site.phone && <a href={`tel:${site.phone.replace(/\s/g, '')}`}><Phone size={18} /> {site.phone}</a>}
                <a href={site.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
                <a href={site.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="wrap bar"><p>© {new Date().getFullYear()} {site.name}</p><a href="#top">Back to top</a></div>
      </footer>
    </>
  );
}
