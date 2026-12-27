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
/** The largest loan a monthly payment can carry. */
export const borrowable = (pay: number, months: number, rate = MONTHLY_RATE) => (pay * (1 - Math.pow(1 + rate, -months))) / rate;
export const full = (n: number) => Math.round(n).toLocaleString("en-US");
export const tzs = (n: number) => "TZS " + full(n);
export const range = (min: number, max: number) => `${tzs(min)} to ${full(max)}`;
