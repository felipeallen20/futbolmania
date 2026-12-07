"use client";

import { useRef, useState } from "react";
import { Check, Plus, Trash2, X } from "lucide-react";
import { positions } from "./game-data";

export default function Lineup({ dialogRef, players, setPlayers }) {
  const [selected, setSelected] = useState("dc");
  const [draft, setDraft] = useState("");
  const nameRef = useRef(null);
  const position = positions.find(({ id }) => id === selected);

  function pick(id) {
    setSelected(id);
    setDraft(players[id] ?? "");
  }

  function save(event) {
    event.preventDefault();
    const name = draft.trim();
    if (!name) return;
    setPlayers((current) => ({ ...current, [selected]: name }));
    setDraft(name);
  }

  function remove() {
    setPlayers((current) => {
      const next = { ...current };
      delete next[selected];
      return next;
    });
    setDraft("");
    nameRef.current?.focus();
  }

  return (
    <dialog ref={dialogRef} className="lineup-dialog" aria-labelledby="lineup-title" onClick={(event) => {
      if (event.target === event.currentTarget) event.currentTarget.close();
    }}>
      <div className="lineup-content">
        <header className="lineup-header">
          <div><span className="eyebrow">FORMACIÓN 4-3-3</span><h2 id="lineup-title">Tu once inicial</h2></div>
          <button className="icon-button close-button" aria-label="Cerrar pizarra" onClick={() => dialogRef.current.close()} autoFocus><X size={22} /></button>
        </header>
        <div className="lineup-body">
          <div className="pitch" aria-label="Campo de fútbol con once posiciones">
            <div className="pitch-lines" aria-hidden="true"><i className="midfield" /><i className="center-circle" /><i className="penalty top" /><i className="penalty bottom" /><i className="goal-area top" /><i className="goal-area bottom" /></div>
            {positions.map(({ id, name, short, x, y }) => (
              <button key={id} type="button" className={`position${players[id] ? " assigned" : ""}`} data-position={id} style={{ left: `${x}%`, top: `${y}%` }} aria-label={players[id] ? `${name}, ${players[id]}` : name} aria-pressed={selected === id} onClick={() => pick(id)}>
                <span className="position-marker">{short}</span>
                {players[id] && <span className="player-name" title={players[id]}>{players[id]}</span>}
              </button>
            ))}
          </div>
          <form className="lineup-form" onSubmit={save}>
            <div className="lineup-form-heading"><h3>Jugadores</h3><span className="counter">{Object.keys(players).length} / 11</span></div>
            <p>Toca una posición en el campo o elígela aquí.</p>
            <label htmlFor="position-select">Posición</label>
            <select id="position-select" value={selected} onChange={(event) => pick(event.target.value)}>
              {positions.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
            </select>
            <label htmlFor="player-name">Nombre del jugador</label>
            <input ref={nameRef} id="player-name" value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={50} placeholder="Ej. Luis Díaz" autoComplete="off" />
            <button className="primary-button" type="submit" disabled={!draft.trim()}>{players[selected] ? <Check size={19} /> : <Plus size={19} />}{players[selected] ? "Guardar cambios" : "Colocar jugador"}</button>
            {players[selected] && <button className="outline-button remove-player" type="button" onClick={remove}><Trash2 size={17} />Quitar jugador</button>}
            <span className="sr-only" role="status">{players[selected] && `${players[selected]} en ${position.name}`}</span>
          </form>
        </div>
      </div>
    </dialog>
  );
}
