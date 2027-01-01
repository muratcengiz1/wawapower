/** Number for running text, at most one decimal. */
export function formatNumber(value: number, digits = 1) {
  return value.toLocaleString("tr-TR", { maximumFractionDigits: digits });
}

/** Rounds to the precision an estimate deserves: 376.702 becomes 380.000. */
export function formatEstimate(value: number, significant = 2) {
  return value.toLocaleString("tr-TR", {
    maximumSignificantDigits: significant,
  });
}

/**
 * Reads a number the way it is written in Turkish: 1.500 is fifteen hundred and 4,93 has decimals.
 * Returns null for anything else.
 */
export function parseNumber(text: string, allowThousands = true) {
  const compact = text.replace(/\s/g, "");
  const isGrouped =
    allowThousands && /^\d{1,3}(\.\d{3})+(,\d+)?$/.test(compact);
  const plain = (isGrouped ? compact.replace(/\./g, "") : compact).replace(
    ",",
    ".",
  );

  return /^\d+(\.\d+)?$/.test(plain) ? Number(plain) : null;
}
