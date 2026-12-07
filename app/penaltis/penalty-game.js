"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Crosshair, List, Play, RotateCcw, Trophy, Users, X } from "lucide-react";
import { Ball } from "../site-chrome";
import { getShootout, regularRounds, saveIfCorrect, takeShot, targets } from "./shootout";

const defaults = ["Equipo 1", "Equipo 2"];
const shotDuration = 700;
const goalChance = Math.round(100 * (1 - saveIfCorrect / targets.length));

function Arena({ shot, blocked, onShot }) {
  const keeper = shot?.keeper;
  const target = shot?.target;
  return (
    <div className="penalty-arena">
      <div className="arena-crowd" aria-hidden="true" />
      <div className="arena-grass" aria-hidden="true"><i /><i /></div>
      <div className="penalty-goal" aria-hidden="true" />
      <div className={`keeper${keeper ? " keeper-diving" : ""}`} aria-hidden="true" style={keeper ? {
        "--keeper-x": `${keeper.x}%`, "--keeper-y": `${keeper.y}%`, "--keeper-lean": `${keeper.lean}deg`,
      } : undefined}>
        <span className="keeper-head" /><span className="keeper-arms" /><span className="keeper-shirt">1</span><span className="keeper-legs" />
      </div>
      <div className="shot-targets" role="group" aria-label="Zonas de disparo">
        {targets.map((zone) => (
          <button className={`shot-target${target?.id === zone.id ? " target-selected" : ""}`} key={zone.id} type="button" aria-label={zone.name} aria-disabled={blocked} onClick={() => onShot(zone)} style={{ left: `${zone.x}%`, top: `${zone.y}%` }}>
            <Crosshair size={23} aria-hidden="true" />
          </button>
        ))}
      </div>
      <span className={`shot-ball${shot ? " shot-in-flight" : ""}`} aria-hidden="true" style={target ? {
        "--shot-x": `${target.x}%`, "--shot-y": `${target.y}%`, "--shot-scale": shot.goal ? ".55" : ".8",
      } : undefined}><Ball size={25} /></span>
    </div>
  );
}

function Scoreboard({ teams, shots, match, busy }) {
  return (
    <div className="scoreboard" aria-label="Marcador">
      {teams.map((team, index) => {
        const results = shots.filter((shot) => shot.team === index);
        const active = match.winner === null && match.turn === index;
        return (
          <div className={`score-team team-${index}${active ? " active-team" : ""}`} key={index}>
            <span className="team-name">{team}</span>
            <strong className="score-value" aria-label={`${match.goals[index]} goles`}>{match.goals[index]}</strong>
            <div className="score-attempts" aria-label={`${match.attempts[index]} tiros realizados`}>
              {Array.from({ length: regularRounds }, (_, attempt) => {
                const result = results[attempt];
                return <span key={attempt} className={result ? (result.goal ? "attempt-goal" : "attempt-saved") : ""} title={result ? (result.goal ? "Gol" : "Atajada") : "Pendiente"}>{result && (result.goal ? <Check size={10} /> : <X size={10} />)}</span>;
              })}
            </div>
            {active && <span className="turn-tag">{busy ? "Disparando" : "En turno"}</span>}
          </div>
        );
      })}
    </div>
  );
}

function History({ teams, shots, onReset }) {
  return (
    <aside className="panel penalty-history" aria-labelledby="history-title">
      <div className="panel-heading"><h2 id="history-title"><List size={20} /> Historial de tiros</h2><span className="counter">{shots.length}</span></div>
      {shots.length ? <ol className="shot-history-list" reversed>
        {shots.toReversed().map(({ team, target, goal }, index) => (
          <li key={shots.length - index}>
            <span className={`history-result ${goal ? "history-goal" : "history-save"}`}>{goal ? <Check size={17} /> : <X size={17} />}</span>
            <span className="history-shot"><strong>{teams[team]}</strong><small>{target.name}</small></span>
            <span className="history-label">{goal ? "Gol" : "Atajada"}</span>
          </li>
        ))}
      </ol> : <p className="history-placeholder">Los resultados de cada tiro aparecerán aquí.</p>}
      <div className="history-actions"><button className="outline-button" type="button" onClick={onReset}><RotateCcw size={17} /> Nueva tanda</button></div>
    </aside>
  );
}

export default function PenaltyGame() {
  const [teams, setTeams] = useState(defaults);
  const [started, setStarted] = useState(false);
  const [shots, setShots] = useState([]);
  const [flight, setFlight] = useState(null);
  const timer = useRef(null);
  const turnRef = useRef(null);
  const startRef = useRef(null);
  const match = getShootout(shots);
  const last = shots.at(-1);
  const over = match.winner !== null;
  const phase = match.suddenDeath ? `Muerte súbita · Ronda ${match.round - regularRounds}` : `Ronda ${match.round} de ${regularRounds}`;

  useEffect(() => () => clearTimeout(timer.current), []);

  function start(event) {
    event.preventDefault();
    setTeams(teams.map((team, index) => team.trim() || defaults[index]));
    setStarted(true);
    requestAnimationFrame(() => turnRef.current?.focus());
  }

  function reset() {
    clearTimeout(timer.current);
    timer.current = null;
    setStarted(false);
    setFlight(null);
    setShots([]);
    requestAnimationFrame(() => startRef.current?.focus());
  }

  function shoot(target) {
    if (!started || over || timer.current !== null) return;
    const shot = takeShot(match.turn, target);
    setFlight(shot);
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : shotDuration;
    timer.current = setTimeout(() => {
      setShots((current) => [...current, shot]);
      setFlight(null);
      timer.current = null;
    }, duration);
  }

  if (!started) {
    return (
      <div className="penalty-grid penalty-setup">
        <section className="panel penalty-preview" aria-labelledby="preview-title">
          <div className="panel-heading"><h2 id="preview-title"><Crosshair size={20} /> La portería</h2></div>
          <Arena blocked onShot={shoot} />
        </section>
        <section className="panel penalty-config" aria-labelledby="config-title">
          <div className="panel-heading"><h2 id="config-title"><Users size={20} /> Crea los equipos</h2></div>
          <form className="team-form" onSubmit={start}>
            {teams.map((team, index) => (
              <label className={`team-input team-${index}`} key={index}>
                <span><i />{defaults[index]}</span>
                <input ref={index === 0 ? startRef : undefined} value={team} onChange={(event) => setTeams((current) => current.map((name, i) => i === index ? event.target.value : name))} placeholder={defaults[index]} maxLength={28} autoComplete="off" />
              </label>
            ))}
            <button className="primary-button" type="submit"><Play size={18} fill="currentColor" /> Empezar tanda</button>
            <details className="penalty-rules">
              <summary>Cómo se juega</summary>
              <p>Cada equipo tira hasta {regularRounds} veces. En caso de empate, ambos tiran en cada ronda de muerte súbita.</p>
              <p>El portero elige al azar entre las cinco zonas. Si adivina, ataja el {saveIfCorrect * 100} % de las veces. Todas las zonas tienen un {goalChance} % de probabilidad de gol.</p>
            </details>
          </form>
        </section>
      </div>
    );
  }

  return (
    <div className="penalty-grid">
      <section className="panel penalty-match" aria-labelledby="turn-title">
        <div className="match-header">
          <span className="eyebrow">{over ? "Tanda finalizada" : phase}</span>
          <h2 id="turn-title" ref={turnRef} tabIndex={-1}>{over ? `¡Gana ${teams[match.winner]}!` : `Tira ${teams[match.turn]}`}</h2>
        </div>
        <Scoreboard teams={teams} shots={shots} match={match} busy={Boolean(flight)} />
        <Arena shot={flight} blocked={over || Boolean(flight)} onShot={shoot} />
        <div className={`penalty-feedback${over ? " penalty-winner" : ""}`} role="status" aria-atomic="true">
          {over ? <><Trophy size={22} /><div><strong>¡Gana {teams[match.winner]}!</strong><span>{teams[0]} {match.goals[0]} – {match.goals[1]} {teams[1]}</span></div></>
            : flight ? <><Ball size={22} /><span>¡Disparo de {teams[flight.team]}!</span></>
              : last ? <>{last.goal ? <Check size={22} /> : <X size={22} />}<div><strong>{last.goal ? "¡Gol!" : "¡Atajada!"} · {teams[last.team]}</strong><span>Turno de {teams[match.turn]}. Toca una zona para disparar.</span></div></>
                : <><Crosshair size={22} /><span>Toca una zona de la portería para disparar.</span></>}
        </div>
      </section>
      <History teams={teams} shots={shots} onReset={reset} />
    </div>
  );
}
