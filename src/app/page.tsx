const projects = [
  {
    number: "01",
    name: "Cliff Climber",
    type: "E-commerce platform",
    description:
      "A responsive storefront with a smooth path from product discovery to payment. Integrated and supported Razorpay checkout, order confirmation, and customer email workflows.",
    tags: ["Next.js", "Razorpay", "E-commerce"],
    outcome: "100+ secure beta transactions",
    mark: "CC",
    tone: "peach",
  },
  {
    number: "02",
    name: "Sportifi",
    type: "Event management system",
    description:
      "Flexible event tools for organizers: payments, promo codes, multi-location events, and a dynamic form builder—all in one streamlined workflow.",
    tags: ["React", "Payments", "Event tech"],
    outcome: "25% better organizer efficiency",
    mark: "S",
    tone: "blue",
  },
  {
    number: "03",
    name: "Knovia AI",
    type: "AI-powered career & resume platform",
    description:
      "Built an interactive resume analyzer with real-time ATS scores, skill-gap reports, and AI-driven recommendations. Developed responsive dashboards for role-readiness scores, verified GitHub metrics, and personalized learning roadmaps, with REST API integrations for resume parsing, authentication, and candidate profiles.",
    tags: ["React", "Next.js", "TypeScript", "REST APIs"],
    outcome: "Resume insights · Role readiness · Learning roadmaps",
    mark: "K",
    tone: "violet",
  },
];

const projectLinks: Record<string, string> = {
  "Cliff Climber": "https://cliffclimbers.in/",
  Sportifi: "https://sportifiindia.com/",
  "Knovia AI": "https://knovia.ai/",
};

const experience = [
  "Build and support 3+ production applications across e-learning, event management, and e-commerce.",
  "Improve frontend speed with lazy loading and code splitting, reducing average page load time by 40%.",
  "Integrate REST and GraphQL APIs; trace data flow with Postman, application logs, and browser network tools.",
  "Support Razorpay payment flows, order confirmations, customer notifications, and live issue resolution.",
  "Collaborate across client, backend, and QA teams, and support code reviews, CI/CD, and AWS releases.",
];

const skillGroups = [
  { label: "Frontend", items: "JavaScript · TypeScript · React · Next.js · Responsive UI" },
  { label: "Backend & data", items: "Node.js · REST · GraphQL · MySQL" },
  { label: "Cloud & delivery", items: "AWS · Docker · Jenkins · CI/CD · SonarQube · Git" },
  { label: "Ways of working", items: "Postman · DevTools · Agile/Scrum · Code reviews" },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

export default function Home() {
  return (
    <main>
      <header className="topbar wrap">
        <a className="wordmark" href="#home" aria-label="Ayush Belwal home"><span>Ayush Belwal</span><i>.</i></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a><a href="#about">About</a><a href="#skills">Skills</a>
        </nav>
        <a className="nav-cta" href="mailto:ayushbelwal007@gmail.com">Let’s talk <Arrow diagonal /></a>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> DEHRADUN, INDIA <span className="eyebrow-line" /> AVAILABLE FOR GOOD WORK</div>
          <h1>Building digital<br />things that <em>work.</em></h1>
          <p className="hero-intro">I’m Ayush Belwal, a full stack developer shaping reliable web experiences—from a thoughtful interface to the systems that keep it running.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">Explore my work <Arrow /></a>
            <a className="text-link" href="mailto:ayushbelwal007@gmail.com">Get in touch <Arrow diagonal /></a>
          </div>
          <div className="hero-footnote"><span>FULL STACK DEVELOPER</span><span>SCROLL TO EXPLORE <b>↓</b></span></div>
        </div>
        <div className="hero-art" aria-label="Abstract illustration of layered web interface cards" role="img">
          <div className="art-grid" />
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-card card-back"><span className="card-dot" /><span className="card-line line-short" /><span className="card-line" /><span className="card-block" /></div>
          <div className="art-card card-front"><div className="mini-nav"><span>AB<span className="orange">.</span></span><span>✳</span></div><div className="mini-kicker">DESIGN · BUILD · SHIP</div><div className="mini-title">Ideas into<br /><i>interfaces.</i></div><div className="mini-rule" /><div className="mini-bottom"><span>FULL STACK DEVELOPER</span><span>↗</span></div></div>
          <div className="art-sticker"><span>✳</span><small>MADE TO<br />MAKE SENSE</small></div>
          <div className="art-caption">A little craft.<br />A lot of care.</div>
        </div>
          <div className="hero-stats"><div><strong>3<span>+</span></strong><small>YEARS BUILDING<br />FOR THE WEB</small></div><div><strong>40<span>%</span></strong><small>FASTER AVERAGE<br />PAGE LOAD</small></div><div><strong>3</strong><small>INDUSTRIES<br />SUPPORTED</small></div><div className="stat-note">Good software feels<br />simple on the surface.</div></div>
      </section>

      <section className="work section wrap" id="work">
        <div className="section-heading"><div><span className="section-kicker">SELECTED WORK <span>✳</span></span><h2>Projects with<br /><em>purpose.</em></h2></div><p>Three products, real people, and the details that make the experience click.</p></div>
        <div className="project-list">{projects.map((project) => <article className="project" key={project.number}>
          <div className={`project-visual ${project.tone}`}><span className="project-index">PROJECT {project.number}</span><div className="project-mark">{project.mark}<i>.</i></div><div className="visual-lines"><span /><span /><span /></div><div className="visual-chip">{project.type}</div></div>
          <div className="project-copy"><div className="project-meta"><span>{project.number} / 03</span><span>{project.type}</span></div><h3><a className="project-title-link" href={projectLinks[project.name]} target="_blank" rel="noreferrer">{project.name}<Arrow diagonal /></a></h3><p>{project.description}</p><div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-outcome"><span className="outcome-icon">↗</span>{project.outcome}</div><a className="project-visit" href={projectLinks[project.name]} target="_blank" rel="noreferrer">VISIT PROJECT <Arrow diagonal /></a></div>
        </article>)}</div>
      </section>

      <section className="about section" id="about"><div className="wrap about-grid"><div className="about-label"><span className="section-kicker">A BIT ABOUT ME <span>✳</span></span><div className="about-stamp">BUILT WITH<br /><b>INTENTION</b><span>✳</span></div></div><div className="about-copy"><h2>Good work is<br />a <em>team sport.</em></h2><p className="about-lede">I’m a software consultant at Cynoteck Technology Solutions, where I help turn product needs into dependable, production-ready experiences.</p><p>From the first API call to the final release, I enjoy working across the stack and alongside the people who make a product better. My focus is practical: make it clear, make it fast, and make it hold up in the real world.</p><div className="experience"><div className="experience-head"><span>WHAT I DO</span><span>MAR 2023 — PRESENT</span></div><div className="experience-role"><strong>Software Consultant</strong><span>Cynoteck Technology Solutions · Dehradun</span></div><ul>{experience.map((item) => <li key={item}><span>↗</span>{item}</li>)}</ul></div></div></div></section>

      <section className="skills section wrap" id="skills"><div className="section-heading skills-heading"><div><span className="section-kicker">MY TOOLKIT <span>✳</span></span><h2>Curious by nature.<br /><em>Full stack by craft.</em></h2></div><p>The right tool for the job, a solid grasp of the details, and a willingness to keep learning.</p></div><div className="skills-grid">{skillGroups.map((group, i) => <div className="skill-card" key={group.label}><span className="skill-number">0{i + 1}</span><h3>{group.label}</h3><p>{group.items}</p></div>)}</div><div className="education"><span className="section-kicker">EDUCATION <span>✳</span></span><div><strong>Master of Computer Applications</strong><span>Graphic Era Hill University, Dehradun · 2020–2022</span></div><div><strong>Bachelor of Computer Applications</strong><span>Swami Rama Himalayan University · 2017–2020</span></div></div></section>

      <section className="contact"><div className="wrap contact-inner"><span className="section-kicker">HAVE A GOOD ONE IN MIND? <span>✳</span></span><h2>Let’s make it<br /><em>happen.</em></h2><p>Tell me what you’re building. I’d love to hear about it.</p><div className="contact-links"><a className="button button-light" href="mailto:ayushbelwal007@gmail.com">ayushbelwal007@gmail.com <Arrow diagonal /></a><a className="contact-detail" href="tel:+919119016249">+91 9119016249 <Arrow diagonal /></a><a className="contact-detail" href="https://www.linkedin.com/in/ayush-belwal-7896681b1" target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a></div><div className="contact-side">DEHRADUN, INDIA<br />OPEN TO WHAT’S NEXT <span>✳</span></div></div></section>

      <footer className="footer wrap"><a className="wordmark" href="#home"><span>Ayush Belwal</span><i>.</i></a><span>© 2026 AYUSH BELWAL · DESIGNED WITH INTENTION</span><div><a href="mailto:ayushbelwal007@gmail.com">EMAIL <Arrow diagonal /></a><a href="tel:+919119016249">CALL <Arrow diagonal /></a><a href="https://www.linkedin.com/in/ayush-belwal-7896681b1" target="_blank" rel="noreferrer">LINKEDIN <Arrow diagonal /></a></div></footer>
    </main>
  );
}
