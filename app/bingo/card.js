export const cardSize = 16;
export const nameLimit = 50;

export function duplicateNames(card) {
  const used = new Set();
  const duplicates = new Set();
  for (const name of card.map(nameKey).filter(Boolean)) {
    if (used.has(name)) duplicates.add(name);
    used.add(name);
  }
  return duplicates;
}

export function nameKey(name) {
  return name.trim().replace(/\s+/g, " ").toLocaleLowerCase("es");
}

export function isCard(card) {
  return Array.isArray(card) && card.length === cardSize && card.every((name) => typeof name === "string" && name.length <= nameLimit);
}

