import Link from "next/link";
import Image from "next/image";
import data from "../data/online-retail.json";
import { Arrow, EMAIL, GITHUB, LINKEDIN, SiteFooter, SiteHeader, Spark } from "./site";

const experience = [
  {
    date: "2026 — Present",
    role: "Commercial & Market Intelligence Analyst",
    company: "Frescatto",
    sector: "Food industry",
    detail: "Commercial targets, performance indicators, market intelligence and reporting automation for the sales organisation.",
    tags: ["Targets", "Market intelligence", "Automation"],
  },
  {
    date: "2024 — 2026",
    role: "Market Intelligence Analyst",
    company: "Betunel",
    sector: "Industrial",
    detail: "Business performance analysis, forecasting, KPI design and management reporting for leadership.",
    tags: ["Forecasting", "KPIs", "Reporting"],
  },
  {
    date: "2022 — 2024",
    role: "Commercial Performance Analyst",
    company: "Limppano S/A",
    sector: "FMCG",
    detail: "Sales performance tracking, dashboards, incentive programmes and data quality across the commercial team.",
    tags: ["Dashboards", "Incentives", "Data quality"],
  },
  {
    date: "2020 — 2022",
    role: "Senior Business Performance Analyst",
    company: "Blume Alimentos",
    sector: "Food industry",
    detail: "Commercial KPIs, financial results, profitability analysis and business scenarios.",
    tags: ["Profitability", "Scenarios", "Finance"],
  },
];

const products = [
  {
    name: "RetroFoot",
    logo: "/logos/retrofoot.webp",
    url: "https://www.retrofoot.com.br",
    domain: "retrofoot.com.br",
    solution: "Online football manager game for Brazil.",
    role: "Co-founder — product, game design and data",
    desc: "A free retro football manager in the browser: run a club from Brazil's Série A–D or Europe, set tactics, trade players and play leagues and cups — solo or in the Resenha multiplayer.",
    metric: "3,434 signups in 12 months · 84 paying Pro subscribers (2.4%)",
    tags: ["Freemium subscription", "Multiplayer", "Lifecycle emails", "Conversion funnel"],
    stack: ["Claude", "ChatGPT"],
  },
  {
    name: "Quiz Arena Brasil",
    logo: "/logos/quizarena.svg",
    url: "https://www.quizarenabrasil.com.br",
    domain: "quizarenabrasil.com.br",
    solution: "Live online quiz arena.",
    role: "Creator — product and content",
    desc: "Real-time quizzes against other players: themed rooms and competitive arenas, XP, titles and live daily, monthly and all-time rankings. Free, in the browser.",
    metric: "45 rooms · 30,000+ questions",
    tags: ["Real-time multiplayer", "Live rankings", "Gamification"],
    stack: ["Claude", "ChatGPT"],
  },
];

const steps = [
  ["01", "Frame the question", "Agree on the decision the analysis must support — and who will act on it."],
  ["02", "Prepare the evidence", "Profile, clean and document the data so every number can be traced back."],
  ["03", "Analyse & visualise", "Find the few patterns that matter and show them without decoration."],
  ["04", "Recommend", "Translate findings into actions, owners and the next metric to watch."],
];


export default function Home() {
  const revenue = data.monthly.map((m) => m.revenue);
  return (
    <>
      <SiteHeader />

      <main id="main">
        {/* HERO */}
        <section id="top" className="hero shell">
          <div className="hero-copy">
            <p className="status-pill"><span className="pulse" /> Arriving in Ireland · April 2027</p>
            <h1>
              Commercial data,<br />
              turned into <em>decisions</em><br />
              people act on.
            </h1>
            <p className="lead">
              I&apos;m Luan — a data and business intelligence analyst with 10+ years in commercial performance across
              food, FMCG and industrial companies. I build the KPIs, reports and analyses that sales and leadership teams
              use every week. Moving to Ireland in April 2027.
            </p>
            <div className="hero-cta">
              <a className="btn btn-ink" href="#projects">View projects <Arrow dir="s" /></a>
              <a className="btn btn-ghost" href="/luan-chianelli-cv.pdf" target="_blank" rel="noopener">Download CV <Arrow dir="s" /></a>
              <a className="link hero-link" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a>
            </div>
            <dl className="hero-facts">
              <div><dt>Experience</dt><dd>10+ yrs</dd></div>
              <div><dt>Focus</dt><dd>Commercial BI</dd></div>
              <div><dt>Education</dt><dd>MBA, UFF</dd></div>
              <div><dt>In Ireland</dt><dd>Apr 2027</dd></div>
            </dl>
          </div>

          <figure className="hero-visual">
            <div className="portrait">
              <Image src="/luan-portrait.webp" alt="Portrait of Luan Chianelli" fill priority sizes="(max-width: 900px) 90vw, 440px" />
            </div>
            <div className="float-card fc-top">
              <span className="mono-label">Arriving April 2027</span>
              <strong>Ireland <span className="flag" aria-hidden="true"><i /><i /><i /></span></strong>
            </div>
            <Link className="float-card fc-bottom" href="/projects/online-retail/">
              <span className="mono-label">Featured project</span>
              <strong>Retail sales analysis</strong>
              <small>Public dataset · 1M+ rows</small>
              <Spark values={revenue} />
            </Link>
          </figure>
        </section>

        {/* TOOL STRIP */}
        <section className="strip" aria-label="Toolkit">
          <div className="shell strip-inner">
            <span className="mono-label">Toolkit</span>
            <ul>
              {["Excel", "Power Query", "VBA", "Power BI", "SQL", "Python", "KPI design", "Forecasting"].map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section shell">
          <div className="section-head split">
            <div>
              <p className="kicker">01 — Portfolio projects</p>
              <h2>Projects that start<br />with a <em>business question.</em></h2>
            </div>
            <p className="head-note">Self-directed analyses built on public datasets — never employer data.</p>
          </div>
          <div className="projects">
            <Link className="project project-live" href="/projects/online-retail/">
              <div className="project-visual">
                <span className="project-status">Case study</span>
                <Spark values={revenue} className="project-spark" />
                <span className="project-chips"><i>Trend</i><i>Markets</i><i>RFM</i></span>
              </div>
              <div className="project-body">
                <span className="mono-label">Retail analytics · UCI Online Retail II</span>
                <h3>Where does an online retailer&apos;s growth really come from?</h3>
                <p>Cleaning and analysing 1M+ transactions from a UK e-commerce business to explain a flat top line, find who drives revenue and recommend where to focus.</p>
                <ul className="project-tags"><li>Data cleaning</li><li>KPI trends</li><li>Customer segmentation</li><li>Data storytelling</li></ul>
                <span className="project-link">Read the case study <Arrow dir="e" /></span>
              </div>
            </Link>
            <article className="project project-soon">
              <div className="project-visual soft"><span className="project-status">In progress</span></div>
              <div className="project-body">
                <span className="mono-label">Finance · Power BI</span>
                <h3>Pricing &amp; profitability</h3>
                <p>Margin by segment, country and discount band — where is revenue growing but profit is not?</p>
              </div>
            </article>
            <article className="project project-soon">
              <div className="project-visual soft"><span className="project-status">Planned</span></div>
              <div className="project-body">
                <span className="mono-label">Forecasting · SQL &amp; Python</span>
                <h3>Sales forecasting</h3>
                <p>A simple, explainable monthly forecast with seasonality — and how wrong it is allowed to be.</p>
              </div>
            </article>
          </div>
        </section>

        {/* PRODUCTS BUILT WITH AI */}
        <section id="products" className="products">
          <div className="shell">
            <div className="section-head split on-dark">
              <div>
                <p className="kicker">02 — Built with AI</p>
                <h2>Live products I built<br />with <em>Claude &amp; ChatGPT.</em></h2>
              </div>
              <p className="head-note">Real games with real users — where I apply product analytics, funnels and data to grow them.</p>
            </div>
            <div className="product-grid">
              {products.map((p) => (
                <article className="product" key={p.name}>
                  <header className="product-head">
                    <Image src={p.logo} alt={`${p.name} logo`} width={72} height={72} className="product-logo" />
                    <div>
                      <h3>{p.name}</h3>
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="product-url">{p.domain} <Arrow /></a>
                    </div>
                  </header>
                  <dl className="product-rows">
                    <div><dt>Solution</dt><dd>{p.solution}</dd></div>
                    <div><dt>My role</dt><dd>{p.role}</dd></div>
                  </dl>
                  <p className="product-desc">{p.desc}</p>
                  <p className="product-metric">{p.metric}</p>
                  <p className="product-label">Highlights</p>
                  <ul className="product-tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                  <p className="product-label">Built with</p>
                  <ul className="product-tags tech">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section shell">
          <div className="section-head split">
            <div>
              <p className="kicker">03 — Experience</p>
              <h2>A decade inside<br /><em>commercial</em> teams.</h2>
            </div>
            <a className="link" href={LINKEDIN} target="_blank" rel="noopener noreferrer">Full history on LinkedIn <Arrow /></a>
          </div>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.company}>
                <span className="t-date">{e.date}</span>
                <div className="t-body">
                  <h3>{e.role}</h3>
                  <p className="t-company">{e.company} <span>· {e.sector}</span></p>
                  <p className="t-detail">{e.detail}</p>
                </div>
                <ul className="t-tags">{e.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              </li>
            ))}
          </ol>
        </section>

        {/* PROCESS */}
        <section className="process">
          <div className="shell">
            <div className="section-head on-dark">
              <p className="kicker">04 — How I work</p>
              <h2>Less dashboard noise,<br />more <em>decisions.</em></h2>
            </div>
            <ol className="steps">
              {steps.map(([n, t, d]) => (
                <li key={n}><span className="step-n">{n}</span><h3>{t}</h3><p>{d}</p></li>
              ))}
            </ol>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section shell">
          <div className="section-head">
            <p className="kicker">05 — Skills</p>
            <h2>Built through <em>practice,</em><br />still growing.</h2>
          </div>
          <div className="bento">
            <article className="bento-card b-wide">
              <span className="mono-label">Used daily at work</span>
              <h3>Spreadsheet engineering &amp; automation</h3>
              <ul className="chips">
                {["Advanced Excel", "Power Query", "VBA", "Data modelling", "Reporting automation"].map((s) => <li key={s}>{s}</li>)}
              </ul>
            </article>
            <article className="bento-card b-accent">
              <span className="mono-label">Building now</span>
              <h3>Modern analytics stack</h3>
              <ul className="chips">
                {["Power BI / DAX", "SQL", "Python", "AI for analytics"].map((s) => <li key={s}>{s}</li>)}
              </ul>
            </article>
            <article className="bento-card">
              <span className="mono-label">Business domain</span>
              <h3>Commercial performance</h3>
              <p>Sales targets, incentive programmes, profitability, pricing and market share.</p>
            </article>
            <article className="bento-card">
              <span className="mono-label">Analysis</span>
              <h3>KPIs &amp; forecasting</h3>
              <p>KPI frameworks, forecasting, scenario planning and executive reporting.</p>
            </article>
            <article className="bento-card">
              <span className="mono-label">Ways of working</span>
              <h3>Stakeholder-first</h3>
              <p>Used to presenting numbers to sales, finance and leadership — in plain language.</p>
            </article>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="section shell about">
          <div>
            <p className="kicker">06 — About</p>
            <h2>Business first.<br /><em>Then</em> the data.</h2>
          </div>
          <div className="about-body">
            <p>
              I started in business operations, which is why I still begin every analysis with the question
              &ldquo;what will someone do differently because of this?&rdquo;. Over the last decade I have worked
              side by side with sales and leadership teams, owning commercial targets, KPI frameworks and the reports
              behind monthly business reviews.
            </p>
            <p>
              In April 2027 I&apos;m moving to Ireland to study English and grow into a dedicated data role, bringing that
              commercial context with me and adding modern tools — Power BI, SQL and Python — on top.
            </p>
            <dl className="edu">
              <div><dt>MBA, Business Management &amp; Information Systems</dt><dd>Universidade Federal Fluminense (UFF)</dd></div>
              <div><dt>Bachelor&apos;s degree, Business Administration</dt><dd>Brazil</dd></div>
              <div><dt>Languages</dt><dd>Portuguese (native) · English (studying in Ireland from 2027)</dd></div>
            </dl>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="contact">
          <div className="shell contact-inner">
            <p className="kicker">07 — Contact</p>
            <h2>Hiring in Ireland?<br />Let&apos;s <em>talk.</em></h2>
            <p className="contact-lead">From April 2027 in Ireland, open to part-time Data, BI and Commercial Analyst roles and internships.</p>
            <p className="auth"><span className="pulse" /> Work authorisation: Stamp 2 — up to 20 hrs/week, full-time during holiday periods</p>
            <div className="contact-row">
              <a className="btn btn-accent" href={`mailto:${EMAIL}`}>{EMAIL} <Arrow /></a>
              <a className="btn btn-outline-light" href="/luan-chianelli-cv.pdf" target="_blank" rel="noopener">Download CV <Arrow dir="s" /></a>
              <a className="btn btn-outline-light" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a>
              <a className="btn btn-outline-light" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub <Arrow /></a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
