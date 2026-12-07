export const regularRounds = 5;
export const saveIfCorrect = 0.9;

export const targets = [
  { id: "upper-left", name: "Arriba a la izquierda", x: 23, y: 32, lean: -50 },
  { id: "upper-right", name: "Arriba a la derecha", x: 77, y: 32, lean: 50 },
  { id: "center", name: "Centro", x: 50, y: 40, lean: 0 },
  { id: "lower-left", name: "Abajo a la izquierda", x: 23, y: 59, lean: -67 },
  { id: "lower-right", name: "Abajo a la derecha", x: 77, y: 59, lean: 67 },
];

export function takeShot(team, target, random = Math.random) {
  const keeper = targets[Math.floor(random() * targets.length)];
  const saved = keeper.id === target.id && random() < saveIfCorrect;
  return { team, target, keeper, goal: !saved };
}

export function getShootout(shots) {
  const attempts = [0, 0];
  const goals = [0, 0];
  for (const { team, goal } of shots) {
    attempts[team]++;
    if (goal) goals[team]++;
  }

  const leader = goals[0] === goals[1] ? null : Number(goals[1] > goals[0]);
  let winner = null;
  if (leader !== null) {
    const trailing = 1 - leader;
    const remaining = Math.max(0, regularRounds - attempts[trailing]);
    const canFinish = shots.length <= regularRounds * 2 || attempts[0] === attempts[1];
    if (canFinish && goals[leader] - goals[trailing] > remaining) winner = leader;
  }

  return {
    goals,
    attempts,
    winner,
    turn: shots.length % 2,
    suddenDeath: shots.length >= regularRounds * 2 && (winner === null || shots.length > regularRounds * 2),
    round: Math.floor(shots.length / 2) + 1,
  };
}
