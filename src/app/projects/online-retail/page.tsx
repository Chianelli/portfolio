import Link from "next/link";
import type { Metadata } from "next";
import RetailCase from "../../RetailCase";
import data from "../../../data/online-retail.json";
import { Arrow, EMAIL, LINKEDIN, SiteFooter, SiteHeader } from "../../site";

export const metadata: Metadata = {
  title: "Online retail case study — Luan Chianelli",
  description:
    "Portfolio project: cleaning and analysing 1M+ transactions from the public UCI Online Retail II dataset to explain growth, customers and seasonality.",
};

const nf = new Intl.NumberFormat("en-IE");

export default function OnlineRetailProject() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <section id="top" className="project-hero shell">
          <Link className="back-link" href="/#projects"><Arrow dir="w" /> All projects</Link>
          <p className="kicker">Portfolio project · Retail analytics</p>
          <h1>Where does an online retailer&apos;s growth <em>really</em> come from?</h1>
          <p className="lead">
            A self-directed analysis of two years of transactions from a UK giftware e-commerce business (many of its
            customers are wholesalers). The brief I set myself: explain the flat top line, find who drives revenue, and
            recommend where the commercial team should focus next.
          </p>
          <div className="notice">
            <strong>About the data.</strong> This project uses the public <em>Online Retail II</em> dataset from the UCI
            Machine Learning Repository. All figures describe that retailer — none come from my current or past employers.
          </div>
          <dl className="case-meta project-meta">
            <div><dt>Data</dt><dd>{nf.format(data.cleaning.rawRows)} invoice lines</dd></div>
            <div><dt>Period</dt><dd>Dec 2009 – Dec 2011</dd></div>
            <div><dt>Methods</dt><dd>Cleaning, KPI trends, RFM</dd></div>
            <div><dt>Built with</dt><dd>Node.js, custom SVG charts</dd></div>
          </dl>
        </section>

        <section className="shell project-content">
          <RetailCase data={data} />
        </section>

        <section className="shell project-next">
          <div>
            <p className="kicker">Next</p>
            <h2>Want the details<br />behind the <em>numbers?</em></h2>
          </div>
          <div className="project-next-actions">
            <a className="btn btn-ink" href={`mailto:${EMAIL}`}>Ask me about it <Arrow /></a>
            <a className="btn btn-ghost" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a>
            <Link className="link" href="/#projects">Back to all projects</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
