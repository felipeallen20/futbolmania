"use client";

import { useEffect, useRef, useState } from "react";
import { CircleDot, List, Pencil, Plus, RotateCw, Trash2, Trophy, X, Check } from "lucide-react";
import { initialOptions, wheelColors } from "./game-data";
import Lineup from "./lineup";
import { Ball, GamesLink, SiteFooter, SiteHeader } from "./site-chrome";

const storageKey = "futbolmania:v1";
const spinDuration = 4200;
const wrapAngle = (angle) => ((angle % 360) + 360) % 360;

function PitchIcon({ size = 21 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2" /><path d="M12 5v14M2.5 9h3v6h-3m19-6h-3v6h3" /><circle cx="12" cy="12" r="2.7" /></svg>;
}

function Wheel({ options, rotation, spinning, duration }) {
  const count = options.length;
  const step = 360 / (count || 1);
  const slices = options.map((_, index) => `${wheelColors[index % wheelColors.length]} ${index * step}deg ${(index + 1) * step}deg`);
  const background = count > 1 ? `conic-gradient(from ${-step / 2}deg, ${slices.join(", ")})` : count === 1 ? wheelColors[0] : undefined;
  return (
    <div className="wheel-rim" aria-hidden="true">
      <div className="wheel-pointer" />
      <div className="wheel-disc" style={{ background, transform: `rotate(${rotation}deg)`, transitionDuration: spinning ? `${duration}ms` : "0ms" }}>
        {options.map(({ id, name }, index) => {
          const degrees = step * index;
          const radians = degrees * Math.PI / 180;
          const radius = count > 14 ? 38 : 32.5;
          const tilt = degrees > 0 && degrees < 180 ? degrees - 90 : degrees + 90;
          const size = count > 14 || name.length > 13 ? " compact" : "";
          return <span className={`wheel-label${index % 2 ? " light" : ""}${size}`} key={id} style={{ left: `${50 + Math.sin(radians) * radius}%`, top: `${50 - Math.cos(radians) * radius}%`, transform: `translate(-50%, -50%) rotate(${tilt}deg)` }}>{count > 14 ? index + 1 : name}</span>;
        })}
      </div>
      <div className="wheel-hub"><Ball size={36} /></div>
    </div>
  );
}

export default function Futbolmania() {
  const [options, setOptions] = useState(initialOptions);
  const [players, setPlayers] = useState({});
  const [ready, setReady] = useState(false);
  const [newName, setNewName] = useState("");
  const [editing, setEditing] = useState(null);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [duration, setDuration] = useState(spinDuration);
  const [winner, setWinner] = useState("");
  const spinTimer = useRef(null);
  const dialogRef = useRef(null);
  const addRef = useRef(null);

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem(storageKey));
      if (Array.isArray(data?.options)) setOptions(data.options);
      if (data?.players) setPlayers(data.players);
    } catch {
      // The game remains playable when local storage is unavailable.
    }
    setReady(true);
    return () => clearTimeout(spinTimer.current);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify({ options, players }));
    } catch {
      // Storage restrictions do not affect the current session.
    }
  }, [ready, options, players]);

  function updateOptions(next) {
    setOptions(next);
    setRotation(0);
    setWinner("");
  }

  function addOption(event) {
    event.preventDefault();
    const name = newName.trim();
    if (!name || spinning) return;
    const id = crypto.randomUUID?.() ?? [...crypto.getRandomValues(new Uint32Array(4))].join("-");
    updateOptions([...options, { id, name }]);
    setNewName("");
    addRef.current?.focus();
  }

  function saveOption(event) {
    event.preventDefault();
    const name = editing.name.trim();
    if (!name) return;
    updateOptions(options.map((item) => item.id === editing.id ? { ...item, name } : item));
    setEditing(null);
  }

  function spin() {
    if (!options.length || spinTimer.current !== null || editing) return;
    const index = Math.floor(Math.random() * options.length);
    const step = 360 / options.length;
    const stopAt = -index * step + (Math.random() - 0.5) * step * 0.56;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const time = reducedMotion ? 0 : spinDuration;
    setWinner("");
    setDuration(time);
    setSpinning(true);
    setRotation(rotation + (reducedMotion ? 0 : 360 * 6) + wrapAngle(stopAt - rotation));
    spinTimer.current = setTimeout(() => {
      setWinner(options[index].name);
      setSpinning(false);
      spinTimer.current = null;
    }, time);
  }

  return (
    <>
      <SiteHeader>
        <button className="outline-button board-button" type="button" onClick={() => dialogRef.current.showModal()}><PitchIcon /><span>Pizarra <span className="board-formation">4-3-3</span></span></button>
      </SiteHeader>

      <main id="juegos" className="site-main">
        <section className="intro" aria-labelledby="game-title">
          <GamesLink />
          <h1 id="game-title">RULETA DE <em>FÚTBOL</em></h1>
          <p>Crea tu lista, gira la ruleta y deja que el azar decida.</p>
        </section>

        <div className="game-grid">
          <section className="panel wheel-panel" aria-labelledby="wheel-title">
            <div className="panel-heading"><h2 id="wheel-title"><CircleDot size={20} /> La ruleta</h2></div>
            <div className="wheel-stage"><Wheel options={options} rotation={rotation} spinning={spinning} duration={duration} /></div>
            <div className="wheel-controls">
              <button className="primary-button spin-button" type="button" disabled={!options.length || spinning || Boolean(editing)} onClick={spin}><RotateCw size={21} className={spinning ? "spin-icon" : undefined} />{spinning ? "Girando…" : "Girar ruleta"}</button>
              <div className={`result${winner ? " has-winner" : ""}`} role="status" aria-live="polite" aria-atomic="true">
                <Trophy size={19} /><div>{winner ? <><span>RESULTADO</span><strong>{winner}</strong></> : <span className="result-placeholder">{options.length ? "El resultado aparecerá aquí" : "Añade una opción para jugar"}</span>}</div>
              </div>
            </div>
          </section>

          <section className="panel options-panel" aria-labelledby="options-title">
            <div className="panel-heading"><h2 id="options-title"><List size={20} /> Opciones</h2><span className="counter" aria-label={`${options.length} opciones`}>{options.length}</span></div>
            <div className="options-content">
              <p className="options-description">Añade equipos, jugadores o lo que quieras sortear.</p>
              <form className="add-form" onSubmit={addOption}>
                <input ref={addRef} aria-label="Nueva opción" placeholder="Escribe una opción" maxLength={64} value={newName} onChange={(event) => setNewName(event.target.value)} disabled={spinning} />
                <button className="primary-button add-button" type="submit" disabled={spinning || !newName.trim()} aria-label="Añadir opción"><Plus size={22} /></button>
              </form>
              {options.length ? <ul className="option-list">
                {options.map((item, index) => (
                  <li className="option-row" key={item.id}>
                    <span className="option-color" style={{ background: wheelColors[index % wheelColors.length] }} aria-hidden="true" />
                    {editing?.id === item.id ? (
                      <form className="edit-form" onSubmit={saveOption} onKeyDown={(event) => { if (event.key === "Escape") setEditing(null); }}>
                        <input aria-label="Editar nombre de la opción" value={editing.name} maxLength={64} onChange={(event) => setEditing({ ...editing, name: event.target.value })} autoFocus />
                        <button type="submit" className="icon-button save-button" aria-label="Guardar opción" disabled={!editing.name.trim()}><Check size={17} /></button>
                        <button type="button" className="icon-button" aria-label="Cancelar edición" onClick={() => setEditing(null)}><X size={17} /></button>
                      </form>
                    ) : (
                      <><span className="option-name" title={item.name}>{item.name}</span><button type="button" className="icon-button" aria-label={`Editar ${item.name}`} disabled={spinning || Boolean(editing)} onClick={() => setEditing({ ...item })}><Pencil size={15} /></button><button type="button" className="icon-button delete-button" aria-label={`Quitar ${item.name}`} disabled={spinning || Boolean(editing)} onClick={() => updateOptions(options.filter(({ id }) => id !== item.id))}><Trash2 size={16} /></button></>
                    )}
                  </li>
                ))}
              </ul> : <p className="empty-list">Tu lista está vacía.</p>}
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />
      <Lineup dialogRef={dialogRef} players={players} setPlayers={setPlayers} />
    </>
  );
}
