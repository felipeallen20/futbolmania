"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Grid2X2, Shuffle } from "lucide-react";
import conditions from "./condiciones.json";
import { cardSize, duplicateNames, isCard, nameKey, nameLimit } from "./card";

const draftKey = "futbolmania:bingo:carton";
const mixTime = 760;

function shuffleConditions() {
  const deck = [...conditions];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function Mixer({ rolling }) {
  return <div className={`bingo-mixer${rolling ? " mixer-rolling" : ""}`} aria-hidden="true"><div className="bingo-orb"><i /><i /><i /><i /><i /></div><span className="mixer-base" /></div>;
}

export default function BingoGame() {
  const [card, setCard] = useState(() => Array(cardSize).fill(""));
  const [loaded, setLoaded] = useState(false);
  const [deck, setDeck] = useState(null);
  const [drawn, setDrawn] = useState(0);
  const [rolling, setRolling] = useState(false);
  const [marked, setMarked] = useState(() => Array(cardSize).fill(false));
  const timer = useRef(null);
  const drawButton = useRef(null);
  const confirmed = deck !== null;
  const duplicates = duplicateNames(card);
  const filled = card.filter((name) => name.trim()).length;
  const markedCount = marked.filter(Boolean).length;
  const condition = drawn ? deck[drawn - 1] : "";
  const exhausted = drawn === conditions.length;

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(draftKey));
      if (isCard(saved)) {
        setCard(saved);
      } else {
        const prior = JSON.parse(localStorage.getItem("futbolmania:bingo:cartones"));
        const legacy = Array.isArray(prior) && prior.find((entry) => isCard(entry) && entry.some((name) => name.trim()));
        if (legacy) setCard(legacy);
      }
    } catch {
      // The cartón works with or without local storage.
    }
    setLoaded(true);
    return () => clearTimeout(timer.current);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(draftKey, JSON.stringify(card));
    } catch {
      // Keep the draft in memory when storage is unavailable.
    }
  }, [card, loaded]);

  useEffect(() => {
    if (confirmed) drawButton.current?.focus();
  }, [confirmed]);

  function confirm(event) {
    event.preventDefault();
    if (confirmed || filled !== cardSize || duplicates.size) return;
    setCard((current) => current.map((name) => name.trim()));
    setDeck(shuffleConditions());
  }

  function draw() {
    if (!confirmed || exhausted || timer.current !== null) return;
    setRolling(true);
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : mixTime;
    timer.current = setTimeout(() => {
      setDrawn((current) => current + 1);
      setRolling(false);
      timer.current = null;
    }, duration);
  }

  return (
    <>
      {confirmed && <section className="panel bingo-draw" aria-labelledby="bingo-draw-heading">
        <Mixer rolling={rolling} />
        <div className="bingo-draw-copy">
          <h2 id="bingo-draw-heading" className="eyebrow">Sorteo de condiciones</h2>
          <div className="bingo-announcement" role="status" aria-atomic="true">
            <strong>{rolling ? "Mezclando las bolas…" : condition || "Cartón confirmado"}</strong>
            {exhausted && <p>Ya salieron todas las condiciones.</p>}
          </div>
        </div>
        <div className="bingo-draw-actions">
          <span className="bingo-draw-counter">{drawn} de {conditions.length} condiciones</span>
          <button ref={drawButton} className="primary-button" type="button" aria-disabled={rolling || exhausted} onClick={draw}><Shuffle size={18} /> {rolling ? "Mezclando…" : exhausted ? "Sorteo completo" : "Sacar condición"}</button>
        </div>
      </section>}

      <form className="panel bingo-card" aria-labelledby="bingo-card-title" onSubmit={confirm}>
        <div className="panel-heading">
          <h2 id="bingo-card-title"><Grid2X2 size={18} /> Tu cartón</h2>
          {confirmed ? <span className="counter" role="status" aria-atomic="true">{markedCount} / {cardSize} marcados</span>
            : <span className="counter" aria-label={`${filled} de ${cardSize} nombres`}>{filled} / {cardSize}</span>}
        </div>
        <div className="bingo-board">
          {card.map((name, index) => {
            if (confirmed) {
              return <button className="bingo-cell bingo-toggle" key={index} type="button" aria-pressed={marked[index]} onClick={() => setMarked((current) => current.map((value, i) => index === i ? !value : value))}>
                <span className="cell-number" aria-hidden="true">{index + 1}{marked[index] && <Check size={15} />}</span>
                <span className="bingo-name">{name}</span>
              </button>;
            }
            const duplicate = duplicates.has(nameKey(name));
            return <div className="bingo-cell" key={index}>
              <span className="cell-number">{index + 1}</span>
              <input value={name} aria-label={`Casilla ${index + 1}`} aria-invalid={duplicate || undefined} aria-describedby={duplicate ? "bingo-duplicates" : undefined} maxLength={nameLimit} autoComplete="off" placeholder="Nombre" onChange={(event) => setCard((current) => current.map((entry, i) => i === index ? event.target.value : entry))} />
            </div>;
          })}
        </div>
        {!confirmed && duplicates.size > 0 && <p className="bingo-error" id="bingo-duplicates">Usa un nombre distinto en cada casilla.</p>}
        {!confirmed && <div className="bingo-card-actions"><button className="primary-button" type="submit" disabled={!loaded || filled !== cardSize || duplicates.size > 0}><Check size={17} /> Confirmar cartón</button></div>}
      </form>
    </>
  );
}
