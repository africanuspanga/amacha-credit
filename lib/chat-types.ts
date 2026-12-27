export type Card =
  | { type: "repayment"; amount: number; months: number; monthly: number; total: number; interest: number }
  | { type: "branches"; slugs: string[] }
  | { type: "documents"; loan: string }
  | { type: "apply"; loan: string; amount?: number; months?: number };

export type ChatEvent = { t: "text"; v: string } | { t: "card"; v: Card } | { t: "error"; v: string };
export type ChatMessage = { role: "user" | "assistant"; text: string; cards?: Card[]; error?: boolean };
