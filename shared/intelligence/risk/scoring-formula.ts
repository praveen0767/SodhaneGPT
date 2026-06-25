export const scoringFormula = (baseScore: number, multipliers: number[]) => {
  return Math.min(100, baseScore * multipliers.reduce((a,b) => a * b, 1));
};
