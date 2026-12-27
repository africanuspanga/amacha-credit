export type LoanSlug = "salary" | "mipango" | "pensioner" | "corporate";
export type Loan = {
  slug: LoanSlug; name: string; swahili: string; who: string; headline: string; summary: string;
  min: number; max: number; example: number; image: string; alt: string; focus: string;
  uses: string[]; points: [string, string][]; body: string[]; documents: string[]; repay: string;
};

const salaried = [
  "Employee identity card (copy)",
  "National ID, NIDA (copy)",
  "Salary slips for the last three months",
  "Bank statement showing at least three months of salary",
  "Three passport photos, in colour",
];

export const loans: Loan[] = [
  {
    slug: "salary", name: "Salary Loan", swahili: "Mkopo wa mshahara",
    who: "Government and private sector employees",
    headline: "Borrow against your salary, not your savings",
    summary: "For anyone earning a monthly salary in government or the private sector, including people commercial banks turn away because of salary size.",
    min: 50_000, max: 200_000_000, example: 3_000_000,
    image: "/img/salary.webp", alt: "Woman at her desk on the phone, writing notes", focus: "62% 30%",
    uses: ["School fees", "House rent", "Medical bills", "Personal development"],
    points: [
      ["Open to small salaries", "The loan was designed for lower-income employees that commercial banks often decline."],
      ["Repaid from your salary", "Fixed monthly instalments are deducted from your pay, so there is nothing to remember."],
      ["No heavy collateral", "Your employment and income documents carry the application."],
    ],
    body: [
      "A salary loan lets you borrow based on your regular income. We look at your monthly salary, your employment and what you can comfortably repay, then set instalments that come straight from your pay.",
      "It suits short-term needs: a term’s school fees, rent that falls due before payday, or a medical bill that cannot wait.",
    ],
    documents: salaried, repay: "Deducted from your monthly salary",
  },
  {
    slug: "mipango", name: "Mipango Loan", swahili: "Mkopo wa mipango",
    who: "Government employees",
    headline: "For teachers, nurses and everyone in public service",
    summary: "Made only for government employees. Fund a plan, handle an emergency or invest, and repay through your salary.",
    min: 100_000, max: 15_000_000, example: 5_000_000,
    image: "/img/mipango.webp", alt: "Two colleagues working together at a computer", focus: "70% 40%",
    uses: ["Personal projects", "Emergencies", "Family support", "Small investments"],
    points: [
      ["Only for public servants", "Teachers, nurses and other government staff across Tanzania."],
      ["3.5% on the reducing balance", "Interest is worked out on what you still owe, not on the original amount."],
      ["Apply inside ESS", "Send your request from the government portal you already use."],
    ],
    body: [
      "Mipango means plans. This loan is for government employees who have one: finishing a house, starting a side project or helping family.",
      "Your government job is the qualification. Repayments are deducted monthly from your salary, and you can apply at a branch or in the ESS portal.",
    ],
    documents: salaried, repay: "Deducted from your monthly salary",
  },
  {
    slug: "pensioner", name: "Pensioner Loan", swahili: "Mkopo wa wastaafu",
    who: "Retired people with a pension",
    headline: "Retired from work, not from plans",
    summary: "For pensionable retirees who want quick, dependable access to cash, with someone to guide them through each step.",
    min: 100_000, max: 15_000_000, example: 2_000_000,
    image: "/img/pensioner.webp", alt: "Smiling older man with glasses in a library", focus: "55% 30%",
    uses: ["Household expenses", "Family support", "Personal projects", "Emergencies"],
    points: [
      ["Built around a pension", "Terms are set with your pension income in mind."],
      ["Someone to help you", "Branch staff guide you through the application in person."],
      ["Quick decisions", "Processed and paid out without unnecessary delay."],
    ],
    body: [
      "Retirement brings its own costs, and its own projects. The Pensioner Loan gives retired people reliable access to funds for the household, for family or for something they have been waiting to do.",
      "Bring your documents to any branch and our staff will go through the application with you.",
    ],
    documents: salaried.map((d) => d), repay: "Monthly instalments",
  },
  {
    slug: "corporate", name: "Corporate Loan", swahili: "Mkopo wa biashara",
    who: "Business owners and companies",
    headline: "Put your title deed to work and keep the property",
    summary: "Business finance up to TZS 250 million, secured against land, buildings or a vehicle that stays in your name.",
    min: 2_000_000, max: 250_000_000, example: 50_000_000,
    image: "/img/corporate.webp", alt: "Businessman in a light suit, arms folded", focus: "50% 25%",
    uses: ["Stock", "Equipment", "New premises", "Operating costs"],
    points: [
      ["You keep the asset", "Your land or car is security for the loan. You do not have to sell it."],
      ["Repayments that match cash flow", "Plans are arranged around how money moves through your business."],
      ["Up to TZS 250 million", "Our largest loan, processed within 24 hours of a complete application."],
    ],
    body: [
      "The Corporate Loan is secured against a title deed, a vehicle or other immovable property. You release capital from what you own and carry on owning it.",
      "Businesses use it to buy stock ahead of a busy season, replace equipment, open new premises or cover operating costs.",
    ],
    documents: [
      "National ID, NIDA (copy)", "Business licence", "TIN number", "Bank statement for the business",
      "Three passport photos, in colour", "Collateral: vehicle logbook or land title deed", "A guarantor",
      "Any other document Amacha Credit may request",
    ],
    repay: "Arranged around your cash flow",
  },
];
export const getLoan = (s: string) => loans.find((l) => l.slug === s);
