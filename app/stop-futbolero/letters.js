// Favor initials with several recognizable answers across the selected categories.
const letterWeights = [
  ...["A", "B", "C", "E", "F", "M", "P", "R", "S"].map((letter) => [letter, 5]),
  ...["D", "G", "H", "I", "J", "N", "T"].map((letter) => [letter, 2]),
  ...["U", "V"].map((letter) => [letter, 1]),
];

export function drawLetter(previous, random = Math.random) {
  const choices = letterWeights.filter(([letter]) => letter !== previous);
  let slot = Math.floor(random() * choices.reduce((sum, [, weight]) => sum + weight, 0));
  for (const [letter, weight] of choices) {
    if (slot < weight) return letter;
    slot -= weight;
  }
}
