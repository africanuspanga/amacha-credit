export const MONTHLY_RATE = 0.035;

/** Equal instalments on a reducing balance. */
export function repayment(amount: number, months: number, rate = MONTHLY_RATE) {
  const monthly = (amount * rate) / (1 - Math.pow(1 + rate, -months));
  const schedule: { month: number; interest: number; principal: number; balance: number }[] = [];
  let balance = amount;
  for (let m = 1; m <= months; m++) {
    const interest = balance * rate;
    const principal = monthly - interest;
    balance = Math.max(0, balance - principal);
    schedule.push({ month: m, interest, principal, balance });
  }
  const total = monthly * months;
  return { monthly, total, interest: total - amount, schedule };
}
export const tzs = (n: number) => "TZS " + Math.round(n).toLocaleString("en-US");
export const short = (n: number) =>
  n >= 1e6 ? `${+(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}K` : String(n);
