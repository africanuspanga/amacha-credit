import branchData from "@/content/branches.json";

export type Branch = {
  slug: string; name: string; region: string; address: string[];
  phones: string[]; email: string; lat: number; lng: number;
};
export const branches = branchData as Branch[];

export const company = {
  name: "Amacha Credit",
  legal: "Amacha Credit (T) Ltd",
  marketingPhone: "0621 389 393",
  receptionPhone: "0747 164 680",
  email: "info@amachacredit.co.tz",
  complaintsEmail: "malalamiko@amachacredit.co.tz",
  address: ["Plot 69, Block C", "Mikocheni Light Industrial Area", "Coca-Cola Road", "P.O. Box 12719, Dar es Salaam"],
  hours: [["Monday to Friday", "8:00 to 17:00"], ["Saturday", "8:00 to 14:00"], ["Sunday", "Closed"]],
  licence: "MSP2-0053",
  registration: "76663",
  map: "https://maps.app.goo.gl/m6njPnospKVyqFBS7",
  ess: "https://ess.utumishi.go.tz/sessions/signin",
  social: {
    Facebook: "https://www.facebook.com/amachacredits/",
    Instagram: "https://www.instagram.com/amachaloan/",
    YouTube: "https://www.youtube.com/@AmachaCredit-db2fx",
  },
};

export const values = ["Accountability", "Market oriented", "Accessibility", "Confidentiality", "Honesty", "Achievement"];

export const statements = [
  ["Vision", "To be a leading financial institution in providing quality financial solutions."],
  ["Mission", "To provide innovative, prompt and affordable financial solutions."],
  ["Goal", "To transform the socio-economic well-being of our clients through prompt, affordable and innovative financial solutions."],
];

export const team = [
  { slug: "anthony-maboto", name: "Anthony M. Maboto", role: "Managing Director and CEO" },
  { slug: "deus-maliagili", name: "Deus Maliagili", role: "Finance Manager" },
  { slug: "leny-adony", name: "Leny Adony", role: "Loan Manager" },
  { slug: "john-ndindwa", name: "John Ndindwa", role: "Company Secretary" },
  { slug: "godson-mremi", name: "Godson Mremi", role: "Human Resource" },
  { slug: "peter-makire", name: "Peter Makire", role: "Auditor" },
  { slug: "maureen-mlula", name: "Maureen Mlula", role: "Head of ESS" },
  { slug: "victor-mwita", name: "Victor Mwita", role: "Recovery" },
  { slug: "hairath-mpwerea", name: "Hairath Mpwerea", role: "Sales and Marketing" },
  { slug: "lucia-kityamwi", name: "Lucia Kityamwi", role: "Loan Manager" },
  { slug: "getrude-mpanda", name: "Getrude Mpanda", role: "Loan Manager" },
  { slug: "nizar-badru", name: "Nizar Badru", role: "Loan Manager" },
  { slug: "theresia-fungo", name: "Theresia Fungo", role: "Loan Manager" },
];

export const essSteps = [
  ["Sign in to the ESS portal", "Go to ess.utumishi.go.tz and use your check number and password."],
  ["Open e-Mkopo", "Choose e-Mkopo from the portal home page."],
  ["Select Loans", "Your existing loans and deductions appear here."],
  ["Open Loan Product Catalogs", "This lists every lender available to you."],
  ["Choose Amacha Credit", "Pick the loan, enter the amount and submit your request."],
];

export const faqs: { q: string; a: string }[] = [
  { q: "What do I need as a government employee?", a: "Copies of your last three months of salary slips and bank statements, your NIDA and your guarantor’s NIDA, your staff ID, and a headed, stamped letter of introduction from your workplace." },
  { q: "What do I need as a business owner?", a: "Six months of bank statements, a valid business licence and TIN, your BRELA registration certificate, Memorandum of Association, tax clearance, three years of annual financial reports, NIDA and passport photos for you and your guarantor, and an asset as security." },
  { q: "What is the most a business can borrow?", a: "TZS 250,000,000, through the Corporate Loan." },
  { q: "How is interest charged?", a: "At 3.5% per month on the reducing balance. You pay interest only on what you still owe, so the interest part of each instalment gets smaller every month." },
  { q: "How long do I have to repay?", a: "12 months for most loans. Longer terms can be arranged, so ask your branch what is possible for you." },
  { q: "Which assets do you accept as security?", a: "A house title deed, a plot title deed, or a vehicle logbook." },
  { q: "Can I borrow through the ESS portal?", a: "Yes. If you are employed by the Government you can request an Amacha Credit loan directly in the ESS portal, under e-Mkopo." },
  { q: "How quickly will I get the money?", a: "Loans are processed within 24 hours of a complete application." },
];

export const tel = (p: string) => "tel:+255" + p.replace(/\D/g, "").replace(/^0/, "");
export const phone = (p: string) => p.replace(/\D/g, "").replace(/^(\d{4})(\d{3})(\d{3})$/, "$1 $2 $3");
