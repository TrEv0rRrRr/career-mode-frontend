enum OverallColor {
  RED = '#EF4444',
  ORANGE = '#F97316',
  YELLOW = '#EAB308',
  GREEN = '#22C55E',
  CYAN = '#06B6D4',
}

/**
 * Determines the text color that represents the received overall value.
 *
 * Values are classified into the following ranges:
 * - Value below `54`: red
 * - `55-69`: orange
 * - `70-79`: yellow
 * - `80-94`: green
 * - Values above `94`: cyan
 *
 * @param overall Numeric overall value.
 * @returns The color corresponding to the overall range.
 */
export const determineOverallTextColor = (overall: number): OverallColor => {
  if (overall <= 54) return OverallColor.RED;
  else if (overall >= 55 && overall <= 69) return OverallColor.ORANGE;
  else if (overall >= 70 && overall <= 79) return OverallColor.YELLOW;
  else if (overall >= 80 && overall <= 94) return OverallColor.GREEN;

  return OverallColor.CYAN;
};
