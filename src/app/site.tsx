import Link from "next/link";
// Shared pieces used by the home page and the project pages.
export const LINKEDIN = "https://www.linkedin.com/in/luan-chianelli/";
export const GITHUB = "https://github.com/Chianelli";
export const EMAIL = "chianelli07@gmail.com";

const nav = [
  ["Projects", "/#projects"],
  ["Built with AI", "/#products"],
  ["Experience", "/#experience"],
  ["Skills", "/#skills"],
  ["About", "/#about"],
] as const;

export function Arrow({ dir = "ne" }: { dir?: "ne" | "e" | "s" | "w" }) {
  const ch = dir === "e" ? "→" : dir === "s" ? "↓" : dir === "w" ? "←" : "↗";
  return <span className="arrow" aria-hidden="true">{ch}</span>;
}

export function SiteHeader() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav">
        <div className="shell nav-inner">
          <Link className="brand" href="/" aria-label="Luan Chianelli, home">
            <span className="brand-mark">LC</span>
            <span className="brand-name">Luan Chianelli</span>
          </Link>
          <nav aria-label="Main">
            {nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <Link className="btn btn-sm btn-ink" href="/#contact">Contact <Arrow dir="e" /></Link>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer shell">
      <span>© 2026 Luan Chianelli</span>
      <span>Ireland from April 2027 · Built with Next.js</span>
      <a href="#top">Back to top ↑</a>
    </footer>
  );
}

/** Small line chart used as a preview on project cards. */
export function Spark({ values, className = "spark" }: { values: number[]; className?: string }) {
  const max = Math.max(...values);
  const pts = values.map((v, i) => `${((i / (values.length - 1)) * 120).toFixed(1)},${(32 - (v / max) * 28).toFixed(1)}`).join(" ");
  return (
    <svg viewBox="0 0 120 34" className={className} aria-hidden="true" preserveAspectRatio="none">
      <polyline fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke" points={pts} />
    </svg>
  );
}
