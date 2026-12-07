import BingoGame from "./bingo-game";
import { GamesLink, SiteFooter, SiteHeader } from "../site-chrome";
import "./bingo.css";

export const metadata = {
  title: "Bingo de fútbol",
  description: "Llena tu cartón con 16 futbolistas y sortea condiciones de fútbol sin repetirlas.",
};

export default function BingoPage() {
  return (
    <>
      <SiteHeader />
      <main className="site-main bingo-page">
        <section className="intro" aria-labelledby="bingo-title">
          <GamesLink />
          <h1 id="bingo-title">BINGO DE <em>FÚTBOL</em></h1>
          <p>Elige 16 futbolistas, confirma tu cartón y empieza el sorteo.</p>
        </section>
        <BingoGame />
      </main>
      <SiteFooter />
    </>
  );
}
