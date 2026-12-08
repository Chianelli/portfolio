"use client";

import { useState } from "react";

const demos = [
  { title: "Retail performance", url: "https://app.powerbi.com/view?r=eyJrIjoiNzJmNzA2ZTUtMjk0Ny00YWJkLTllZmYtMWEwNGUxMWI0YTQ0IiwidCI6IjE4NDJlNjJlLWRmNDQtNDAzZi1hMzAzLWRjMWMwNjZlYmY1ZCJ9" },
  { title: "Sales and supply chain", url: "https://app.powerbi.com/view?r=eyJrIjoiODVlMTg1ZGItZTE3ZS00MGJiLWFkNGMtMDIwY2UyM2E1ODFlIiwidCI6ImJlODMyOWE3LTcyMTgtNDlhMy05YWMxLWQ3Yjk1NDU2M2YzOSIsImMiOjEwfQ%3D%3D" },
];

export default function ReportDemos() {
  const [active, setActive] = useState(0);
  return <section id="demos" className="demo-section section-shell" aria-label="External Power BI demos">
    <div className="demo-heading"><div><p className="section-index">INTERACTIVE PREVIEW / EXTERNAL EXAMPLES</p><h2>Try the report<br /><em>experience.</em></h2></div><p>Explore these publicly shared reports to test how an interactive Power BI case will feel here. These reports were made by other creators and are not Luan&apos;s work.</p></div>
    <div className="demo-tabs" role="tablist" aria-label="Demo reports">{demos.map((demo, index) => <button key={demo.title} type="button" role="tab" aria-selected={active === index} aria-controls="demo-panel" onClick={() => setActive(index)}>{String(index + 1).padStart(2, "0")} / {demo.title}</button>)}</div>
    <div id="demo-panel" role="tabpanel" className="demo-frame"><iframe key={demos[active].url} title={`${demos[active].title} — external Power BI demo`} src={demos[active].url} loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" /></div>
    <p className="demo-source">External public report · <a href={demos[active].url} target="_blank" rel="noopener noreferrer">Open directly in Power BI ↗</a></p>
  </section>;
}
