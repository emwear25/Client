// Products sold in sets (christening magnets) keep size and number of pieces in
// one size value, e.g. "6,5 см – 20 броя". The shop shows them as two choices.
export interface SetSize {
  base: string;
  count: number;
}

export const parseSetSize = (size?: string | null): SetSize | null => {
  const match = /^(.+?) – (\d+) броя$/.exec(size || "");
  return match?.[1] ? { base: match[1], count: Number(match[2]) } : null;
};

export const formatSetSize = (base: string, count: number) => `${base} – ${count} броя`;

/** The two lists of choices, or null for a product that is not sold in sets. */
export const setSizeChoices = (sizes?: string[] | null) => {
  const parsed = (sizes || []).map(parseSetSize);
  if (!parsed.length || parsed.some((entry) => !entry)) return null;
  const all = parsed as SetSize[];
  return {
    bases: [...new Set(all.map((entry) => entry.base))],
    counts: [...new Set(all.map((entry) => entry.count))].sort((a, b) => a - b),
  };
};

/** The smallest magnet has no room for the date. */
export const setHasDate = (base?: string) => Boolean(base) && base !== "5 см";

/** "2027-05-24" -> "24.05.2027" */
export const formatSetDate = (iso: string) => iso.split("-").reverse().join(".");
