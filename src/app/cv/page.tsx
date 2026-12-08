import type { Metadata } from "next";
import Link from "next/link";
import { EMAIL } from "../site";
import { earlier, experience } from "../../data/experience";

// CV in Irish/UK format (no photo, no date of birth).
// The PDF in /public/luan-chianelli-cv.pdf is printed from this page.
export const metadata: Metadata = {
  title: "CV — Luan Chianelli, Data & BI Analyst",
  description: "CV of Luan Chianelli, data and business intelligence analyst moving to Ireland in April 2027.",
};


export default function CV() {
  return (
    <main className="cv-page">
      <div className="cv-toolbar">
        <Link href="/">← Back to portfolio</Link>
        <a className="btn btn-sm btn-ink" href="/luan-chianelli-cv.pdf" download>Download PDF</a>
      </div>

      <article className="cv">
        <header className="cv-head">
          <div>
            <h1>Luan Chianelli</h1>
            <p className="cv-title">Data &amp; Business Intelligence Analyst</p>
          </div>
          <ul className="cv-contact">
            <li>{EMAIL}</li>
            <li>luanchianelli.com</li>
            <li>linkedin.com/in/luan-chianelli</li>
            <li>github.com/Chianelli</li>
            <li>Relocating to Cork, Ireland · April 2027</li>
            <li>Stamp 2 — up to 20 hrs/week; full-time in holiday periods</li>
          </ul>
        </header>

        <section>
          <h2>Profile</h2>
          <p>
            Data and business intelligence analyst with 10+ years in commercial performance across food, FMCG and
            industrial companies. I build the KPIs, reports and analyses that sales and leadership teams use every
            week, and I automate the reporting behind them. Moving to Ireland in April 2027 to study English and grow
            into a dedicated data role. Open to part-time Data, BI and Commercial Analyst roles and internships.
          </p>
        </section>

        <section>
          <h2>Experience</h2>
          {experience.map((j) => (
            <div className="cv-job" key={j.company}>
              <div className="cv-job-head">
                <h3>{j.role} · <span>{j.company}</span></h3>
                <span className="cv-date">{j.date}</span>
              </div>
              <p className="cv-sector">{j.sector}</p>
              <ul>{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          ))}
          <div className="cv-earlier">
            <h3>Earlier career</h3>
            <ul>{earlier.map((e) => <li key={e.company}><strong>{e.role}</strong>, {e.company} ({e.date}): {e.detail}</li>)}</ul>
          </div>
        </section>

        <section>
          <h2>Selected project</h2>
          <div className="cv-job">
            <div className="cv-job-head">
              <h3>Online retail analysis · <span>public UCI dataset</span></h3>
              <span className="cv-date">2026</span>
            </div>
            <ul>
              <li>Cleaned and analysed 1M+ e-commerce transactions; documented every cleaning rule.</li>
              <li>Found growth was international (+12% outside the UK vs +1% in the UK) and revenue concentrated (top 10% of customers = 61%).</li>
              <li>Built an RFM segmentation and wrote four action-led recommendations. Case study: luanchianelli.com/projects/online-retail</li>
            </ul>
          </div>
        </section>

        <div className="cv-cols">
          <section>
            <h2>Skills</h2>
            <p><strong>Tools:</strong> Excel (advanced), Power Query (advanced), Power BI (intermediate), Python and DAX (basic), SQL (learning), VBA (AI-assisted automation)</p>
            <p><strong>Analytics:</strong> KPI management, data cleaning and validation, dashboards, executive reporting, sales and pricing analysis, profitability, root cause analysis, forecasting, stakeholder collaboration</p>
          </section>
          <section>
            <h2>Education</h2>
            <p><strong>MBA, Business Management &amp; Information Systems</strong><br />Universidade Federal Fluminense (UFF) · 2018 – 2020</p>
            <p><strong>Bachelor&apos;s degree, Business Administration</strong><br />Universidade Estácio de Sá · 2011 – 2016</p>
            <h2 className="cv-h2-gap">Certifications</h2>
            <p>Scrum Foundation Professional Certificate (SFPC) · Data Analyst</p>
            <h2 className="cv-h2-gap">Languages</h2>
            <p>Portuguese (native) · English (elementary, A2 — developing)</p>
          </section>
        </div>
      </article>
    </main>
  );
}
