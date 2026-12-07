import { GamesLink, SiteFooter, SiteHeader } from "../site-chrome";
import StopGame from "./stop-game";
import "./stop.css";

export const metadata = {
  title: "Stop Futbolero",
  description: "Sortea una letra, completa las categorías de fútbol y asigna los puntos de cada respuesta.",
};

export default function StopPage() {
  return (
    <>
      <SiteHeader />
      <main className="site-main stop-page">
        <section className="intro" aria-labelledby="stop-title">
          <GamesLink />
          <h1 id="stop-title">STOP <em>FUTBOLERO</em></h1>
          <p>Una letra para todas las categorías. ¿Hasta dónde llega tu memoria futbolera?</p>
        </section>
        <StopGame />
      </main>
      <SiteFooter />
    </>
  );
}
