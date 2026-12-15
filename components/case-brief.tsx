import type { ReactNode } from "react";

/* The case-study skeleton every project answers at a glance:
   challenge, goal, strategy, execution, results and what I took from it. */
export type Brief = {
  challenge: ReactNode;
  goal: ReactNode;
  strategy: ReactNode;
  execution: ReactNode;
  results: ReactNode;
  takeaway: ReactNode;
};

const ROWS: [keyof Brief, string][] = [
  ["challenge", "Challenge"],
  ["goal", "Goal"],
  ["strategy", "Strategy"],
  ["execution", "What I did"],
  ["results", "Results"],
  ["takeaway", "Takeaway"],
];

export function CaseBrief(props: Brief) {
  return (
    <dl className="brief">
      {ROWS.map(([key, label]) => (
        <div key={key}><dt>{label}</dt><dd>{props[key]}</dd></div>
      ))}
    </dl>
  );
}
