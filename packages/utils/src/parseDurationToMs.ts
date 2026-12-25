const DURATION_REGEX = /^(\d+)(ms|s|m|h|d)$/i;

const DURATION_MULTIPLIER_DATA: Record<string, number> = {
  d: 24 * 60 * 60 * 1000,
  h: 60 * 60 * 1000,
  m: 60 * 1000,
  ms: 1,
  s: 1000,
};

export const parseDurationToMs = (value: string): number => {
  const parsed = DURATION_REGEX.exec(value.trim());

  if (!parsed) {
    throw new Error("invalid duration format. use: 15m, 7d, 3600s");
  }

  const amountRaw = parsed[1];
  const unitRaw = parsed[2];

  if (!amountRaw || !unitRaw) {
    throw new Error("invalid duration format. use: 15m, 7d, 3600s");
  }

  const multiplier = DURATION_MULTIPLIER_DATA[unitRaw.toLowerCase()];

  if (!multiplier) {
    throw new Error("invalid duration unit. use: ms, s, m, h, d");
  }

  return Number(amountRaw) * multiplier;
};
