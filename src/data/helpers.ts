/** What each helper may do and shows, from modelgear's docs/helpers.md. */

export const levels = [
  { name: "read", label: "Read only" },
  { name: "edit", label: "Change files" },
  { name: "run", label: "Run commands" },
] as const;

export type Level = (typeof levels)[number]["name"];

type Helper = {
  name: string;
  label: string;
  plan: string;
  task: string;
  may: Record<Level, string>;
  shows: string;
};

export const helpers: Helper[] = [
  {
    name: "antigravity",
    label: "Antigravity",
    plan: "your Google Antigravity plan",
    task: "find out why the login test fails",
    may: {
      read: "Reads your project. It is refused if it tries to change a file or run a command.",
      edit: "Changes files too. A task that needs a command stops without an answer.",
      run: "Runs commands too, in its own sandbox without internet. Risky ones are still refused.",
    },
    shows: "every step, each command with its output, and what changed in each file",
  },
  {
    name: "codex",
    label: "Codex",
    plan: "your ChatGPT plan",
    task: "add tests for the date parser",
    may: {
      read: "Reads your project from inside its own sandbox, and changes nothing.",
      edit: "Changes files, and runs commands inside the project without internet.",
      run: "Nothing more to allow. Codex always runs its commands inside its sandbox.",
    },
    shows: "each command with its output, what changed in each file, and the tokens it used",
  },
  {
    name: "copilot",
    label: "Copilot",
    plan: "your GitHub Copilot plan",
    task: "explain how login works here",
    may: {
      read: "Reads your project. Changes, commands, the web and GitHub are all refused.",
      edit: "Changes files too. Commands, the web and GitHub stay off.",
      run: "Runs commands too, as you and with no sandbox. Allow it only when you trust the task.",
    },
    shows: "its answer, and what changed in each file",
  },
];
