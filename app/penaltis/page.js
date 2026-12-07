import PenaltyGame from "./penalty-game";
import { GamesLink, SiteFooter, SiteHeader } from "../site-chrome";
import "./penalties.css";

export const metadata = {
  title: "Tanda de penaltis",
  description: "Crea dos equipos, apunta a la portería y disputa una tanda de penaltis en Futbolmanía.",
};

export default function PenaltiesPage() {
  return (
    <>
      <SiteHeader />
      <main className="site-main penalties-page">
        <section className="intro" aria-labelledby="penalties-title">
          <GamesLink />
          <h1 id="penalties-title">TANDA DE <em>PENALTIS</em></h1>
          <p>Apunta a la portería y vence al portero en una tanda de dos equipos.</p>
        </section>
        <PenaltyGame />
      </main>
      <SiteFooter />
    </>
  );
}
