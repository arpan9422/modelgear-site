/** Copied from modelgear's bench/REPORT.md, measured on 23 and 24 December 2026. When the benchmark
 *  is run again, change the numbers here and in the text of app/benchmark/page.tsx. */

export type Bar = { label: string; value: number; ours?: boolean; note: string };

export const cost: Bar[] = [
  { label: "Without modelgear", value: 128.4, note: "Claude Code’s own choices, nearly all Opus" },
  { label: "Only choosing models", value: 125.78, note: "2.0% less" },
  { label: "An hour-long cache instead", value: 112.07, note: "12.7% less, using a Claude Code setting" },
  { label: "modelgear", value: 101.41, ours: true, note: "21.0% less, including $5.40 to keep the cache alive" },
];

export const bill = [
  { label: "Storing the chat again after a pause", value: 43.71 },
  { label: "Storing new text", value: 20.96 },
  { label: "Reading the chat back", value: 39.5 },
  { label: "Writing answers", value: 24.01 },
];

export const kept = {
  minutes: [0, 10, 20, 30, 60, 120],
  saved: [0, 18.6, 21.9, 21.1, 19.6, 15.6],
};

/** Percent saved by moving one task to the small model in the middle of a chat, then going back. */
export const moving = {
  calls: [1, 3, 5, 10, 20],
  rows: [
    { tokens: "10,000", saved: [40, 55, 58, 61, 64] },
    { tokens: "50,000", saved: [39, 61, 65, 69, 71] },
    { tokens: "100,000", saved: [38, 55, 58, 60, 62] },
    { tokens: "200,000", saved: [-155, -3, 26, 47, 57] },
    { tokens: "300,000", saved: [-171, -8, 23, 46, 58] },
  ],
};

export const right: (Bar & { saved: string })[] = [
  { label: "Always the strong model", value: 65, note: "gpt-oss-120b", saved: "0%" },
  { label: "Simple word rules", value: 63, note: "5% cheaper", saved: "5%" },
  { label: "Coin toss", value: 62, note: "19% cheaper", saved: "19%" },
  { label: "modelgear", value: 59, ours: true, note: "3% cheaper", saved: "3%" },
  { label: "Always the small model", value: 56, note: "gpt-oss-20b, 57% cheaper", saved: "57%" },
];

export const failures = [
  { label: "Nothing goes wrong", direct: 200, modelgear: 200 },
  { label: "3 in 10 requests refused", direct: 194, modelgear: 200 },
  { label: "Provider fails for a while", direct: 168, modelgear: 200 },
  { label: "Free allowance ends after 100", direct: 99, modelgear: 200 },
  { label: "Provider down the whole time", direct: 0, modelgear: 200 },
  { label: "Key stops working", direct: 0, modelgear: 200 },
  { label: "1 in 10 replies cut off halfway", direct: 174, modelgear: 174 },
];

export const delay = {
  tokens: [1_000, 10_000, 50_000, 200_000],
  fresh: [25, 26, 34, 63],
  same: [11, 15, 23, 60],
};
