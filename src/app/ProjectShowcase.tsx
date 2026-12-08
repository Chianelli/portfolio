"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Arrow, Spark } from "./site";

type Item = {
  id: string;
  label: string;
  title: string;
  card?: string;
  short: string;
  status: string;
  theme: "data" | "retro" | "quiz" | "soft";
  logo?: string;
  rows?: [string, string][];
  desc: string;
  stats?: [string, string][];
  tags: string[];
  stack?: string[];
  cta?: { href: string; text: string; external?: boolean };
};

export default function ProjectShowcase({ revenue }: { revenue: number[] }) {
  const items: Item[] = [
    {
      id: "retail",
      label: "Retail analytics · UCI Online Retail II",
      title: "Where does an online retailer's growth really come from?",
      card: "Retail sales analysis",
      short: "Public dataset · 1M+ rows",
      status: "Case study",
      theme: "data",
      rows: [["Data", "Public dataset · 1M+ rows"], ["My role", "Solo project, end to end"]],
      desc: "Cleaning and analysing 1M+ transactions from a UK e-commerce business to explain a flat top line, find who drives revenue and recommend where to focus.",
      stats: [["£19.6M", "revenue analysed"], ["4,266", "customers segmented"], ["66%", "revenue from Champions"]],
      tags: ["Data cleaning", "KPI trends", "Customer segmentation", "Data storytelling"],
      stack: ["Node.js", "Custom SVG charts"],
      cta: { href: "/projects/online-retail/", text: "Read the case study" },
    },
    {
      id: "retrofoot",
      label: "Built with AI · Live product",
      title: "RetroFoot",
      short: "Online football manager",
      status: "Live",
      theme: "retro",
      logo: "/logos/retrofoot.webp",
      rows: [["Solution", "Online football manager game for Brazil"], ["My role", "Co-founder — product, game design and data"]],
      desc: "A free retro football manager in the browser: run a club from Brazil's Série A–D or Europe, set tactics, trade players and play leagues and cups — solo or in the Resenha multiplayer.",
      stats: [["3,434", "signups in 12 months"], ["84", "paying Pro subscribers"], ["2.4%", "paywall conversion"]],
      tags: ["Freemium subscription", "Multiplayer", "Lifecycle emails", "Conversion funnel"],
      stack: ["Claude", "ChatGPT"],
      cta: { href: "https://www.retrofoot.com.br", text: "Visit retrofoot.com.br", external: true },
    },
    {
      id: "quiz",
      label: "Built with AI · Live product",
      title: "Quiz Arena Brasil",
      short: "Live online quiz arena",
      status: "Live",
      theme: "quiz",
      logo: "/logos/quizarena.svg",
      rows: [["Solution", "Live online quiz arena"], ["My role", "Creator — product and content"]],
      desc: "Real-time quizzes against other players: themed rooms and competitive arenas, XP, titles and live daily, monthly and all-time rankings. Free, in the browser.",
      stats: [["45", "quiz rooms"], ["30,000+", "questions"], ["3", "live rankings"]],
      tags: ["Real-time multiplayer", "Live rankings", "Gamification"],
      stack: ["Claude", "ChatGPT"],
      cta: { href: "https://www.quizarenabrasil.com.br", text: "Visit quizarenabrasil.com.br", external: true },
    },
    {
      id: "pricing",
      label: "Finance · Power BI",
      title: "Pricing & profitability",
      short: "Margin analysis",
      status: "In progress",
      theme: "soft",
      desc: "Margin by segment, country and discount band — where is revenue growing but profit is not?",
      tags: ["Power BI", "Margin analysis", "Pricing"],
    },
    {
      id: "forecast",
      label: "Forecasting · SQL & Python",
      title: "Sales forecasting",
      short: "Monthly forecast",
      status: "Planned",
      theme: "soft",
      desc: "A simple, explainable monthly forecast with seasonality — and how wrong it is allowed to be.",
      tags: ["SQL", "Python", "Seasonality"],
    },
  ];

  const [active, setActive] = useState(items[0].id);
  const it = items.find((i) => i.id === active) ?? items[0];

  return (
    <div className="showcase">
      <article className={`sc-stage sc-${it.theme}`} key={it.id} aria-live="polite">
        <div className="sc-visual">
          <span className="sc-status">{it.status}</span>
          {it.theme === "data" && (
            <>
              <Spark values={revenue} className="sc-spark" />
              <span className="project-chips"><i>Trend</i><i>Markets</i><i>RFM</i></span>
            </>
          )}
          {it.logo && <Image src={it.logo} alt={`${it.title} logo`} width={120} height={120} className="sc-biglogo" />}
          {it.theme === "soft" && <span className="sc-soon">Coming soon</span>}
        </div>
        <div className="sc-body">
          <span className="mono-label">{it.label}</span>
          <h3>{it.title}</h3>
          {it.rows && (
            <dl className="sc-rows">
              {it.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
          )}
          <p>{it.desc}</p>
          {it.stats && (
            <ul className="sc-stats">
              {it.stats.map(([n, l]) => <li key={l}><b>{n}</b><span>{l}</span></li>)}
            </ul>
          )}
          <ul className="project-tags">{it.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          {it.stack && <p className="sc-stack"><span>Built with</span> {it.stack.join(" · ")}</p>}
          {it.cta && (it.cta.external
            ? <a className="sc-cta" href={it.cta.href} target="_blank" rel="noopener noreferrer">{it.cta.text} <Arrow /></a>
            : <Link className="sc-cta" href={it.cta.href}>{it.cta.text} <Arrow dir="e" /></Link>)}
        </div>
      </article>

      <div className="sc-list" role="tablist" aria-label="Projects">
        {items.map((i) => (
          <button
            key={i.id}
            type="button"
            role="tab"
            aria-selected={i.id === active}
            className={`sc-card${i.id === active ? " on" : ""}`}
            onClick={() => setActive(i.id)}
          >
            <span className={`sc-icon sc-${i.theme}`}>
              {i.logo ? <Image src={i.logo} alt="" width={44} height={44} /> : i.theme === "data" ? <Spark values={revenue} /> : <span>{i.status === "Planned" ? "··" : "…"}</span>}
            </span>
            <span className="sc-card-text">
              <small>{i.status}</small>
              <strong>{i.card ?? i.title}</strong>
              <em>{i.short}</em>
            </span>
            <Arrow dir="e" />
          </button>
        ))}
      </div>
    </div>
  );
}
