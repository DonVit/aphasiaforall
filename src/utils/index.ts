export const uniqueNumberId = () => {
  const timestamp = Date.now(); // milliseconds since epoch
  const random = Math.floor(Math.random() * 1000); // 0–999
  return timestamp * 1000 + random; // e.g. 1735075445123123
}


export const randomValueByMaxValue = (maxValue: number) => Math.floor(Math.random() * maxValue) + 1;

export type WordMap<KeyType extends string | number = string> = {
  [key in KeyType]: string;
};

export const words: WordMap<number> = {
  1: "apa",
  2: "mai",
  3: "era",
  4: "rau",
  5: "nou",
  6: "dar",
  7: "jos",
  8: "sus",
  9: "azi",
  10: "are",
  11: "voi",
  12: "tie",
  13: "mie",
  14: "noi",
  15: "ele",
  16: "ea",
  17: "el",
  18: "un",
  19: "doi",
  20: "tre",
  21: "bun",
  22: "dor",
  23: "nor",
  24: "sat",
  25: "bar",
  26: "nas",
  27: "cer",
  28: "mic",
  29: "cat",
  30: "tot",
  31: "cum",
  32: "cui",
  33: "aia",
  34: "azi",
  35: "iar",
  36: "ora",
  37: "foc",
  38: "vin",
  39: "zic",
  40: "pat"
};

export const getRandomWord = (): number => randomValueByMaxValue(Object.keys(words).length)

export const lastItemInArray = <T>(arr: T[]): T | null => arr.length ? arr[arr.length - 1] : null

