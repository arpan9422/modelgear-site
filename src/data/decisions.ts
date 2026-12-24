// Real answers from modelgear's own classifier, recorded on 23 December 2026 by asking its
// "Where would this message go?" check. The reasons are its words, without the price estimate.
export type Group = "light" | "heavy" | "maths";

export const decisions: { prompt: string; group: Group; why: string }[] = [
  {
    "prompt": "Rename getUser to fetchUser in this file",
    "group": "light",
    "why": "Small edit, looks small"
  },
  {
    "prompt": "Two requests sometimes save the same order twice. Find out why and fix it",
    "group": "heavy",
    "why": "Debugging, looks hard"
  },
  {
    "prompt": "Delete old users from the production database",
    "group": "heavy",
    "why": "Hard to undo, looks hard"
  },
  {
    "prompt": "What is the integral of x squared?",
    "group": "maths",
    "why": "Matches your 'maths' tasks"
  },
  {
    "prompt": "Write a commit message for these changes",
    "group": "light",
    "why": "Git text, looks small"
  },
  {
    "prompt": "Add a test for the empty cart",
    "group": "heavy",
    "why": "Tests, but not clearly small"
  }
];

// The groups that run used. Maths was made for it, with four example messages.
export const groups: { name: Group; label: string; models: { provider: string; model: string }[] }[] = [
  {
    name: "light",
    label: "Light",
    models: [
      { provider: "groq", model: "gpt-oss-20b" },
      { provider: "gemini", model: "gemini-flash-lite" },
    ],
  },
  {
    name: "heavy",
    label: "Heavy",
    models: [
      { provider: "anthropic", model: "claude-opus-5-6" },
      { provider: "groq", model: "gpt-oss-120b" },
    ],
  },
  {
    name: "maths",
    label: "Maths",
    models: [
      { provider: "deepseek", model: "deepseek-reasoner" },
      { provider: "openrouter", model: "nemotron-3.5-lightning" },
    ],
  },
];
