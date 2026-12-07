"use client";

import { useEffect, useRef, useState } from "react";
import { Flag, List, MapPin, Octagon, Shield, Shuffle, Trophy, User, Users } from "lucide-react";
import { drawLetter } from "./letters";

const categories = [
  { id: "footballer", name: "Futbolista", icon: User },
  { id: "club", name: "Club", icon: Shield },
  { id: "national-team", name: "Selección nacional", icon: Flag },
  { id: "coach", name: "Director técnico", icon: Users },
  { id: "stadium", name: "Estadio", icon: MapPin },
];

function emptyEntries() {
  return categories.map(() => "");
}

function validScore(value) {
  return /^\d*$/.test(value) && Number.isSafeInteger(Number(value));
}

export default function StopGame() {
  const [letter, setLetter] = useState("");
  const [round, setRound] = useState(1);
  const [answers, setAnswers] = useState(emptyEntries);
  const [scores, setScores] = useState(emptyEntries);
  const [reviewing, setReviewing] = useState(false);
  const [previousPoints, setPreviousPoints] = useState(0);
  const letterTitle = useRef(null);
  const categoriesTitle = useRef(null);
  const roundPoints = scores.reduce((sum, value) => sum + (validScore(value) ? Number(value) : 0), 0);
  const canContinue = scores.every(validScore) && Number.isSafeInteger(previousPoints + roundPoints);

  useEffect(() => {
    if (letter) (reviewing ? categoriesTitle : letterTitle).current?.focus();
  }, [letter, reviewing]);

  function startRound() {
    if (reviewing) {
      if (!canContinue) return;
      setPreviousPoints(previousPoints + roundPoints);
      setRound(round + 1);
    }
    setLetter(drawLetter(letter));
    setAnswers(emptyEntries());
    setScores(emptyEntries());
    setReviewing(false);
  }

  return (
    <div className="stop-game">
      <section className="panel stop-letter-panel" aria-labelledby="stop-letter-title">
        <div className="stop-letter-display">
          <div className="stop-letter-tile" aria-hidden="true">{letter || "?"}</div>
          <div className="stop-letter-copy">
            <span className="eyebrow">Ronda {round}</span>
            <h2 id="stop-letter-title" ref={letterTitle} tabIndex={-1}>Letra sorteada</h2>
            <p role="status">{letter ? <>Letra <strong>{letter}</strong></> : "Sortea la primera letra."}</p>
          </div>
        </div>
        {!letter && <button className="primary-button stop-primary" type="button" onClick={startRound}><Shuffle size={19} /> Sortear letra</button>}
        {letter && <div className="stop-accumulated"><Trophy size={17} /><span>Puntos acumulados</span><strong>{previousPoints}</strong></div>}
      </section>

      <section className="panel stop-categories" aria-labelledby="stop-categories-title">
        <div className="panel-heading"><h2 id="stop-categories-title" ref={categoriesTitle} tabIndex={-1}><List size={20} /> {reviewing ? "Puntúa tus respuestas" : "Categorías"}</h2></div>
        <p className="stop-instructions">{reviewing ? "Asigna los puntos de cada respuesta. Las casillas de puntos vacías cuentan como cero." : "Empieza cada respuesta con la letra sorteada y pulsa Stop cuando termines."}</p>
        <div className="stop-fields">
          {categories.map(({ id, name, icon: Icon }, index) => (
            <div className="stop-field" key={id}>
              <label className="stop-field-label" htmlFor={`stop-${reviewing ? "points" : "answer"}-${id}`}><Icon size={17} /> {reviewing && <span className="sr-only">Puntos de </span>}{name}</label>
              {reviewing ? <div className="stop-review-row">
                <p className="stop-answer">{answers[index].trim() || "Sin respuesta"}</p>
                <div className="stop-score-input">
                  <input id={`stop-points-${id}`} value={scores[index]} onChange={(event) => setScores((current) => current.map((value, i) => i === index ? event.target.value : value))} inputMode="numeric" placeholder="0" autoComplete="off" aria-invalid={!validScore(scores[index]) || undefined} />
                  <span aria-hidden="true">pts</span>
                </div>
              </div> : <input id={`stop-answer-${id}`} value={answers[index]} onChange={(event) => setAnswers((current) => current.map((value, i) => i === index ? event.target.value : value))} disabled={!letter} placeholder={letter ? `Empieza con ${letter}` : "Tu respuesta"} maxLength={100} autoComplete="off" />}
            </div>
          ))}
        </div>
        {reviewing && <div className="stop-round-summary">
          {canContinue ? <p role="status">Puntos de la ronda <strong>{roundPoints}</strong></p> : <p className="stop-score-error" role="status">Usa puntos enteros, positivos o cero.</p>}
        </div>}
        {letter && <div className="stop-actions">
          {reviewing ? <button className="primary-button stop-primary" type="button" disabled={!canContinue} onClick={startRound}><Shuffle size={18} /> Siguiente ronda</button>
            : <button className="primary-button stop-primary stop-finish" type="button" onClick={() => setReviewing(true)}><Octagon size={19} /> ¡Stop!</button>}
        </div>}
      </section>
    </div>
  );
}
