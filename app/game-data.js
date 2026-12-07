export const initialOptions = [
  "Real Madrid", "Barcelona", "Liverpool", "Manchester City",
  "Bayern Múnich", "PSG", "Inter de Milán", "Arsenal",
].map((name, index) => ({ id: `club-${index}`, name }));

export const wheelColors = ["#c3f66c", "#1d634a", "#a2dc62", "#28523f", "#d4f69e", "#1d634a", "#99da78", "#28523f"];

export const positions = [
  { id: "ei", short: "EI", name: "Extremo izquierdo", x: 18, y: 24 },
  { id: "dc", short: "DC", name: "Delantero centro", x: 50, y: 16 },
  { id: "ed", short: "ED", name: "Extremo derecho", x: 82, y: 24 },
  { id: "mp", short: "MP", name: "Mediapunta", x: 50, y: 38 },
  { id: "ii", short: "II", name: "Interior izquierdo", x: 28, y: 53 },
  { id: "id", short: "ID", name: "Interior derecho", x: 72, y: 53 },
  { id: "li", short: "LI", name: "Lateral izquierdo", x: 13, y: 68 },
  { id: "ci", short: "CI", name: "Central izquierdo", x: 38, y: 76 },
  { id: "cd", short: "CD", name: "Central derecho", x: 62, y: 76 },
  { id: "ld", short: "LD", name: "Lateral derecho", x: 87, y: 68 },
  { id: "por", short: "POR", name: "Portero", x: 50, y: 87 },
];
