import Link from "next/link";
import { Grid2X2 } from "lucide-react";

export function Ball({ size = 22 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5" /><path d="m12 8 4 3-1.5 4.5h-5L8 11l4-3Zm0 0V2.5m4 8.5 5-1.5m-6.5 6 3 4m-8-4-3 4M8 11 3 9.5" /></svg>;
}

export function SiteHeader({ home = false, children }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Futbolmanía, inicio"><span className="brand-icon"><Ball /></span><span>FUTBOL<span className="accent">MANÍA</span></span></Link>
        <nav className="main-nav" aria-label="Principal"><Link href="/" aria-current={home ? "page" : undefined}><Grid2X2 size={16} /> Juegos</Link></nav>
        {children}
      </div>
    </header>
  );
}

export function SiteFooter() {
  return <footer className="site-footer"><span><Ball size={17} /> Futbolmanía</span></footer>;
}

export function GamesLink() {
  return <Link href="/" className="eyebrow game-category"><Grid2X2 size={14} /> Todos los juegos</Link>;
}
