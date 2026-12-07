import Link from "next/link";
import { CircleDot, Crosshair, Grid2X2, Grid3X3, Play, Type } from "lucide-react";
import { Ball, SiteFooter, SiteHeader } from "./site-chrome";

const games = [
  { id: "stop-futbolero", title: "Stop Futbolero", description: "Sortea una letra y completa las categorías con nombres del fútbol.", icon: Type },
  { id: "penaltis", title: "Tanda de penaltis", description: "Dos equipos, un portero automático y una tanda para decidir quién gana.", icon: Crosshair },
  { id: "ruleta", title: "Ruleta de fútbol", description: "Sortea equipos o jugadores con tu propia lista y arma el once en la pizarra 4-3-3.", icon: CircleDot },
  { id: "bingo", title: "Bingo de fútbol", description: "Llena tu cartón con 16 futbolistas y sortea condiciones que pondrán a prueba tu selección.", icon: Grid3X3 },
];

const artwork = {
  penaltis: <><div className="catalog-goal"><i /><i /><i /></div><span className="catalog-ball"><Ball size={47} /></span></>,
  ruleta: <div className="catalog-wheel"><span><Ball size={32} /></span></div>,
  bingo: <div className="catalog-bingo-board">{Array.from({ length: 16 }, (_, index) => <i key={index} />)}<span><Ball size={42} /></span></div>,
  "stop-futbolero": <div className="catalog-stop-tiles"><span>C</span><span>M</span><span>A</span></div>,
};

export default function Home() {
  return (
    <>
      <SiteHeader home />
      <main className="site-main catalog">
        <section className="intro" aria-labelledby="catalog-title">
          <span className="eyebrow game-category"><Grid2X2 size={14} /> Futbolmanía</span>
          <h1 id="catalog-title">JUEGOS DE <em>FÚTBOL</em></h1>
          <p>Elige un juego y empieza a jugar.</p>
        </section>
        <div className="catalog-grid">
          {games.map(({ id, title, description, icon: Icon }) => (
            <Link key={id} href={`/${id}`} className={`catalog-card catalog-${id}`}>
              <div className="catalog-art" aria-hidden="true">
                <span className="catalog-icon"><Icon size={22} /></span>
                {artwork[id]}
              </div>
              <div className="catalog-card-copy"><div><h2>{title}</h2><p>{description}</p></div><span className="catalog-play"><Play size={18} fill="currentColor" /><span>Jugar</span></span></div>
            </Link>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
